"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import ProductCard from "@/components/ui/ProductCard";
import { loadAllProducts, loadProductsPage } from "@/app/products/actions";

const sorters = {
  "best-selling": (a, b) => Number(b.bestSelling) - Number(a.bestSelling),
  "new-arrival": (a, b) => Number(b.newArrival) - Number(a.newArrival),
  "price-low-high": (a, b) => a.priceValue - b.priceValue,
  "price-high-low": (a, b) => b.priceValue - a.priceValue,
};

function applyFilters(list, { sortBy, gender, families }) {
  const filtered = list.filter(
    (product) =>
      (!gender || product.gender === gender) &&
      (families.length === 0 || families.some((id) => product.familyIds.includes(id))),
  );
  const sorter = sorters[sortBy];
  return sorter ? [...filtered].sort(sorter) : filtered;
}

function Loader() {
  return (
    <div role="status" aria-label="Loading more products" className="flex justify-center">
      <svg viewBox="0 0 24 24" fill="none" className="animate-spin-slow size-6 text-[#958487]">
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="2 4"
        />
      </svg>
    </div>
  );
}

export default function ProductGrid({ initialProducts = [], totalPages = 1, footer }) {
  const [products, setProducts] = useState(initialProducts);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const sentinelRef = useRef(null);
  const busy = useRef(false);

  const filters = useSelector((state) => state.productFilter);
  const [allProducts, setAllProducts] = useState(null);
  const [allFailed, setAllFailed] = useState(false);

  const hasMore = page < totalPages;
  const filtering =
    Boolean(filters.gender) || filters.families.length > 0 || filters.sortBy !== "most-relevant";
  const loadingAll = filtering && !allProducts && !allFailed;
  const shown = filtering ? applyFilters(allProducts ?? [], filters) : products;

  const loadMore = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    setLoading(true);
    setFailed(false);

    try {
      const result = await loadProductsPage(page + 1);
      if (!result) throw new Error("Could not load products");

      setProducts((current) => {
        const seen = new Set(current.map((product) => product.id));
        return [...current, ...result.items.filter((product) => !seen.has(product.id))];
      });
      setPage((current) => current + 1);
    } catch {
      setFailed(true);
    } finally {
      busy.current = false;
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    if (!loadingAll) return;
    let active = true;

    loadAllProducts().then((items) => {
      if (!active) return;
      if (items) setAllProducts(items);
      else setAllFailed(true);
    });

    return () => {
      active = false;
    };
  }, [loadingAll]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || filtering || !hasMore || failed) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) loadMore();
      },
      { rootMargin: "100px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [filtering, hasMore, failed, loadMore]);

  return (
    <>
      <section className="section-x w-full bg-[#FDF6F6] pt-4 pb-9 lg:pt-6 lg:pb-16">
        <div className="grid w-full grid-cols-2 gap-x-3 gap-y-[11px] md:grid-cols-3 md:gap-4 lg:gap-x-6 lg:gap-y-8">
          {!loadingAll && !allFailed && shown.length === 0 && (
            <p className="col-span-full py-10 text-center text-sm text-[#818181]">
              {filtering ? "No products match these filters." : "Products will appear here soon."}
            </p>
          )}

          {shown.map((product, index) => (
            <div
              key={product.id}
              data-reveal="up"
              style={{ "--reveal-delay": `${(index % 3) * 120}ms` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {loadingAll && (
          <div className="mt-8 flex min-h-10 items-center justify-center lg:mt-12">
            <Loader />
          </div>
        )}

        {filtering && allFailed && (
          <div className="mt-8 flex flex-col items-center gap-3 lg:mt-12">
            <p className="text-sm text-[#818181]">Could not load products.</p>
            <button
              type="button"
              onClick={() => setAllFailed(false)}
              className="rounded-full border border-[#958487] bg-[#F4F4F5] px-5 py-2 text-sm text-[#202020] hover:bg-white"
            >
              Try again
            </button>
          </div>
        )}

        {!filtering && hasMore && !failed && (
          <div
            ref={sentinelRef}
            className="mt-8 flex min-h-10 items-center justify-center lg:mt-12"
          >
            {loading && <Loader />}
          </div>
        )}

        {!filtering && failed && (
          <div className="mt-8 flex flex-col items-center gap-3 lg:mt-12">
            <p className="text-sm text-[#818181]">Could not load more products.</p>
            <button
              type="button"
              onClick={loadMore}
              className="rounded-full border border-[#958487] bg-[#F4F4F5] px-5 py-2 text-sm text-[#202020] hover:bg-white"
            >
              Try again
            </button>
          </div>
        )}
      </section>
      {(filtering ? !loadingAll : !hasMore || failed) && footer}
    </>
  );
}
