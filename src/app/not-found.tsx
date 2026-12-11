import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found | KPN Roofing Shed",
  description: "The requested page could not be found.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-24 text-center bg-slate-50">
      <span className="text-sm font-bold uppercase tracking-widest text-[#ee0000] mb-4">
        404 Error
      </span>
      <h1 className="text-4xl md:text-5xl font-extrabold text-[#1e2229] mb-4">
        Page Not Found
      </h1>
      <p className="text-slate-600 text-lg max-w-md mb-8 font-medium">
        The page you are looking for may have been moved, renamed, or does not exist.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-[#062088] hover:bg-[#041662] text-white font-bold px-7 py-3.5 rounded-full transition-colors shadow-md"
      >
        <ArrowLeft size={18} />
        Back to Home
      </Link>
    </main>
  );
}
