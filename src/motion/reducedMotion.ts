import { media } from "./tokens";

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" && window.matchMedia(media.reduce).matches
  );
}
