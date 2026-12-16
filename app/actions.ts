"use server";

import { redirect } from "next/navigation";

import { Prisma } from "@/app/generated/prisma/client";
import { hashPassword, verifyPassword } from "@/lib/password";
import { prisma } from "@/lib/prisma";

export type AuthState = { error: string } | null;

// Logs only the code or name: Prisma's messages can include submitted values.
function logFailure(label: string, error: unknown) {
  console.error(
    label,
    error instanceof Prisma.PrismaClientKnownRequestError
      ? error.code
      : error instanceof Error
        ? error.name
        : "unknown error",
  );
}

export async function signup(
  _previousState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const fullName = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirm-password") ?? "");

  if (!fullName || !email.includes("@")) {
    return { error: "Please enter your name and a valid email." };
  }
  if (password.length < 8) {
    return { error: "Password must be at least 8 characters long." };
  }
  if (password !== confirmPassword) {
    return { error: "Passwords do not match." };
  }

  try {
    await prisma.user.create({
      data: {
        fullName,
        email,
        passwordHash: await hashPassword(password),
      },
    });
  } catch (error) {
    // P2002: unique constraint failed, i.e. the email is already taken.
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return { error: "An account with this email already exists." };
    }
    logFailure("Signup failed:", error);
    return { error: "Something went wrong. Please try again." };
  }

  // Outside the try block because redirect() works by throwing.
  redirect("/calculator");
}

export async function login(
  _previousState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Please enter your email and password." };
  }

  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!(await verifyPassword(password, user?.passwordHash))) {
      // Same message either way, so it doesn't reveal which emails exist.
      return { error: "Incorrect email or password." };
    }
  } catch (error) {
    logFailure("Login failed:", error);
    return { error: "Something went wrong. Please try again." };
  }

  // TODO: create a session here so the user stays logged in.
  redirect("/calculator");
}
