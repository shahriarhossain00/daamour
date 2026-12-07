import Image from "next/image";

const notes = [
  { title: "Top", value: "Bergamot, Pink Pepper" },
  { title: "Heart", value: "Neroli, Jasmine" },
  { title: "Base", value: "Cedarwood, Musk" },
];

export default function BestSeller() {
  return (
    <section className="w-full overflow-hidden bg-[#FDF6F6] px-[120px] py-16">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-10">
        <div className="flex max-w-[420px] flex-col items-start">
          <div className="flex flex-col items-start gap-2">
            <p className="text-base font-normal text-[#818181] uppercase">Signature Collection</p>

            <h2 className="font-[family-name:var(--font-cormorant)] text-[56px] leading-none font-medium text-[#202020]">
              Our best <span className="italic font-normal">Seller</span>
            </h2>
          </div>

          {/* Divider */}
          <hr className="my-6 w-full border-[#202020]/10" />

          {/* Product Details */}
          <div className="flex flex-col items-start gap-3">
            <h3 className="font-[family-name:var(--font-cormorant)] text-[40px] leading-none font-medium text-[#202020]">
              Éloria
            </h3>

            <p className="max-w-[402px] text-base leading-[1.4] font-normal text-[#818181]">
              A graceful blend of neroli, bergamot, and cedarwood, created for an elegant scent that
              lingers beautifully.
            </p>

            <p className="mt-2 font-[family-name:var(--font-cormorant)] text-[40px] leading-none font-medium text-[#202020]">
              2,849.00
            </p>
          </div>

          {/* Read More Button */}
          <button
            type="button"
            className="relative mt-12 flex w-fit cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full bg-[#202020] px-8 py-4 text-base font-normal text-white shadow-[0_8px_20px_rgba(100,50,60,0.25)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-9 -left-7.75 size-18 rounded-full bg-white/50 blur-[30px]"
            />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -bottom-13 size-18 rounded-full bg-black blur-[25px]"
            />

            <span className="relative z-10">Read More</span>

            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="relative z-10"
            >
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

        {/* Fragrance Notes and Product Image */}
        <div className="relative h-[400px] w-[620px] shrink-0">
          {/* Fragrance Notes */}
          <div className="absolute inset-y-0 left-0 flex w-[220px] flex-col justify-evenly">
            {notes.map((note) => (
              <div
                key={note.title}
                className={`flex flex-col gap-1 ${note.title === "Heart" ? "ml-0" : "ml-[54px]"}`}
              >
                <span className="text-base leading-normal font-medium text-[#202020]">
                  {note.title}
                </span>

                <span className="text-sm leading-normal font-normal whitespace-nowrap text-[#818181]">
                  {note.value}
                </span>
              </div>
            ))}
          </div>

          {/* Product Image */}
          <div className="absolute top-0 right-0 size-100">
            {/* Dashed Circle */}
            <svg
              aria-hidden="true"
              viewBox="0 0 400 400"
              className="pointer-events-none absolute top-0 -left-8 size-100"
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
              src="/images/best-seller.png"
              alt="Éloria perfume bottle"
              width={400}
              height={400}
              className="relative z-10 size-100 rounded-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Slider Indicators */}
      <div className="mx-auto mt-6 flex max-w-[1200px] items-center justify-center gap-2">
        <span className="size-2 rounded-full bg-[#D9CFCF]" />
        <span className="h-2 w-6 rounded-full bg-[#202020]" />
        <span className="size-2 rounded-full bg-[#D9CFCF]" />
      </div>
    </section>
  );
}
