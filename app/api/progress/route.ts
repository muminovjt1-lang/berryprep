import { errorResponse, json, limit, readJson, RequestError } from "@/lib/http";
import { validProgress } from "@/lib/progress-sync";
import { supabaseServer } from "@/lib/supabase/server";

async function account() {
  const client = await supabaseServer();
  const auth = client ? await client.auth.getUser() : null;
  const user = auth?.data.user;
  if (!client || !user) throw new RequestError("Sign in to sync progress.", 401);
  return { client, user };
}

export async function GET() {
  try {
    const { client, user } = await account();
    const { data, error } = await client.from("study_progress").select("revision,payload").eq("user_id", user.id).maybeSingle();
    if (error) throw new RequestError("Progress sync is unavailable.", 503);
    return json(data ? { revision: data.revision, progress: validProgress(data.payload) ? data.payload : null } : { revision: 0, progress: null });
  } catch (error) { return errorResponse(error); }
}

export async function POST(request: Request) {
  try {
    const { client, user } = await account();
    limit(`progress:${user.id}`, 45);
    const { revision, progress } = await readJson(request, 3_130_000);
    if (typeof revision !== "number" || !Number.isSafeInteger(revision) || revision < 0 || revision >= 2147483647 || !validProgress(progress)) {
      throw new RequestError("Invalid study progress.");
    }
    const table = client.from("study_progress");
    const result = revision === 0
      ? await table.insert({ user_id: user.id, revision: 1, payload: progress }).select("revision").maybeSingle()
      : await table.update({ revision: revision + 1, payload: progress }).eq("user_id", user.id).eq("revision", revision).select("revision").maybeSingle();
    if (result.error?.code === "23505" || (!result.data && !result.error)) throw new RequestError("A newer progress version is available.", 409);
    if (result.error) throw new RequestError("Progress sync is unavailable.", 503);
    return json({ revision: result.data?.revision });
  } catch (error) { return errorResponse(error); }
}
