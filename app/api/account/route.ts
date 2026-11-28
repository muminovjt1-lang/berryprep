import { isStudyGoal } from "@/lib/goals";
import { createClient } from "@supabase/supabase-js";
import { errorResponse, json, limit, origin, readJson, RequestError, requester } from "@/lib/http";
import { supabaseConfig } from "@/lib/supabase/config";
import { getAccount } from "@/lib/supabase/server";

function validPassword(value: unknown): value is string {
  return typeof value === "string" && value.length >= 1 && value.length <= 128;
}

export async function POST(request: Request) {
  try {
    if (!supabaseConfig) throw new RequestError("Account settings are temporarily unavailable.", 503);
    const body = await readJson(request, 4096);
    limit(`account:ip:${requester(request)}`, 30);
    const { client, user } = await getAccount();
    if (!client || !user) throw new RequestError("Sign in again to manage your account.", 401);

    if (body.action === "goal") {
      limit(`account:goal:${user.id}`, 10);
      const goal = body.goal;
      if (!isStudyGoal(goal)) throw new RequestError("Choose a score from 600 to 800 and a valid exam date.");
      const { data, error } = await client.from("profiles").update({ target_score: goal.targetScore, exam_date: goal.examDate })
        .eq("id", user.id).select("target_score,exam_date").maybeSingle();
      if (error || !data) throw new RequestError("The goal could not be synced. Try again later.", 503);
      return json({ goal: { targetScore: data.target_score, examDate: data.exam_date } });
    }

    if (body.action === "name") {
      limit(`account:name:${user.id}`, 10);
      const name = typeof body.name === "string" ? body.name.trim() : "";
      if (!name || name.length > 120 || /[\u0000-\u001f\u007f]/.test(name)) {
        throw new RequestError("Enter a name of up to 120 characters.");
      }
      const { error } = await client.auth.updateUser({ data: { full_name: name } });
      if (error) throw new RequestError("Your name could not be saved. Try again.", 503);
      const { data } = await client.from("profiles").select("full_name").eq("id", user.id).maybeSingle();
      if (data?.full_name !== name) throw new RequestError("Profile storage is still being set up. Try again after the database update.", 503);
      return json({ name });
    }

    if (!user.email) throw new RequestError("This account has no email address.");
    const auth = createClient(supabaseConfig.url, supabaseConfig.key, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    }).auth;
    if (body.action === "reset") {
      limit(`account:reset:${user.id}`, 2);
      const { error } = await auth.resetPasswordForEmail(user.email, { redirectTo: new URL("/auth/reset", origin(request)).href });
      if (error) throw new RequestError("A reset email could not be sent. Try again later.", error.status === 429 ? 429 : 503);
      return json({ sent: true });
    }

    if (body.action !== "password") throw new RequestError("Unknown account action.");
    const { current, password, confirmation } = body;
    if (!validPassword(current) || !validPassword(password) || password.length < 8 || !/\p{L}/u.test(password) || !/[0-9]/.test(password)) {
      throw new RequestError("Enter your current password and a new password with at least 8 characters, a letter, and a number.");
    }
    if (password !== confirmation) throw new RequestError("The new passwords do not match.");
    if (password === current) throw new RequestError("Choose a password different from your current password.");
    limit(`account:password:${user.id}`, 5);
    const verified = await auth.signInWithPassword({ email: user.email, password: current });
    if (verified.error?.status === 429) throw new RequestError("Too many attempts. Try again in a minute.", 429, 60);
    if (verified.error || verified.data.user?.id !== user.id || !verified.data.session) {
      throw new RequestError("The current password could not be verified.", 401);
    }

    const changed = await auth.updateUser({ password, current_password: current });
    if (changed.error) {
      const weak = changed.error.code === "weak_password";
      throw new RequestError(weak ? "Choose a stronger password that meets this account’s password policy." : "Your password could not be changed. Please try again.", weak ? 400 : 503);
    }
    const { access_token, refresh_token } = verified.data.session;
    const session = await client.auth.setSession({ access_token, refresh_token });
    return json({ changed: true, signInAgain: !!session.error });
  } catch (error) {
    return errorResponse(error);
  }
}
