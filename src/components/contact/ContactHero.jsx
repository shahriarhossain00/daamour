import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import SocialLinks from "@/components/contact/SocialLinks";
import { isRemote, mediaUrl } from "@/lib/api";
import ComingSoon from "@/components/ui/ComingSoon";

export default function ContactHero({ data, links }) {
  const words = (data?.title || "Get In Touch").trim().split(" ");
  const lastWord = words.pop();
  const banner = mediaUrl(data?.banner_image);

  return (
    <section className="w-full bg-[#fdf6f6] text-[#202020]">
      <div className="animate-in-down px-4 py-4 md:px-6 lg:px-[3.89%]">
        <Navbar variant="light" activeHref="/contact" />
      </div>

      <div className="section-x pb-6 md:pb-8 lg:pb-0 lg:pt-[1.67vw]">
        <div className="relative flex flex-col overflow-hidden rounded-2xl bg-[#202020] text-white md:h-[40vw] md:flex-row md:items-center lg:h-[20.83vw]">
          <div className="pointer-events-none absolute bottom-0 left-[0.28vw] hidden h-[9.31vw] w-[15.83vw] md:block">
            <Image
              src="/images/contact/Hero-1.png"
              alt=""
              fill
              sizes="16vw"
              className="object-contain object-bottom"
            />
          </div>

          <div className="relative z-10 flex flex-col gap-3 p-4 pb-0 md:w-[58%] md:flex-none md:pb-8 md:justify-center md:p-8 lg:w-[44.93vw] lg:p-0 lg:pl-[3.33vw]">
            <h1
              style={{ "--anim-delay": "200ms" }}
              className="animate-in-left font-['Cormorant_Garamond',serif] text-4xl leading-none md:text-[2.75rem] lg:text-[length:clamp(2.25rem,3.89vw,4.5rem)]"
            >
              {words.length > 0 && <span className="font-medium">{words.join(" ")} </span>}
              <i className="font-normal">{lastWord}</i>
            </h1>

            <p
              style={{ "--anim-delay": "400ms" }}
              className="animate-in-left font-['Manrope',sans-serif] text-sm lg:text-base"
            >
              {data?.description ||
                "Have questions about our products, skincare routines, collaborations, or orders? Our team is here to help you with everything you need. At skin’O, we believe every skincare journey deserves support, care, and real communication."}
            </p>

            <SocialLinks
              links={links}
              variant="onDark"
              style={{ "--anim-delay": "600ms" }}
              className="animate-in-up mt-3 md:mt-1"
            />
          </div>

          <div
            style={{ "--anim-delay": "300ms" }}
            className="animate-in-right relative ml-auto h-[210px] w-[90%] md:absolute md:top-0 md:right-0 md:bottom-0 md:ml-0 md:h-full md:w-[42%] lg:w-[34.44vw]"
          >
            {banner ? (
              <Image
                src={banner}
                alt="Perfume bottle on a dark background"
                unoptimized={isRemote(banner)}
                fill
                priority
                sizes="(min-width: 1024px) 35vw, (min-width: 768px) 42vw, 70vw"
                className="object-cover object-[70%_center] md:object-center"
              />
            ) : (
              <ComingSoon dark className="absolute inset-0" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
