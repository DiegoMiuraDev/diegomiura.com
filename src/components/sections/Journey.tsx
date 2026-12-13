import { useLocale } from "../../i18n/LocaleContext";
import { t } from "../../i18n/copy";
import { gsap, useMotion, useReveal } from "../../motion";
import styles from "./Journey.module.css";

export function Journey() {
  const { locale, c } = useLocale();
  const ref = useReveal<HTMLElement>({ stagger: 0.1 });

  /* The rail fills as you read down the timeline. */
  const timelineRef = useMotion<HTMLDivElement>((root, { reduce }) => {
    if (reduce) return;
    const fill = root.querySelector<HTMLElement>("[data-fill]");
    if (!fill) return;
    gsap.fromTo(
      fill,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top 70%", end: "bottom 60%", scrub: 0.5 },
      },
    );
  });

  return (
    <section id="journey" className="section" ref={ref}>
      <div className="wide">
        <p className="eyebrow" data-reveal>
          {t(c.journey.eyebrow, locale)}
        </p>
        <h2 className="section-title" data-reveal>
          {t(c.journey.title, locale)}
        </h2>

        <div className={styles.timeline} ref={timelineRef}>
          <span className={styles.rail} aria-hidden>
            <span className={styles.fill} data-fill />
          </span>

          <ol className={styles.list}>
            {c.journey.items.map((item) => (
              <li key={item.title.en} className={styles.entry} data-reveal>
                <span className={styles.dot} aria-hidden />
                <div className={styles.when}>
                  <span className={styles.years}>{t(item.when, locale)}</span>
                  <span className={styles.kind}>{t(item.kind, locale)}</span>
                </div>
                <div>
                  <h3 className={styles.title}>{t(item.title, locale)}</h3>
                  <p className={styles.role}>{t(item.role, locale)}</p>
                  <ul className={styles.bullets}>
                    {item.bullets[locale].map((bullet) => (
                      <li key={bullet} className={styles.bullet}>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
