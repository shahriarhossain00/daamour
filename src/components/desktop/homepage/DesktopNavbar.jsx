import Image from "next/image";
import Link from "next/link";

export default function DesktopNavbar() {
  return (
    <nav className="flex h-10 w-full items-center justify-between">
      <Link href="/">
        <Image
          src="/logos/brand-logo.png"
          alt="d'Aamour Logo"
          width={66}
          height={40}
          className="h-10 w-[65.83px]"
        />
      </Link>

      <div className="flex items-center gap-4">
        <Link
          href="/"
          className="flex items-center justify-center gap-2.5 rounded-[50px] px-4 py-2 text-base leading-[normal] font-semibold text-white"
        >
          Home
        </Link>

        <Link
          href="/products"
          className="flex items-center justify-center gap-2.5 rounded-[50px] px-4 py-2 text-base leading-[normal] font-normal text-[#CCCCCC]"
        >
          Products
        </Link>

        <Link
          href="/fragrances"
          className="flex items-center justify-center gap-2.5 rounded-[50px] px-4 py-2 text-base leading-[normal] font-normal text-[#CCCCCC]"
        >
          Fragrances
        </Link>

        <Link
          href="/story"
          className="flex items-center justify-center gap-2.5 rounded-[50px] px-4 py-2 text-base leading-[normal] font-normal text-[#CCCCCC]"
        >
          Story
        </Link>

        <Link
          href="/contact"
          className="flex items-center justify-center gap-2.5 rounded-[50px] px-4 py-2 text-base leading-[normal] font-normal text-[#CCCCCC]"
        >
          Contact
        </Link>

        <button
          type="button"
          className="flex flex-col items-center justify-center gap-2.5 rounded-[50px] px-4 py-2 text-base leading-[normal] font-normal text-[#CCCCCC]"
        >
          <span className="flex items-center gap-3">
            <Image src="/icons/search-icon.png" alt="" width={20} height={20} />
            Search
          </span>
        </button>
      </div>
    </nav>
  );
}
