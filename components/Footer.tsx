import Link from "next/link";
import { nav, site } from "@/lib/content";
import { WhatsAppButton } from "./WhatsAppButton";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brandBlock}>
          <p className={styles.brand}>{site.name}</p>
          <p className={styles.role}>{site.role}</p>
        </div>

        <nav aria-label="Rodapé">
          <ul className={styles.links}>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.cta}>
          <WhatsAppButton label="Contato via WhatsApp" />
        </div>
      </div>
      <div className={`container ${styles.copy}`}>
        <p>© 2026 {site.name}. Integrações de CRM, dados e IA.</p>
      </div>
    </footer>
  );
}
