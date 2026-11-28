import { redirect } from "next/navigation";
import { domains } from "@/lib/question-types";

export default async function PracticePage({ searchParams }: { searchParams: Promise<{ mode?: string; domain?: string }> }) {
  const params = await searchParams;
  if (params.mode === "mock") redirect("/full-tests");
  const domain = domains.find((item) => item === params.domain);
  redirect(domain ? `/question-bank?domain=${encodeURIComponent(domain)}` : "/question-bank");
}
