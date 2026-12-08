import Image from "next/image";

const circles = [
  {
    label: "Woody",
    image: "/images/homepage/notes/note-woody.png",
    top: "27.8%",
    left: "48.5%",
    lineTop: "83%",
    lineLeft: "88%",
    lineWidth: "4.5vw",
    lineRotate: 40,
  },
  {
    label: "Oriental",
    image: "/images/homepage/notes/note-oriental.png",
    top: "52.6%",
    left: "44.2%",
    lineTop: "50%",
    lineLeft: "100%",
    lineWidth: "7vw",
    lineRotate: 0,
  },
  {
    label: "Amber",
    image: "/images/homepage/notes/note-amber.png",
    top: "77.4%",
    left: "48.5%",
    lineTop: "30%",
    lineLeft: "96%",
    lineWidth: "4.5vw",
    lineRotate: -32,
  },
];

const chips = ["Bergamot", "Saffron", "Pink Pepper", "Sandalwood", "Musk"];

export default function DesktopFragrance() {
  return (
    <section className="relative aspect-[2880/1280] w-full overflow-hidden text-white">
      <Image
        src="/images/homepage/fragrance/fragrance-bg.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="absolute top-[10%] left-[6.9%]">
        <h2 className="font-[family-name:var(--font-cormorant)] text-[3.8vw] leading-none font-medium whitespace-nowrap">
          A fragrance
          <br />
          <span className="italic font-normal">with a presence.</span>
        </h2>

        <p className="mt-[1.2vw] max-w-[24vw] text-[1.15vw] text-white/90">
          A refined composition created to represent the character, vision, and creative spirit of
          d&apos;Aamour.
        </p>
      </div>
      <button
        type="button"
        className="absolute top-[10.8%] right-[5.9%] flex h-[4vw] w-[12.3vw] cursor-pointer items-center justify-center overflow-hidden rounded-full border border-white bg-white text-[1.1vw] font-normal whitespace-nowrap text-[#202020]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[2.3vw] -left-[2.6vw] size-[5vw] rounded-full bg-[#0B0D12]/40 blur-[2.2vw]"
        />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-[1vw] -bottom-[3vw] size-[5vw] rounded-full bg-[#0B0D12]/40 blur-[2.2vw]"
        />

        <span className="relative z-10 text-[#202020]">Discover More</span>
      </button>

      <div className="absolute top-[68.5%] left-[6.9%] max-w-[24vw]">
        <h3 className="font-[family-name:var(--font-cormorant)] text-[1.8vw] leading-none">
          Noir Élixir
        </h3>

        <p className="mt-[0.7vw] text-[1.15vw] leading-[1.5] text-white/90">
          A refined composition created to represent the character, vision and creative direction of
          the brand.
        </p>
      </div>

      {circles.map((c) => (
        <div
          key={c.label}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ top: c.top, left: c.left }}
        >
          <div className="relative flex size-[7.4vw] items-center justify-center rounded-full bg-white/30 p-[0.55vw]">
            <div className="flex h-full w-full flex-col items-center justify-center gap-[0.3vw] rounded-full bg-white">
              <Image
                src={c.image}
                alt={c.label}
                width={56}
                height={56}
                className="size-[2.5vw] object-contain"
              />

              <span className="text-[1vw] font-normal text-[#202020]">{c.label}</span>
            </div>

            <span
              aria-hidden="true"
              className="pointer-events-none absolute origin-left"
              style={{
                top: c.lineTop,
                left: c.lineLeft,
                width: c.lineWidth,
                height: "0.08vw",
                transform: `rotate(${c.lineRotate}deg)`,
                backgroundImage:
                  "repeating-linear-gradient(to right, rgba(255,255,255,0.9) 0 0.6vw, transparent 0.6vw 1.1vw)",
              }}
            />
          </div>
        </div>
      ))}

      <div className="absolute top-[67%] left-[74.8%] flex max-w-[19vw] flex-wrap gap-x-[0.35vw] gap-y-[0.3vw]">
        {chips.map((chip) => (
          <span
            key={chip}
            className="rounded-full border border-white/20 bg-white/5 px-[1.2vw] py-[0.4vw] text-[1.05vw] leading-[1.4] font-light whitespace-nowrap text-white/90 backdrop-blur-sm"
          >
            {chip}
          </span>
        ))}
      </div>
    </section>
  );
}
