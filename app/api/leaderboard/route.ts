import { errorResponse, json, limit, RequestError } from "@/lib/http";
import { getAccount } from "@/lib/supabase/server";

export async function GET() {
  try {
    const { client, user } = await getAccount();
    if (!client || !user) throw new RequestError("Sign in to see the leaderboard.", 401);
    limit(`leaderboard:${user.id}`, 12);
    let { data, error } = await client.rpc("berry_weekly_top_solvers_v2");
    if (error?.code === "PGRST202") ({ data, error } = await client.rpc("berry_weekly_top_solvers"));
    if (error) throw new RequestError("The leaderboard is temporarily unavailable.", 503);
    return json({ solvers: data ?? [] });
  } catch (error) { return errorResponse(error); }
}
