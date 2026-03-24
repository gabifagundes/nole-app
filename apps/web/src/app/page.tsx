"use client";
import LoginForm from "@/components/login-form";
import { useSession } from "@/lib/use-session";
import { redirect } from "next/navigation";

export default function Home() {
  const { data: session } = useSession();

  if (session?.user) {
    return redirect("/dashboard");
  }

  return <LoginForm />;
}
