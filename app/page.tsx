import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Hero } from "@/components/Hero";
import { MotionReveal } from "@/components/MotionReveal";
import { ServiceCard } from "@/components/ServiceCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { processSteps, services, stats } from "@/lib/content";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className={`section ${styles.statsSection}`} aria-label="Frentes de atuação">
        <div className={`container ${styles.stats}`}>
          {stats.map((item, i) => (
            <MotionReveal key={item.value} className={styles.stat} delay={i * 0.05}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </MotionReveal>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="home-services">
        <div className="container">
          <MotionReveal className={`${styles.centerHead} section-head`}>
            <span className="eyebrow">Serviços</span>
            <h2 id="home-services">O que sua operação ganha</h2>
            <p>
              Quatro frentes para eliminar retrabalho, garantir dados confiáveis
              no CRM e automatizar com segurança.
            </p>
          </MotionReveal>
          <div className={styles.serviceList}>
            {services.slice(0, 4).map((service, index) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                summary={service.summary}
                outcome={service.outcome}
                href="/servicos"
                index={index}
                delay={index * 0.06}
              />
            ))}
          </div>
          <MotionReveal className={styles.sectionCta} delay={0.1}>
            <Link href="/servicos" className="btn btn-ghost">
              Ver todos os serviços
            </Link>
          </MotionReveal>
        </div>
      </section>

      <section className="section" aria-labelledby="home-process">
        <div className="container">
          <MotionReveal className={`${styles.centerHead} section-head`}>
            <span className="eyebrow">Como funciona</span>
            <h2 id="home-process">Começar é simples. Sem compromisso.</h2>
            <p>
              Três passos até uma abordagem clara. Nenhum formulário, nenhuma
              reunião desnecessária antes da hora.
            </p>
          </MotionReveal>
          <ol className={styles.steps}>
            {processSteps.map((step, i) => (
              <MotionReveal
                key={step.title}
                as="li"
                className={styles.step}
                delay={i * 0.08}
              >
                <span className={styles.stepNum}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </MotionReveal>
            ))}
          </ol>
          <MotionReveal className={styles.sectionCta} delay={0.1}>
            <WhatsAppButton label="Iniciar conversa no WhatsApp" />
          </MotionReveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
