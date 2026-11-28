import type { Metadata } from "next";
import { Importer } from "@/components/importer";
import { questions } from "@/data/questions";
import { requireAdmin } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin Import" };

export default async function ImportPage() {
  const client = await requireAdmin();
  const { count } = await client.from("custom_questions").select("id", { count: "exact", head: true });
  return <Importer savedCount={count} reservedIds={questions.map(({ id }) => id)} />;
}
