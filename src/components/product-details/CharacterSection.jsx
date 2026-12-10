import Image from "next/image";
import { characterCards } from "@/data/productDetails";

export default function CharacterSection() {
  return (
    <section className="w-full bg-white px-4 py-10 text-[#202020] md:px-6 md:py-12 lg:px-[120px] lg:pt-[52px] lg:pb-[56px]">
      <div data-reveal="down" className="flex flex-col items-center gap-2 text-center lg:gap-1">
        <h2 className="font-(family-name:--font-cormorant) text-[32px] leading-none font-medium md:text-[40px] lg:text-[56px]">
          Three sides of <span className="font-normal italic">Noir Elixir.</span>
        </h2>
        <p className="text-sm leading-[normal] md:text-base">
          A balance of depth, warmth and intrigue defines its distinctive character.
        </p>
      </div>

      <ul className="mx-auto mt-6 flex w-full max-w-[1200px] flex-col gap-4 md:grid md:grid-cols-3 md:items-start lg:mt-10 lg:flex lg:flex-row lg:items-center lg:justify-center lg:gap-6">
        {characterCards.map((card, index) => (
          <li
            key={card.id}
            data-reveal="up"
            style={{ "--reveal-delay": `${index * 150}ms` }}
            className={`relative flex w-full items-center gap-4 overflow-hidden rounded-xl bg-[#FDF6F6] p-4 md:flex-col md:items-stretch md:gap-7 md:px-4 md:pt-6 md:pb-5 lg:block lg:max-w-[384px] lg:flex-1 lg:p-0 ${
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
              className={`h-auto w-24 shrink-0 object-contain md:mx-auto md:h-[140px] md:w-auto md:max-w-full lg:absolute lg:mx-0 lg:h-auto ${card.imageClass}`}
            />

            <div className="flex flex-col gap-2 lg:absolute lg:right-4 lg:bottom-5 lg:left-4 lg:max-w-[316px]">
              <h3 className="font-(family-name:--font-cormorant) text-lg leading-none font-medium md:text-xl md:leading-[1.4] lg:text-2xl lg:leading-none">
                {card.name} - <span className="font-normal italic">{card.mood}</span>
              </h3>
              <p className="text-sm leading-[normal]">{card.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
