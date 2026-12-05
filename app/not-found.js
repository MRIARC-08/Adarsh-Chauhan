import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-500">404</p>
      <h1 className="mt-4 font-serif text-6xl">This page is not here.</h1>
      <Link href="/" className="mt-8 rounded-full bg-white px-6 py-3 text-sm font-medium text-black">Back home</Link>
    </main>
  );
}
