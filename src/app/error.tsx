"use client";

import { useEffect } from "react";
import { FaCoffee } from "react-icons/fa";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream/20 px-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 rounded-full bg-coffee flex items-center justify-center mx-auto mb-6">
          <FaCoffee className="text-gold text-3xl" />
        </div>
        <h1 className="text-3xl font-heading font-bold text-coffee mb-2">
          Oops! Something went wrong
        </h1>
        <p className="text-coffee/60 text-sm mb-8 font-body leading-relaxed">
          We&apos;re sorry — something unexpected happened. Please try again, or
          visit us in person at Fort Kochi for a freshly brewed cup of
          comfort.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={reset}
            className="bg-coffee hover:bg-coffee/90 text-cream font-semibold px-8 py-3 rounded-full transition-all duration-300 shadow-md shadow-coffee/20 text-sm"
          >
            Try Again
          </button>
          <a
            href="/"
            className="border-2 border-coffee/20 hover:border-coffee/40 text-coffee hover:text-coffee px-8 py-3 rounded-full transition-all duration-300 text-sm"
          >
            Go Home
          </a>
        </div>
        {error.digest && (
          <p className="mt-8 text-coffee/30 text-xs">
            Error reference: <code className="font-mono">{error.digest}</code>
          </p>
        )}
      </div>
    </div>
  );
}
