import { gsap } from "./gsap";
import { distance, duration, ease, stagger } from "./tokens";
import { useMotion } from "./useMotion";

type IntroOptions = {
  delay?: number;
};

/**
 * One-shot page-load entrance for `[data-intro]` descendants, in DOM order.
 * `data-intro="lead"` gets a slightly longer travel plus a soft focus-in;
 * everything else is a short rise + fade. Runs once per mount.
 */
export function useIntro<T extends HTMLElement>({ delay = 0.15 }: IntroOptions = {}) {
  return useMotion<T>((root, { reduce }) => {
    if (reduce) return;

    const items = gsap.utils.toArray<HTMLElement>("[data-intro]", root);
    if (!items.length) return;

    const tl = gsap.timeline({ delay, defaults: { ease: ease.out } });

    // Start from a soft rise — never hard-hide the whole hero (avoids blank flash).
    items.forEach((el, i) => {
      const isLead = el.dataset.intro === "lead";
      tl.fromTo(
        el,
        {
          opacity: 0.001,
          y: isLead ? distance.intro * 1.25 : distance.intro,
          filter: isLead ? "blur(6px)" : "blur(0px)",
        },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: isLead ? duration.intro * 1.1 : duration.intro,
          clearProps: "opacity,transform,filter",
        },
        i * (stagger.base + 0.03),
      );
    });
  });
}
