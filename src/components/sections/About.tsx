import { useLocale } from "../../i18n/LocaleContext";
import { t } from "../../i18n/copy";
import { useReveal, useScrubText } from "../../motion";
import { Icon } from "../Icon";
import styles from "./About.module.css";

export function About() {
  const { locale, c } = useLocale();
  const ref = useReveal<HTMLElement>();
  const statementRef = useScrubText<HTMLParagraphElement>([locale]);
  const tokens = t(c.about.statement, locale).split(" ");
  const words = tokens.map((word, position) => ({
    id: `about-${locale}-${position}-${word}`,
    word,
    withSpace: position < tokens.length - 1,
  }));

  return (
    <section id="about" className="section" ref={ref}>
      <div className="wide">
        <h2 className="eyebrow" data-reveal>
          {t(c.about.eyebrow, locale)}
        </h2>

        <p className={styles.statement} ref={statementRef}>
          {words.map(({ id, word, withSpace }) => (
            <span key={id} data-word>
              {withSpace ? `${word} ` : word}
            </span>
          ))}
        </p>

        <ul className={styles.tiles}>
          {c.about.points.map((point) => (
            <li key={point.title.en} className={styles.tile} data-reveal>
              <span className={styles.icon}>
                <Icon name={point.icon} />
              </span>
              <h3 className={styles.tileTitle}>{t(point.title, locale)}</h3>
              <p className={styles.tileBody}>{t(point.body, locale)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
