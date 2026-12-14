import type { CSSProperties } from "react";
import { useLocale } from "../../i18n/LocaleContext";
import { t, type Copy } from "../../i18n/copy";
import { useReveal } from "../../motion";
import { Icon } from "../Icon";
import styles from "./Projects.module.css";

type DeviceKind = Copy["projects"]["items"][number]["visual"];

const w = (width: string) => ({ "--w": width }) as CSSProperties;

function Lights() {
  return (
    <span className={styles.lights}>
      <i />
      <i />
      <i />
    </span>
  );
}

function NinaStage() {
  const { locale, c } = useLocale();
  const mock = c.projects.ninaMock;
  const coupons = locale === "pt" ? "2.480" : "2,480";
  const queue = locale === "pt" ? "1.126" : "1,126";
  const members = locale === "pt" ? "1.024" : "1,024";

  return (
    <div className={styles.nina}>
      <div className={styles.ninaDash}>
        <div className={styles.ninaDashHead}>
          <img
            className={styles.ninaLogo}
            src="/nina-logo.png"
            alt=""
            width={72}
            height={48}
          />
          <span className={styles.ninaDashTitle}>{t(mock.dashTitle, locale)}</span>
        </div>
        <div className={styles.ninaStats}>
          <span>
            <strong>{coupons}</strong>
            <em>{t(mock.coupons, locale)}</em>
          </span>
          <span>
            <strong>{queue}</strong>
            <em>{t(mock.queue, locale)}</em>
          </span>
          <span>
            <strong>{members}</strong>
            <em>{t(mock.members, locale)}</em>
          </span>
        </div>
        <div className={styles.ninaChart}>
          {[36, 52, 44, 68, 58, 82, 70, 90, 64].map((height, i) => (
            <i key={`bar-${height}-${i}`} style={{ height: `${height}%` }} />
          ))}
        </div>
      </div>

      <div className={styles.ninaPhone}>
        <span className={styles.island} />
        <header className={styles.waHeader}>
          <span className={styles.waAvatar}>
            <img src="/nina-logo.png" alt="" width={28} height={18} />
          </span>
          <span className={styles.waMeta}>
            <strong>{t(mock.groupName, locale)}</strong>
            <em>{t(mock.groupMeta, locale)}</em>
          </span>
        </header>
        <div className={styles.waThread}>
          <div className={`${styles.waBubble} ${styles.waIn}`}>
            <img
              className={styles.waProduct}
              src="/nina-offer.jpg?v=2"
              alt=""
              width={200}
              height={200}
            />
            <p>{t(mock.offerTitle, locale)}</p>
            <p className={styles.waPrice}>{t(mock.offerPrice, locale)}</p>
            <p className={styles.waLink}>{t(mock.offerLink, locale)}</p>
            <em>{t(mock.offerTime, locale)}</em>
          </div>
        </div>
        <div className={styles.waComposer}>
          <span />
          <i />
        </div>
      </div>
    </div>
  );
}

function hostOf(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return "";
  }
}

