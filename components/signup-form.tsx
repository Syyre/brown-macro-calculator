import { cn } from "cn";

import {
  authCardClass,
  authInputClass,
  authPrimaryButtonClass,
  authSecondaryButtonClass,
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
  return (
    <form className={cn(authCardClass, className)} {...props}>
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
            type="password"
            required
            className={authInputClass}
          />
          <FieldDescription>Please confirm your password.</FieldDescription>
        </Field>
        <Field>
          <Button type="submit" className={authPrimaryButtonClass}>
            Create Account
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
