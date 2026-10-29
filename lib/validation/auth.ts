import { z } from "zod";

// One set of rules for the sign-up and login forms, used by the Server
// Actions (authoritative) — and safe to import in tests or the browser.

const email = z
  .string()
  .trim()
  .min(1, "Enter your email address.")
  .max(254, "That email address is too long.")
  .pipe(z.email("That doesn’t look like an email address."));

export const signUpSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(1, "Tell us what your friends call you.")
    .max(40, "Keep it under 40 characters."),
  email,
  password: z
    .string()
    .min(8, "Use at least 8 characters.")
    // bcrypt, which Supabase uses for passwords, only reads the first 72 bytes.
    .max(72, "Keep it under 72 characters."),
});

export const logInSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password."),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
export type LogInInput = z.infer<typeof logInSchema>;

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

/** The first error message for each field, ready to show next to it. */
export function firstFieldErrors<T>(error: z.ZodError<T>): FieldErrors<T> {
  const fieldErrors = z.flattenError(error).fieldErrors as Record<string, string[] | undefined>;
  const result: Record<string, string> = {};
  for (const [field, messages] of Object.entries(fieldErrors)) {
    if (messages?.[0]) result[field] = messages[0];
  }
  return result as FieldErrors<T>;
}
