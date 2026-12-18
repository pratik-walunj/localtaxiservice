"use client";

import { useActionState, useRef, useState, useTransition } from "react";
import { ImageUp, LoaderCircle, Save, Trash } from "lucide-react";
import { deleteResource, saveResource, type SaveState } from "@/app/actions/admin";
import type { FieldDef } from "@/lib/admin/resources";
import { btn, input, label as labelCls, Notice } from "@/components/admin/ui";
import { cn } from "@/lib/utils";

type Option = { value: string; label: string };

function ImageField({ f, value, invalid }: { f: FieldDef; value: string; invalid: boolean }) {
  const [url, setUrl] = useState(value);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const upload = async (file: File) => {
    setBusy(true);
    setErr(null);
    const body = new FormData();
    body.append("file", file);
    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error || "Upload failed");
      setUrl(data.url);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex gap-3">
      <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-line bg-sand">
        {/* eslint-disable-next-line @next/next/no-img-element -- admin preview of arbitrary URLs */}
        {url ? <img src={url} alt="" className="size-full object-cover" /> : <ImageUp className="size-6 text-grey" aria-hidden />}
      </div>
      <div className="flex-1 space-y-2">
        <input id={f.name} name={f.name} value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://… or upload" aria-invalid={invalid || undefined} className={input} />
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => fileRef.current?.click()} disabled={busy} className={cn(btn.outline, "h-8 px-3 text-xs")}>
            {busy ? <LoaderCircle className="size-3.5 animate-spin" /> : <ImageUp className="size-3.5" />} Upload image
          </button>
          {url && <button type="button" onClick={() => setUrl("")} className="text-xs text-grey hover:text-rose-600">Remove</button>}
          <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="hidden" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
        </div>
        {err && <p className="text-xs text-rose-600">{err}</p>}
      </div>
    </div>
  );
}

function Field({ f, value, error, options }: { f: FieldDef; value: string | boolean; error?: string; options: Option[] }) {
  const common = { id: f.name, name: f.name, "aria-invalid": !!error || undefined, "aria-describedby": f.help || error ? `${f.name}-help` : undefined };
  if (f.type === "boolean") {
    return (
      <label className="flex items-center gap-2.5 rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-forest">
        <input type="checkbox" name={f.name} defaultChecked={Boolean(value)} className="size-4 accent-[#123B35]" />
        {f.label}
      </label>
    );
  }
  let control: React.ReactNode;
  switch (f.type) {
    case "textarea":
    case "list":
      control = <textarea {...common} rows={f.rows ?? (f.type === "list" ? 4 : 3)} defaultValue={String(value)} className={cn(input, "h-auto py-2 leading-relaxed")} />;
      break;
    case "select":
    case "relation":
      control = (
        <select {...common} defaultValue={String(value)} className={input}>
          <option value="">{f.required ? "Select…" : "— None —"}</option>
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      );
      break;
    case "image":
      control = <ImageField f={f} value={String(value)} invalid={!!error} />;
      break;
    default:
      control = (
        <input
          {...common}
          type={f.type === "int" || f.type === "float" ? "number" : f.type === "url" ? "url" : "text"}
          step={f.type === "float" ? "any" : undefined}
          inputMode={f.type === "decimal" ? "decimal" : undefined}
          defaultValue={String(value)}
          className={input}
        />
      );
  }
  return (
    <div className={cn(f.full && "sm:col-span-2")}>
      <label htmlFor={f.name} className={labelCls}>{f.label}{f.required && " *"}</label>
      {control}
      {(error || f.help) && <p id={`${f.name}-help`} className={cn("mt-1 text-xs", error ? "font-medium text-rose-600" : "text-grey")}>{error || f.help}</p>}
    </div>
  );
}

export function ResourceForm({
  resourceKey,
  id,
  fields,
  values,
  relationOptions,
  canDelete,
}: {
  resourceKey: string;
  id: string | null;
  fields: FieldDef[];
  values: Record<string, string | boolean>;
  relationOptions: Record<string, Option[]>;
  canDelete: boolean;
}) {
  const [state, action, pending] = useActionState<SaveState, FormData>(saveResource.bind(null, resourceKey, id), undefined);
  const [confirming, setConfirming] = useState(false);
  const [delState, setDelState] = useState<SaveState>();
  const [deleting, startDelete] = useTransition();
  const [, startSave] = useTransition();

  const groups = new Map<string, FieldDef[]>();
  for (const f of fields) {
    const g = f.group ?? "Details";
    groups.set(g, [...(groups.get(g) ?? []), f]);
  }

  return (
    <form
      // Submit via a transition rather than the action prop so React does not reset the
      // fields (selects would snap back to their initial defaultValue after a save).
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startSave(() => action(data));
      }}
      className="space-y-5"
    >
      {state?.ok && <Notice>{state.ok}</Notice>}
      {(state?.error || delState?.error) && <Notice tone="error">{state?.error || delState?.error}</Notice>}
      {[...groups.entries()].map(([g, list]) => (
        <section key={g} className="rounded-2xl border border-line bg-white p-5">
          <h2 className="mb-4 font-heading text-[15px] font-semibold text-forest">{g}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {list.map((f) => (
              <Field
                key={f.name}
                f={f}
                value={values[f.name] ?? ""}
                error={state?.fieldErrors?.[f.name]}
                options={f.type === "relation" ? relationOptions[f.relation!] ?? [] : (f.options as Option[] | undefined) ?? []}
              />
            ))}
          </div>
        </section>
      ))}
      <div className="sticky bottom-0 -mx-1 flex items-center justify-between gap-3 rounded-2xl border border-line bg-white/95 p-3 backdrop-blur">
        <button disabled={pending} className={btn.primary}>
          {pending ? <LoaderCircle className="size-4 animate-spin" /> : <Save className="size-4" />} Save
        </button>
        {canDelete && id && (
          confirming ? (
            <span className="flex items-center gap-2 text-sm">
              <span className="text-rose-700">Delete permanently?</span>
              <button
                type="button"
                disabled={deleting}
                onClick={() => startDelete(async () => setDelState(await deleteResource(resourceKey, id)))}
                className={btn.danger}
              >
                {deleting ? <LoaderCircle className="size-4 animate-spin" /> : <Trash className="size-4" />} Yes, delete
              </button>
              <button type="button" onClick={() => setConfirming(false)} className={btn.outline}>Cancel</button>
            </span>
          ) : (
            <button type="button" onClick={() => setConfirming(true)} className={btn.danger}><Trash className="size-4" /> Delete</button>
          )
        )}
      </div>
    </form>
  );
}
