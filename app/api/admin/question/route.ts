import { testForms, practiceQuestions } from "@/data/study";
import { mockModules } from "@/data/mock";
import { identifier } from "@/lib/admin-types";
import { errorResponse, json, RequestError } from "@/lib/http";
import { requireApiAdmin } from "@/lib/supabase/admin";

const builtins = new Map([...practiceQuestions, ...[...mockModules.flat(), ...testForms.flatMap(({ first, easy, hard }) => [...first,...easy,...hard])].map((question) => [question.id, question] as const)]);

export async function GET(request: Request) {
  try {
    const { client } = await requireApiAdmin();
    const id = new URL(request.url).searchParams.get("id");
    if (!id || !identifier.test(id)) throw new RequestError("Not found.", 404);
    const builtin = builtins.get(id);
    if (builtin) return json({ question: builtin });
    const { data, error } = await client.from("custom_questions").select("*").eq("id", id).maybeSingle();
    if (error || !data) throw new RequestError("Question unavailable.", 404);
    return json({ question: { ...data, answer: data.type === "mcq" ? Number(data.answer) : data.answer } });
  } catch (error) { return errorResponse(error); }
}
