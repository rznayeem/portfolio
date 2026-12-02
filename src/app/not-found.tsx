import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="max-w-md w-full rounded-[2rem] border border-white/15 bg-white/[0.04] backdrop-blur-xl p-8 sm:p-10 text-center shadow-2xl">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-400">
          404 · Not Found
        </p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-light tracking-tight text-white font-geist">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-gray-400 font-geist leading-relaxed">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white text-black px-6 text-sm font-semibold hover:bg-gray-200 transition-colors font-geist"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>
        </div>
      </div>
    </main>
  );
}
