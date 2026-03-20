"use client";
import LoginForm from "@/components/login-form";
import { authClient } from "@/lib/auth-client";
import { protectedRoutes } from "@/utils/routes";
import { redirect, usePathname } from "next/navigation";

export default function Home() {
  const { data: session } = authClient.useSession();

  if (session?.user) {
    return redirect("/expenses-config");
  }

  return <LoginForm />;
}
