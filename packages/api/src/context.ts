import type { Context as HonoContext } from "hono";
import { supabaseAdmin } from "@nole-app/auth";

export type CreateContextOptions = {
  context: HonoContext;
};

export async function createContext({ context }: CreateContextOptions) {
  const authHeader = context.req.header("Authorization");
  const token = authHeader?.replace("Bearer ", "");

  let user = null;
  if (token) {
    const { data } = await supabaseAdmin.auth.getUser(token);
    user = data.user;
  }

  return {
    session: user ? { user } : null,
  };
}

export type Context = Awaited<ReturnType<typeof createContext>>;
