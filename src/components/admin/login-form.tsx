"use client";

import { useActionState } from "react";
import { LoaderCircle } from "lucide-react";
import { loginAction } from "@/app/actions/auth";

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(loginAction, undefined);
  return (
    <form action={action} className="mt-6 space-y-4">
      <input type="hidden" name="next" value={next} />
      <div>
        <label htmlFor="email" className="field-label">Email</label>
        <input id="email" name="email" type="email" autoComplete="username" required className="field-input" />
      </div>
      <div>
        <label htmlFor="password" className="field-label">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className="field-input" />
      </div>
      {state?.error && <p role="alert" className="rounded-lg bg-rose-50 p-2.5 text-sm text-rose-700">{state.error}</p>}
      <button disabled={pending} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-forest font-semibold text-white hover:bg-forest-700 disabled:opacity-70">
        {pending && <LoaderCircle className="size-4 animate-spin" />} Sign in
      </button>
    </form>
  );
}
