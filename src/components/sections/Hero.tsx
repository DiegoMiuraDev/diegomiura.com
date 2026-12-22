import { useLocale } from "../../i18n/LocaleContext";
import { t } from "../../i18n/copy";
import { RESUME_FILENAME, RESUME_URL } from "../../lib/resume";
import { ease, gsap, useIntro, useMotion } from "../../motion";
import { Character } from "../Character";
import { Icon } from "../Icon";
import { TopografiaStage } from "../TopografiaStage";
import { WordSwap } from "../WordSwap";
import styles from "./Hero.module.css";

export function Hero() {
  const { locale, c } = useLocale();
  const words = c.hero.words[locale];
  const lead = t(c.hero.lead, locale);
  const spoken = `${lead} ${words.map((word) => word.replace(/\.$/, "")).join(", ")}.`;

  const contentRef = useIntro<HTMLDivElement>({ delay: 0.2 });

  const brandRef = useMotion<HTMLHeadingElement>((el, { reduce }) => {
    if (reduce) return;
    gsap.fromTo(
      el,
      { "--sheen": "100%" },
      { "--sheen": "0%", duration: 2.4, delay: 0.9, ease: ease.inOut },
    );
  });

  return (
    <TopografiaStage className={styles.hero}>
      <section id="top" className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.content} ref={contentRef}>
            <p className={styles.chip} data-intro>
              <span className={`orb-mark ${styles.chipMark}`} aria-hidden />
              {t(c.hero.eyebrow, locale)}
            </p>

            <h1 className={styles.brand} ref={brandRef} data-intro="lead">
              {t(c.hero.brand, locale)}
            </h1>

            <p className={styles.headline} data-intro>
              <span className="sr-only">{spoken}</span>
              <span aria-hidden>
                <span className={styles.lead}>{lead}</span>{" "}
                <WordSwap key={locale} words={words} className={styles.word} />
              </span>
            </p>

            <p className={styles.support} data-intro>
              {t(c.hero.support, locale)}
            </p>

            <div className={styles.actions} data-intro>
              <a className={`btn-primary ${styles.cta}`} href="#projects">
                {t(c.hero.ctaPrimary, locale)}
              </a>
              <a className={`btn-link ${styles.link}`} href="#contact">
                {t(c.hero.ctaSecondary, locale)}
                <Icon name="chevron" />
              </a>
              <a
                className={`btn-link ${styles.link} ${styles.resume}`}
                href={RESUME_URL}
                download={RESUME_FILENAME}
              >
                <Icon name="download" />
                {t(c.hero.ctaResume, locale)}
              </a>
            </div>
          </div>

          <div className={styles.stage} aria-hidden>
            <Character className={styles.character} interactive delay={0.15} />
            <p className={styles.caption}>{t(c.guide.title, locale)}</p>
          </div>
        </div>
      </section>
    </TopografiaStage>
  );
}
