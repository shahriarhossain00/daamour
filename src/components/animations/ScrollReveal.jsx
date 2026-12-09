"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]:not(.is-visible)");

    const reveal = (element) => element.classList.add("is-visible");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01 },
    );

    elements.forEach((element) => observer.observe(element));

    const revealAllAtPageEnd = () => {
      const atEnd =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      if (atEnd) {
        document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach(reveal);
      }
    };

    window.addEventListener("scroll", revealAllAtPageEnd, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", revealAllAtPageEnd);
    };
  }, [pathname]);

  return null;
}
