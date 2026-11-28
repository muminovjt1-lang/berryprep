import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { authCookieOptions, supabaseConfig } from "@/lib/supabase/config";

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  if (!supabaseConfig || !request.cookies.getAll().some(({ name }) => name.startsWith("sb-") && name.includes("-auth-token"))) return response;
  const client = createServerClient(supabaseConfig.url, supabaseConfig.key, {
    cookieOptions: authCookieOptions,
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(updates) {
        for (const { name, value } of updates) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of updates) response.cookies.set(name, value, options);
      },
    },
  });
  await client.auth.getClaims();
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  matcher: ["/login", "/register", "/account", "/admin/:path*", "/dashboard", "/question-bank", "/drops/:path*", "/bonus-sets/:path*", "/full-tests", "/my-mistakes", "/my-results"],
};
