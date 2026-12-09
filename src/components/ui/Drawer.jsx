"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

// Returns false on the server and true in the browser, without a hydration mismatch.
const subscribe = () => () => {};
const useIsClient = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

/**
 * Side panel that slides in from the right.
 * Used by FilterPanel (products) and MobileMenu (navbar).
 *
 * - Renders into <body> with a portal, so a parent "transform" cannot break "position: fixed".
 * - Escape key and backdrop click call onClose.
 * - Locks page scroll while open, then gives focus back to the button that opened it.
 */
export default function Drawer({ isOpen, onClose, labelledBy, id, className = "", children }) {
  const isClient = useIsClient();
  const panelRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const opener = document.activeElement;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    panelRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      opener?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isClient) return null;

  return createPortal(
    <div
      inert={!isOpen}
      data-open={isOpen}
      className={`fixed inset-0 z-50 ${isOpen ? "" : "pointer-events-none"} ${className}`}
    >
      <button
        type="button"
        aria-label="Close panel"
        tabIndex={-1}
        onClick={onClose}
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        ref={panelRef}
        id={id}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        className={`absolute top-0 right-0 flex h-full w-full max-w-[358px] flex-col bg-white transition-[translate,box-shadow] duration-300 ease-out outline-none ${
          isOpen ? "translate-x-0 shadow-2xl" : "translate-x-full shadow-none"
        }`}
      >
        {children}
      </aside>
    </div>,
    document.body,
  );
}
