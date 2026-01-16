import type { auth } from "@nole-app/auth";
import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";

export type BetterAuth = typeof auth;

export const authClient = createAuthClient({
  //NOTE: This url should be the same one where the next is deployed
  baseURL: `${process.env.NEXT_PUBLIC_AUTH_URL!}/api/auth/`,
  plugins: [inferAdditionalFields<BetterAuth>()],
});
