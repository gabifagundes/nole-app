"use client";

import { authClient } from "@/lib/auth-client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function SessionWatcher({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, error } = authClient.useSession();

  useEffect(() => {
    const publicPaths = ["/", "/login"];
    const isPublicPath = publicPaths.includes(pathname);

    if ((error || !session) && !isPublicPath) {
      router.push("/login");
    }
  }, [session, error, router, pathname]);

  return <>{children}</>;
}
