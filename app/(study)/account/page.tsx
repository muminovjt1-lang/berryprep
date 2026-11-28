import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAccount } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Account" };

export default async function AccountPage() {
  const { user } = await getAccount();
  if (!user) redirect("/login?next=%2Faccount");
  return null;
}
