import { useLocale } from "../../i18n/LocaleContext";
import { t } from "../../i18n/copy";
import { ease, gsap, useMotion, useReveal } from "../../motion";
import { Icon } from "../Icon";
import styles from "./Github.module.css";

const WEEKS = 52;

/* Seeded so the placeholder graph is identical on every render and build. */
function seeded(seed: number) {
  return () => {
    seed = Math.trunc(seed + 0x6d2b79f5);
    let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

function levelFromValue(value: number) {
  if (value < 0.3) return 0;
  if (value < 0.55) return 1;
  if (value < 0.85) return 2;
  if (value < 1.1) return 3;
  return 4;
}

const cells = (() => {
  const rand = seeded(20261213);
  return Array.from({ length: WEEKS * 7 }, (_, i) => {
    const week = Math.floor(i / 7);
    const day = i % 7;
    const trend = 0.45 + 0.55 * (week / WEEKS);
    const weekday = day === 0 || day === 6 ? 0.45 : 1;
    const value = rand() * trend * weekday * 1.7;
    return {
      id: `w${week}-d${day}`,
      level: levelFromValue(value),
    };
  });
})();

const weight = [0, 1, 3, 6, 10];
const total = cells.reduce<number>((sum, cell) => sum + weight[cell.level], 0);

const langColor: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Go: "#00add8",
};

export function Github() {
  const { locale, c } = useLocale();
  const ref = useReveal<HTMLElement>();

  const graphRef = useMotion<HTMLDivElement>((root, { reduce }) => {
    if (reduce) return;
    const cells = gsap.utils
      .toArray<HTMLElement>("[data-cell]", root)
      .filter((cell) => cell.offsetWidth > 0);

    gsap.fromTo(
      cells,
      { autoAlpha: 0, scale: 0.4 },
      {
        autoAlpha: 1,
        scale: 1,
        duration: 0.6,
        ease: ease.out,
        stagger: { amount: 1.1 },
        clearProps: "opacity,visibility,transform",
        scrollTrigger: { trigger: root, start: "top 85%", once: true },
      },
    );
  });

  return (
    <section id="github" className={styles.section} ref={ref}>
      <div className={styles.panel}>
        <div className="wide">
          <div className={styles.head}>
            <div>
              <p className={`eyebrow ${styles.eyebrow}`} data-reveal>
                {t(c.github.eyebrow, locale)}
              </p>
              <h2 className={`section-title ${styles.title}`} data-reveal>
                {t(c.github.title, locale)}
              </h2>
              <p className={`section-lead ${styles.lead}`} data-reveal>
                {t(c.github.lead, locale)}
              </p>
            </div>
            <a
              className={styles.handle}
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              data-reveal
            >
              {c.github.handle}
              <Icon name="arrowUpRight" />
            </a>
          </div>

          <div className={styles.graph} data-reveal>
            <div className={styles.graphMeta}>
              <p>
                <strong>{total.toLocaleString(locale === "pt" ? "pt-BR" : "en-US")}</strong>{" "}
                {t(c.github.graphCaption, locale)}
              </p>
              <p className={styles.legend} aria-hidden>
                {t(c.github.less, locale)}
                {[0, 1, 2, 3, 4].map((level) => (
                  <i key={level} data-level={level} />
                ))}
                {t(c.github.more, locale)}
              </p>
            </div>
            <div className={styles.cells} ref={graphRef} aria-hidden>
              {cells.map((cell) => (
                <i key={cell.id} data-cell data-level={cell.level} />
              ))}
            </div>
          </div>

          <ul className={styles.repos}>
            {c.github.repos.map((repo) => (
              <li key={repo.name} className={styles.repo} data-reveal>
                <p className={styles.name}>
                  <Icon name="repo" />
                  {repo.name}
                </p>
                <p className={styles.description}>{t(repo.description, locale)}</p>
                <p className={styles.lang}>
                  <i style={{ background: langColor[repo.lang] }} aria-hidden />
                  {repo.lang}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
