import { describe, expect, it } from "vitest";
import { firstFieldErrors, logInSchema, signUpSchema } from "@/lib/validation/auth";

const valid = { displayName: "Maya", email: "maya@example.com", password: "correct horse" };

function errorsFor(input: Record<string, unknown>) {
  const result = signUpSchema.safeParse(input);
  return result.success ? {} : firstFieldErrors(result.error);
}

describe("signUpSchema", () => {
  it("accepts a valid sign-up and trims the name and email", () => {
    const result = signUpSchema.safeParse({
      ...valid,
      displayName: "  Maya  ",
      email: "  maya@example.com ",
    });
    expect(result.success).toBe(true);
    expect(result.data).toEqual({ ...valid });
  });

  it("requires a display name of 1–40 characters", () => {
    expect(errorsFor({ ...valid, displayName: "   " }).displayName).toMatch(
      /what your friends call you/,
    );
    expect(errorsFor({ ...valid, displayName: "x".repeat(41) }).displayName).toMatch(/under 40/);
    expect(errorsFor({ ...valid, displayName: "x".repeat(40) }).displayName).toBeUndefined();
  });

  it("requires a real-looking email", () => {
    expect(errorsFor({ ...valid, email: "" }).email).toBe("Enter your email address.");
    expect(errorsFor({ ...valid, email: "maya" }).email).toMatch(/doesn’t look like an email/);
    expect(errorsFor({ ...valid, email: "maya@" }).email).toMatch(/doesn’t look like an email/);
  });

  it("requires a password of 8–72 characters", () => {
    expect(errorsFor({ ...valid, password: "short" }).password).toBe("Use at least 8 characters.");
    expect(errorsFor({ ...valid, password: "x".repeat(73) }).password).toMatch(/under 72/);
    expect(errorsFor({ ...valid, password: "x".repeat(8) }).password).toBeUndefined();
  });

  it("reports one message per invalid field", () => {
    const errors = errorsFor({ displayName: "", email: "nope", password: "" });
    expect(Object.keys(errors).sort()).toEqual(["displayName", "email", "password"]);
    expect(Object.values(errors).every((message) => typeof message === "string")).toBe(true);
  });

  it("rejects missing fields instead of throwing", () => {
    expect(signUpSchema.safeParse({}).success).toBe(false);
  });
});

describe("logInSchema", () => {
  it("accepts any non-empty password (strength rules apply only at sign-up)", () => {
    expect(logInSchema.safeParse({ email: "maya@example.com", password: "x" }).success).toBe(true);
  });

  it("requires both fields", () => {
    const result = logInSchema.safeParse({ email: "", password: "" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(firstFieldErrors(result.error)).toEqual({
        email: "Enter your email address.",
        password: "Enter your password.",
      });
    }
  });
});
