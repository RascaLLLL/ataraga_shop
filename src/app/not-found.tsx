import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found | ATARAGA",
};

export default function NotFound() {
  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-6 text-center">
      <p className="text-xs tracking-[0.3em] uppercase text-stone-400 mb-4">404</p>
      <h1
        className="text-5xl lg:text-7xl font-light text-stone-900 mb-6"
        style={{ fontFamily: "var(--font-cormorant)" }}
      >
        Page Not Found
      </h1>
      <p className="text-stone-400 max-w-sm mb-8 leading-relaxed">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="bg-stone-900 text-stone-50 px-8 py-4 text-xs tracking-[0.2em] uppercase hover:bg-stone-800 transition-colors"
      >
        Return Home
      </Link>
    </div>
  );
}
