import Image from "next/image";

const notes = [
  { title: "Top", value: "Bergamot, Pink Pepper", position: "top-[111px] left-[calc(50%+88px)]" },
  { title: "Heart", value: "Neroli, Jasmine", position: "top-[225px] left-[calc(50%+34px)]" },
  { title: "Base", value: "Cedarwood, Musk", position: "top-[339px] left-[calc(50%+88px)]" },
];

export default function DesktopBestSeller() {
  return (
    <section className="w-full overflow-hidden bg-[#FDF6F6]">
      <div className="relative mx-auto h-[496px] max-w-[1440px]">
        <div className="absolute top-[61px] left-[120px] flex w-[423px] flex-col items-start gap-12">
          <div className="flex w-full flex-col gap-6">
            <div className="flex w-[318px] flex-col gap-1">
              <p className="text-base leading-[1.35] text-[#818181] uppercase">
                Signature Collection
              </p>

              <h2 className="font-(family-name:--font-cormorant) text-[56px] leading-none font-medium text-[#202020]">
                Our best <span className="font-normal italic">Seller</span>
              </h2>
            </div>

            <hr className="w-full border-[#202020]/10" />

            <div className="flex w-[402px] flex-col gap-2">
              <h3 className="font-(family-name:--font-cormorant) text-[40px] leading-none font-medium text-[#202020]">
                Éloria
              </h3>

              <p className="text-base leading-[normal] text-[#737373]">
                A graceful blend of neroli, bergamot, and cedarwood, created for an elegant scent
                that lingers beautifully.
              </p>

              <p className="font-(family-name:--font-cormorant) text-[40px] leading-none font-medium text-[#202020]">
                2,849.00
              </p>
            </div>
          </div>

          <button
            type="button"
            className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[linear-gradient(160deg,#484848_0%,#080808_75%)] px-8 py-4 text-base leading-[1.35] font-medium text-white shadow-[0_8px_10px_rgba(107,24,50,0.2)]"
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

        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          className="pointer-events-none absolute top-12 left-[calc(66.67%-24px)] size-100"
        >
          <circle
            cx="200"
            cy="200"
            r="199.5"
            fill="none"
            stroke="#737373"
            strokeWidth="1"
            strokeDasharray="10 6"
          />
        </svg>

        <Image
          src="/images/homepage/best-seller/best-seller.png"
          alt="Éloria perfume bottle"
          width={400}
          height={400}
          className="absolute top-12 left-[calc(66.67%+6px)] size-100 rounded-full object-cover"
        />

        {notes.map((note) => (
          <div key={note.title} className={`absolute flex w-[146px] flex-col gap-1 ${note.position}`}>
            <span className="text-base leading-[normal] font-medium text-[#202020]">
              {note.title}
            </span>
            <span className="text-sm leading-[normal] whitespace-nowrap text-[#737373]">
              {note.value}
            </span>
          </div>
        ))}

        <div className="absolute top-[427px] left-1/2 flex -translate-x-1/2 items-center gap-2.5">
          <span className="size-2 rounded-full border border-[#CCCCCC]" />
          <span className="h-2 w-8 rounded-full bg-[#202020]" />
          <span className="size-2 rounded-full border border-[#CCCCCC]" />
        </div>
      </div>
    </section>
  );
}
