import Image from "next/image";
import { isRemote } from "@/lib/api";
import ComingSoon from "@/components/ui/ComingSoon";

const pillClass = "rounded-[50px] border border-white/15 bg-white/5";

function Title({ text }) {
  const words = text.trim().split(" ");
  const italic = words.splice(words.length > 2 ? -2 : -1).join(" ");

  return (
    <>
      {words.join(" ")} <span className="font-light italic">{italic}</span>
    </>
  );
}

export default function FragranceStorySection({ story, signatureCount = 0, layerCount = 0 }) {
  const background = story.image;
  const stats = [
    signatureCount > 0 && { value: signatureCount + "+", label: "Signature Notes" },
    layerCount > 0 && { value: layerCount + "+", label: "Fragrance Layers" },
  ].filter(Boolean);

  return (
    <section className="section-x relative flex h-[628px] w-full flex-col overflow-hidden bg-black pt-10 pb-10 text-white md:h-[520px] md:pt-8 lg:block lg:aspect-[2880/1534] lg:h-auto lg:min-h-[767px] lg:pt-[237px] lg:pb-0">
      {background ? (
        <Image
          src={background}
          alt=""
          width={2880}
          height={1534}
          unoptimized={isRemote(background)}
          className="absolute inset-0 size-full max-w-none object-cover object-[65%_center] lg:object-center"
        />
      ) : (
        <ComingSoon
          dark
          className="absolute inset-0 size-full"
          labelClassName="absolute right-[5%] bottom-8"
        />
      )}

      <span
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-black/75 via-black/35 to-black/60 lg:hidden"
      />

      <div className="relative flex w-full max-w-[464px] flex-1 flex-col md:max-w-[357px] lg:max-w-[464px]">
        <div data-reveal="left" className="flex flex-col gap-4 md:gap-6 lg:gap-[15px]">
          <h2 className="font-(family-name:--font-cormorant) text-2xl leading-none font-medium md:text-[32px] md:leading-[1.15] lg:text-[40px] lg:leading-none lg:whitespace-nowrap">
            <Title text={story.title} />
          </h2>
          <p className="text-sm leading-[normal] lg:text-base">{story.description}</p>
        </div>

        {story.moods.length > 0 && (
          <ul
            data-reveal="left"
            style={{ "--reveal-delay": "150ms" }}
            className="mt-6 flex w-full flex-wrap gap-2 lg:mt-8"
          >
            {story.moods.map((mood) => (
              <li
                key={mood}
                className={
                  "hover-chip flex min-w-[140px] cursor-default items-center justify-center px-6 py-2 text-sm leading-[normal] " +
                  pillClass
                }
              >
                {mood}
              </li>
            ))}
          </ul>
        )}

        {stats.length > 0 && (
          <ul
            data-reveal="left"
            style={{ "--reveal-delay": "300ms" }}
            className="mt-auto flex justify-between gap-4 md:justify-start md:gap-6 lg:mt-[143px]"
          >
            {stats.map((stat) => (
              <li
                key={stat.label}
                className="hover-chip flex w-[170px] cursor-default items-center gap-2 rounded-[50px] border border-white/50 bg-white/20 p-2"
              >
                <span aria-hidden="true" className="size-10 shrink-0 rounded-full bg-white" />
                <p className="flex flex-col">
                  <span className="text-xl leading-[normal] font-semibold">{stat.value}</span>
                  <span className="text-xs leading-[normal] text-[#D9D9D9]">{stat.label}</span>
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
