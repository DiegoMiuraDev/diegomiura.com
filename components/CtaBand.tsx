"use client";

import Link from "next/link";
import { MotionReveal } from "./MotionReveal";
import { WhatsAppButton } from "./WhatsAppButton";
import styles from "./CtaBand.module.css";

type Props = { title?: string; text?: string };

export function CtaBand({
  title = "Sua operação. Numa conversa. Sem compromisso.",
  text = "Conte como os sistemas e o CRM se conectam hoje. Avaliamos juntos a abordagem mais segura para o próximo passo.",
}: Props) {
  return (
    <section className={styles.band}>
      <MotionReveal className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <span className="eyebrow">Próximo passo</span>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.text}>{text}</p>
          <p className={styles.reassure}>
            Horário comercial · WhatsApp direto · Sem formulário
          </p>
        </div>
        <div className={styles.actions}>
          <WhatsAppButton label="Conversar no WhatsApp" />
          <Link href="/servicos" className={styles.secondary}>
            ou conhecer os serviços
          </Link>
        </div>
      </MotionReveal>
    </section>
  );
}
