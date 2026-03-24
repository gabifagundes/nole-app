"use client";

import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { authClient } from "./auth-client";

export function useSession() {
  const [session, setSession] = useState<Session | null>(null);
  const [isPending, setIsPending] = useState(true);

  useEffect(() => {
    authClient.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setIsPending(false);
    });

    const {
      data: { subscription },
    } = authClient.auth.onAuthStateChange((_, s) => {
      setSession(s);
    });

    return () => subscription.unsubscribe();
  }, []);

  return { data: session, isPending };
}
