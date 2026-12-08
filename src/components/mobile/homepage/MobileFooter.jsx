import Image from "next/image";
import Link from "next/link";

const links = [
  { label: "Home", href: "/" },
  { label: "Fragrances", href: "/fragrances" },
  { label: "Products", href: "/products" },
  { label: "Story", href: "/story" },
];

const socialIcons = [
  { name: "Facebook", icon: "/icons/footer/facebook.svg" },
  { name: "Instagram", icon: "/icons/footer/instagram.svg" },
  { name: "TikTok", icon: "/icons/footer/tiktok.svg" },
  { name: "YouTube", icon: "/icons/footer/youtube.svg" },
];

export default function MobileFooter() {
  return (
    <footer className="relative h-[680px] w-full overflow-hidden bg-[#FDF6F6] text-[#141521]">
      <div className="absolute top-[18px] left-1/2 flex w-[331px] -translate-x-1/2 flex-col items-center gap-4">
        <Image
          src="/logos/footer-logo.svg"
          alt="d'Aamour"
          width={229}
          height={139}
          className="h-[139px] w-[228.77px]"
        />

        <nav aria-label="Footer navigation" className="flex w-full items-center justify-between">
          {links.map((link) => (
            <Link key={link.label} href={link.href} className="text-base leading-[normal]">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="absolute top-[211px] left-1/2 w-[361px] -translate-x-1/2 border-t border-[#202020]/10" />

      <div className="absolute top-[227px] left-[calc(50%-180.5px)] flex w-[159px] flex-col gap-2">
        <h3 className="font-(family-name:--font-cormorant) text-base leading-none font-medium text-[#202020]">
          Address
        </h3>
        <p className="text-xs leading-[normal]">
          Chardike Limited, Floor 11 (Lift 10), 163-164, Sonargaon Road, Hatirpool, Dhaka 1205
        </p>
      </div>

      <div className="absolute top-[227px] left-[calc(50%+16.5px)] flex flex-col gap-2">
        <h3 className="font-(family-name:--font-cormorant) text-base leading-none font-medium text-[#202020]">
          Contact
        </h3>
        <p className="text-xs leading-[normal] whitespace-nowrap">Email Us: Info@d’Aamour.Com</p>
      </div>

      <div className="absolute top-[315px] left-1/2 w-[361px] -translate-x-1/2 border-t border-[#202020]/10" />

      <div className="absolute top-[331px] left-1/2 flex -translate-x-1/2 flex-col items-center gap-3">
        <h3 className="font-(family-name:--font-cormorant) text-xl leading-none font-medium whitespace-nowrap text-[#202020]">
          Connect With Us
        </h3>

        <div className="flex items-center gap-4">
          {socialIcons.map((social) => (
            <button
              key={social.name}
              type="button"
              aria-label={social.name}
              className="flex cursor-pointer items-center justify-center rounded-full bg-white p-3"
            >
              <Image src={social.icon} alt="" width={24} height={24} className="size-6" />
            </button>
          ))}
        </div>
      </div>

      <p className="absolute top-[427px] left-1/2 -translate-x-1/2 text-xs leading-[normal] whitespace-nowrap">
        Copyright © 2026, dAamour. All Rights Reserved.
      </p>

      <Image
        src="/images/homepage/footer/footer-perfume.png"
        alt="d'Aamour perfume bottle"
        width={274}
        height={213}
        className="absolute top-[467px] left-1/2 h-[213px] w-[274px] -translate-x-1/2 object-contain"
      />
    </footer>
  );
}
