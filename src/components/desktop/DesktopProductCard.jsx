import Image from "next/image";

export default function DesktopProductCard({ product }) {
  return (
    <article className="relative aspect-[384/515] overflow-hidden rounded-2xl bg-white">
      <Image
        src={product.image}
        alt={product.name}
        width={516}
        height={1030}
        style={{ height: product.imageHeight }}
        className="pointer-events-none absolute right-0 bottom-0 w-auto max-w-none"
      />

      {product.badge && (
        <span className="absolute top-6 left-6 z-10 rounded-lg border border-[#D5D5D5] bg-[#F2F2F2] px-4 py-2 text-xs font-normal text-[#202020]">
          {product.badge}
        </span>
      )}

      <div className="absolute bottom-8 left-6 z-10 flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <h3 className="font-(family-name:--font-cormorant) text-[32px] leading-none font-bold text-[#202020]">
            {product.name}
          </h3>

          <ul className="flex flex-col gap-2 text-sm leading-[normal] font-normal text-[#818181]">
            {product.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>

        <p className="text-2xl leading-none font-medium text-[#202020]">{product.price}</p>
      </div>
    </article>
  );
}
