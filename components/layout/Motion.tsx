"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Subtilus sekcijų pasirodymas slenkant ir fokuso rėmelis tik naršant klaviatūra.
 * Be JavaScript arba išjungus animacijas įrenginyje viskas matoma iš karto.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const onPointer = () => root.setAttribute("data-pointer", "");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Tab" || event.key.startsWith("Arrow")) root.removeAttribute("data-pointer");
    };
    document.addEventListener("pointerdown", onPointer, true);
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("pointerdown", onPointer, true);
      document.removeEventListener("keydown", onKey, true);
    };
  }, []);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Slepiamos tik dar nematomos sekcijos, todėl jau rodomas turinys nemirkteli. data-still – sekcija rodoma be efekto.
    const waiting = [...document.querySelectorAll<HTMLElement>("main > section:not([data-still])")].filter(
      (section) => section.getBoundingClientRect().top > innerHeight,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          (target as HTMLElement).dataset.reveal = "in";
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const section of waiting) {
      section.dataset.reveal = "wait";
      observer.observe(section);
    }
    return () => {
      observer.disconnect();
      for (const section of waiting) delete section.dataset.reveal;
    };
  }, [pathname]);

  return null;
}
