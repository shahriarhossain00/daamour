import Image from "next/image";

const socials = [
  { name: "Facebook", icon: "/icons/facebook.svg", href: "#" },
  { name: "Instagram", icon: "/icons/instagram.svg", href: "#" },
  { name: "TikTok", icon: "/icons/tiktok.svg", href: "#" },
  { name: "YouTube", icon: "/icons/youtube.svg", href: "#" },
];

const variants = {
  onDark: {
    circle: "bg-white/20 backdrop-blur-sm",
    icon: "brightness-0 invert",
  },
  onLight: {
    circle: "bg-[#fdf6f6]",
    icon: "brightness-0",
  },
};

export default function SocialLinks({ variant = "onDark", className = "", style }) {
  const styles = variants[variant];

  return (
    <ul style={style} className={`flex items-center gap-3 lg:gap-4 ${className}`}>
      {socials.map((item) => (
        <li key={item.name}>
          <a
            href={item.href}
            aria-label={item.name}
            className={`hover-lift flex size-10 items-center justify-center rounded-full lg:size-[54px] ${styles.circle}`}
          >
            <Image
              src={item.icon}
              alt=""
              width={24}
              height={24}
              className={`size-5 lg:size-6 ${styles.icon}`}
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
