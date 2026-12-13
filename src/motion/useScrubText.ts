import type { DependencyList } from "react";
import { gsap } from "./gsap";
import { useMotion } from "./useMotion";

type ScrubTextOptions = {
  /** Opacity words start at before they are "read". */
  from?: number;
  start?: string;
  end?: string;
};

/**
 * Reading highlight: `[data-word]` descendants go from faint to full ink as
 * the block scrolls through the viewport, scrubbed to the scrollbar. Pass the
 * locale (or anything that re-renders the words) in `deps`.
 */
export function useScrubText<T extends HTMLElement>(
  deps: DependencyList = [],
  { from = 0.16, start = "top 80%", end = "bottom 55%" }: ScrubTextOptions = {},
) {
  return useMotion<T>((root, { reduce }) => {
    if (reduce) return;

    const words = gsap.utils.toArray<HTMLElement>("[data-word]", root);
    if (!words.length) return;

    gsap.fromTo(
      words,
      { opacity: from },
      {
        opacity: 1,
        ease: "none",
        stagger: 0.1,
        scrollTrigger: { trigger: root, start, end, scrub: 0.6 },
      },
    );
  }, deps);
}
