import Image from "next/image";
import Link from "next/link";
import BackToTopButton from "@/components/ui/BackToTopButton";
import { api, capitalize, isRemote, mediaUrl, orNull } from "@/lib/api";
import ComingSoon from "@/components/ui/ComingSoon";

const footerLinks = [
  { label: "Home", href: "/", desktopOrder: "md:order-1" },
  { label: "Fragrances", href: "/fragrances", desktopOrder: "md:order-3" },
  { label: "Products", href: "/products", desktopOrder: "md:order-2" },
  { label: "Story", href: "/story", desktopOrder: "md:order-4" },
];

const routes = {
  home: "/",
  fragrance: "/fragrances",
  fragrances: "/fragrances",
  product: "/product",
  products: "/products",
  story: "/story",
  contact: "/contact",
};

const socialIcons = [
  { name: "Facebook", icon: "/icons/facebook.svg", field: "fb_link" },
  { name: "Instagram", icon: "/icons/instagram.svg", field: "insta_link" },
  { name: "TikTok", icon: "/icons/tiktok.svg", field: "ticktock_link" },
  { name: "Twitter", icon: null, field: "twitter_link" },
  { name: "YouTube", icon: "/icons/youtube.svg", field: null },
];

function LinkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-6 lg:size-[1.667vw]">
      <path
        d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"
        stroke="#141521"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function getLinks(data) {
  const raw = data?.footer_links;
  const items = Array.isArray(raw)
    ? raw.map((label) => [String(label), routes[String(label).toLowerCase()] ?? "/"])
    : Object.entries(raw ?? {});

  if (!items.length) return footerLinks;

  return items.map(([label, href], index) => ({
    label: capitalize(label),
    href,
    desktopOrder: footerLinks[index]?.desktopOrder ?? "",
  }));
}

function getSocials(data) {
  if (!data) return socialIcons.filter((social) => social.icon);
  return socialIcons
    .filter((social) => social.field && data[social.field])
    .map((social) => ({ ...social, href: data[social.field] }));
}

const headingClass =
  "font-(family-name:--font-cormorant) text-base leading-none font-medium text-[#202020] md:text-xl lg:text-[1.667vw]";

