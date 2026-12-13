import { useLayoutEffect, useRef, type DependencyList, type RefObject } from "react";
import { gsap } from "./gsap";
import { media } from "./tokens";

export type MotionConditions = { motion: boolean; reduce: boolean };

type Setup<T extends HTMLElement> = (
  root: T,
  conditions: MotionConditions,
) => void | (() => void);

/**
 * Scoped GSAP context bound to prefers-reduced-motion. Everything created in
 * `setup` is reverted on unmount, on dep change, and when the OS preference
 * flips — so inline styles never outlive the component. Like useGSAP, `setup`
 * only re-runs when `deps` change.
 */
export function useMotion<T extends HTMLElement>(
  setup: Setup<T>,
  deps: DependencyList = [],
): RefObject<T | null> {
  const ref = useRef<T | null>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    const mm = gsap.matchMedia(root);
    mm.add({ motion: media.motion, reduce: media.reduce }, (ctx) =>
      setup(root, ctx.conditions as MotionConditions),
    );

    return () => mm.revert();
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}
