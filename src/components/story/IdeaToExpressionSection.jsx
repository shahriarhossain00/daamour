import Image from "next/image";
import Link from "next/link";

const steps = [
  {
    title: "Emotion,",
    subtitle: "It begins with a feeling.",
    text: "Every fragrance starts with a mood, memory, or character we want to express.",
  },
  {
    title: "Notes,",
    subtitle: "Finding its language.",
    text: "Notes are selected to translate that emotion into freshness, softness, warmth, or depth.",
  },
  {
    title: "Composition,",
    subtitle: "Creating the balance.",
    text: "Different notes are brought together to create a composition with its own evolving character.",
  },
  {
    title: "Expression,",
    subtitle: "Made to become yours.",
    text: "The finished fragrance leaves our story behind and becomes part of the person wearing it.",
  },
];

function ImageBox({ src, alt, sizes, className = "", delay = "0ms", animation = "up" }) {
  return (
    <div
      data-reveal={animation}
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
    </div>
  );
}

export default function IdeaToExpressionSection() {
  return (
    <section className="w-full overflow-hidden bg-[#fdf6f6] px-6 py-12 text-[#202020] md:px-12 lg:grid lg:grid-cols-[1fr_47.92vw] lg:px-[8.33vw] lg:py-[3.89vw]">
      {/* Left side */}
      <div className="flex flex-col">
        <h2
          data-reveal="up"
          className="font-['Cormorant_Garamond',serif] text-[length:clamp(2.25rem,3.89vw,4.5rem)] leading-none lg:whitespace-nowrap"
        >
          <span className="font-medium">
            From an idea
            <br />
          </span>
          <i className="font-normal">to an expression.</i>
        </h2>

        <div data-reveal="up" style={{ "--reveal-delay": "150ms" }} className="mt-8 self-start">
          <Link
            href="/products"
            className="hover-lift flex items-center justify-center gap-2 rounded-full bg-[#202020] px-8 py-4 font-['Manrope',sans-serif] text-base leading-[135%] font-medium text-white shadow-[0px_8px_20px_rgba(107,24,50,0.2),7px_5px_12px_rgba(255,255,255,0.2)_inset,-7px_-5px_12px_#000_inset]"
          >
            All Products
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5"
            >
              <path d="M4 12h16M14 6l6 6-6 6" />
            </svg>
          </Link>
        </div>

        <ol className="mt-10 flex max-w-[367px] flex-col gap-6 lg:mt-[4vw] lg:max-w-[25.5vw]">
          {steps.map((step, index) => (
            <li
              key={step.title}
              data-reveal="up"
              style={{ "--reveal-delay": `${300 + index * 150}ms` }}
              className={`flex flex-col gap-2 ${index === 0 ? "text-[#202020]" : "text-[#737373]"}`}
            >
              <div className="flex items-center gap-1 font-['Cormorant_Garamond',serif] text-[length:clamp(1.25rem,1.67vw,2rem)] leading-[105%]">
                <span aria-hidden="true" className="h-0.5 w-5 shrink-0 rounded-full bg-current" />
                <span>
                  {step.title} {step.subtitle}
                </span>
              </div>
              <p className="font-['Manrope',sans-serif] text-[length:clamp(0.8rem,0.97vw,1rem)]">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>

      {/* Right side images */}
      <div className="mt-10 flex flex-col gap-4 lg:mt-0 lg:gap-[1.67vw]">
        <ImageBox
          src="/images/story/idea-1.png"
          alt="Fragrance bottle among wild flowers in a meadow"
          sizes="(min-width: 1024px) 48vw, 100vw"
          className="aspect-[690/370]"
          delay="200ms"
          animation="right"
        />

        <div className="grid grid-cols-2 gap-4 lg:gap-[1.67vw]">
          <ImageBox
            src="/images/story/idea-2.png"
            alt="Golden perfume bottle surrounded by soft flowers"
            sizes="(min-width: 1024px) 23vw, 50vw"
            className="aspect-[333/218]"
            delay="400ms"
          />
          <ImageBox
            src="/images/story/idea-3.png"
            alt="Hand holding a perfume bottle"
            sizes="(min-width: 1024px) 23vw, 50vw"
            className="aspect-[333/218]"
            delay="550ms"
          />
        </div>
      </div>
    </section>
  );
}
