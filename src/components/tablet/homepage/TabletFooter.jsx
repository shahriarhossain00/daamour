import Image from "next/image";
import Link from "next/link";

const socialIcons = [
  { name: "Facebook", icon: "/icons/footer/facebook.svg" },
  { name: "Instagram", icon: "/icons/footer/instagram.svg" },
  { name: "TikTok", icon: "/icons/footer/tiktok.svg" },
  { name: "YouTube", icon: "/icons/footer/youtube.svg" },
];

export default function TabletFooter() {
  return (
    <footer className="relative h-[398px] w-full overflow-hidden bg-[#FDF6F6] text-[#141521]">
      <nav
        aria-label="Footer navigation"
        className="absolute top-8 left-6 flex items-start gap-6 text-base leading-[normal]"
      >
        <div className="flex flex-col items-start gap-3">
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
        </div>

        <div className="flex flex-col items-start gap-3">
          <Link href="/fragrances">Fragrances</Link>
          <Link href="/story">Story</Link>
        </div>
      </nav>

      <div className="absolute top-[173px] left-6 flex flex-col items-start gap-3">
        <h3 className="font-(family-name:--font-cormorant) text-xl leading-none font-medium text-[#202020]">
          Connect With Us
        </h3>

        <div className="flex items-center gap-4">
          {socialIcons.map((social) => (
            <button
              key={social.name}
              type="button"
              aria-label={social.name}
              className="flex size-[54px] cursor-pointer items-center justify-center rounded-full bg-white"
            >
              <Image src={social.icon} alt="" width={24} height={24} className="size-6" />
            </button>
          ))}
        </div>
      </div>

      <p className="absolute top-[353px] left-6 text-xs leading-[normal]">
        Copyright © 2026, dAamour. All Rights Reserved.
      </p>

      <Image
        src="/logos/footer-logo.svg"
        alt="d'Aamour"
        width={229}
        height={139}
        className="absolute top-10 left-1/2 h-[139px] w-[228.77px] -translate-x-1/2"
      />

      <Image
        src="/images/homepage/footer/footer-perfume.png"
        alt="d'Aamour perfume bottle"
        width={274}
        height={213}
        className="absolute top-[193px] left-1/2 h-[213px] w-[274px] -translate-x-1/2 object-contain"
      />

      <div className="absolute top-8 left-[calc(75%-55px)] flex w-[223px] flex-col gap-3">
        <h3 className="font-(family-name:--font-cormorant) text-xl leading-none font-medium text-[#202020]">
          Address
        </h3>

        <p className="text-base leading-[normal]">
          Chardike Limited, Floor 11 (Lift 10), 163-164, Sonargaon Road, Hatirpool, Dhaka 1205
        </p>
      </div>

      <button
        type="button"
        aria-label="Back to top"
        className="absolute top-[199px] left-[calc(75%-55px)] flex cursor-pointer items-center justify-center rounded-full border border-[#141521] p-3"
      >
        <Image src="/icons/footer/arrow-up.svg" alt="" width={24} height={24} className="size-6" />
      </button>

      <div className="absolute top-[316px] left-[calc(75%-55px)] flex flex-col gap-3">
        <h3 className="font-(family-name:--font-cormorant) text-xl leading-none font-medium text-[#202020]">
          Contact
        </h3>

        <p className="text-base leading-[normal]">Email Us: Info@d’Aamour.Com</p>
      </div>
    </footer>
  );
}
