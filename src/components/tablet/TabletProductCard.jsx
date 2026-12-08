import Image from "next/image";

export default function TabletProductCard({ product }) {
  return (
    <article className="relative aspect-[229/313] overflow-hidden rounded-2xl bg-white">
      <Image
        src={product.image}
        alt={product.name}
        width={516}
        height={1030}
        style={{ height: product.imageHeight }}
        className="pointer-events-none absolute right-0 bottom-0 w-auto max-w-none"
      />

      {product.badge && (
        <span className="absolute top-[16.6px] left-4 z-10 rounded-[5px] border-[0.6px] border-[#404040]/20 bg-[#F4F4F4] px-[9.7px] py-[4.9px] text-[10px] leading-[1.35] text-[#404040]">
          {product.badge}
        </span>
      )}

      <div className="absolute top-[53.15%] left-4 z-10 flex flex-col gap-[29px]">
        <div className="flex flex-col gap-[9.7px] whitespace-nowrap">
          <h3 className="font-(family-name:--font-cormorant) text-xl leading-none font-bold text-[#202020]">
            {product.name}
          </h3>

          <ul className="flex flex-col gap-[5px] text-[10px] leading-[1.35] text-[#818181]">
            {product.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>

        <p className="text-base leading-none font-medium text-[#202020]">{product.price}</p>
      </div>
    </article>
  );
}
