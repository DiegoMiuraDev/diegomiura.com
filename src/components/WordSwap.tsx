import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { bezier, cycle } from "../motion";
import styles from "./WordSwap.module.css";

type WordSwapProps = Readonly<{
  words: readonly string[];
  className?: string;
}>;

/**
 * Cycles `words` in place. The slot eases to each word's measured width so the
 * line reflows smoothly. Visual only — the caller owns the accessible text.
 */
export function WordSwap({ words, className }: WordSwapProps) {
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLSpanElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(rootRef, { amount: 0.2, margin: "0px" });
  const [index, setIndex] = useState(0);
  const [widths, setWidths] = useState<number[] | null>(null);

  useLayoutEffect(() => {
    setIndex(0);
  }, [words]);

  useLayoutEffect(() => {
    const el = measureRef.current;
    if (!el) return;

    let alive = true;
    const measure = () => {
      if (!alive) return;
      const next = Array.from(el.children, (child) =>
        (child as HTMLElement).getBoundingClientRect().width,
      );
      if (next.some((w) => w > 0)) setWidths(next);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    void document.fonts?.ready.then(measure);

    return () => {
      alive = false;
      observer.disconnect();
    };
  }, [words]);

  useEffect(() => {
    if (reduce || !inView || words.length < 2) return;
    const ms = Math.round((cycle.hold + cycle.swap) * 1000);
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, ms);
    return () => window.clearInterval(id);
  }, [reduce, inView, words]);

  const word = words[index] ?? words[0];
  const width = widths?.[index];
  const transition = { duration: cycle.swap, ease: bezier.out };

  return (
    <span
      ref={rootRef}
      className={`${styles.root} ${className ?? ""}`}
      aria-hidden
    >
      {width === undefined ? (
        <span className={styles.static}>{word}</span>
      ) : (
        <motion.span
          className={styles.slot}
          initial={false}
          animate={{ width }}
          transition={transition}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={`${index}-${word}`}
              className={styles.word}
              initial={{ opacity: 0, y: "0.35em" }}
              animate={{ opacity: 1, y: "0em" }}
              exit={{ opacity: 0, y: "-0.35em" }}
              transition={transition}
            >
              {word}
            </motion.span>
          </AnimatePresence>
        </motion.span>
      )}

      <span ref={measureRef} className={styles.measure} aria-hidden>
        {words.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </span>
    </span>
  );
}
