import { getDropCodename, studyTitle } from "@/lib/examCodenames";
import { extractedBookQuestions } from "@/data/extracted-books";
import { json } from "@/lib/http";
import { getAccount } from "@/lib/supabase/server";
import { publicQuestion, type PublicQuestion } from "@/lib/question-types";

const bundled = extractedBookQuestions.map(publicQuestion);

export async function GET() {
  const { client, user } = await getAccount();
  if (!client || !user) return json({ questions: bundled });
  const questions: PublicQuestion[] = [];
  const versions = ["berry_question_catalog_v6", "berry_question_catalog_v5", "berry_question_catalog_v4", "berry_question_catalog"];
  let [catalog] = versions;
  for (let offset = 0; ; offset += 250) {
    const page = client.rpc(catalog).range(offset, offset + 249);
    let { data, error } = await (catalog === "berry_question_catalog_v6" ? page.is("source_crop", null) : page);
    while (offset === 0 && error?.code === "PGRST202" && catalog !== versions.at(-1)) {
      catalog = versions[versions.indexOf(catalog) + 1];
      ({ data, error } = await client.rpc(catalog).range(offset, offset + 249));
    }
    if (error || !data) return json({ questions: bundled });
    for (const item of data) {
      const { id, domain, difficulty, type, prompt, diagram, choices, image_url, figure_alt, graph, drop_name, exam_month, exam_year,
        subtopic, source_book, source_page, source_item, source_crop } = item;
      const metadata = { diagram, image_url, figure_alt, graph, exam_month, exam_year, subtopic, source_book, source_page, source_item, source_crop,
        drop_name: exam_month ? getDropCodename(exam_month, exam_year ?? undefined) : drop_name ? studyTitle(drop_name) : undefined };
      questions.push(type === "mcq" ? { id, domain, difficulty, type, prompt, choices, ...metadata } : { id, domain, difficulty, type, prompt, ...metadata });
    }
    if (data.length < 250) return json({ questions: [...new Map([...questions, ...bundled].map((question) => [question.id, question])).values()] });
  }
}
