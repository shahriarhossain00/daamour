import Image from "next/image";
import Link from "next/link";
import { isRemote } from "@/lib/api";
import ComingSoon from "@/components/ui/ComingSoon";

export default function ProductCard({ product }) {
  return (
    <Link
      href={"/products/" + product.id}
      aria-label={product.name + ", " + product.price}
      className="group hover-card block cursor-pointer rounded-[12.2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202020] md:rounded-2xl"
    >
      <article className="relative aspect-[174.5/238.5] overflow-hidden rounded-[12.2px] bg-white md:rounded-2xl lg:aspect-[384/515]">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            unoptimized={isRemote(product.image)}
            width={516}
            height={1030}
            className="pointer-events-none absolute right-0 bottom-0 h-[88%] w-[58%] object-cover object-bottom transition-transform duration-500 ease-out group-hover:scale-[1.07]"
          />
        ) : (
          <ComingSoon className="absolute right-0 bottom-0 h-[88%] w-[58%] rounded-tl-xl" />
        )}

        {product.badge && (
          <span className="absolute top-3 left-3 z-10 rounded-[4px] border-[0.5px] border-[#404040]/20 bg-[#F4F4F4] px-2 py-1 text-[5.5px] leading-[1.35] text-[#404040] md:top-[16.6px] md:left-4 md:rounded-[5px] md:border-[0.6px] md:px-[9.7px] md:py-[4.9px] md:text-[10px] lg:top-6 lg:left-6 lg:rounded-lg lg:border lg:px-4 lg:py-2 lg:text-xs">
            {product.badge}
          </span>
        )}

        <div className="absolute top-[44.4%] right-[calc(58%+0.5rem)] left-3 z-10 flex flex-col gap-[22px] md:top-[53.15%] md:left-4 md:gap-[29px] lg:top-auto lg:bottom-8 lg:left-6 lg:gap-12">
          <div className="flex flex-col gap-[7.4px] md:gap-[9.7px] lg:gap-4">
            <h3 className="line-clamp-2 font-(family-name:--font-cormorant) text-base leading-[1.05] font-bold break-words text-[#202020] md:text-xl lg:text-[28px] xl:text-[32px]">
              {product.name}
            </h3>

            <ul className="flex flex-col gap-[3.7px] text-[10px] leading-[1.35] text-[#818181] md:gap-[5px] lg:gap-2 lg:text-sm">
              {product.notes.map((note) => (
                <li key={note} className="truncate">
                  {note}
                </li>
              ))}
            </ul>
          </div>

          <p className="text-sm leading-none font-medium text-[#202020] md:text-base lg:text-2xl">
            {product.price}
          </p>
        </div>
      </article>
    </Link>
  );
}
