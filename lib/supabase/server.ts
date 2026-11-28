import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { cache } from "react";
import { notFound } from "next/navigation";
import { authCookieOptions, supabaseConfig } from "./config";

export async function supabaseServer() {
  if (!supabaseConfig) return null;
  const jar = await cookies();
  return createServerClient(supabaseConfig.url, supabaseConfig.key, {
    cookieOptions: authCookieOptions,
    cookies: {
      getAll: () => jar.getAll(),
      setAll(updates) {
        try {
          for (const { name, value, options } of updates) jar.set(name, value, options);
        } catch {
          // Server Components have a read-only cookie store. Proxy handles refresh there.
        }
      },
    },
  });
}

export const getAccount = cache(async () => {
  const client = await supabaseServer();
  if (!client) return { client, user: null, role: null };
  const { data: { user } } = await client.auth.getUser();
  if (!user) return { client, user, role: null };
  const { data } = await client.from("profiles").select("role,full_name").eq("id", user.id).maybeSingle();
  return { client, user, name: typeof data?.full_name === "string" ? data.full_name : undefined, role: data?.role === "admin" ? "admin" as const : "student" as const };
});

export async function requireAdmin() {
  const { client, user, role } = await getAccount();
  if (!client || !user) notFound();
  if (role !== "admin") notFound();
  return client;
}
