import { useEffect, useLayoutEffect } from "react";
import { refreshScroll } from "./gsap";
import { installAnchorScroll } from "./scroll";

type MotionRootProps = {
  /** Anything that reflows the page (e.g. locale) — triggers recalculation. */
  layoutKey?: unknown;
};

/** App-level motion wiring: anchor scrolling + ScrollTrigger refresh on reflow. */
export function MotionRoot({ layoutKey }: MotionRootProps) {
  useEffect(() => installAnchorScroll(), []);

  useLayoutEffect(() => {
    refreshScroll();
  }, [layoutKey]);

  return null;
}
