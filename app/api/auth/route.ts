import { createHash } from "node:crypto";
import { errorResponse, json, limit, origin, readJson, RequestError, requester, safeNext } from "@/lib/http";
import { supabaseServer } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const client = await supabaseServer();
    if (!client) throw new RequestError("Sign-in is unavailable until Supabase is configured.", 503);
    limit(`auth:ip:${requester(request)}`, 25);
    const body = await readJson(request, 4096);
    const { action, password, name } = body;
    if (action === "logout") {
      const { error } = await client.auth.signOut({ scope: "local" });
      if (error && error.name !== "AuthSessionMissingError") throw new RequestError("Could not sign out. Please try again.", 503);
      return json({ redirect: "/" });
    }

    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    if ((action !== "login" && action !== "register") || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      typeof password !== "string" || password.length < 1 || password.length > 128) {
      throw new RequestError("Enter a valid email address and password.");
    }
    limit(`auth:${action}:email:${createHash("sha256").update(email).digest("hex")}`, 6);

    const next = safeNext(body.next);
    if (action === "login") {
      const { error } = await client.auth.signInWithPassword({ email, password });
      if (error?.status === 429 || error?.code === "over_request_rate_limit") {
        throw new RequestError("Sign-in is temporarily limited. You can practice as a guest while you wait.", 429, 60);
      }
      if (error?.code === "email_not_confirmed") throw new RequestError("Open the confirmation link in your email before signing in. You can practice as a guest in the meantime.", 403);
      if (error) throw new RequestError("Could not sign in. Check your email, password, and email confirmation.", 401);
      return json({ redirect: next });
    }

    const fullName = typeof name === "string" ? name.trim() : "";
    if (!fullName || fullName.length > 120 || /[\u0000-\u001f\u007f]/.test(fullName)) throw new RequestError("Enter a name of up to 120 characters.");
    if (password.length < 12) throw new RequestError("Use a password with at least 12 characters.");
    const callback = new URL("/auth/callback", origin(request));
    const { data, error } = await client.auth.signUp({
      email, password, options: { data: { full_name: fullName }, emailRedirectTo: callback.toString() },
    });
    if (error?.code === "over_email_send_rate_limit") {
      throw new RequestError("BerryPrep has reached its signup email limit. Try again later, sign in to an existing account, or start as a guest now.", 429);
    }
    if (error?.status === 429 || error?.code === "over_request_rate_limit") {
      throw new RequestError("Account creation is temporarily limited. You can start practicing as a guest now.", 429, 60);
    }
    if (error && !["user_already_exists", "email_exists"].includes(error.code ?? "")) {
      throw new RequestError(error.code === "weak_password" ? "Choose a stronger password." : "Could not register. Please check your details and try again.");
    }
    return data.session ? json({ redirect: next }) : json({
      message: "If this email can be registered, a confirmation link will arrive shortly. Open it to finish signing up.",
    });
  } catch (error) { return errorResponse(error); }
}
