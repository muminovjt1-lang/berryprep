import { NextResponse } from "next/server";
import { origin } from "@/lib/http";
import { supabaseServer } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token_hash");
  const client = await supabaseServer();
  let signedIn = false;
  if (client && token && token.length <= 256) {
    const { error } = await client.auth.verifyOtp({ type: "email", token_hash: token });
    signedIn = !error;
  }
  const response = NextResponse.redirect(new URL(signedIn ? "/dashboard" : "/login?confirmation=failed", origin(request)));
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}
