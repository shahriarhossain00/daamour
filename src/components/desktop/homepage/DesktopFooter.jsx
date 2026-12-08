import Image from "next/image";
import Link from "next/link";

const socialIcons = [
  { name: "Facebook", icon: "/icons/footer/facebook.svg" },
  { name: "Instagram", icon: "/icons/footer/instagram.svg" },
  { name: "TikTok", icon: "/icons/footer/tiktok.svg" },
  { name: "YouTube", icon: "/icons/footer/youtube.svg" },
];

export default function DesktopFooter() {
  return (
    <footer className="relative aspect-[1440/398] w-full overflow-hidden bg-[#FDF6F6] text-[#202020]">
      {/* Navigation Links */}
      <nav
        aria-label="Footer navigation"
        className="absolute top-[18%] left-[8.33%] flex items-start gap-[1.667vw] text-[1.111vw] leading-[normal] font-normal text-[#141521]"
      >
        <div className="flex flex-col items-start gap-[0.833vw]">
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
        </div>

        <div className="flex flex-col items-start gap-[0.833vw]">
          <Link href="/fragrances">Fragrances</Link>
          <Link href="/story">Story</Link>
        </div>
      </nav>

      {/* Social Media */}
      <div className="absolute bottom-[8%] left-[8.33%] flex flex-col items-start gap-[1.111vw]">
        <h3 className="font-[family-name:var(--font-cormorant)] text-[1.667vw] leading-none font-normal text-[#202020]">
          Connect With Us
        </h3>

        <div className="flex items-center gap-[1.111vw]">
          {socialIcons.map((social) => (
            <button
              key={social.name}
              type="button"
              aria-label={social.name}
              className="flex size-[3.889vw] cursor-pointer items-center justify-center rounded-full bg-white"
            >
              <Image
                src={social.icon}
                alt=""
                width={24}
                height={24}
                className="size-[1.667vw] object-contain"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Brand Logo */}
      <Image
        src="/logos/footer-logo.svg"
        alt="d'Aamour"
        width={230}
        height={140}
        className="absolute top-[10%] left-1/2 h-auto w-[16vw] -translate-x-1/2 object-contain"
      />

      {/* Perfume Bottle */}
      <Image
        src="/images/homepage/footer/footer-perfume.png"
        alt="d'Aamour perfume bottle"
        width={264}
        height={400}
        className="absolute top-[49%] left-1/2 h-auto w-[18.3vw] -translate-x-1/2 object-contain"
      />

      {/* Address */}
      <div className="absolute top-[18%] left-[66%] flex flex-col items-start gap-[1.111vw]">
        <h3 className="font-[family-name:var(--font-cormorant)] text-[1.667vw] leading-none font-medium text-[#202020]">
          Address
        </h3>

        <p className="text-[1.111vw] leading-[1.4] font-normal">
          Chardike Limited, Floor 11 (Lift 10),
          <br />
          163-164, Sonargaon Road,
          <br />
          Hatirpool, Dhaka 1205
        </p>
      </div>

      {/* Contact */}
      <div className="absolute bottom-[8%] left-[66%] flex flex-col items-start gap-[1.111vw]">
        <h3 className="font-[family-name:var(--font-cormorant)] text-[1.667vw] leading-none font-medium text-[#202020]">
          Contact
        </h3>

        <p className="text-[1.111vw] leading-[1.4] font-normal">Email Us: Info@d&apos;Aamour.Com</p>
      </div>

      {/* Back to Top Button */}
      <button
        type="button"
        aria-label="Back to top"
        className="absolute top-[18%] right-[8.33%] flex size-[3.4vw] cursor-pointer items-center justify-center rounded-full border border-[#202020]"
      >
        <Image
          src="/icons/footer/arrow-up.svg"
          alt=""
          width={24}
          height={24}
          className="size-[1.5vw] object-contain"
        />
      </button>
    </footer>
  );
}
