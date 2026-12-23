"use client";

import Link from "next/link";

export default function Error({ reset }) {
  return (
    <main className="section-x flex min-h-screen flex-col items-center justify-center gap-6 bg-black text-center text-white">
      <h1 className="font-(family-name:--font-cormorant) text-4xl italic md:text-5xl">
        Something went wrong
      </h1>
      <p className="max-w-md text-base text-white/70">
        We could not load this page. Please try again.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="hover-lift rounded-full bg-[linear-gradient(160deg,#484848_0%,#080808_75%)] px-8 py-3 text-base font-medium text-white"
        >
          Try again
        </button>
        <Link
          href="/"
          className="text-base text-white/70 underline underline-offset-4 hover:text-white"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
