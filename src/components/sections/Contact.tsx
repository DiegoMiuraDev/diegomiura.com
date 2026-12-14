import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale } from "../../i18n/LocaleContext";
import { t } from "../../i18n/copy";
import { bezier, useReveal } from "../../motion";
import { Character } from "../Character";
import { Icon } from "../Icon";
import styles from "./Contact.module.css";

export function Contact() {
  const { locale, c } = useLocale();
  const ref = useReveal<HTMLElement>();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(c.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contact" className={`section ${styles.contact}`} ref={ref}>
      <Character className={styles.orb} mood="idle" />

      <div className={`column ${styles.inner}`}>
        <p className="eyebrow" data-reveal>
          {t(c.contact.eyebrow, locale)}
        </p>
        <h2 className={`section-title ${styles.title}`} data-reveal>
          {t(c.contact.title, locale)}
        </h2>
        <p className={`section-lead ${styles.lead}`} data-reveal>
          {t(c.contact.lead, locale)}
        </p>

        <div className={styles.mail} data-reveal>
          <a className={styles.email} href={`mailto:${c.contact.email}`}>
            {c.contact.email}
          </a>
          <button type="button" className={styles.copyBtn} onClick={handleCopy}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? "copied" : "copy"}
                className={styles.copyInner}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: bezier.out }}
              >
                <Icon name={copied ? "check" : "copy"} />
                {copied ? t(c.contact.copied, locale) : t(c.contact.copy, locale)}
              </motion.span>
            </AnimatePresence>
          </button>
          <span className="sr-only" aria-live="polite">
            {copied ? t(c.contact.copied, locale) : ""}
          </span>
        </div>

        <ul className={styles.links}>
          {c.contact.links.map((link) => (
            <li key={link.label} className={styles.link} data-reveal>
              <span className={styles.linkLabel}>{link.label}</span>
              <a
                className={styles.linkValue}
                href={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {link.value}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
