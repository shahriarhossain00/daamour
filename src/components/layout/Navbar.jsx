import Image from "next/image";
import Link from "next/link";
import MobileMenu from "@/components/layout/MobileMenu";
import SearchButton from "@/components/ui/SearchButton";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Fragrances", href: "/fragrances" },
  { label: "Story", href: "/story" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar({ variant = "dark", activeHref = "/", whiteLogo = false }) {
  const isLight = variant === "light";

  const linkColor = (isActive) => {
    if (isActive) return isLight ? "font-semibold text-[#202020]" : "font-semibold text-white";

    return isLight ? "font-normal text-[#595959]" : "font-normal text-[#CCCCCC]";
  };

  return (
    <nav className="flex h-10 w-full items-center justify-between">
      <Link href="/" className="shrink-0">
        <Image
          src="/logos/brand-logo.png"
          alt="d'Aamour Logo"
          width={66}
          height={40}
          loading="eager"
          className={"h-10 w-[65.83px] " + (isLight && !whiteLogo ? "brightness-0" : "")}
        />
      </Link>

      <div className="hidden items-center gap-4 lg:flex">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={link.href === activeHref ? "page" : undefined}
            className={
              "flex items-center justify-center rounded-[50px] px-4 py-2 text-base leading-[normal] whitespace-nowrap " +
              linkColor(link.href === activeHref)
            }
          >
            {link.label}
          </Link>
        ))}

        <SearchButton
          className={
            "flex cursor-pointer items-center justify-center gap-3 rounded-[50px] px-4 py-2 text-base leading-[normal] font-normal " +
            (isLight ? "text-[#595959]" : "text-[#CCCCCC]")
          }
          iconClassName={isLight ? "opacity-65 brightness-0" : ""}
          boxClassName="absolute top-full right-0 mt-0.5 w-[420px]"
        />
      </div>

      <MobileMenu links={navLinks} activeHref={activeHref} isLight={isLight} />
    </nav>
  );
}
