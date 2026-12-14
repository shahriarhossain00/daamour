export default function Loading() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-black text-white">
      <span className="h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-white" />
      <p className="text-sm tracking-[0.2em] text-white/70 uppercase">Loading</p>
    </main>
  );
}
