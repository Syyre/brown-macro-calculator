"use client";

import { startTransition, useActionState } from "react";
import { cn } from "cn";

import { login } from "@/app/actions";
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

export function LoginForm({
  className,
  onSignUpClick,
  ...props
}: React.ComponentProps<"form"> & { onSignUpClick?: () => void }) {
  const [state, formAction, pending] = useActionState(login, null);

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
            Login to your account
          </h1>
          <p className="text-sm text-balance text-muted-foreground">
            Enter your email below to login to your account
          </p>
        </div>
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
        </Field>
        <Field>
          <div className="flex items-center">
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <a
              href="#"
              className="ml-auto text-sm underline-offset-4 hover:underline"
            >
              Forgot your password?
            </a>
          </div>
          <Input
            id="password"
            name="password"
            autoComplete="current-password"
            type="password"
            required
            className={authInputClass}
          />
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
            {pending ? "Logging in..." : "Login"}
          </Button>

          <FieldDescription className="text-center">
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={onSignUpClick}
              className={authSwitchClass}
            >
              Sign up
            </button>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
