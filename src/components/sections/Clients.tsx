import { useLocale } from "../../i18n/LocaleContext";
import { t } from "../../i18n/copy";
import { useReveal } from "../../motion";
import styles from "./Clients.module.css";

export function Clients() {
  const { locale, c } = useLocale();
  const ref = useReveal<HTMLElement>();
  const items = c.clients.items;

  return (
    <section id="clients" className="section" ref={ref}>
      <div className="wide">
        <p className="eyebrow" data-reveal>
          {t(c.clients.eyebrow, locale)}
        </p>
        <h2 className="section-title" data-reveal>
          {t(c.clients.title, locale)}
        </h2>
        <p className={`section-lead ${styles.lead}`} data-reveal>
          {t(c.clients.lead, locale)}
        </p>
      </div>

      <div className={styles.marquee} data-reveal>
        <ul className={styles.track}>
          {items.map((client) => (
            <li key={client.name} className={styles.item}>
              <img
                className={styles.logo}
                src={client.logo}
                alt={client.name}
                height={40}
              />
            </li>
          ))}
        </ul>
        <ul className={styles.track} aria-hidden>
          {items.map((client) => (
            <li key={`dup-${client.name}`} className={styles.item}>
              <img
                className={styles.logo}
                src={client.logo}
                alt=""
                height={40}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
