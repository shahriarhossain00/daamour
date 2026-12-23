"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { searchAllProducts } from "@/app/products/actions";
import { isRemote } from "@/lib/api";

let cachedProducts = null;
let pendingRequest = null;

function loadProducts() {
  if (cachedProducts) return Promise.resolve(cachedProducts);
  if (!pendingRequest) {
    pendingRequest = searchAllProducts()
      .then((items) => {
        if (items) cachedProducts = items;
        return items;
      })
      .catch(() => null)
      .finally(() => {
        pendingRequest = null;
      });
  }
  return pendingRequest;
}

function matches(product, words) {
  const text = (product.name + " " + product.notes.join(" ")).toLowerCase();
  return words.every((word) => text.includes(word));
}

export default function SearchModal({ isOpen, onClose, className = "" }) {
  const router = useRouter();
  const pathname = usePathname();
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState(cachedProducts);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState(-1);
  const [lastPath, setLastPath] = useState(pathname);
  const [wasOpen, setWasOpen] = useState(isOpen);

  if (lastPath !== pathname) {
    setLastPath(pathname);
    setQuery("");
    setActive(-1);
  }

  if (wasOpen !== isOpen) {
    setWasOpen(isOpen);
    if (!isOpen) {
      setQuery("");
      setActive(-1);
    }
  }

  useEffect(() => {
    if (!isOpen || products) return undefined;
    let alive = true;

    loadProducts().then((items) => {
      if (!alive) return;
      if (items) {
        setProducts(items);
        setFailed(false);
      } else {
        setFailed(true);
      }
    });

    return () => {
      alive = false;
    };
  }, [isOpen, products]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    const timer = setTimeout(() => inputRef.current?.focus(), 50);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearTimeout(timer);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (active < 0) return;
    const row = listRef.current?.children[active];
    row?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const hasQuery = words.length > 0;
  const results = hasQuery && products ? products.filter((item) => matches(item, words)) : [];
  const loading = hasQuery && !products && !failed;

  const changeQuery = (event) => {
    setQuery(event.target.value);
    setActive(-1);
  };

  const handleInputKey = (event) => {
    if (!results.length) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((value) => (value + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((value) => (value <= 0 ? results.length - 1 : value - 1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const product = results[active < 0 ? 0 : active];
      router.push("/products/" + product.id);
      onClose();
    }
  };

  const retry = () => {
    setFailed(false);
    setProducts(null);
  };

  return (
    <div
      role="search"
      inert={!isOpen}
      className={
        "z-[60] flex flex-col overflow-hidden rounded-xl border border-black/10 bg-white text-left text-[#202020] shadow-xl transition-[opacity,translate] duration-200 ease-out " +
        (isOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0") +
        " " +
        className
      }
    >
      <div className="flex items-center gap-3 px-4 py-3">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="size-5 shrink-0 text-[#595959]"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          value={query}
          onChange={changeQuery}
          onKeyDown={handleInputKey}
          placeholder="Search products..."
          aria-label="Search products"
          aria-controls="product-search-results"
          aria-expanded={results.length > 0}
          aria-activedescendant={active >= 0 ? "search-item-" + active : undefined}
          className="min-w-0 flex-1 bg-transparent text-base leading-[normal] outline-none placeholder:text-[#958487]"
        />
        {results.length > 0 && (
          <span aria-live="polite" className="shrink-0 text-xs whitespace-nowrap text-[#818181]">
            {results.length + (results.length === 1 ? " product" : " products")}
          </span>
        )}
      </div>

      {hasQuery && (
        <div className="border-t border-black/5">
          {loading && <p className="px-4 py-4 text-sm text-[#818181]">Searching...</p>}

          {failed && (
            <div className="flex items-center justify-between gap-3 px-4 py-4 text-sm text-[#b91c1c]">
              <p>Could not load products.</p>
              <button
                type="button"
                onClick={retry}
                className="cursor-pointer rounded-full border border-black/10 px-3 py-1 text-xs text-[#202020] transition-colors hover:bg-[#202020] hover:text-white"
              >
                Try again
              </button>
            </div>
          )}

          {products && results.length === 0 && (
            <p className="px-4 py-4 text-sm text-[#818181]">
              {"No products found for “" + query.trim() + "”"}
            </p>
          )}

          {results.length > 0 && (
            <ul
              ref={listRef}
              id="product-search-results"
              role="listbox"
              className="max-h-[360px] overflow-y-auto overscroll-contain py-1"
            >
              {results.map((product, index) => (
                <li
                  key={product.id}
                  id={"search-item-" + index}
                  role="option"
                  aria-selected={index === active}
                >
                  <Link
                    href={"/products/" + product.id}
                    onClick={onClose}
                    onMouseEnter={() => setActive(index)}
                    className={
                      "flex cursor-pointer items-center gap-3 px-4 py-2 transition-colors " +
                      (index === active ? "bg-[#FDF6F6]" : "hover:bg-[#FDF6F6]")
                    }
                  >
                    <span className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-[#F4F4F4]">
                      {product.image && (
                        <Image
                          src={product.image}
                          alt=""
                          fill
                          sizes="56px"
                          unoptimized={isRemote(product.image)}
                          className="object-contain p-1"
                        />
                      )}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className="truncate font-(family-name:--font-cormorant) text-lg leading-tight font-semibold">
                        {product.name}
                      </span>
                      {product.notes.length > 0 && (
                        <span className="truncate text-xs text-[#818181]">
                          {product.notes.join(" • ")}
                        </span>
                      )}
                    </span>
                    <span className="shrink-0 text-sm font-medium whitespace-nowrap">
                      {product.price}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
