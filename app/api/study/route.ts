import { mockModules } from "@/data/mock";
import { testForms, practiceQuestions } from "@/data/study";
import { errorResponse, json, limit, readJson, RequestError, requester } from "@/lib/http";
import { isCorrect, numericValue } from "@/lib/questions";
import type { Feedback, Question } from "@/lib/question-types";
import type { Branch } from "@/lib/study-types";
import { supabaseServer } from "@/lib/supabase/server";
import { hasSupabaseSessionCookie } from "@/lib/supabase/config";

type Submitted = { response: string; seconds: number };
const examQuestions = new Map([...testForms.flatMap(({ first, hard, easy }) => [...first, ...hard, ...easy]), ...mockModules.flat()].map((question) => [question.id, question]));
const validId = /^[a-z0-9][a-z0-9_-]{0,79}$/i;

function readEntries(input: unknown): Map<string, Submitted> {
  if (!Array.isArray(input) || input.length > 60) throw new RequestError("Invalid answer list.");
  const entries = new Map<string, Submitted>();
  for (const item of input) {
    if (!item || typeof item !== "object") throw new RequestError("Invalid answer.");
    const { id, response, seconds } = item as Record<string, unknown>;
    if (typeof id !== "string" || !validId.test(id) || typeof response !== "string" || response.length > 30 || !response.trim() || entries.has(id)) throw new RequestError("Invalid answer.");
    entries.set(id, { response, seconds: typeof seconds === "number" && Number.isInteger(seconds) ? Math.min(7200, Math.max(0, seconds)) : 0 });
  }
  return entries;
}

function check(question: Question, response: string): Feedback {
  if (question.type === "mcq" ? !/^[0-3]$/.test(response) : numericValue(response) === null) throw new RequestError("An answer is invalid.");
  return { answer: question.answer, isCorrect: isCorrect(question, response), explanation: question.explanation };
}

function routeModule(module: Question[], entries: Map<string, Submitted>): Branch {
  let correct = 0;
  for (const question of module) {
    const entry = entries.get(question.id);
    if (entry && check(question, entry.response).isCorrect) correct++;
  }
  return correct / module.length >= 0.65 ? "hard" : "easy";
}

