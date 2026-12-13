import { gsap } from "./gsap";
import { prefersReducedMotion } from "./reducedMotion";
import { duration, ease, media } from "./tokens";

/** Room left above a section so the floating top nav never covers its heading. */
function navOffset() {
  return window.matchMedia(media.mobileNav).matches ? 0 : 16;
}

/**
 * Scrolls to `#id` (or the very top for "top"), keeping the hash in sync.
 * Duration scales with distance so short hops don't feel sluggish and long
 * jumps don't feel like a teleport. User input cancels it (autoKill).
 */
export function scrollToId(id: string, onComplete?: () => void) {
  const target = id === "top" ? 0 : document.getElementById(id);
  if (target === null) return;

  const y =
    target === 0
      ? 0
      : target.getBoundingClientRect().top + window.scrollY - navOffset();

  const base = location.pathname + location.search;
  history.replaceState(null, "", id === "top" ? base : `${base}#${id}`);

  if (prefersReducedMotion()) {
    window.scrollTo(0, y);
    onComplete?.();
    return;
  }

  const travel = Math.abs(window.scrollY - y);
  const time = gsap.utils.clamp(0.6, duration.scroll * 1.3, 0.45 + travel / 2600);

  gsap.to(window, {
    scrollTo: { y, autoKill: true },
    duration: time,
    ease: ease.inOut,
    overwrite: true,
    onComplete,
    onInterrupt: onComplete,
  });
}

/**
 * Delegated handler for in-page `<a href="#…">` links anywhere in the app.
 * Components that need custom behaviour can preventDefault first.
 */
export function installAnchorScroll() {
  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const link = (event.target as Element | null)?.closest?.("a[href^='#']");
    const id = link?.getAttribute("href")?.slice(1);
    if (!id) return;
    if (id !== "top" && !document.getElementById(id)) return;

    event.preventDefault();
    scrollToId(id);
  };

  document.addEventListener("click", onClick);
  return () => document.removeEventListener("click", onClick);
}
