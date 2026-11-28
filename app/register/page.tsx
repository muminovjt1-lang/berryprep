import type { Metadata } from "next";
import { Header } from "@/components/site-chrome";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth-form";
import { safeNext } from "@/lib/http";
import { supabaseConfig } from "@/lib/supabase/config";
import { getAccount } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Register" };
export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safeNext((await searchParams).next);
  const { user } = await getAccount();
  if (user) redirect(next);
  return <><Header role={null} /><AuthForm register configured={!!supabaseConfig} next={next} /></>;
}
