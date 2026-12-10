import Image from "next/image";

function MoodText({ title, lines }) {
  return (
    <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-4 text-white">
      <h3 className="font-['Cormorant_Garamond',serif] text-[length:clamp(1.25rem,1.67vw,2rem)] leading-[105%]">
        {title}
      </h3>
      <p className="font-['Manrope',sans-serif] text-[length:clamp(0.75rem,0.97vw,1rem)] text-white/80">
        {lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
    </div>
  );
}

function MoodCard({ src, alt, title, lines = [], sizes, delay = "0ms", className = "" }) {
  return (
    <div
      data-reveal="up"
      style={{ "--reveal-delay": delay }}
      className={`group relative w-full overflow-hidden rounded-2xl ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent"
      />
      <MoodText title={title} lines={lines} />
    </div>
  );
}

export default function MoodMemorySection() {
  return (
    <section className="w-full overflow-hidden bg-[#fdf6f6] px-6 py-12 text-[#202020] md:px-12 lg:px-[8.33vw] lg:pt-[3.89vw] lg:pb-[3.89vw]">
      {/* Heading row */}
      <div className="mb-8 flex flex-col gap-4 lg:mb-[2.22vw] lg:flex-row lg:items-center lg:justify-between lg:gap-[1.39vw]">
        <h2
          data-reveal="up"
          className="font-['Cormorant_Garamond',serif] text-[length:clamp(2.25rem,3.89vw,4.5rem)] leading-none lg:w-[32.5vw] lg:shrink-0 lg:whitespace-nowrap"
        >
          <span className="font-medium">
            A world shaped by
            <br />
          </span>
          <i className="font-normal">mood and memory.</i>
        </h2>

        <p
          data-reveal="up"
          style={{ "--reveal-delay": "150ms" }}
          className="font-['Manrope',sans-serif] text-[length:clamp(0.8rem,0.97vw,1rem)] lg:w-[30.76vw] lg:shrink-0"
        >
          Softness and intensity. Light and shadow. Familiar memories and unexpected moments. The
          world of d’Aamour lives in these contrasts translated into fragrances with distinct
          personalities.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:items-start lg:gap-[1.67vw]">
        <MoodCard
          src="/images/story/mood-1-light.png"
          alt="Two perfume bottles in soft warm light"
          title="Light"
          lines={["The beauty of a first impression.", "Luminous, effortless, alive."]}
          sizes="(min-width: 1024px) 28vw, 100vw"
          delay="200ms"
          className="aspect-[384/250]"
        />

        {/* Emotion: white frame around the image */}
        <div
          data-reveal="up"
          style={{ "--reveal-delay": "350ms" }}
          className="w-full rounded-2xl bg-white p-4"
        >
          <div className="group relative aspect-[352/416] w-full overflow-hidden rounded-xl">
            <Image
              src="/images/story/mood-2-emotion.png"
              alt="Hands unwrapping a perfume gift box with golden lights"
              fill
              sizes="(min-width: 1024px) 26vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent"
            />
            <MoodText
              title="Emotion"
              lines={["The feeling that stays.", "Intimate, expressive, personal."]}
            />
          </div>
        </div>

        <MoodCard
          src="/images/story/mood-3-presence.png"
          alt="Hand holding a perfume bottle against silk fabric"
          title="Presence"
          lines={["The trace you leave behind.", "Deep, confident, unforgettable."]}
          sizes="(min-width: 1024px) 28vw, 100vw"
          delay="500ms"
          className="aspect-[384/250] lg:mt-[7.5vw]"
        />
      </div>
    </section>
  );
}
