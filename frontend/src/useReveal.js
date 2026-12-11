import { useEffect } from "react";

/**
 * Fades sections in as they scroll into view. Elements opt in with the
 * `data-reveal` attribute. Visitors who ask for reduced motion get the
 * content straight away.
 */
export function useReveal(ready = true) {
  useEffect(() => {
    if (!ready) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const targets = Array.from(document.querySelectorAll("[data-reveal]"));

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );

    targets.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [ready]);
}