export async function POST(request: Request) {
  try {
    limit(`study:ip:${requester(request)}`, 100);
    const body = await readJson(request, 14_000);
    const entries = readEntries(body.entries);
    if (typeof body.requestId !== "string" || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(body.requestId)) throw new RequestError("Invalid submission ID.");
    const submissionId = body.requestId;
    const form = testForms.find((item) => item.id === body.test);
    if (body.action === "route") {
      if (!form || [...entries.keys()].some((id) => !form.first.some((item) => item.id === id))) throw new RequestError("Invalid Module 1 submission.");
      return json({ branch: routeModule(form.first, entries) });
    }
    if (body.action !== "grade") throw new RequestError("Invalid action.");
    let allowed = practiceQuestions;
    if (body.test) {
      if (!form) throw new RequestError("Test unavailable.", 404);
      const format = body.format;
      const ordered = format === "adaptive" ? [...form.first, ...form[routeModule(form.first, entries)]]
        : format === "first" ? form.first : format === "hard" ? form.hard : format === "easy" ? form.easy : null;
      if (!ordered) throw new RequestError("Invalid test format.");
      allowed = new Map(ordered.map((question) => [question.id, question]));
    }

    const omitted = body.omitted ?? [];
    if (!Array.isArray(omitted) || omitted.length + entries.size > 60 ||
      omitted.some((key: unknown) => typeof key !== "string" || !validId.test(key) || entries.has(key)) ||
      new Set(omitted).size !== omitted.length || (body.test && omitted.some((key) => !allowed.has(key)))) throw new RequestError("Invalid omitted-question list.");

    if (body.instant === true && !body.test && entries.size === 1 && omitted.length === 0) {
      const [id, entry] = entries.entries().next().value!;
      const question = allowed.get(id) ?? (body.retry === true ? examQuestions.get(id) : undefined);
      const rpc = question ? "berry_record_practice_attempt" : "berry_submit_custom";
      const feedback = question ? check(question, entry.response) : null;
      const signed = hasSupabaseSessionCookie(request.headers.get("cookie"));
      const instantClient = signed ? await supabaseServer() : null;
      if (!question && (!instantClient || /^(exam|mock)-/i.test(id))) throw new RequestError("Question unavailable.", 404);
      if (!instantClient) return json({ results: { [id]: feedback }, solutions: {}, unsynced: false });

      const { data, error } = await instantClient.rpc(rpc, {
        question: id, submitted: entry.response, duration: entry.seconds, submission_id: submissionId,
      });
      if (!error && data) return json({ results: { [id]: feedback ?? data }, solutions: {}, unsynced: false });
      if (error?.code === "PT429") throw new RequestError("Too many submissions. Try again in a minute.", 429);
      if (error?.code === "PT404") throw new RequestError("Question unavailable.", 404);
      if (error?.code === "PT409") throw new RequestError("This submission was already used.", 409);
      if (error?.code === "22023" && error.message !== "Question unavailable") throw new RequestError("An answer is invalid.");
      if (feedback && error?.code === "22023") return json({ results: { [id]: feedback }, solutions: {}, unsynced: true });
      // Before the migration or after an expired session, use the existing verified path.
    }

    const client = await supabaseServer();
    const auth = client ? await client.auth.getUser() : null;
    if (auth?.error && auth.error.name !== "AuthSessionMissingError") throw new RequestError("Your session could not be verified. Sign in again.", 401);
    const user = auth?.data.user;
    if (user) limit(`study:user:${user.id}`, 60);
    const attempts = [];
    const results: Record<string, Feedback> = {};
    const custom: [string, Submitted][] = [];
    for (const [id, entry] of entries) {
      const question = allowed.get(id) ?? (body.retry === true && !body.test ? examQuestions.get(id) : undefined);
      if (!question) {
        if (body.test || !client || !user || /^(exam|mock)-/i.test(id)) throw new RequestError("Question unavailable.", 404);
        custom.push([id, entry]);
        continue;
      }
      results[id] = check(question, entry.response);
      if (user) attempts.push({ user_id: user.id, question_id: id, response: entry.response, time_spent_seconds: entry.seconds, request_id: submissionId });
    }

    let unsynced = false;
    if (client && attempts.length) {
      const { error } = await client.from("question_attempts").upsert(attempts, { onConflict: "user_id,request_id,question_id", ignoreDuplicates: true });
      if (error?.code === "PT429") throw new RequestError("Too many submissions. Try again in a minute.", 429);
      if (error && ((error.code === "22023" && error.message === "Question unavailable") || ["PGRST205","42P01"].includes(error.code))) unsynced = true;
      else if (error) throw new RequestError("Your answers could not be saved. Try again.", 503);
    }
    if (client) {
      for (const [id, entry] of custom) {
        const { data, error } = await client.rpc("berry_submit_custom", { question: id, submitted: entry.response, duration: entry.seconds, submission_id: submissionId });
        if (error?.code === "PT429") throw new RequestError("Too many submissions. Try again in a minute.", 429);
        if (error?.code === "PT404") throw new RequestError("A question is no longer available.", 404);
        if (error?.code === "22023") throw new RequestError("An answer is invalid.");
        if (error || !data) throw new RequestError("An imported answer could not be saved. Try again.", 503);
        results[id] = data;
      }
    }
    const solutions: Record<string, Feedback> = {};
    for (const key of omitted as string[]) {
      const question = allowed.get(key) ?? (body.retry === true && !body.test ? examQuestions.get(key) : undefined);
      if (!question) {
        if (body.test || /^(exam|mock)-/i.test(key) && body.retry !== true) throw new RequestError("Question unavailable.", 404);
        continue;
      }
      solutions[key] = { isCorrect: false, answer: question.answer, explanation: question.explanation };
    }
    return json({ results, solutions, unsynced });
  } catch (error) { return errorResponse(error); }
}
