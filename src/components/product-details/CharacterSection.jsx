import Image from "next/image";
import { characterCards } from "@/data/productDetails";
import { isRemote, mediaUrl } from "@/lib/api";

const countWords = ["", "One side", "Two sides", "Three sides"];

export default function CharacterSection({ product }) {
  const cards = product.families.slice(0, 3).map((family, index) => {
    const base = characterCards[index];

    return {
      ...base,
      id: family.id ?? base.id,
      name: family.name || base.name,
      mood: family.title || "",
      description: family.description || "",
      image: mediaUrl(family.picture) || base.image,
    };
  });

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

      <ul className="mt-6 flex w-full flex-col gap-4 md:grid md:grid-cols-3 md:items-start lg:mt-10 lg:flex lg:flex-row lg:items-center lg:justify-center lg:gap-6">
        {cards.map((card, index) => (
          <li
            key={card.id}
            data-reveal="up"
            style={{ "--reveal-delay": `${index * 150}ms` }}
            className={`relative flex w-full items-center gap-4 overflow-hidden rounded-xl bg-[#FDF6F6] p-4 md:flex-col md:items-stretch md:gap-7 md:px-4 md:pt-6 md:pb-5 lg:block lg:flex-1 lg:p-0 ${
              card.order ?? ""
            } ${card.featured ? "lg:h-[500px]" : "lg:h-[412px]"}`}
          >
            <span
              aria-hidden="true"
              className="absolute top-[40px] left-1/2 hidden size-[220px] -translate-x-1/2 rounded-full bg-white/80 blur-2xl lg:block"
            />

            <Image
              src={card.image}
              alt={`${card.name} ingredient`}
              width={300}
              height={280}
              unoptimized={isRemote(card.image)}
              className={`h-auto w-24 shrink-0 object-contain md:mx-auto md:h-[140px] md:w-auto md:max-w-full lg:absolute lg:mx-0 lg:h-auto ${card.imageClass}`}
            />

            <div className="flex flex-col gap-2 lg:absolute lg:right-4 lg:bottom-5 lg:left-4 lg:max-w-[316px]">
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
