"use client";

import Link from "next/link";
import { useActionState, useRef, useState } from "react";
import { PlusBurst } from "@/components/shapes/shapes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { signUp, type SignUpState } from "@/lib/actions/auth";
import { FormAlert } from "./form-alert";
import { PasswordInput } from "./password-input";
import { SubmitButton } from "./submit-button";
import { useFocusFirstError } from "./use-focus-first-error";

const initialState: SignUpState = { status: "idle" };

export function SignupForm({ next }: { next: string }) {
  const [state, formAction] = useActionState(signUp, initialState);
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  // Lets "Use a different email" go back to the form after a successful submit.
  const [dismissed, setDismissed] = useState<SignUpState | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);
  useFocusFirstError(state, formRef, alertRef);

  if (state.status === "check-email" && state !== dismissed) {
    return <CheckEmail email={state.email} onStartOver={() => setDismissed(state)} />;
  }

  const errors = state.status === "error" ? state.fieldErrors : undefined;
  const loginHref = next === "/dashboard" ? "/login" : `/login?next=${encodeURIComponent(next)}`;

  return (
    <form ref={formRef} action={formAction} noValidate className="flex flex-col gap-5">
      {state.status === "error" && state.message && (
        <FormAlert ref={alertRef} tone="error">
          {state.message}
        </FormAlert>
      )}

      <input type="hidden" name="next" value={next} />
      <Input
        id="signup-name"
        name="displayName"
        label="What do your friends call you?"
        autoComplete="nickname"
        required
        maxLength={40}
        value={displayName}
        onChange={(event) => setDisplayName(event.target.value)}
        error={errors?.displayName}
      />
      <Input
        id="signup-email"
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
        id="signup-password"
        name="password"
        label="Password"
        autoComplete="new-password"
        required
        hint="At least 8 characters. A short phrase works well."
        error={errors?.password}
      />

      <SubmitButton pendingLabel="Creating your account…">Create account</SubmitButton>

      <p className="text-center text-small text-ink-600">
        Already have an account?{" "}
        <Link
          href={loginHref}
          className="font-semibold text-coral-600 underline underline-offset-4 hover:text-coral-700"
        >
          Log in
        </Link>
      </p>
    </form>
  );
}

function CheckEmail({ email, onStartOver }: { email: string; onStartOver: () => void }) {
  return (
    <div className="flex flex-col items-start gap-4" role="status">
      <PlusBurst className="size-14 -rotate-6" />
      <h2 className="font-display text-h1">Check your inbox.</h2>
      <p className="text-ink-600">
        We’ve sent a confirmation link to{" "}
        <strong className="font-semibold text-ink-900 [overflow-wrap:anywhere]">{email}</strong>.
        Open it to finish signing up — you’ll land right on your dashboard.
      </p>
      <p className="text-small text-ink-600">
        Nothing yet? Check your spam folder or give it a minute. Already signed up with this email?{" "}
        <Link
          href="/login"
          className="font-semibold text-coral-600 underline underline-offset-4 hover:text-coral-700"
        >
          Log in instead
        </Link>
        .
      </p>
      <Button variant="soft" size="sm" onClick={onStartOver}>
        Use a different email
      </Button>
    </div>
  );
}
