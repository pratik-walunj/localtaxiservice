import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LogoMark } from "@/components/site/logo";
import { LoginForm } from "@/components/admin/login-form";
import { getAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false, follow: false } };

export default async function LoginPage({ searchParams }: PageProps<"/admin/login">) {
  if (await getAdmin()) redirect("/admin");
  const { next } = await searchParams;
  return (
    <main className="bg-topo flex min-h-screen items-center justify-center bg-forest p-6">
      <div className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-[var(--shadow-widget)]">
        <LogoMark className="size-12" />
        <h1 className="mt-5 text-2xl font-semibold text-forest">Admin sign in</h1>
        <p className="mt-1 text-sm text-grey">Local Taxi Service dashboard</p>
        <LoginForm next={typeof next === "string" ? next : ""} />
      </div>
    </main>
  );
}
