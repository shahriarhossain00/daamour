import Link from "next/link";

export default function ExploreCollectionButton({ className = "", label = "Explore Collection" }) {
  return (
    <Link
      href="/products"
      className={
        "hover-lift relative flex h-10 items-center justify-center overflow-hidden rounded-[50px] border border-white bg-white hover:bg-[#f3eeee] px-5 text-sm leading-[1.35] font-medium tracking-[-0.02em] whitespace-nowrap text-[#202020] md:h-auto md:px-6 md:py-3 md:text-base lg:px-8 lg:py-4 lg:tracking-normal " +
        className
      }
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-9 -left-7.75 size-18 rounded-full bg-[radial-gradient(80%_80%_at_50%_50%,#0B0D12_0%,transparent_100%)] blur-[40px]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -bottom-13 size-18 rounded-full bg-[radial-gradient(80%_80%_at_50%_50%,#0B0D12_0%,transparent_100%)] blur-[40px]"
      />
      <span className="relative z-10 translate-y-px">{label}</span>
    </Link>
  );
}
