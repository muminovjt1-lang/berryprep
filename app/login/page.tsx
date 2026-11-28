import type { Metadata } from "next";
import { Header } from "@/components/site-chrome";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth-form";
import { safeNext } from "@/lib/http";
import { supabaseConfig } from "@/lib/supabase/config";
import { getAccount } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Sign In" };
export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; confirmation?: string }> }) {
  const params = await searchParams;
  const next = safeNext(params.next);
  const { user } = await getAccount();
  if (user) redirect(next);
  return <><Header role={null} /><AuthForm register={false} configured={!!supabaseConfig} next={next} failed={params.confirmation === "failed"} /></>;
}
