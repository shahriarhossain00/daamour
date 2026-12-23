import Image from "next/image";
import ContactForm from "@/components/contact/ContactForm";
import { isRemote, mediaUrl } from "@/lib/api";
import ComingSoon from "@/components/ui/ComingSoon";

export default function ContactFormSection({ data }) {
  const title = data?.title_2 || "Let’s Talk !";
  const description =
    data?.description_2 || "Get in touch with us using the enquire form or contact details.";
  const image = mediaUrl(data?.lets_talk_image);
  return (
    <section className="section-x w-full bg-[#fdf6f6] pb-12 text-[#202020] md:pb-12 lg:pt-[2.22vw] lg:pb-[5.55vw]">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-start md:gap-6 lg:items-stretch lg:gap-6">
        <div className="flex flex-col gap-6 lg:gap-8">
          <div data-reveal="up" className="flex flex-col gap-2">
            <h2 className="font-['Cormorant_Garamond',serif] text-[length:clamp(2rem,3.33vw,3.5rem)] leading-none font-medium">
              {title}
            </h2>
            <p className="font-['Manrope',sans-serif] text-sm lg:text-base">{description}</p>
          </div>

          <div aria-hidden="true" className="h-px w-full bg-[#202020]/10" />

          <div data-reveal="up" style={{ "--reveal-delay": "150ms" }}>
            <ContactForm />
          </div>
        </div>

        <div
          data-reveal="right"
          style={{ "--reveal-delay": "200ms" }}
          className="group relative aspect-[361/326] w-full overflow-hidden rounded-2xl md:aspect-[342/452] lg:aspect-auto lg:h-full lg:min-h-[535px]"
        >
          {image ? (
            <Image
              src={image}
              unoptimized={isRemote(image)}
              alt="Perfume bottle surrounded by white flowers"
              fill
              sizes="(min-width: 1024px) 41vw, (min-width: 768px) 46vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          ) : (
            <ComingSoon className="absolute inset-0" />
          )}
        </div>
      </div>
    </section>
  );
}
