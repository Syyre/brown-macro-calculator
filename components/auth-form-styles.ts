// Shared by the login and signup forms.

// Saffron card. The theme variables are redefined here so shadcn parts that use
// them (muted text, divider lines) match the card instead of showing grey.
export const authCardClass =
  "flex w-full max-w-sm flex-col gap-6 rounded-2xl bg-[#E5A65A] p-8 text-left text-[#302619] shadow-lg [--background:#E5A65A] [--border:rgb(48_38_25/0.25)] [--muted-foreground:rgb(48_38_25/0.75)] [--primary:#254F3D]";

// Cream fields with green text, matching the calculator page.
export const authInputClass =
  "h-10 rounded-lg border-0 bg-[#F8F5EF] px-3 text-base text-[#254F3D] shadow-sm placeholder:text-[#254F3D]/60 focus-visible:ring-3 focus-visible:ring-[#254F3D]/40";

export const authPrimaryButtonClass =
  "h-10 rounded-lg bg-[#254F3D] text-base text-[#F8F5EF] hover:bg-[#1D3F31]";

export const authSecondaryButtonClass =
  "h-10 rounded-lg border-0 bg-[#F8F5EF] text-base text-[#302619] hover:bg-[#E0DCD4] hover:text-[#302619]";

export const authSwitchClass =
  "cursor-pointer underline underline-offset-4 hover:text-primary";
