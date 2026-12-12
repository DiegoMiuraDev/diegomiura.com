"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { hero, trustItems } from "@/lib/content";
import { WhatsAppButton } from "./WhatsAppButton";
import styles from "./Hero.module.css";

const ease = [0.22, 1, 0.36, 1] as const;

const nodes = [
  { label: "Sistemas", sub: "ERP · SaaS · Legado" },
  { label: "Integração", sub: "Node.js · APIs · SQL" },
  { label: "CRM", sub: "Dados confiáveis" },
] as const;

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className={styles.hero} aria-labelledby="hero-headline">
      <div className={styles.plane} aria-hidden="true">
        <div className={styles.glow} />
      </div>

      <div className={`container ${styles.inner}`}>
        <motion.div
          className={styles.badge}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          <span className={styles.badgeDot} aria-hidden="true" />
          {hero.badge}
        </motion.div>

        <motion.h1
          id="hero-headline"
          className={styles.headline}
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease }}
        >
          {hero.headline}
        </motion.h1>

        <motion.p
          className={styles.support}
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18, ease }}
        >
          {hero.support}
        </motion.p>

        <motion.div
          className={styles.actions}
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28, ease }}
        >
          <WhatsAppButton label="Fale comigo no WhatsApp" />
          <Link href="/servicos" className="btn btn-ghost">
            Conhecer os serviços
          </Link>
        </motion.div>

        <motion.p
          className={styles.micro}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          {hero.microTrust}
        </motion.p>

        <motion.div
          className={styles.flow}
          aria-hidden="true"
          initial={reduce ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.35, ease }}
        >
          {nodes.map((n, i) => (
            <div key={n.label} className={styles.node}>
              <strong>{n.label}</strong>
              <span>{n.sub}</span>
              {i < nodes.length - 1 ? (
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              ) : null}
            </div>
          ))}
        </motion.div>
      </div>

      <motion.ul
        className={`container ${styles.trust}`}
        initial={reduce ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.5, ease }}
        aria-label="Qualificações"
      >
        {trustItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </motion.ul>
    </section>
  );
}
