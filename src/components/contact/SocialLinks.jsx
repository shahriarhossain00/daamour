import Image from "next/image";

const socials = [
  { name: "Facebook", icon: "/icons/facebook.svg", field: "fb_link" },
  { name: "Instagram", icon: "/icons/instagram.svg", field: "insta_link" },
  { name: "TikTok", icon: "/icons/tiktok.svg", field: "ticktock_link" },
  { name: "Twitter", icon: null, field: "twitter_link" },
  { name: "YouTube", icon: "/icons/youtube.svg", field: null },
];

function getSocials(links) {
  if (!links) return socials.filter((item) => item.icon).map((item) => ({ ...item, href: "#" }));
  return socials
    .filter((item) => item.field && links[item.field])
    .map((item) => ({ ...item, href: links[item.field] }));
}

function LinkIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

const variants = {
  onDark: {
    circle: "bg-white/20 backdrop-blur-sm",
    icon: "brightness-0 invert",
    text: "text-white",
  },
  onLight: {
    circle: "bg-[#fdf6f6]",
    icon: "brightness-0",
    text: "text-black",
  },
};

export default function SocialLinks({ links, variant = "onDark", className = "", style }) {
  const styles = variants[variant];
  const items = getSocials(links);

  if (items.length === 0) return null;

  return (
    <ul style={style} className={`flex items-center gap-3 lg:gap-4 ${className}`}>
      {items.map((item) => (
        <li key={item.name}>
          <a
            href={item.href}
            target={item.href === "#" ? undefined : "_blank"}
            rel={item.href === "#" ? undefined : "noreferrer"}
            aria-label={item.name}
            className={`hover-lift flex size-10 items-center justify-center rounded-full lg:size-[54px] ${styles.circle}`}
          >
            {item.icon ? (
              <Image
                src={item.icon}
                alt=""
                width={24}
                height={24}
                className={`size-5 lg:size-6 ${styles.icon}`}
              />
            ) : (
              <LinkIcon className={`size-5 lg:size-6 ${styles.text}`} />
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}
