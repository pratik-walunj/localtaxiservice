import Link from "next/link";

export default function RootNotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-forest px-6 text-center text-white">
      <div>
        <p className="font-heading text-7xl font-semibold text-saffron">404</p>
        <h1 className="mt-4 text-3xl font-semibold">Page not found</h1>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-saffron px-6 py-3 font-semibold text-forest">Back to home</Link>
      </div>
    </main>
  );
}
