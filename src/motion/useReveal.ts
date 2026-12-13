import { gsap, ScrollTrigger } from "./gsap";
import { distance as dist, duration as dur, ease, stagger as stg } from "./tokens";
import { useMotion } from "./useMotion";

type RevealOptions = {
  /** Vertical travel in px. */
  y?: number;
  duration?: number;
  stagger?: number;
  /** ScrollTrigger start for each element. */
  start?: string;
};

/**
 * Reveals every `[data-reveal]` descendant as it scrolls into view.
 * Elements entering together are batched and staggered in DOM order.
 *
 * Guarantees nothing stays hidden: elements jumped past (deep link, reload
 * mid-page) reveal via onLeave, and when the section's bottom reaches the
 * viewport bottom everything left is shown. Inline styles are cleared once
 * an element has landed so CSS hover transforms keep working.
 */
export function useReveal<T extends HTMLElement>({
  y = dist.reveal,
  duration = dur.reveal,
  stagger = stg.base,
  start = "top 88%",
}: RevealOptions = {}) {
  return useMotion<T>(
    (root, { reduce }) => {
      if (reduce) return;

      const targets = gsap.utils.toArray<HTMLElement>("[data-reveal]", root);
      if (!targets.length) return;

      const shown = new WeakSet<Element>();
      const show = (els: Element[]) => {
        const pending = els.filter((el) => !shown.has(el));
        if (!pending.length) return;
        pending.forEach((el) => shown.add(el));
        gsap.to(pending, {
          autoAlpha: 1,
          y: 0,
          duration,
          stagger,
          ease: ease.out,
          overwrite: true,
          clearProps: "opacity,visibility,transform",
        });
      };

      gsap.set(targets, { autoAlpha: 0, y });

      ScrollTrigger.batch(targets, {
        start,
        once: true,
        interval: 0.08,
        onEnter: show,
        onLeave: show,
      });

      ScrollTrigger.create({
        trigger: root,
        start: "bottom bottom",
        once: true,
        onEnter: () => show(targets),
      });
    },
    [y, duration, stagger, start],
  );
}
