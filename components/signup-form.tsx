"use client";

import { startTransition, useActionState } from "react";
import { cn } from "cn";

import { signup } from "@/app/actions";
import {
  authCardClass,
  authInputClass,
  authPrimaryButtonClass,
  authSwitchClass,
} from "@/components/auth-form-styles";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function SignupForm({
  className,
  onSignInClick,
  ...props
}: React.ComponentProps<"form"> & { onSignInClick?: () => void }) {
  const [state, formAction, pending] = useActionState(signup, null);

  // Submitted by hand rather than with <form action>, which would clear every
  // field when the action returns an error.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  return (
    <form
      className={cn(authCardClass, className)}
      {...props}
      onSubmit={handleSubmit}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold text-[#302619]">
            Create an account
          </h1>
          <p className="text-sm text-balance text-muted-foreground">
            Enter your information below to create your account
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="name">Full Name</FieldLabel>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            type="text"
            placeholder="John Doe"
            required
            className={authInputClass}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            name="email"
            autoComplete="email"
            type="email"
            placeholder="m@example.com"
            required
            className={authInputClass}
          />
          <FieldDescription>
            We&apos;ll use this to contact you. We will not share your email
            with anyone else.
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            id="password"
            name="password"
            autoComplete="new-password"
            minLength={8}
            type="password"
            required
            className={authInputClass}
          />
          <FieldDescription>
            Must be at least 8 characters long.
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="confirm-password">Confirm Password</FieldLabel>
          <Input
            id="confirm-password"
            name="confirm-password"
            autoComplete="new-password"
            type="password"
            required
            className={authInputClass}
          />
          <FieldDescription>Please confirm your password.</FieldDescription>
        </Field>
        <Field>
          {state?.error && (
            <p role="alert" className="text-sm font-semibold text-[#7A1F12]">
              {state.error}
            </p>
          )}
          <Button
            type="submit"
            disabled={pending}
            className={authPrimaryButtonClass}
          >
            {pending ? "Creating account..." : "Create Account"}
          </Button>

          <FieldDescription className="text-center">
            Already have an account?{" "}
            <button
              type="button"
              onClick={onSignInClick}
              className={authSwitchClass}
            >
              Sign in
            </button>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
