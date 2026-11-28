import { practiceQuestions } from "@/data/study";
import { errorResponse, json, limit, readJson, RequestError } from "@/lib/http";
import { parseQuestions } from "@/lib/questions";
import { getAccount } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const { client, user, role } = await getAccount();
    if (!client || !user) throw new RequestError("Sign in to continue.", 401);
    if (role !== "admin") throw new RequestError("Admin access required.", 403);
    limit(`import:${user.id}`, 8);
    const { source, replaceExisting } = await readJson(request, 2_500_000);
    if (typeof source !== "string" || typeof replaceExisting !== "boolean") throw new RequestError("Paste a JSON array of questions.");
    let parsed;
    try { parsed = parseQuestions(source, practiceQuestions.keys()); }
    catch (error) { throw new RequestError(error instanceof Error ? error.message : "Invalid question data."); }
    if (!parsed.length) throw new RequestError("Add at least one question.");

    const graphSupport = parsed.some((question) => question.image_url || question.graph);
    const rows = parsed.map((question) => ({
      ...question,
      diagram: question.diagram ?? null,
      ...(graphSupport || replaceExisting ? { image_url: question.image_url ?? null, figure_alt: question.figure_alt ?? null, graph: question.graph ?? null } : {}),
      answer: String(question.answer),
      choices: question.type === "mcq" ? question.choices : null,
    }));
    const operation = client.from("custom_questions");
    let { error } = replaceExisting ? await operation.upsert(rows, { onConflict: "id" }) : await operation.insert(rows);
    if (error?.code === "PGRST204" && replaceExisting && !graphSupport) {
      ({ error } = await client.from("custom_questions").upsert(rows.map(({ image_url: _url, figure_alt: _alt, graph: _graph, ...legacy }) => legacy), { onConflict: "id" }));
    }
    if (error?.code === "23505") throw new RequestError("An ID already exists. Use unique IDs or enable replacement for this import.", 409);
    if (error) throw new RequestError("The database could not save these questions. Verify that the BerryPrep schema is installed.", 503);
    return json({ count: rows.length });
  } catch (error) { return errorResponse(error); }
}
