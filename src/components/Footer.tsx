import { useLocale } from "../i18n/LocaleContext";
import { t } from "../i18n/copy";
import { Icon } from "./Icon";
import styles from "./Footer.module.css";

const year = new Date().getFullYear();

export function Footer() {
  const { locale, c } = useLocale();

  return (
    <footer className={`wide ${styles.footer}`}>
      <div className={styles.inner}>
        <p>
          © {year} {t(c.hero.brand, locale)}
        </p>
        <p>{t(c.footer.note, locale)}</p>
        <a href="#top" className={styles.top}>
          {t(c.footer.top, locale)}
          <Icon name="arrowUp" />
        </a>
      </div>
    </footer>
  );
}
