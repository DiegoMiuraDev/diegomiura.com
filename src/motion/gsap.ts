import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { bezier, duration, ease } from "./tokens";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, CustomEase);

for (const [name, curve] of Object.entries(bezier)) {
  CustomEase.create(ease[name as keyof typeof ease], curve.join(","));
}

gsap.defaults({ ease: ease.out, duration: duration.base });

ScrollTrigger.config({ ignoreMobileResize: true });

let refreshQueued = false;

/** Coalesces layout-change refreshes (fonts, locale swap) into one per frame. */
export function refreshScroll() {
  if (refreshQueued) return;
  refreshQueued = true;
  requestAnimationFrame(() => {
    refreshQueued = false;
    ScrollTrigger.refresh();
  });
}

if (typeof document !== "undefined" && document.fonts) {
  await document.fonts.ready;
  refreshScroll();
}

export { gsap, ScrollTrigger };
