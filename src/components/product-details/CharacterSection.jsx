import Image from "next/image";
import { characterCards } from "@/data/productDetails";
import { isRemote, mediaUrl, toArray } from "@/lib/api";

const countWords = ["", "One side", "Two sides", "Three sides"];

const fallbackImages = Object.fromEntries(
  characterCards.map((card) => [card.name.toLowerCase(), card.image]),
);

export default function CharacterSection({ product }) {
  const families = product.families.slice(0, 3);

  const cards = families.map((family, index) => ({
    id: family.id ?? index,
    name: family.name || "",
    mood: toArray(family.keywords).slice(0, 2).join(" & ") || family.title || "",
    description: family.description || "",
    image:
      mediaUrl(family.picture) || fallbackImages[String(family.name || "").toLowerCase()] || "",
    featured: families.length === 3 && index === 1,
  }));

  if (cards.length === 0) return null;

  return (
    <section className="section-x w-full bg-white py-10 text-[#202020] md:py-12 lg:pt-[52px] lg:pb-[56px]">
      <div data-reveal="down" className="flex flex-col items-center gap-2 text-center lg:gap-1">
        <h2 className="font-(family-name:--font-cormorant) text-[32px] leading-none font-medium md:text-[40px] lg:text-[56px]">
          {countWords[cards.length]} of <span className="font-normal italic">{product.name}.</span>
        </h2>
        <p className="text-sm leading-[normal] md:text-base">
          A balance of depth, warmth and intrigue defines its distinctive character.
        </p>
      </div>

      <ul className="mt-6 flex w-full flex-col gap-4 md:flex-row md:items-end md:justify-center lg:mt-10 lg:gap-6">
        {cards.map((card, index) => (
          <li
            key={card.id}
            data-reveal="up"
            style={{ "--reveal-delay": index * 150 + "ms" }}
            className={
              "relative flex w-full items-center gap-4 overflow-hidden rounded-xl bg-[#FDF6F6] p-4 md:max-w-[420px] md:flex-1 md:flex-col md:items-stretch md:gap-6 md:px-5 md:pt-6 md:pb-5 lg:px-6 lg:pb-6 " +
              (card.featured ? "lg:min-h-[500px]" : "lg:min-h-[412px]")
            }
          >
            <span
              aria-hidden="true"
              className="absolute top-[40px] left-1/2 hidden size-[220px] -translate-x-1/2 rounded-full bg-white/80 blur-2xl lg:block"
            />

            <div
              className={
                "relative size-24 shrink-0 md:h-[160px] md:w-full " +
                (card.featured ? "lg:h-[320px]" : "lg:h-[240px]")
              }
            >
              {card.image ? (
                <Image
                  src={card.image}
                  alt={card.name + " ingredient"}
                  fill
                  sizes="(min-width: 768px) 420px, 96px"
                  unoptimized={isRemote(card.image)}
                  className="object-contain"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 m-auto size-20 rounded-full bg-[radial-gradient(circle,#F3DCDC_0%,#FDF6F6_70%)] md:size-32"
                />
              )}
            </div>

            <div className="relative flex flex-col gap-2 md:mt-auto">
              <h3 className="font-(family-name:--font-cormorant) text-lg leading-none font-medium md:text-xl md:leading-[1.4] lg:text-2xl lg:leading-none">
                {card.name}
                {card.mood && (
                  <>
                    {" - "}
                    <span className="font-normal italic">{card.mood}</span>
                  </>
                )}
              </h3>
              <p className="text-sm leading-[normal]">{card.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
