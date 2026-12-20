"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import ProductCard from "@/components/ui/ProductCard";
import { loadProductsPage } from "@/app/products/actions";

const DEFAULT_KEY = JSON.stringify({ sortBy: "most-relevant", gender: null, families: [] });
const STEP = 9;
const LOADER_TIME = 1000;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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

export default function ProductGrid({
  initialProducts = [],
  hasNext: initialHasNext = false,
  footer,
}) {
  const { sortBy, gender, families } = useSelector((state) => state.productFilter);
  const [products, setProducts] = useState(initialProducts);
  const [shown, setShown] = useState(STEP);
  const [page, setPage] = useState(1);
  const [hasNext, setHasNext] = useState(initialHasNext);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const sentinelRef = useRef(null);
  const requestId = useRef(0);
  const lastKey = useRef(DEFAULT_KEY);
  const seenIds = useRef(new Set(initialProducts.map((product) => product.id)));

  const filterKey = JSON.stringify({ sortBy, gender, families });
  const filtering = filterKey !== DEFAULT_KEY;
  const visible = products.slice(0, shown);
  const canShowMore = shown < products.length || hasNext;

  const fetchPage = useCallback(
    async (nextPage) => {
      const id = ++requestId.current;
      const result = await loadProductsPage({ page: nextPage, sortBy, gender, families });
      if (id !== requestId.current) return null;
      if (!result) return false;

      if (nextPage === 1) seenIds.current = new Set();
      const fresh = result.items.filter((product) => !seenIds.current.has(product.id));
      fresh.forEach((product) => seenIds.current.add(product.id));

      setProducts((current) => (nextPage === 1 ? fresh : [...current, ...fresh]));
      setPage(nextPage);
      setHasNext(result.hasNext && fresh.length > 0);
      return true;
    },
    [sortBy, gender, families],
  );

  const reload = useCallback(async () => {
    setLoading(true);
    setFailed(false);
    setProducts([]);
    setShown(STEP);
    const ok = await fetchPage(1);
    if (ok === null) return;
    setLoading(false);
    if (!ok) setFailed(true);
  }, [fetchPage]);

  const showMore = useCallback(async () => {
    setLoading(true);
    setFailed(false);

    const needsFetch = shown + STEP > products.length && hasNext;
    const [ok] = await Promise.all([needsFetch ? fetchPage(page + 1) : true, wait(LOADER_TIME)]);
    if (ok === null) return;

    setLoading(false);
    if (!ok) {
      setFailed(true);
      return;
    }
    setShown((count) => count + STEP);
  }, [shown, products.length, hasNext, fetchPage, page]);

  useEffect(() => {
    if (filterKey === lastKey.current) return;
    lastKey.current = filterKey;
    reload();
  }, [filterKey, reload]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !canShowMore || loading || failed) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) showMore();
      },
      { rootMargin: "100px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [canShowMore, loading, failed, showMore]);

  return (
    <>
      <section className="section-x w-full bg-[#FDF6F6] pt-4 pb-9 lg:pt-6 lg:pb-16">
        <div className="grid w-full grid-cols-2 gap-x-3 gap-y-[11px] md:grid-cols-3 md:gap-4 lg:gap-x-6 lg:gap-y-8">
          {!loading && !failed && products.length === 0 && (
            <p className="col-span-full py-10 text-center text-sm text-[#818181]">
              {filtering ? "No products match these filters." : "Products will appear here soon."}
            </p>
          )}

          {visible.map((product, index) => (
            <div
              key={product.id}
              data-reveal="up"
              style={{ "--reveal-delay": (index % 3) * 120 + "ms" }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {(canShowMore || loading) && !failed && (
          <div
            ref={sentinelRef}
            className="mt-8 flex min-h-10 items-center justify-center lg:mt-12"
          >
            {loading && <Loader />}
          </div>
        )}

        {failed && (
          <div className="mt-8 flex flex-col items-center gap-3 lg:mt-12">
            <p className="text-sm text-[#818181]">Could not load products.</p>
            <button
              type="button"
              onClick={() => (products.length ? showMore() : reload())}
              className="rounded-full border border-[#958487] bg-[#F4F4F5] px-5 py-2 text-sm text-[#202020] hover:bg-white"
            >
              Try again
            </button>
          </div>
        )}
      </section>

      {((!canShowMore && !loading) || failed) && footer}
    </>
  );
}
