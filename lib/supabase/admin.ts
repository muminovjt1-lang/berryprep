import "server-only";

import { getAccount } from "./server";
import { RequestError } from "@/lib/http";

export async function requireApiAdmin() {
  const { client, user, role } = await getAccount();
  if (!client || !user || role !== "admin") throw new RequestError("Not found.", 404);
  return { client, user };
}

export function adminError(error: { code: string }) {
  if (error.code === "42501" || error.code === "PT404") return new RequestError("Not found.", 404);
  if (error.code === "PT409") return new RequestError("The role change is not allowed.", 409);
  return new RequestError("This action is unavailable. Check that the latest BerryPrep schema is installed.", 503);
}
