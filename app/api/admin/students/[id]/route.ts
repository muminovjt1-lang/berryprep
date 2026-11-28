import { createClient } from "@supabase/supabase-js";
import { uuid } from "@/lib/admin-types";
import { errorResponse, json, limit, origin, readJson, RequestError } from "@/lib/http";
import { requireApiAdmin, adminError } from "@/lib/supabase/admin";
import { supabaseConfig } from "@/lib/supabase/config";

type Context = { params: Promise<{ id: string }> };

export async function GET(request: Request, context: Context) {
  try {
    const { client, user } = await requireApiAdmin();
    const { id } = await context.params;
    if (!uuid.test(id)) throw new RequestError("Not found.", 404);
    const query = new URL(request.url).searchParams;
    const filter = query.get("filter");
    const outcome = filter === "correct" || filter === "wrong" ? filter : "all";
    const parsed = Number(query.get("page") ?? 1);
    const page = Number.isSafeInteger(parsed) && parsed > 0 ? Math.min(parsed, 1000000) : 1;
    const { data, error } = await client.rpc("berry_student_inspector", { target: id, outcome, page_number: page });
    if (error) throw adminError(error);
    if (!data) throw new RequestError("Not found.", 404);
    return json({ detail: data, canManageRole: user.id !== id });
  } catch (error) { return errorResponse(error); }
}

export async function POST(request: Request, context: Context) {
  try {
    const { client, user } = await requireApiAdmin();
    const { id } = await context.params;
    if (!uuid.test(id)) throw new RequestError("Not found.", 404);
    const { action, role } = await readJson(request, 1024);
    if (action === "role" && (role === "student" || role === "admin")) {
      if (user.id === id) throw new RequestError("You cannot change your own role.", 409);
      limit(`admin-role:${user.id}`, 12);
      const { data, error } = await client.rpc("berry_change_role", { target: id, new_role: role });
      if (error) throw adminError(error);
      return json({ role: data });
    }
    if (action !== "reset" || !supabaseConfig) throw new RequestError("Invalid action.");
    limit(`admin-reset:${user.id}`, 5);
    limit(`admin-reset-target:${id}`, 1);
    const { data, error: profileError } = await client.from("profiles").select("email").eq("id", id).maybeSingle();
    if (profileError || !data?.email) throw new RequestError("Account email unavailable.", 404);
    // The recipient opens the link in their own browser, away from the requesting admin's session.
    const mail = createClient(supabaseConfig.url, supabaseConfig.key, {
      auth: { flowType: "implicit", persistSession: false, autoRefreshToken: false },
    });
    const { error } = await mail.auth.resetPasswordForEmail(data.email, { redirectTo: new URL("/auth/reset", origin(request)).href });
    if (error) throw new RequestError(error.status === 429 ? "Supabase is limiting reset emails. Try again later." : "The reset email could not be requested.", error.status === 429 ? 429 : 502);
    return json({ sent: true });
  } catch (error) { return errorResponse(error); }
}
