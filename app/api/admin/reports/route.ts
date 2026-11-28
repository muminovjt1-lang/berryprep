import { uuid } from "@/lib/admin-types";
import { errorResponse, json, readJson, RequestError } from "@/lib/http";
import { adminError, requireApiAdmin } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  try {
    const { client } = await requireApiAdmin();
    const { id } = await readJson(request, 1024);
    if (typeof id !== "string" || !uuid.test(id)) throw new RequestError("Not found.", 404);
    const { data, error } = await client.rpc("berry_resolve_feedback", { report: id });
    if (error) throw adminError(error);
    if (!data) throw new RequestError("Not found.", 404);
    return json({ resolved: true });
  } catch (error) { return errorResponse(error); }
}
