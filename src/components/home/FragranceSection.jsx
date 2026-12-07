import Image from "next/image";

const circles = [
  {
    label: "Woody",
    image: "/images/notes/note-woody.png",
    top: "20%",
    left: "53%",
    lineWidth: "4vw",
    lineRotate: 35,
  },
  {
    label: "Oriental",
    image: "/images/notes/note-oriental.png",
    top: "42%",
    left: "50%",
    lineWidth: "4vw",
    lineRotate: 0,
  },
  {
    label: "Amber",
    image: "/images/notes/note-amber.png",
    top: "63%",
    left: "53%",
    lineWidth: "4vw",
    lineRotate: -32,
  },
];

const chips = ["Bergamot", "Saffron", "Pink Pepper", "Sandalwood", "Musk"];

export default function FragranceSection() {
  return (
    <section className="relative aspect-[2880/1280] w-full overflow-hidden text-white">
      <Image
        src="/images/fragrance-bg.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="absolute top-[11%] left-[5%]">
        <h2 className="font-[family-name:var(--font-cormorant)] text-[3vw] leading-none font-medium whitespace-nowrap">
          A fragrance
          <br />
          <span className="italic font-normal">with a presence.</span>
        </h2>
        <p className="mt-[1.2vw] max-w-[17vw] text-[0.95vw] text-white/80">
          A refined composition created to represent the character, vision, and creative spirit of
          d'Aamour.
        </p>
      </div>

      <button
        type="button"
        className="absolute top-[12%] right-[6%] flex items-center justify-center overflow-hidden rounded-full border border-white bg-white px-[1.8vw] py-[0.9vw] text-[0.95vw] font-medium text-[#202020]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[1.8vw] -left-[1.5vw] size-[3.5vw] rounded-full bg-[radial-gradient(80%_80%_at_50%_50%,#0B0D12_0%,transparent_100%)] blur-[1.5vw]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-[0.6vw] -bottom-[2.5vw] size-[3.5vw] rounded-full bg-[radial-gradient(80%_80%_at_50%_50%,#0B0D12_0%,transparent_100%)] blur-[1.5vw]"
        />
        <span className="relative z-10">Discover More</span>
      </button>

      <div className="absolute top-[64%] left-[5%] max-w-[17vw]">
        <h3 className="font-[family-name:var(--font-cormorant)] text-[1.8vw] leading-none">
          Noir Élixir
        </h3>
        <p className="mt-[0.7vw] text-[0.95vw] text-white/80">
          A refined composition created to represent the character, vision and creative direction of
          the brand.
        </p>
      </div>

      {circles.map((c) => (
        <div
          key={c.label}
          className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[0.4vw]"
          style={{ top: c.top, left: c.left }}
        >
          <div className="relative flex size-[4.6vw] items-center justify-center rounded-full bg-white p-[0.5vw] shadow-[0_0_1.5vw_rgba(255,255,255,0.25)]">
            <Image
              src={c.image}
              alt={c.label}
              width={56}
              height={56}
              className="size-[3vw] rounded-full object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute top-1/2 left-full h-px origin-left border-t border-dashed border-white/60"
              style={{ width: c.lineWidth, transform: `rotate(${c.lineRotate}deg)` }}
            />
          </div>
          <span className="text-[0.8vw] font-medium">{c.label}</span>
        </div>
      ))}

      <div className="absolute top-[47%] left-[68%] flex max-w-[15vw] flex-wrap gap-[0.6vw]">
        {chips.map((chip) => (
          <span
            key={chip}
            className="rounded-full border border-white/40 bg-white/5 px-[1vw] py-[0.5vw] text-[0.95vw] backdrop-blur-sm"
          >
            {chip}
          </span>
        ))}
      </div>
    </section>
  );
}
