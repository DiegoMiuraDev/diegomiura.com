"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  as?: "div" | "section" | "li" | "article" | "span" | "p" | "h1" | "h2";
};

export function MotionReveal({
  children,
  className,
  delay = 0,
  y = 28,
  once = true,
  as = "div",
}: Props) {
  const reduce = useReducedMotion();
  const Component = motion[as] as typeof motion.div;

  const props: HTMLMotionProps<"div"> = reduce
    ? { className }
    : {
        className,
        initial: { opacity: 0, y },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once, margin: "-8% 0px" },
        transition: {
          duration: 0.55,
          delay,
          ease: [0.22, 1, 0.36, 1],
        },
      };

  return <Component {...props}>{children}</Component>;
}
