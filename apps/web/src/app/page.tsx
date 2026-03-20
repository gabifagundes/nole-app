"use client";
import LoginForm from "@/components/login-form";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";

export default function Home() {
  const { data: session } = authClient.useSession();

  if (session?.user) {
    return redirect("/dashboard");
  }

  return <LoginForm />;
}
