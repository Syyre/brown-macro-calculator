import { cn } from "cn";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Link from "next/link";

// Cream fields with green text, matching the calculator page.
const inputClass =
  "h-10 rounded-lg border-0 bg-[#F8F5EF] px-3 text-base text-[#254F3D] shadow-sm placeholder:text-[#254F3D]/60 focus-visible:ring-3 focus-visible:ring-[#254F3D]/40";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  return (
    <form
      className={cn(
        // Saffron card. The theme variables are redefined here so shadcn parts
        // that use them (the separator's text patch, muted text, divider line)
        // match the card instead of showing white or grey.
        "flex w-full max-w-sm flex-col gap-6 rounded-2xl bg-[#E5A65A] p-8 text-left text-[#302619] shadow-lg",
        "[--background:#E5A65A] [--border:rgb(48_38_25/0.25)] [--muted-foreground:rgb(48_38_25/0.75)] [--primary:#254F3D]",
        className,
      )}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Login to your account</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Enter your email below to login to your account
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="m@example.com"
            required
            className={inputClass}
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
            type="password"
            required
            className={inputClass}
          />
        </Field>
        <Field>
          <Button
            type="submit"
            className="h-10 rounded-lg bg-[#254F3D] text-base text-[#F8F5EF] hover:bg-[#1D3F31]"
            render={<Link href="/calculator" />}
          >
            Login
          </Button>

          <FieldDescription className="text-center">
            Don&apos;t have an account?{" "}
            <a href="#" className="underline underline-offset-4">
              Sign up
            </a>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
