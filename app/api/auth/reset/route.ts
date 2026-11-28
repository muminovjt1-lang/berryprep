import { createClient } from "@supabase/supabase-js";
import { errorResponse, json, limit, readJson, RequestError, requester } from "@/lib/http";
import { supabaseConfig } from "@/lib/supabase/config";

export async function POST(request: Request) {
  try {
    if (!supabaseConfig) throw new RequestError("Password reset is unavailable.", 503);
    limit(`auth-reset:${requester(request)}`, 12);
    const { accessToken, refreshToken, password } = await readJson(request, 12000);
    if (typeof accessToken !== "string" || accessToken.length > 8192 || typeof refreshToken !== "string" ||
        refreshToken.length > 256 || typeof password !== "string" || password.length < 12 || password.length > 128) {
      throw new RequestError("Use a valid reset link and a password with at least 12 characters.");
    }
    const auth = createClient(supabaseConfig.url, supabaseConfig.key, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    }).auth;
    const { data, error } = await auth.setSession({ access_token: accessToken, refresh_token: refreshToken });
    if (error || !data.session || !data.user) throw new RequestError("This reset link has expired. Ask for a new link.", 401);
    const changed = await auth.updateUser({ password });
    if (changed.error) throw new RequestError("The password could not be changed. Choose a different password and try again.", 400);
    await auth.signOut({ scope: "global" });
    return json({ changed: true });
  } catch (error) { return errorResponse(error); }
}
