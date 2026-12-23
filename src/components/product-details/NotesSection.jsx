import Image from "next/image";
import { noteLayers } from "@/data/productDetails";
import { isRemote, mediaUrl, toArray } from "@/lib/api";
import ComingSoon from "@/components/ui/ComingSoon";

export default function NotesSection({ layers = [], discoverImage = "" }) {
  const notes = noteLayers
    .map((meta) => {
      const layer = layers.find((item) => item.layer_type === meta.id);
      if (!layer) return null;

      return {
        ...meta,
        title: layer.title || meta.title,
        description: layer.description || "",
        ingredients: toArray(layer.product_ingredients),
        icon: mediaUrl(layer.small_pic) || meta.icon,
      };
    })
    .filter(Boolean);

  if (notes.length === 0) return null;

  const bottle = discoverImage;

  return (
    <section className="section-x w-full bg-[#FDF6F6] py-10 text-[#202020] md:py-12 lg:pt-[54px] lg:pb-[57px]">
      <h2
        data-reveal="down"
        className="text-center font-(family-name:--font-cormorant) text-[32px] leading-none font-medium md:text-[40px] lg:text-[56px]"
      >
        Discover Every <span className="font-normal italic">Layers</span>
      </h2>

      <div className="mt-6 flex w-full flex-col gap-6 md:flex-row md:items-start lg:mt-8 lg:items-center lg:justify-between lg:gap-8">
        <div className="relative w-full md:max-w-[392px] lg:max-w-[700px] lg:flex-1 lg:py-[54px]">
          <span
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[225px] hidden w-0 border-l-[1.5px] border-dashed border-[#202020]/45 lg:block"
          />
          <span
            aria-hidden="true"
            className="absolute top-0 left-[221.5px] hidden size-2.5 -translate-x-px rounded-full bg-[#202020]/70 lg:block"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[221.5px] hidden size-2.5 -translate-x-px rounded-full bg-[#202020]/70 lg:block"
          />

          <ol className="flex flex-col gap-4 lg:gap-10">
            {notes.map((note, index) => (
              <li
                key={note.id}
                data-reveal="left"
                style={{ "--reveal-delay": index * 150 + "ms" }}
                className="group flex flex-col gap-3 border-b border-[#202020]/10 pb-4 last:border-b-0 last:pb-0 lg:flex-row lg:items-center lg:gap-0 lg:border-b-0 lg:pb-0"
              >
                <div className="flex items-center gap-2 lg:w-[200px] lg:shrink-0">
                  <Image
                    src={note.icon}
                    alt=""
                    width={note.iconSize.width}
                    height={note.iconSize.height}
                    unoptimized={isRemote(note.icon)}
                    className="hidden h-6 w-auto shrink-0 object-contain lg:block"
                  />
                  <p className="flex min-w-0 flex-col gap-1 lg:gap-1">
                    <span className="text-base leading-none whitespace-nowrap lg:text-sm lg:font-medium">
                      {note.label}
                    </span>
                    <span className="font-(family-name:--font-cormorant) text-lg leading-tight italic lg:text-2xl lg:leading-[1.1]">
                      {note.title}
                    </span>
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="relative hidden w-[3px] shrink-0 self-stretch rounded-full bg-[#202020]/35 transition-colors duration-300 group-hover:bg-[#202020] lg:ml-6 lg:block"
                />

                <div className="flex min-w-0 flex-col gap-3 lg:ml-8 lg:flex-1">
                  <p className="text-sm leading-[normal] lg:text-base">{note.description}</p>

                  <ul className="flex flex-wrap gap-2" aria-label={note.label + " ingredients"}>
                    {note.ingredients.map((ingredient) => (
                      <li
                        key={ingredient}
                        className="hover-chip-light cursor-default rounded-[50px] border border-black/15 bg-black/5 px-2 py-1 font-(family-name:--font-inter) text-sm leading-[normal] font-light text-black"
                      >
                        {ingredient}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div
          data-reveal="right"
          className="group order-first w-full shrink-0 cursor-pointer overflow-hidden rounded-xl transition-shadow duration-500 hover:shadow-[0_24px_48px_-18px_rgba(32,32,32,0.45)] md:order-none md:flex-1 lg:w-[435px] lg:flex-none lg:rounded-lg"
        >
          {bottle ? (
            <Image
              src={bottle}
              alt="Perfume layers"
              width={435}
              height={533}
              unoptimized={isRemote(bottle)}
              className="aspect-[361/320] w-full object-cover transition-[scale] duration-700 ease-out group-hover:scale-105 md:aspect-auto md:h-[433px] lg:aspect-[435/533] lg:h-auto"
            />
          ) : (
            <ComingSoon className="aspect-[361/320] w-full md:aspect-auto md:h-[433px] lg:aspect-[435/533] lg:h-auto" />
          )}
        </div>
      </div>
    </section>
  );
}
