import type { Metadata } from "next";
import Link from "next/link";
import { MotionReveal } from "@/components/MotionReveal";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { contactPrep, site } from "@/lib/content";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contato",
  description: `Fale com ${site.name} no WhatsApp sobre integrações de CRM, dados e IA.`,
};

export default function ContatoPage() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <MotionReveal><span className="eyebrow">Contato</span></MotionReveal>
          <MotionReveal delay={0.08}><h1>Uma conversa objetiva é o primeiro passo</h1></MotionReveal>
          <MotionReveal delay={0.16}>
            <p>O canal é o WhatsApp: comunicação direta, sem formulário intermediário e sem compromisso. Descreva o contexto e avaliamos a abordagem mais adequada.</p>
          </MotionReveal>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className={`container ${styles.wrap}`}>
          <MotionReveal className={styles.panel}>
            <h2 className={styles.panelTitle}>Iniciar conversa</h2>
            <p className={styles.panelText}>A mensagem abre pré-preenchida no WhatsApp. Basta completá-la com o contexto do seu projeto.</p>
            <WhatsAppButton label="Enviar mensagem no WhatsApp" className={styles.wa} />
            <p className={styles.hint}>+55 11 99227-1435 · Atendimento em horário comercial · Resposta ao seu contexto, sem abordagem genérica</p>
            <p className={styles.alt}>Ainda a avaliar? <Link href="/servicos">Reveja os serviços</Link> ou <Link href="/sobre">conheça a trajetória</Link>.</p>
          </MotionReveal>

          <MotionReveal className={styles.prep} delay={0.12}>
            <h2 className={styles.prepTitle}>Para uma primeira resposta mais precisa</h2>
            <p className={styles.prepIntro}>Se possível, indique na mensagem:</p>
            <ol className={styles.prepList}>
              {contactPrep.map((item) => <li key={item}>{item}</li>)}
            </ol>
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
