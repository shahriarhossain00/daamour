import Image from "next/image";

export default function MobileProductCard({ product }) {
  return (
    <article className="relative aspect-[174.5/238.5] overflow-hidden rounded-[12px] bg-white">
      <Image
        src={product.image}
        alt={product.name}
        width={516}
        height={1030}
        style={{ height: product.imageHeight }}
        className="pointer-events-none absolute right-0 bottom-0 w-auto max-w-none"
      />

      {product.badge && (
        <span className="absolute top-3 left-3 z-10 rounded-[4px] border-[0.5px] border-[#404040]/20 bg-[#F4F4F4] px-2 py-1 text-[5.5px] leading-[1.35] text-[#404040]">
          {product.badge}
        </span>
      )}

      <div className="absolute top-[44.4%] left-3 z-10 flex flex-col gap-[22px]">
        <div className="flex flex-col gap-[7.4px] whitespace-nowrap">
          <h3 className="font-(family-name:--font-cormorant) text-base leading-none font-bold text-[#202020]">
            {product.name}
          </h3>

          <ul className="flex flex-col gap-[3.7px] text-[10px] leading-[1.35] text-[#818181]">
            {product.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>

        <p className="text-sm leading-none font-medium text-[#202020]">{product.price}</p>
      </div>
    </article>
  );
}
