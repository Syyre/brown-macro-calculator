"use client";

import { useState } from "react";

import { LoginForm } from "@/components/login-form";
import { SignupForm } from "@/components/signup-form";

export function AuthForm() {
  const [mode, setMode] = useState<"login" | "signup">("login");

  return mode === "login" ? (
    <LoginForm onSignUpClick={() => setMode("signup")} />
  ) : (
    <SignupForm onSignInClick={() => setMode("login")} />
  );
}
