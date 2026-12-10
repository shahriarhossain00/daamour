"use client";

import Image from "next/image";
import { useState } from "react";

const moods = [
  {
    id: "light",
    label: "Light",
    tagline: "Fresh & Luminous",
    description:
      "Bright citrus and airy notes create a clean, effortless character with an uplifting presence.",
    notes: ["Bergamot", "Mandarin", "Neroli"],
  },
  {
    id: "soft",
    label: "Soft",
    tagline: "Fresh & Luminous",
    description:
      "Bright citrus and airy notes create a clean, effortless character with an uplifting presence.",
    notes: ["Bergamot", "Mandarin", "Neroli"],
  },
  {
    id: "deep",
    label: "Deep",
    tagline: "Fresh & Luminous",
    description:
      "Bright citrus and airy notes create a clean, effortless character with an uplifting presence.",
    notes: ["Bergamot", "Mandarin", "Neroli"],
  },
];

function MoodArrow({ direction, onClick }) {
  const isPrevious = direction === "previous";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isPrevious ? "Previous mood" : "Next mood"}
      className="flex size-10 cursor-pointer items-center justify-center rounded-full border-[0.5px] border-[#202020]/50 bg-[#202020]/30 backdrop-blur-[8px]"
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          d={isPrevious ? "M12.5 5L7.5 10L12.5 15" : "M7.5 5L12.5 10L7.5 15"}
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

export default function MoodSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const mood = moods[activeIndex];

  const changeMood = (step) =>
    setActiveIndex((current) => (current + step + moods.length) % moods.length);

  return (
    <section className="w-full bg-[#FDF6F6] px-4 py-10 text-[#202020] md:px-6 md:py-12 lg:px-[120px] lg:py-14">
      <div className="mx-auto grid w-full max-w-[1200px] gap-6 md:grid-cols-[345px_1fr] lg:grid-cols-[524px_1fr_auto] lg:grid-rows-[auto_auto_1fr] lg:gap-0">
        <h2
          data-reveal="down"
          className="font-(family-name:--font-cormorant) text-[32px] leading-none font-medium md:col-span-2 md:text-[40px] lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:pl-[120px] lg:text-[56px]"
        >
          Every scent begins
          <br />
          <span className="font-normal italic">with a feeling.</span>
        </h2>

        <div
          data-reveal="left"
          className="relative h-[360px] md:row-span-3 md:row-start-2 md:h-[408px] lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:h-[496px] lg:w-[524px]"
        >
          <Image
            src="/images/fragrances/mood-main.png"
            alt="Perfume bottle on a rock with orange peel and spices"
            width={732}
            height={992}
            className="h-full w-[77%] rounded-xl object-cover md:w-[83%] lg:w-[366px]"
          />
          <Image
            src="/images/fragrances/mood-detail.png"
            alt="Small perfume bottle against the sky"
            width={364}
            height={538}
            className="absolute top-[19%] right-0 h-[57%] w-[39%] rounded-xl object-cover shadow-lg md:top-[18%] md:h-[52%] md:w-[42%] lg:top-[114px] lg:right-auto lg:left-[280px] lg:h-[269px] lg:w-[182px]"
          />
        </div>

        <ul
          aria-label="Choose a mood"
          data-reveal="right"
          className="flex gap-2 md:col-start-2 md:row-start-2 lg:col-start-3 lg:row-span-3 lg:row-start-1 lg:mt-[176px] lg:flex-col lg:gap-4 lg:self-start"
        >
          {moods.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <li key={item.id} className="flex-1 lg:flex-none">
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`w-full cursor-pointer rounded-full border px-4 py-1.5 text-sm leading-[normal] transition-colors lg:w-[120px] ${
                    isActive
                      ? "border-black/10 bg-white text-[#202020] shadow-sm"
                      : "border-transparent text-[#818181] hover:text-[#202020]"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        <div
          key={mood.id}
          className="animate-slide-fade flex flex-col gap-4 md:col-start-2 md:row-start-3 lg:col-start-2 lg:row-start-2 lg:mt-14 lg:max-w-[472px] lg:gap-6 lg:pl-[120px]"
        >
          <div className="flex flex-col gap-2">
            <h3 className="font-(family-name:--font-cormorant) text-2xl leading-none font-medium lg:text-[32px]">
              Mood
            </h3>
            <p className="text-xs leading-[normal] text-[#818181]">{mood.tagline}</p>
          </div>
          <p className="text-sm leading-[normal] text-[#818181]">{mood.description}</p>
          <div className="flex flex-col gap-1">
            <h4 className="font-(family-name:--font-cormorant) text-lg leading-none font-medium">
              Signature Notes
            </h4>
            <p className="text-xs leading-[normal] text-[#818181]">{mood.notes.join(" • ")}</p>
          </div>
        </div>

        <div className="flex gap-6 md:col-start-2 md:row-start-4 md:self-end lg:col-start-2 lg:row-start-3 lg:pl-[120px]">
          <MoodArrow direction="previous" onClick={() => changeMood(-1)} />
          <MoodArrow direction="next" onClick={() => changeMood(1)} />
        </div>
      </div>
    </section>
  );
}
