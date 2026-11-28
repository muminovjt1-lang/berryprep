const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabaseConfig = url && key ? { url, key } : null;

export const authCookieOptions = {
  path: "/",
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
} as const;

export function hasSupabaseSessionCookie(cookie: string | null) {
  if (!supabaseConfig || !cookie) return false;
  const project = new URL(supabaseConfig.url).hostname.split(".")[0];
  const name = `sb-${project}-auth-token`;
  return cookie.split(";").some((part) => {
    const key = part.trimStart().split("=", 1)[0];
    return key === name || key.startsWith(`${name}.`);
  });
}
