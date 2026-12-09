"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Drawer from "@/components/ui/Drawer";
import CloseIcon from "@/components/ui/CloseIcon";

// Hamburger button + side menu for mobile and tablet (hidden on lg and up).
export default function MobileMenu({ links, activeHref, isLight }) {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = useCallback(() => setIsOpen(false), []);

  // If the screen grows to desktop size while the menu is open, close it.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const handleChange = (event) => {
      if (event.matches) setIsOpen(false);
    };
    desktop.addEventListener("change", handleChange);
    return () => desktop.removeEventListener("change", handleChange);
  }, []);

  return (
    <>
      <button
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => setIsOpen(true)}
        className="flex size-6 shrink-0 cursor-pointer items-center justify-center lg:hidden"
      >
        <Image
          src="/icons/menu-icon.svg"
          alt=""
          width={24}
          height={24}
          className={isLight ? "brightness-0" : ""}
        />
      </button>

      <Drawer
        id="mobile-menu"
        isOpen={isOpen}
        onClose={closeMenu}
        labelledBy="mobile-menu-title"
        className="lg:hidden"
      >
        <header className="flex items-center justify-between border-b border-[#D0D5DD] px-6 py-4">
          <h2 id="mobile-menu-title" className="sr-only">
            Menu
          </h2>
          <Link href="/" onClick={closeMenu} aria-label="d'Aamour home">
            <Image
              src="/logos/brand-logo.png"
              alt=""
              width={66}
              height={40}
              className="h-10 w-[65.83px] brightness-0"
            />
          </Link>

          <button
            type="button"
            aria-label="Close menu"
            onClick={closeMenu}
            className="flex size-6 cursor-pointer items-center justify-center text-[#141B34]"
          >
            <CloseIcon />
          </button>
        </header>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-4">
          <ul className="flex flex-col">
            {links.map((link, index) => {
              const isActive = link.href === activeHref;
              return (
                <li
                  key={link.href}
                  className="drawer-item border-b border-[#EAECF0]"
                  style={{ "--item-delay": `${120 + index * 60}ms` }}
                >
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between py-4 font-(family-name:--font-cormorant) text-[28px] leading-none font-medium ${
                      isActive ? "text-brand-800" : "text-[#202020]"
                    }`}
                  >
                    <span className={isActive ? "italic" : ""}>{link.label}</span>
                    <svg width="20" height="20" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="m6 4 4 4-4 4"
                        stroke={isActive ? "currentColor" : "#958487"}
                        strokeWidth="1.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div
          className="drawer-item border-t border-[#D0D5DD] px-6 py-6"
          style={{ "--item-delay": `${120 + links.length * 60}ms` }}
        >
          <button
            type="button"
            className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-lg border border-[#958487] bg-[#F4F4F4] px-4 py-3 text-base leading-[normal] text-[#595959]"
          >
            <Image
              src="/icons/search-icon.png"
              alt=""
              width={20}
              height={20}
              className="size-5 opacity-65 brightness-0"
            />
            Search
          </button>
        </div>
      </Drawer>
    </>
  );
}
