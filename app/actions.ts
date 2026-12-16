"use server";

import { redirect } from "next/navigation";

import { Prisma } from "@/app/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export type SignupState = { error: string } | null;

export async function signup(
  _previousState: SignupState,
  formData: FormData,
): Promise<SignupState> {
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
        // TODO: hash this before any real user signs up. It is plain text for now.
        passwordHash: password,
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
    // Log only the code: Prisma's messages can include the submitted values.
    console.error(
      "Signup failed:",
      error instanceof Prisma.PrismaClientKnownRequestError
        ? error.code
        : error instanceof Error
          ? error.name
          : "unknown error",
    );
    return { error: "Something went wrong. Please try again." };
  }

  // Outside the try block because redirect() works by throwing.
  redirect("/calculator");
}
