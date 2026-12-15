"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const revealed = new WeakSet();

const reveal = (element) => {
  if (revealed.has(element)) return;
  revealed.add(element);

  const delay = parseFloat(getComputedStyle(element).getPropertyValue("--reveal-delay")) || 0;

  element.animate([{ opacity: 1 }], {
    duration: 1600,
    easing: "ease",
    delay,
    fill: "forwards",
  });

  element.animate([{ transform: "none" }], {
    duration: 1800,
    easing: "cubic-bezier(0.2, 0.65, 0.3, 1)",
    delay,
    fill: "forwards",
  });
};

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const watched = new WeakSet();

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

    const watchAll = () => {
      document.querySelectorAll("[data-reveal]").forEach((element) => {
        if (revealed.has(element) || watched.has(element)) return;
        watched.add(element);
        observer.observe(element);
      });
    };

    watchAll();

    const mutations = new MutationObserver(watchAll);
    mutations.observe(document.body, { childList: true, subtree: true });

    const revealAllAtPageEnd = () => {
      const atEnd =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      if (atEnd) document.querySelectorAll("[data-reveal]").forEach(reveal);
    };

    window.addEventListener("scroll", revealAllAtPageEnd, { passive: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      window.removeEventListener("scroll", revealAllAtPageEnd);
    };
  }, [pathname]);

  return null;
}
