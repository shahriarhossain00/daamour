import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Fragrances", href: "/fragrances" },
  { label: "Story", href: "/story" },
  { label: "Contact", href: "/contact" },
];

export default function DesktopProductsNavbar() {
  return (
    <header className="w-full bg-white px-14 py-[25px]">
      <nav className="flex h-10 w-full items-center justify-between gap-5">
        <Link href="/" className="shrink-0">
          <Image
            src="/logos/brand-logo.png"
            alt="d'Aamour Logo"
            width={66}
            height={40}
            className="h-10 w-[65.8px] brightness-0"
          />
        </Link>

        <div className="flex items-center gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={link.href === "/products" ? "page" : undefined}
              className={`flex items-center justify-center rounded-[50px] px-4 py-2 text-base leading-[normal] whitespace-nowrap ${
                link.href === "/products"
                  ? "font-semibold text-[#202020]"
                  : "font-normal text-[#595959]"
              }`}
            >
              {link.label}
            </Link>
          ))}

          <button
            type="button"
            className="flex cursor-pointer items-center justify-center gap-3 rounded-[50px] px-4 py-2 text-base leading-[normal] font-normal text-[#595959]"
          >
            <Image
              src="/icons/search-icon.png"
              alt=""
              width={20}
              height={20}
              className="size-5 brightness-0 opacity-65"
            />
            Search
          </button>
        </div>
      </nav>
    </header>
  );
}
