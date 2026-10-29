"use client";

import { useState, type ComponentProps } from "react";
import { Input } from "@/components/ui/input";

type PasswordInputProps = Omit<ComponentProps<typeof Input>, "type" | "aside">;

/** A password field with a "Show password" toggle next to its label. */
export function PasswordInput({ id, ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <Input
      id={id}
      type={visible ? "text" : "password"}
      // Browsers and password managers shouldn't autocorrect or capitalize passwords.
      autoCapitalize="none"
      autoCorrect="off"
      spellCheck={false}
      aside={
        <button
          type="button"
          aria-controls={id}
          onClick={() => setVisible((value) => !value)}
          className="-my-2 inline-flex min-h-11 items-center rounded-full px-2 text-small font-semibold text-ink-600 underline-offset-4 hover:text-ink-900 hover:underline"
        >
          {visible ? "Hide password" : "Show password"}
        </button>
      }
      {...props}
    />
  );
}
