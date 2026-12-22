"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";

const ALL = "page-search";
const ACTIVE = "page-search-active";
const SKIP = "SCRIPT,STYLE,NOSCRIPT,TEXTAREA,INPUT,SELECT,BUTTON,SVG";

function canHighlight() {
  return typeof CSS !== "undefined" && "highlights" in CSS && typeof Highlight !== "undefined";
}

function clearHighlights() {
  if (!canHighlight()) return;
  CSS.highlights.delete(ALL);
  CSS.highlights.delete(ACTIVE);
}

function isVisible(element) {
  if (!element) return false;
  if (element.closest("[role='search'],[aria-hidden='true'],[inert]")) return false;
  if (typeof element.checkVisibility === "function") return element.checkVisibility();
  return element.getClientRects().length > 0;
}

function findMatches(query) {
  const root = document.querySelector("main") || document.body;
  const text = query.trim().toLowerCase();
  const ranges = [];
  if (!text) return ranges;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || parent.closest(SKIP)) return NodeFilter.FILTER_REJECT;
      if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      return isVisible(parent) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });

  let node = walker.nextNode();
  while (node) {
    const value = node.nodeValue.toLowerCase();
    let index = value.indexOf(text);
    while (index !== -1) {
      const range = document.createRange();
      range.setStart(node, index);
      range.setEnd(node, index + text.length);
      ranges.push(range);
      index = value.indexOf(text, index + text.length);
    }
    node = walker.nextNode();
  }
  return ranges;
}

function showActive(ranges, current) {
  const range = ranges[current];
  if (!range) return;
  if (canHighlight()) CSS.highlights.set(ACTIVE, new Highlight(range));
  const box = range.getBoundingClientRect();
  const top = window.scrollY + box.top - window.innerHeight / 2;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}

export default function SearchModal({ isOpen, onClose, className = "", floating = false, style }) {
  const inputRef = useRef(null);
  const rangesRef = useRef([]);
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [count, setCount] = useState(0);
  const [current, setCurrent] = useState(-1);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const runSearch = useCallback((value) => {
    clearHighlights();
    const ranges = findMatches(value);
    rangesRef.current = ranges;
    setCount(ranges.length);
    setCurrent(-1);
    if (!ranges.length) return;
    if (canHighlight()) CSS.highlights.set(ALL, new Highlight(...ranges));
  }, []);

  const move = useCallback((step) => {
    const ranges = rangesRef.current;
    if (!ranges.length) return;
    setCurrent((index) => {
      const next =
        index < 0
          ? step > 0
            ? 0
            : ranges.length - 1
          : (index + step + ranges.length) % ranges.length;
      showActive(ranges, next);
      return next;
    });
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => runSearch(query), 200);
    return () => clearTimeout(timer);
  }, [query, runSearch]);

  useEffect(() => {
    setQuery("");
    clearHighlights();
  }, [pathname]);

  useEffect(() => {
    if (isOpen) return undefined;
    setQuery("");
    clearHighlights();
    return undefined;
  }, [isOpen]);

  useEffect(() => clearHighlights, []);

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

  const handleInputKey = (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    move(event.shiftKey ? -1 : 1);
  };

  const hasQuery = query.trim().length > 0;
  const status = !hasQuery
    ? ""
    : !count
      ? "No results"
      : current < 0
        ? count + " found"
        : current + 1 + " / " + count;

  const form = (
    <form
      role="search"
      inert={!isOpen}
      style={style}
      onSubmit={(event) => event.preventDefault()}
      className={
        "z-[60] flex items-center gap-3 rounded-xl border border-black/10 bg-white px-4 py-3 text-[#202020] shadow-xl transition-[opacity,translate] duration-200 ease-out " +
        (isOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0") +
        " " +
        className
      }
    >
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
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={handleInputKey}
        placeholder="Search this page..."
        aria-label="Search this page"
        className="min-w-0 flex-1 bg-transparent text-base leading-[normal] outline-none placeholder:text-[#958487]"
      />
      {hasQuery && (
        <span aria-live="polite" className="shrink-0 whitespace-nowrap text-sm text-[#595959]">
          {status}
        </span>
      )}
      {count > 0 && (
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous result"
            className="grid size-7 place-items-center rounded-full hover:bg-black/5"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="size-4"
            >
              <path d="m6 15 6-6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Next result"
            className="grid size-7 place-items-center rounded-full hover:bg-black/5"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="size-4"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>
      )}
    </form>
  );

  if (floating) return mounted ? createPortal(form, document.body) : null;
  return form;
}
