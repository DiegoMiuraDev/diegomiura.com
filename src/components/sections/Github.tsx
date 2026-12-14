import { useLocale } from "../../i18n/LocaleContext";
import { t } from "../../i18n/copy";
import { GITHUB_PROFILE_URL } from "../../lib/github";
import { useGithubActivity } from "../../lib/useGithubActivity";
import { ease, gsap, useMotion, useReveal } from "../../motion";
import { Icon } from "../Icon";
import styles from "./Github.module.css";

const langColor: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572a5",
  Go: "#00add8",
  CSS: "#563d7c",
  HTML: "#e34c26",
  Shell: "#89e051",
};

export function Github() {
  const { locale, c } = useLocale();
  const ref = useReveal<HTMLElement>();
  const { activity, error, ready } = useGithubActivity();
  const cells = activity?.cells ?? [];
  const repos = activity?.repos ?? [];
  const total = activity?.total ?? 0;
  const numberLocale = locale === "pt" ? "pt-BR" : "en-US";
  const totalLabel = ready ? total.toLocaleString(numberLocale) : "—";

  const graphRef = useMotion<HTMLDivElement>(
    (root, { reduce }) => {
      if (reduce || !cells.length) return;
      const dots = gsap.utils
        .toArray<HTMLElement>("[data-cell]", root)
        .filter((cell) => cell.offsetWidth > 0);

      gsap.fromTo(
        dots,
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
    },
    [cells.length],
  );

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
              <p className={styles.note} data-reveal>
                {t(c.github.note, locale)}
              </p>
            </div>
            <a
              className={styles.handle}
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              data-reveal
            >
              {c.github.handle}
              <Icon name="arrowUpRight" />
            </a>
          </div>

          <div className={styles.graph} data-reveal aria-busy={!ready}>
            <div className={styles.graphMeta}>
              <p>
                <strong>{totalLabel}</strong>{" "}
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

          {error && !repos.length ? (
            <p className={styles.error} data-reveal>
              {t(c.github.loadError, locale)}
            </p>
          ) : (
            <ul className={styles.repos}>
              {repos.map((repo) => {
                const description =
                  repo.name === "diegomiura.com"
                    ? t(c.github.siteRepoDesc, locale)
                    : repo.description || t(c.github.emptyDesc, locale);

                return (
                  <li key={repo.name} data-reveal>
                    <a
                      className={styles.repo}
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <p className={styles.name}>
                        <Icon name="repo" />
                        {repo.name}
                      </p>
                      <p className={styles.description}>{description}</p>
                      {repo.language ? (
                        <p className={styles.lang}>
                          <i
                            style={{
                              background: langColor[repo.language] ?? "#86868b",
                            }}
                            aria-hidden
                          />
                          {repo.language}
                        </p>
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
