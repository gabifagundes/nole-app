import type { auth } from "@nole-app/auth";
import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";

export type BetterAuth = typeof auth;

export const authClient = createAuthClient({
  baseURL: `${process.env.NEXT_PUBLIC_SERVER_URL!}/api/auth`,
  plugins: [inferAdditionalFields<BetterAuth>()],
});
