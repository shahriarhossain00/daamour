import Image from "next/image";
import { isRemote, mediaUrl } from "@/lib/api";
import ComingSoon from "@/components/ui/ComingSoon";

const cards = [
  {
    title: "Personal",
    description: "A fragrance should feel like an extension of the person wearing it.",
    big: "/images/story/Personal-Big.png",
    alt: "Personal fragrance moment",
  },
  {
    title: "Expressive",
    description: "Every composition carries a mood, character, and emotion of its own.",
    big: "/images/story/Expressive-big.png",
    alt: "Expressive fragrance moment",
  },
  {
    title: "Unrestricted",
    description: "Scent has no gender. Wear what feels naturally yours.",
    big: "/images/story/unrestricted-big.png",
    alt: "Unrestricted fragrance moment",
  },
];

function getCards(data) {
  if (!data) return cards;
  const fields = [
    ["title1", "description_1", "pic_1"],
    ["title_2", "description_2", "pic_2"],
    ["title_3", "description_3", "pic_3"],
  ];
  return cards.map((card, index) => {
    const [title, description, pic] = fields[index];
    return {
      ...card,
      title: data[title] || card.title,
      description: data[description] || card.description,
      small: mediaUrl(data[pic]),
    };
  });
}

export default function FWD({ data }) {
  const items = getCards(data);

  return (
    <section className="section-x w-full overflow-hidden bg-[#fdf6f6] py-10 text-[#202020] md:py-12 lg:pt-[3.89vw] lg:pb-[4vw]">
      <h2
        data-reveal="up"
        className="mb-6 text-center font-['Cormorant_Garamond',serif] text-[32px] leading-none md:mb-8 md:text-[40px] lg:mb-[2.22vw] lg:text-[length:clamp(2.25rem,3.89vw,4.5rem)]"
      >
        <span className="font-medium">
          Fragrance without
          <br />
        </span>
        <i className="font-normal">boundaries.</i>
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-4 lg:gap-[1.67vw]">
        {items.map((card, index) => (
          <article
            key={index}
            data-reveal="up"
            style={{ "--reveal-delay": 150 + index * 150 + "ms" }}
            className="group flex flex-col gap-3 md:gap-4"
          >
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-white shadow-[0_0_0_rgba(32,32,32,0)] transition-shadow duration-500 group-hover:shadow-[0_24px_48px_-16px_rgba(32,32,32,0.28)] motion-reduce:transition-none">
              <Image
                src={card.big}
                alt=""
                fill
                sizes="(min-width: 768px) 28vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />

              <span
                aria-hidden="true"
                className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10"
              />

              <div className="absolute top-1/2 left-1/2 aspect-square w-[57.3%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl shadow-lg transition-transform duration-500 ease-out group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                {card.small ? (
                  <Image
                    src={card.small}
                    alt={card.alt}
                    unoptimized={isRemote(card.small)}
                    fill
                    sizes="(min-width: 768px) 16vw, 60vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                ) : (
                  <ComingSoon className="absolute inset-0" />
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2 transition-transform duration-500 ease-out group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
              <h3 className="font-['Cormorant_Garamond',serif] text-xl leading-[105%] lg:text-[length:clamp(1.25rem,1.67vw,2rem)]">
                {card.title}
              </h3>
              <p className="font-['Manrope',sans-serif] text-sm lg:max-w-[80%] lg:text-base">
                {card.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
