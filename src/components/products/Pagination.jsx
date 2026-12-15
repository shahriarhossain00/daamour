import Link from "next/link";

const hrefFor = (page) => (page === 1 ? "/products" : `/products?page=${page}`);

function pageItems(current, total) {
  const wanted = new Set([1, total, current - 1, current, current + 1]);
  const pages = [...wanted].filter((page) => page >= 1 && page <= total).sort((a, b) => a - b);

  return pages.flatMap((page, index) =>
    index > 0 && page - pages[index - 1] > 1 ? [`gap-${page}`, page] : [page],
  );
}

const base =
  "flex size-9 items-center justify-center rounded-full border text-sm leading-none md:size-10 md:text-base";

function Arrow({ direction, target }) {
  const isPrevious = direction === "previous";

  const icon = (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d={isPrevious ? "m10 4-4 4 4 4" : "m6 4 4 4-4 4"}
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  if (!target) {
    return (
      <span aria-hidden="true" className={`${base} border-[#D0D5DD] text-[#D0D5DD]`}>
        {icon}
      </span>
    );
  }

  return (
    <Link
      href={hrefFor(target)}
      aria-label={isPrevious ? "Previous page" : "Next page"}
      className={`${base} border-[#958487] bg-[#F4F4F4] text-[#202020] hover:bg-white`}
    >
      {icon}
    </Link>
  );
}

export default function Pagination({ page, totalPages }) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Pagination"
      className="mt-8 flex flex-wrap items-center justify-center gap-2 lg:mt-12"
    >
      <Arrow direction="previous" target={page > 1 ? page - 1 : null} />

      {pageItems(page, totalPages).map((item) =>
        typeof item === "string" ? (
          <span key={item} aria-hidden="true" className="px-1 text-[#958487]">
            …
          </span>
        ) : item === page ? (
          <span
            key={item}
            aria-current="page"
            className={`${base} border-[#202020] bg-[#202020] text-white`}
          >
            {item}
          </span>
        ) : (
          <Link
            key={item}
            href={hrefFor(item)}
            aria-label={`Page ${item}`}
            className={`${base} border-[#958487] bg-[#F4F4F4] text-[#595959] hover:bg-white`}
          >
            {item}
          </Link>
        ),
      )}

      <Arrow direction="next" target={page < totalPages ? page + 1 : null} />
    </nav>
  );
}
