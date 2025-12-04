"use client";

import SignInForm from "@/components/sign-in-form";
import SignUpForm from "@/components/sign-up-form";
import { useState } from "react";

export default function LoginPage() {
  const [showSignUp, setShowSignUp] = useState(false);

  return showSignUp ? (
    <SignUpForm onSwitchToSignIn={() => setShowSignUp(false)} />
  ) : (
    <SignInForm onSwitchToSignUp={() => setShowSignUp(true)} />
  );
}
