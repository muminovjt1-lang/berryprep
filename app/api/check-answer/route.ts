import { mockModules } from "@/data/mock";
import { questions } from "@/data/questions";
import { errorResponse, json, limit, readJson, RequestError, requester } from "@/lib/http";
import type { Feedback, Question } from "@/lib/question-types";
import { isCorrect, numericValue } from "@/lib/questions";
import { supabaseServer } from "@/lib/supabase/server";

const mockBank = mockModules.flat();
const practiceBank = new Map(questions.map((question) => [question.id, question]));
const uuidV4 = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
const questionId = /^[a-z0-9][a-z0-9_-]{0,79}$/i;

function validResponse(question: Question, response: string) {
  return question.type === "mcq" ? /^[0-3]$/.test(response) : numericValue(response) !== null;
}

function feedback(question: Question, response: string): Feedback {
  return { isCorrect: isCorrect(question, response), answer: question.answer, explanation: question.explanation };
}

function duration(input: unknown) {
  return typeof input === "number" && Number.isInteger(input) ? Math.min(7200, Math.max(0, input)) : 0;
}

function handleDatabaseError(error: { code: string }) {
  if (error.code === "PT429") throw new RequestError("Too many submissions. Try again in a minute.", 429, 60);
  if (error.code === "PT404") throw new RequestError("Question unavailable.", 404);
  if (error.code === "PT409") throw new RequestError("This submission was already used.", 409);
  if (error.code === "22023") throw new RequestError("Enter a valid answer.");
  throw new RequestError("Your submission could not be saved. Please try again.", 503);
}

export async function POST(request: Request) {
  try {
    limit(`answer:ip:${requester(request)}`, 120);
    const body = await readJson(request, 12_000);
    if (typeof body.requestId !== "string" || !uuidV4.test(body.requestId)) throw new RequestError("Invalid submission ID.");
    const requestId = body.requestId;

    if (body.mode === "preview") {
      const demo = questions[0];
      if (body.id !== demo.id || typeof body.response !== "string" || !validResponse(demo, body.response)) {
        throw new RequestError("Choose one of the sample answers.");
      }
      return json({
        feedback: feedback(demo, body.response), seconds: duration(body.seconds),
        choiceReasons: [
          "A. Substituting $3$ gives $3(3)+7=16$.",
          "B. Substituting $5$ gives $3(5)+7=22$.",
          "C. Substituting $7$ gives $3(7)+7=28$.",
          "D. Substituting $9$ gives $3(9)+7=34$.",
        ],
      });
    }

    const client = await supabaseServer();
    const auth = client ? await client.auth.getUser() : null;
    if (auth?.error && auth.error.name !== "AuthSessionMissingError") {
      throw new RequestError("Your session could not be verified. Reload to continue.", 401);
    }
    const user = auth?.data.user;
    if (user) limit(`answer:user:${user.id}`, 60);

    if (body.mode === "mock") {
      if (!Array.isArray(body.responses) || body.responses.length !== mockBank.length) throw new RequestError("Submit responses for the complete mock test.");
      const results: Record<string, Feedback> = {};
      const attempts = [];
      for (const [index, question] of mockBank.entries()) {
        const item = body.responses[index];
        if (!item || typeof item !== "object") throw new RequestError("Invalid mock test submission.");
        const { response, seconds } = item as Record<string, unknown>;
        if (response !== null && (typeof response !== "string" || response.length > 30 || !validResponse(question, response))) {
          throw new RequestError(`Question ${index + 1} has an invalid response.`);
        }
        if (response === null) continue;
        results[question.id] = feedback(question, response);
        if (user) attempts.push({
          user_id: user.id, question_id: question.id, response, time_spent_seconds: duration(seconds), request_id: requestId,
        });
      }
      if (client && attempts.length) {
        const { error } = await client.from("question_attempts").upsert(attempts, {
          onConflict: "user_id,request_id,question_id", ignoreDuplicates: true,
        });
        if (error) handleDatabaseError(error);
      }
      return json({ results });
    }

    const { id, response, seconds } = body;
    if (body.mode !== "practice" || typeof id !== "string" || !questionId.test(id) ||
      typeof response !== "string" || response.length > 30 || !response.trim()) throw new RequestError("Enter a valid answer.");
    const question = practiceBank.get(id);
    if (!question) {
      if (!client || !user || /^mock-/i.test(id)) throw new RequestError("Question unavailable.", 404);
      const { data, error } = await client.rpc("berry_submit_custom", {
        question: id, submitted: response, duration: duration(seconds), submission_id: requestId,
      });
      if (error) handleDatabaseError(error);
      return json({ feedback: data });
    }

    if (!validResponse(question, response)) throw new RequestError("Enter a valid answer.");
    if (client && user) {
      const { error } = await client.from("question_attempts").upsert({
        user_id: user.id, question_id: id, response, time_spent_seconds: duration(seconds), request_id: requestId,
      }, { onConflict: "user_id,request_id,question_id", ignoreDuplicates: true });
      if (error) handleDatabaseError(error);
    }
    return json({ feedback: feedback(question, response) });
  } catch (error) {
    return errorResponse(error);
  }
}
