import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { MotionReveal } from "@/components/MotionReveal";
import { ServiceCard } from "@/components/ServiceCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { processSteps, services } from "@/lib/content";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Integrações Node.js e CRM, SQL, objetos customizados, workflows e automação com IA — o que sua operação ganha em cada frente.",
};

export default function ServicosPage() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <MotionReveal><span className="eyebrow">Serviços</span></MotionReveal>
          <MotionReveal delay={0.08}><h1>Serviços pensados pelo resultado, não pela tecnologia</h1></MotionReveal>
          <MotionReveal delay={0.16}>
            <p>Cada frente abaixo indica o que sua operação ganha, o que está incluído e como avançar. Integrações, dados e automação em CRM — com IA generativa quando ela reduz risco.</p>
          </MotionReveal>
          <MotionReveal delay={0.24} className={styles.heroCta}>
            <WhatsAppButton label="Conversar sobre o seu cenário" />
            <Link href="/contato" className="btn btn-ghost">Ir para contato</Link>
          </MotionReveal>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 0 }} aria-label="Lista de serviços">
        <div className={`container ${styles.list}`}>
          {services.map((service, index) => (
            <ServiceCard key={service.id} title={service.title} summary={service.summary} outcome={service.outcome} details={service.details} index={index} delay={index * 0.05} variant="detail" />
          ))}
        </div>
      </section>

      <section className={`section ${styles.process}`} aria-labelledby="serv-process">
        <div className="container">
          <MotionReveal className="section-head">
            <span className="eyebrow">Como funciona</span>
            <h2 id="serv-process">Do primeiro contato à entrega, em três passos</h2>
          </MotionReveal>
          <ol className={styles.steps}>
            {processSteps.map((step, i) => (
              <li key={step.title} className={styles.step}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand title="Qual serviço se adequa ao seu cenário?" text="Envie pelo WhatsApp o sistema envolvido, o desafio e a urgência. Definimos juntos o próximo passo — sem compromisso." />
    </>
  );
}
