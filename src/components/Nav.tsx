import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { useLocale } from "../i18n/LocaleContext";
import { t } from "../i18n/copy";
import { bezier, prefersReducedMotion, scrollToId, spring } from "../motion";
import styles from "./Nav.module.css";

const sections = [
  { id: "top", key: "home" as const },
  { id: "about", key: "about" as const },
  { id: "projects", key: "projects" as const },
  { id: "clients", key: "clients" as const },
  { id: "github", key: "github" as const },
  { id: "journey", key: "journey" as const },
  { id: "contact", key: "contact" as const },
];

export function Nav() {
  const { locale, setLocale, c } = useLocale();
  const [active, setActive] = useState("top");
  const [scrolled, setScrolled] = useState(false);
  const scrollingTo = useRef<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    const item = nav?.querySelector<HTMLElement>("[aria-current]");
    if (!nav || !item || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollTo({
      left: item.offsetLeft - (nav.clientWidth - item.offsetWidth) / 2,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, [active]);

  useEffect(() => {
    const nodes = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        if (scrollingTo.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  function handleNavigate(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    setActive(id);
    scrollingTo.current = id;
    scrollToId(id, () => {
      scrollingTo.current = null;
    });
  }

  return (
    <motion.header
      className={styles.bar}
      data-scrolled={scrolled || undefined}
      initial={{ opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.5, ease: bezier.out }}
    >
      <a
        href="#top"
        className={styles.brand}
        onClick={(e) => handleNavigate(e, "top")}
        aria-label={t(c.hero.brand, locale)}
      >
        <span className={`orb-mark ${styles.mark}`} aria-hidden />
        <span className={styles.brandText}>{t(c.hero.brand, locale)}</span>
      </a>

      <nav ref={navRef} className={styles.nav} aria-label={t(c.nav.label, locale)}>
        {sections.map((section) => {
          const isActive = active === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={styles.item}
              aria-current={isActive ? "true" : undefined}
              onClick={(e) => handleNavigate(e, section.id)}
            >
              {isActive && (
                <motion.span layoutId="nav-lens" className={styles.lens} transition={spring.pill} />
              )}
              {t(c.nav[section.key], locale)}
            </a>
          );
        })}
      </nav>

      <fieldset className={styles.lang}>
        <legend className="sr-only">{t(c.lang.group, locale)}</legend>
        {c.lang.options.map((option) => {
          const isActive = locale === option.code;
          return (
            <button
              key={option.code}
              type="button"
              lang={option.htmlLang}
              className={styles.langBtn}
              aria-pressed={isActive}
              aria-label={option.name}
              title={option.name}
              onClick={() => setLocale(option.code)}
            >
              {isActive && (
                <motion.span layoutId="lang-lens" className={styles.langLens} transition={spring.pill} />
              )}
              <span className={styles.flag} aria-hidden>
                {option.flag}
              </span>
            </button>
          );
        })}
      </fieldset>
    </motion.header>
  );
}
