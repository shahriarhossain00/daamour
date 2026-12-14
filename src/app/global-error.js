"use client";

import "./globals.css";

export default function GlobalError({ reset }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-6 bg-black px-4 text-center text-white">
        <h1 className="text-3xl md:text-4xl">Something went wrong</h1>
        <p className="max-w-md text-base text-white/70">Please try again.</p>
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-full bg-[linear-gradient(160deg,#484848_0%,#080808_75%)] px-8 py-3 text-base font-medium text-white"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
