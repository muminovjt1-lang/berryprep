import { NextResponse } from "next/server";
import { origin } from "@/lib/http";
import { supabaseServer } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const code = new URL(request.url).searchParams.get("code");
  const client = await supabaseServer();
  let signedIn = false;
  if (client && code && code.length <= 256) {
    const { error } = await client.auth.exchangeCodeForSession(code);
    signedIn = !error;
  }
  const response = NextResponse.redirect(new URL(signedIn ? "/dashboard" : "/login?confirmation=failed", origin(request)));
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}