/* Product shots: a real screenshot when we have one, otherwise a skeleton UI. */
function Device({
  kind,
  shot,
  host,
}: Readonly<{ kind: DeviceKind; shot?: string; host?: string }>) {
  if (kind === "nina") {
    return <NinaStage />;
  }

  if (kind === "phone") {
    return (
      <div className={styles.phones}>
        <div className={`${styles.phone} ${styles.phoneBack}`}>
          <span className={styles.island} />
          <span className={styles.line} style={w("46%")} />
          {[0, 1, 2, 3].map((row) => (
            <span key={row} className={styles.listRow}>
              <i />
              <span className={styles.lineSm} style={w(`${70 - row * 9}%`)} />
            </span>
          ))}
        </div>
        <div className={styles.phone}>
          <span className={styles.island} />
          <span className={styles.media} />
          <span className={styles.line} style={w("62%")} />
          <span className={styles.lineSm} style={w("84%")} />
          <span className={styles.lineSm} style={w("70%")} />
          <span className={styles.pair}>
            <i />
            <i />
          </span>
          <span className={styles.tabbar}>
            <i />
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
    );
  }

  if (kind === "browser") {
    return (
      <div className={`${styles.browser} ${shot ? styles.browserLive : ""}`}>
        <div className={styles.chrome}>
          <Lights />
          {host ? <span className={styles.urlText}>{host}</span> : <span className={styles.url} />}
        </div>
        {shot ? (
          <img className={styles.shot} src={shot} alt="" />
        ) : (
          <div className={styles.page}>
            <span className={styles.lineLg} style={w("58%")} />
            <span className={styles.lineSm} style={w("40%")} />
            <span className={styles.media} />
            <span className={styles.cols}>
              <i />
              <i />
              <i />
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={styles.window}>
      <aside className={styles.sidebar}>
        <Lights />
        {[64, 48, 56, 40].map((width, row) => (
          <span key={row} className={styles.lineSm} style={w(`${width}%`)} />
        ))}
      </aside>
      <div className={styles.main}>
        <span className={styles.line} style={w("38%")} />
        <span className={styles.chart}>
          {[38, 54, 46, 70, 62, 84, 58, 92, 76].map((height, i) => (
            <i key={i} style={{ height: `${height}%` }} />
          ))}
        </span>
        <span className={styles.lineSm} style={w("72%")} />
        <span className={styles.lineSm} style={w("56%")} />
      </div>
    </div>
  );
}

function ProjectLinks({ item }: Readonly<{ item: Copy["projects"]["items"][number] }>) {
  const { locale, c } = useLocale();
  const repo = "repo" in item ? item.repo : "";
  const live = item.url && !item.url.includes("github.com") ? item.url : "";
  const github = item.url.includes("github.com") ? item.url : repo;

  if (!live && !github) {
    return (
      <span className={`btn-link ${styles.details} ${styles.detailsMuted}`}>
        {t(c.projects.detailsSoon, locale)}
      </span>
    );
  }

  return (
    <div className={styles.actions}>
      {live ? (
        <a className={`btn-link ${styles.details}`} href={live} target="_blank" rel="noreferrer">
          {t(c.projects.detailsLive, locale)}
          <Icon name="arrowUpRight" />
        </a>
      ) : null}
      {github ? (
        <a className={`btn-link ${styles.details}`} href={github} target="_blank" rel="noreferrer">
          {t(c.projects.details, locale)}
          <Icon name="arrowUpRight" />
        </a>
      ) : null}
    </div>
  );
}

export function Projects() {
  const { locale, c } = useLocale();
  const ref = useReveal<HTMLElement>();

  return (
    <section id="projects" className="section" ref={ref}>
      <div className="wide">
        <p className="eyebrow" data-reveal>
          {t(c.projects.eyebrow, locale)}
        </p>
        <h2 className="section-title" data-reveal>
          {t(c.projects.title, locale)}
        </h2>

        <ul className={styles.grid}>
          {c.projects.items.map((item, i) => (
            <li
              key={item.title.en}
              className={`${styles.tile} ${i === 0 ? styles.feature : ""}`}
              data-reveal
            >
              <div className={styles.copy}>
                <p className={styles.tag}>{t(item.tag, locale)}</p>
                <h3 className={styles.title}>{t(item.title, locale)}</h3>
                <p className={styles.description}>{t(item.description, locale)}</p>
                {"contributor" in item && item.contributor ? (
                  <a
                    className={styles.contributor}
                    href={item.contributor.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      className={styles.contributorAvatar}
                      src={item.contributor.avatar}
                      alt=""
                      width={36}
                      height={36}
                    />
                    <span className={styles.contributorMeta}>
                      <strong>{item.contributor.name}</strong>
                      <em>{t(item.contributor.role, locale)}</em>
                    </span>
                  </a>
                ) : null}
                <ul className={styles.stack}>
                  {item.stack.map((tech) => (
                    <li key={tech} className="pill">
                      {tech}
                    </li>
                  ))}
                </ul>
                <ProjectLinks item={item} />
              </div>
              <div className={styles.stage} aria-hidden>
                <Device
                  kind={item.visual}
                  shot={"shot" in item ? item.shot : undefined}
                  host={item.url ? hostOf(item.url) : ""}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
