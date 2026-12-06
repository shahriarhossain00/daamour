import Image from "next/image";

export default function ProductCard({ product }) {
  return (
    <article className="relative flex aspect-[384/515] flex-col overflow-hidden rounded-2xl bg-white p-4 pb-6">
      {product.badge && (
        <span className="z-10 w-fit rounded-md bg-[#F2F2F2] px-3 py-1.5 text-xs font-medium text-[#202020]">
          {product.badge}
        </span>
      )}

      <Image
        src={product.image}
        alt={product.name}
        width={400}
        height={527}
        className="pointer-events-none absolute inset-0 h-full w-full object-contain object-top p-2"
      />

      <div className="z-10 mt-auto flex flex-col gap-2">
        <h3 className="font-[var(--font-cormorant)] text-3xl font-semibold text-[#202020]">
          {product.name}
        </h3>

        <ul className="flex flex-col text-sm text-[#818181]">
          {product.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>

        <p className="mt-2 text-lg font-medium text-[#202020]">{product.price}</p>
      </div>
    </article>
  );
}