export default async function Footer() {
  const data = await orNull(api.footer.get());
  const links = getLinks(data);
  const socials = getSocials(data);
  const logo = mediaUrl(data?.footer_logo) || "/logos/footer-logo.svg";
  const image = mediaUrl(data?.daamour_logo);

  return (
    <footer className="relative h-[680px] w-full overflow-hidden bg-[#FDF6F6] text-[#141521] md:h-[398px] lg:aspect-[1440/398] lg:h-auto">
      <Image
        src={logo}
        alt="d'Aamour"
        unoptimized={isRemote(logo)}
        style={{ height: "auto" }}
        width={229}
        height={139}
        data-reveal="zoom"
        className="absolute top-[18px] left-1/2 h-[139px] w-[228.77px] -translate-x-1/2 md:top-10 lg:top-[2.778vw] lg:h-auto lg:w-[15.887vw]"
      />

      <nav
        aria-label="Footer navigation"
        data-reveal="up"
        className="absolute top-[173px] left-1/2 flex w-[331px] -translate-x-1/2 items-center justify-between text-base leading-[normal] md:top-8 md:left-6 md:grid md:w-auto md:translate-x-0 md:grid-flow-col md:grid-rows-2 md:items-start md:justify-start md:gap-x-6 md:gap-y-3 lg:top-[5vw] lg:left-[8.333vw] lg:gap-x-[1.667vw] lg:gap-y-[0.833vw] lg:text-[1.111vw]"
      >
        {links.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className={
              "group relative w-fit cursor-pointer transition-[translate,color] duration-300 hover:-translate-y-0.5 hover:text-[#202020] " +
              link.desktopOrder
            }
          >
            {link.label}
            <span
              aria-hidden="true"
              className="absolute -bottom-0.5 left-0 h-px w-0 bg-current transition-[width] duration-300 group-hover:w-full"
            />
          </Link>
        ))}
      </nav>

      <div className="absolute top-[211px] left-1/2 w-[361px] -translate-x-1/2 border-t border-[#202020]/10 md:hidden" />
      <div className="absolute top-[315px] left-1/2 w-[361px] -translate-x-1/2 border-t border-[#202020]/10 md:hidden" />

      <div
        data-reveal="up"
        style={{ "--reveal-delay": "100ms" }}
        className="absolute top-[227px] left-[calc(50%-180.5px)] flex w-[159px] flex-col gap-2 md:top-8 md:left-[calc(75%-55px)] md:w-[223px] md:gap-3 lg:top-[5vw] lg:left-[66.111vw] lg:w-[17.847vw] lg:gap-[1.111vw]"
      >
        <h3 className={headingClass}>Address</h3>
        <p className="text-xs leading-[normal] md:text-base lg:text-[1.111vw]">
          {data?.address ??
            "Chardike Limited, Floor 11 (Lift 10), 163-164, Sonargaon Road, Hatirpool, Dhaka 1205"}
        </p>
      </div>

      <div
        data-reveal="up"
        style={{ "--reveal-delay": "200ms" }}
        className="absolute top-[227px] left-[calc(50%+16.5px)] flex w-[164px] flex-col gap-2 md:top-[316px] md:left-[calc(75%-55px)] md:w-auto md:gap-3 lg:top-[21.319vw] lg:left-[66.111vw] lg:gap-[1.111vw]"
      >
        <h3 className={headingClass}>Contact</h3>
        <p className="flex flex-col text-xs leading-[normal] md:flex-row md:gap-1 md:whitespace-nowrap md:text-base lg:text-[1.111vw]">
          <span>Email Us:</span>
          <a
            href={"mailto:" + (data?.email ?? "info@daamour.com")}
            className="break-all transition-opacity hover:opacity-70 md:break-normal"
          >
            {data?.email ?? "Info@d’Aamour.Com"}
          </a>
        </p>
      </div>

      <div
        data-reveal="up"
        style={{ "--reveal-delay": "300ms" }}
        className="absolute top-[331px] left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 md:top-[173px] md:left-6 md:translate-x-0 md:items-start lg:top-[18.889vw] lg:left-[8.333vw] lg:gap-[1.111vw]"
      >
        <h3 className="font-(family-name:--font-cormorant) text-xl leading-none font-medium whitespace-nowrap text-[#202020] lg:text-[1.667vw]">
          Connect With Us
        </h3>

        <div className="flex items-center gap-4 lg:gap-[1.111vw]">
          {socials.map((social) => {
            const icon = social.icon ? (
              <Image
                src={social.icon}
                alt=""
                width={24}
                height={24}
                className="size-6 lg:size-[1.667vw]"
              />
            ) : (
              <LinkIcon />
            );
            const className =
              "hover-lift flex cursor-pointer items-center justify-center rounded-full bg-white size-12 md:size-[54px] lg:size-[3.75vw]";

            return social.href ? (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                className={className}
              >
                {icon}
              </a>
            ) : (
              <button
                key={social.name}
                type="button"
                aria-label={social.name}
                className={className}
              >
                {icon}
              </button>
            );
          })}
        </div>
      </div>

      <p className="absolute top-[427px] left-1/2 -translate-x-1/2 text-xs leading-[normal] whitespace-nowrap md:top-[353px] md:left-6 md:translate-x-0 lg:hidden">
        Copyright © 2026, dAamour. All Rights Reserved.
      </p>

      <BackToTopButton className="hover-lift absolute top-[199px] left-[calc(75%-55px)] hidden size-12 cursor-pointer items-center justify-center rounded-full border border-[#141521] md:flex lg:top-[5vw] lg:left-[88.333vw] lg:size-[3.472vw]" />

      {image ? (
        <Image
          src={image}
          alt="d'Aamour perfume bottle"
          unoptimized={isRemote(image)}
          data-reveal="up"
          style={{ "--reveal-delay": "200ms", "--reveal-distance": "120px" }}
          width={274}
          height={213}
          className="absolute top-[467px] left-1/2 h-[213px] w-[274px] -translate-x-1/2 object-contain md:top-[193px] lg:top-[13.472vw] lg:h-auto lg:w-[18.333vw]"
        />
      ) : (
        <ComingSoon
          data-reveal="up"
          className="absolute top-[467px] left-1/2 h-[213px] w-[274px] -translate-x-1/2 rounded-xl md:top-[193px] lg:top-[13.472vw] lg:h-[14.236vw] lg:w-[18.333vw]"
        />
      )}
    </footer>
  );
}
