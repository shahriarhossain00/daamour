import Image from "next/image";
import { isRemote, mediaUrl, titleLines } from "@/lib/api";

const moods = [
  {
    title: "Light",
    lines: ["The beauty of a first impression.", "Luminous, effortless, alive."],
    src: "/images/story/mood-1-light.png",
    alt: "Two perfume bottles in soft warm light",
    card: "",
    image: "lg:aspect-[384/250]",
  },
  {
    title: "Emotion",
    lines: ["The feeling that stays.", "Intimate, expressive, personal."],
    src: "/images/story/mood-2-emotion.png",
    alt: "Hands unwrapping a perfume gift box with golden lights",
    card: "lg:bg-white lg:p-4",
    image: "lg:aspect-[352/416] lg:rounded-xl",
  },
  {
    title: "Presence",
    lines: ["The trace you leave behind.", "Deep, confident, unforgettable."],
    src: "/images/story/mood-3-presence.png",
    alt: "Hand holding a perfume bottle against silk fabric",
    card: "lg:mt-[7.5vw]",
    image: "lg:aspect-[384/250]",
  },
];

function MoodCard({ mood, index }) {
  return (
    <article
      data-reveal="up"
      style={{ "--reveal-delay": 200 + index * 150 + "ms" }}
      className={"group w-full overflow-hidden rounded-2xl bg-white lg:bg-transparent " + mood.card}
    >
      <div
        className={
          "relative aspect-[361/233] w-full overflow-hidden rounded-xl md:aspect-[230/226] " +
          mood.image
        }
      >
        <Image
          src={mood.src}
          alt={mood.alt}
          unoptimized={isRemote(mood.src)}
          fill
          sizes="(min-width: 1024px) 28vw, (min-width: 768px) 32vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 hidden bg-linear-to-t from-black/70 via-black/10 to-transparent lg:block"
        />
        <div className="absolute inset-x-0 bottom-0 hidden flex-col gap-1 p-4 text-white lg:flex">
          <h3 className="font-['Cormorant_Garamond',serif] text-[length:clamp(1.25rem,1.67vw,2rem)] leading-[105%]">
            {mood.title}
          </h3>
          <p className="font-['Manrope',sans-serif] text-[length:clamp(0.75rem,0.97vw,1rem)] text-white/80">
            {mood.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2 px-4 pt-4 pb-5 lg:hidden">
        <h3 className="font-['Cormorant_Garamond',serif] text-xl leading-[105%]">{mood.title}</h3>
        <p className="font-['Manrope',sans-serif] text-xs text-[#818181]">
          {mood.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      </div>
    </article>
  );
}

export default function MoodMemorySection({ data }) {
  const [titleTop, titleBottom] = titleLines(
    data?.page_title,
    "A world shaped by\nmood and memory.",
  );
  const pictures = [data?.pic_1, data?.pic_2, data?.pic_3];
  const items = moods.map((mood, index) => ({
    ...mood,
    src: mediaUrl(pictures[index]) || mood.src,
  }));

  return (
    <section className="section-x w-full overflow-hidden bg-[#fdf6f6] py-10 text-[#202020] md:py-12 lg:pt-[3.89vw] lg:pb-[3.89vw]">
      <div className="mb-6 flex flex-col gap-3 md:mb-8 lg:mb-[2.22vw] lg:flex-row lg:items-center lg:justify-between lg:gap-[1.39vw]">
        <h2
          data-reveal="up"
          className="font-['Cormorant_Garamond',serif] text-[32px] leading-none md:text-[40px] lg:w-[32.5vw] lg:text-[length:clamp(2.25rem,3.89vw,4.5rem)] lg:shrink-0 lg:whitespace-nowrap"
        >
          <span className="font-medium">
            {titleTop}
            {titleBottom && <br />}
          </span>
          {titleBottom && <i className="font-normal">{titleBottom}</i>}
        </h2>

        <p
          data-reveal="up"
          style={{ "--reveal-delay": "150ms" }}
          className="font-['Manrope',sans-serif] text-xs md:text-sm lg:w-[30.76vw] lg:text-[length:clamp(0.8rem,0.97vw,1rem)] lg:shrink-0"
        >
          {data?.description ||
            "Softness and intensity. Light and shadow. Familiar memories and unexpected moments. The world of d’Aamour lives in these contrasts translated into fragrances with distinct personalities."}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:items-start lg:gap-[1.67vw]">
        {items.map((mood, index) => (
          <MoodCard key={mood.title} mood={mood} index={index} />
        ))}
      </div>
    </section>
  );
}
