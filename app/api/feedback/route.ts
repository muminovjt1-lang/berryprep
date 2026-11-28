import { errorResponse, json, limit, readJson, RequestError } from "@/lib/http";
import { getAccount } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const { client, user } = await getAccount();
    if (!client || !user) throw new RequestError("Sign in to send feedback.", 401);
    limit(`feedback:${user.id}`, 4);
    const { category, message, questionId } = await readJson(request, 10_000);
    if (typeof category !== "string" || !["Bug report", "Suggestion", "Question issue"].includes(category)
      || typeof message !== "string" || message.trim().length < 10 || message.length > 2000) {
      throw new RequestError("Select a category and write 10–2,000 characters.");
    }
    if (questionId !== undefined && (category !== "Question issue" || typeof questionId !== "string" || !/^[a-z0-9][a-z0-9_-]{0,79}$/i.test(questionId))) {
      throw new RequestError("Question unavailable.", 404);
    }
    const row = { category, message: message.trim() };
    const insert: typeof row & { question_id?: string } = questionId ? { ...row, question_id: questionId } : row;
    let { error } = await client.from("feedback_reports").insert(insert);
    if (questionId && error?.code === "PGRST204") {
      ({ error } = await client.from("feedback_reports").insert({ ...row, message: `Question ${questionId}\n${row.message}`.slice(0, 2000) }));
    }
    if (error?.code === "PT404") throw new RequestError("Question unavailable.", 404);
    if (error?.code === "PT429") throw new RequestError("You’ve reached the hourly feedback limit.", 429);
    if (error) throw new RequestError("Feedback storage is currently unavailable.", 503);
    return json({ saved: true }, 201);
  } catch (error) { return errorResponse(error); }
}
