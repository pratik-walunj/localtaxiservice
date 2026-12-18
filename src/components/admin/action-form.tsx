"use client";

import { useActionState, useTransition, type ReactNode } from "react";
import { LoaderCircle } from "lucide-react";
import { btn, Notice } from "@/components/admin/ui";
import { cn } from "@/lib/utils";

type State = { ok?: string; error?: string } | undefined;

/** Wraps server-rendered fields in a form bound to a server action with pending + result states. */
export function ActionForm({
  action,
  children,
  submitLabel = "Save",
  variant = "primary",
  className,
}: {
  action: (state: State, form: FormData) => Promise<State>;
  children: ReactNode;
  submitLabel?: string;
  variant?: "primary" | "gold";
  className?: string;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const [, startTransition] = useTransition();
  return (
    <form
      // onSubmit + transition instead of action={...}: keeps the submitted values in place
      // (React resets uncontrolled fields after an action, and selects revert to stale defaults).
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => formAction(data));
      }}
      className={cn("space-y-4", className)}
    >
      {state?.ok && <Notice>{state.ok}</Notice>}
      {state?.error && <Notice tone="error">{state.error}</Notice>}
      {children}
      <button disabled={pending} className={btn[variant]}>
        {pending && <LoaderCircle className="size-4 animate-spin" />} {submitLabel}
      </button>
    </form>
  );
}
