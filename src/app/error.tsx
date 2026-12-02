"use client";

import React from "react";
import { RotateCcw } from "lucide-react";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="max-w-md w-full rounded-[2rem] border border-white/15 bg-white/[0.04] backdrop-blur-xl p-8 sm:p-10 text-center shadow-2xl">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-400">
          Unexpected Error
        </p>
        <h1 className="mt-3 text-2xl sm:text-3xl font-light tracking-tight text-white font-geist">
          Something went wrong
        </h1>
        <p className="mt-3 text-sm text-gray-400 font-geist leading-relaxed">
          A rendering error occurred. Please try reloading this view.
        </p>
        <div className="mt-8">
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white text-black px-6 text-sm font-semibold hover:bg-gray-200 transition-colors font-geist cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Try Again
          </button>
        </div>
      </div>
    </main>
  );
}
