import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { MotionReveal } from "@/components/MotionReveal";
import { about } from "@/lib/content";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Diego Miura — desenvolvedor de integrações de CRM, dados e IA aplicada a processos de negócio.",
};

export default function SobrePage() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <MotionReveal>
            <span className="eyebrow">Sobre</span>
          </MotionReveal>
          <MotionReveal delay={0.08}>
            <h1>{about.headline}</h1>
          </MotionReveal>
          <MotionReveal delay={0.16}>
            <p>
              Experiência em integrações de CRM na Hook Digital e formação em IA
              para conectar engenharia à operação.
            </p>
          </MotionReveal>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className={`container ${styles.grid}`}>
          <MotionReveal className={styles.prose}>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </MotionReveal>
          <MotionReveal className={styles.aside} delay={0.12}>
            <h2 className={styles.asideTitle}>Em resumo</h2>
            <ul className={styles.highlights}>
              {about.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </MotionReveal>
        </div>
      </section>

      <CtaBand
        title="Deseja avaliar se faz sentido trabalharmos juntos?"
        text="Uma conversa objetiva pelo WhatsApp esclarece escopo, urgência e aderência ao desafio."
      />
    </>
  );
}
