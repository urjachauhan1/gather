"use client";

import Link from "next/link";
import { useActionState, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { logIn, type LogInState } from "@/lib/actions/auth";
import { FormAlert } from "./form-alert";
import { PasswordInput } from "./password-input";
import { SubmitButton } from "./submit-button";
import { useFocusFirstError } from "./use-focus-first-error";

export type AuthNotice = { tone: "error" | "info" | "success"; message: string };

const initialState: LogInState = { status: "idle" };

export function LoginForm({ next, notice }: { next: string; notice?: AuthNotice }) {
  const [state, formAction] = useActionState(logIn, initialState);
  // Controlled, so the email survives a failed attempt (React resets
  // uncontrolled fields after a form action). The password is cleared on purpose.
  const [email, setEmail] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);
  useFocusFirstError(state, formRef, alertRef);

  const errors = state.status === "error" ? state.fieldErrors : undefined;

  return (
    <form ref={formRef} action={formAction} noValidate className="flex flex-col gap-5">
      {state.status === "error" && state.message ? (
        <FormAlert ref={alertRef} tone="error">
          {state.message}
        </FormAlert>
      ) : (
        notice && <FormAlert tone={notice.tone}>{notice.message}</FormAlert>
      )}

      <input type="hidden" name="next" value={next} />
      <Input
        id="login-email"
        name="email"
        type="email"
        label="Email"
        autoComplete="email"
        inputMode="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        error={errors?.email}
      />
      <PasswordInput
        id="login-password"
        name="password"
        label="Password"
        autoComplete="current-password"
        required
        error={errors?.password}
      />

      <SubmitButton pendingLabel="Logging in…">Log in</SubmitButton>

      <p className="text-center text-small text-ink-600">
        New to Gather?{" "}
        <Link
          href={next === "/dashboard" ? "/signup" : `/signup?next=${encodeURIComponent(next)}`}
          className="font-semibold text-coral-600 underline underline-offset-4 hover:text-coral-700"
        >
          Create an account
        </Link>
      </p>
    </form>
  );
}
