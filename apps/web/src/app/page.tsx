"use client";
import LoginForm from "@/components/login-form";
import { useSession } from "@/lib/use-session";

export default function Home() {
  const { data: session } = useSession();

  if (session?.user) {
    return <div>dashboard</div>;
  }

  return <LoginForm />;
}
