import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section-x flex min-h-screen flex-col items-center justify-center gap-6 bg-black text-center text-white">
      <p className="text-sm tracking-[0.3em] text-white/50">404</p>
      <h1 className="font-(family-name:--font-cormorant) text-4xl italic md:text-5xl">
        Page not found
      </h1>
      <p className="max-w-md text-base text-white/70">
        The page you are looking for does not exist.
      </p>
      <Link
        href="/"
        className="hover-lift rounded-full bg-[linear-gradient(160deg,#484848_0%,#080808_75%)] px-8 py-3 text-base font-medium text-white"
      >
        Back to Home
      </Link>
    </main>
  );
}
