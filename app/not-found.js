import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">404</p>
      <h1 className="mt-4 font-serif text-5xl text-white">This page is not here.</h1>
      <Link href="/" className="mt-8 rounded-full bg-white px-5 py-2.5 text-xs font-medium text-black">Back home</Link>
    </div>
  );
}
