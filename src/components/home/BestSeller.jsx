import Image from "next/image";

const notes = [
  { title: "Top", value: "Bergamot, Pink Pepper" },
  { title: "Heart", value: "Neroli, Jasmine" },
  { title: "Base", value: "Cedarwood, Musk" },
];

export default function BestSeller() {
  return (
    <section className="w-full bg-[#FDF6F6] px-[120px] py-16">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-10">
        <div className="flex max-w-[420px] flex-col">
          <p className="text-base font-normal tracking-wide text-[#818181] uppercase">
            Signature Collection
          </p>

          <h2 className="mt-1 font-[var(--font-cormorant)] text-[56px] leading-none text-[#202020]">
            Our best <span className="italic font-normal">Seller</span>
          </h2>

          <hr className="my-7 border-[#E3D9D9]" />

          <h3 className="font-[var(--font-cormorant)] text-[40px] leading-none text-[#202020]">
            Éloria
          </h3>

          <p className="mt-3 max-w-[402px] text-base text-[#737373]">
            A graceful blend of neroli, bergamot, and cedarwood, created for an elegant scent that
            lingers beautifully.
          </p>

          <p className="mt-5 font-[var(--font-cormorant)] text-[40px] leading-none text-[#202020]">
            2,849.00
          </p>

          <button
            type="button"
            className="mt-12 flex w-fit items-center gap-2 rounded-full bg-[#202020] px-8 py-4 text-base font-medium text-white shadow-[0_8px_20px_rgba(32,32,32,0.25)]"
          >
            Read More
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

        <div className="flex items-center gap-12">
          <div className="flex flex-col gap-16">
            {notes.map((note) => (
              <div key={note.title} className="flex flex-col gap-1">
                <span className="text-base font-medium text-[#202020]">{note.title}</span>
                <span className="text-sm text-[#737373]">{note.value}</span>
              </div>
            ))}
          </div>

          <div className="shrink-0 rounded-full border border-dashed border-[#C9B8B8] p-3">
            <Image
              src="/images/best-seller.png"
              alt="Éloria perfume bottle"
              width={400}
              height={400}
              className="size-100 rounded-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto mt-6 flex max-w-[1200px] items-center justify-center gap-2">
        <span className="size-2 rounded-full bg-[#D9CFCF]" />
        <span className="h-2 w-6 rounded-full bg-[#202020]" />
        <span className="size-2 rounded-full bg-[#D9CFCF]" />
      </div>
    </section>
  );
}
