import Image from "next/image";

const notes = [
  { title: "Top", value: "Bergamot, Pink Pepper", position: "top-0 left-[21px]" },
  { title: "Heart", value: "Neroli, Jasmine", position: "top-[114px] left-0" },
  { title: "Base", value: "Cedarwood, Musk", position: "top-[228px] left-[34px]" },
];

export default function TabletBestSeller() {
  return (
    <section className="relative h-[447px] w-full overflow-hidden bg-[#FDF6F6]">
      <div className="absolute top-[calc(50%-16px)] left-6 flex w-[226px] -translate-y-1/2 flex-col items-start gap-8">
        <div className="flex w-full flex-col gap-6">
          <div className="flex w-[318px] flex-col gap-1">
            <p className="text-sm leading-[1.35] text-[#818181] uppercase">Signature Collection</p>

            <h2 className="font-(family-name:--font-cormorant) text-[40px] leading-none font-medium text-[#202020]">
              Our best <span className="font-normal italic">Seller</span>
            </h2>
          </div>

          <hr className="w-full border-[#202020]/10" />

          <div className="flex flex-col gap-2">
            <h3 className="font-(family-name:--font-cormorant) text-[32px] leading-none font-medium text-[#202020]">
              Éloria
            </h3>

            <p className="text-xs leading-[normal] text-[#737373]">
              A graceful blend of neroli, bergamot, and cedarwood, created for an elegant scent that
              lingers beautifully.
            </p>

            <p className="font-(family-name:--font-cormorant) text-[32px] leading-none font-medium text-[#202020]">
              2,849.00
            </p>
          </div>
        </div>

        <button
          type="button"
          className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[linear-gradient(160deg,#484848_0%,#080808_75%)] px-6 py-3 text-base leading-[1.35] font-medium tracking-[-0.02em] text-white shadow-[0_8px_10px_rgba(107,24,50,0.2)]"
        >
          Read More
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M5 12h14M13 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="absolute top-[72px] right-[23px] h-[270px] w-[391px]">
        <svg
          aria-hidden="true"
          viewBox="0 0 266 266"
          className="pointer-events-none absolute top-[4px] left-[105px] size-[266px]"
        >
          <circle
            cx="133"
            cy="133"
            r="132.5"
            fill="none"
            stroke="#737373"
            strokeWidth="1"
            strokeDasharray="8 5"
          />
        </svg>

        <Image
          src="/images/homepage/best-seller/best-seller.png"
          alt="Éloria perfume bottle"
          width={266}
          height={266}
          className="absolute top-[4px] left-[125px] size-[266px] rounded-full object-cover"
        />

        {notes.map((note) => (
          <div key={note.title} className={`absolute flex flex-col gap-1 ${note.position}`}>
            <span className="text-sm leading-[normal] font-medium text-[#202020]">
              {note.title}
            </span>
            <span className="text-xs leading-[normal] whitespace-nowrap text-[#737373]">
              {note.value}
            </span>
          </div>
        ))}
      </div>

      <div className="absolute top-[391px] left-1/2 flex -translate-x-1/2 items-center gap-2.5">
        <span className="size-2 rounded-full border border-[#CCCCCC]" />
        <span className="h-2 w-8 rounded-full bg-[#202020]" />
        <span className="size-2 rounded-full border border-[#CCCCCC]" />
      </div>
    </section>
  );
}
