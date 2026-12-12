"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import styles from "./ServiceCard.module.css";

type Props = {
  title: string;
  summary: string;
  outcome?: string;
  href?: string;
  details?: readonly string[];
  delay?: number;
  index?: number;
  variant?: "preview" | "detail";
};

export function ServiceCard({ title, summary, outcome, href, details, delay = 0, index, variant = "preview" }: Props) {
  const reduce = useReducedMotion();
  const number = typeof index === "number" ? String(index + 1).padStart(2, "0") : null;
  const detail = variant === "detail";

  const body = (
    <>
      <div className={styles.main}>
        <div className={styles.top}>
          {number ? <span className={styles.index}>{number}</span> : null}
          <span className={styles.accentBar} aria-hidden="true" />
        </div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.summary}>{summary}</p>
        {outcome ? (
          <p className={styles.outcome}><span>O que sua operação ganha</span>{outcome}</p>
        ) : null}
        {href ? <span className={styles.more}>Ver detalhes <span aria-hidden="true">→</span></span> : null}
      </div>
      {detail && details && details.length > 0 ? (
        <ul className={styles.details}>
          {details.map((item) => <li key={item}>{item}</li>)}
        </ul>
      ) : !detail && details && details.length > 0 ? (
        <ul className={styles.details}>{details.map((item) => <li key={item}>{item}</li>)}</ul>
      ) : null}
    </>
  );

  const motionProps = reduce ? {} : {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-10% 0px" },
    transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
    whileHover: { y: -4 },
  };

  if (href) {
    return (
      <motion.div className={styles.wrap} {...motionProps}>
        <Link href={href} className={`${styles.card} ${styles.interactive} ${detail ? styles.detailCard : ""}`}>{body}</Link>
      </motion.div>
    );
  }
  return <motion.article className={`${styles.wrap} ${styles.card} ${detail ? styles.detailCard : ""}`} {...motionProps}>{body}</motion.article>;
}
