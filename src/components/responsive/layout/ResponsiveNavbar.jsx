import Image from "next/image";
import Link from "next/link";

export default function ResponsiveNavbar() {
  return (
    <nav className="flex h-10 w-full items-center justify-between gap-5">
      <Link href="/" className="shrink-0">
        <Image
          src="/logos/brand-logo.png"
          alt="d'Aamour Logo"
          width={66}
          height={40}
          className="h-10 w-[65.8px]"
        />
      </Link>

      <button
        type="button"
        aria-label="Open navigation menu"
        className="flex size-6 shrink-0 cursor-pointer items-center justify-center"
      >
        <Image src="/icons/menu-icon.svg" alt="" width={24} height={24} />
      </button>
    </nav>
  );
}
