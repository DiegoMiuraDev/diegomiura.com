import { ease, gsap, orb as timing, ScrollTrigger, useMotion } from "../motion";
import styles from "./Orb.module.css";

type OrbProps = Readonly<{
  /** Positions and sizes the orb (width drives everything else). */
  className?: string;
  /** Leans gently toward the pointer, with the highlight sliding the other way. */
  interactive?: boolean;
  /** Drifts up and dims as its section scrolls away. */
  parallax?: boolean;
  delay?: number;
}>;

/**
 * Liquid-glass light orb on a product stage: cool haze behind, contact shadow
 * below, slow internal swirl, breathing squash, orbiting specular light.
 * Every loop pauses while the section is off-screen; with reduced motion it
 * renders as a still object.
 */
export function Orb({
  className,
  interactive = false,
  parallax = false,
  delay = 0,
}: OrbProps) {
  const ref = useMotion<HTMLDivElement>((root, { reduce }) => {
    if (reduce) return;

    const part = (name: string) => root.querySelector<HTMLElement>(`[data-orb="${name}"]`)!;
    const intro = part("intro");
    const haze = part("haze");
    const floor = part("floor");
    const follow = part("follow");
    const float = part("float");
    const sphere = part("sphere");
    const swirl = part("swirl");
    const swirlAlt = part("swirl-alt");
    const light = part("light");
    const section = root.parentElement ?? root;

    gsap.fromTo(
      intro,
      { autoAlpha: 0, scale: 0.9, yPercent: 4 },
      {
        autoAlpha: 1,
        scale: 1,
        yPercent: 0,
        duration: timing.intro,
        delay,
        ease: ease.out,
        scrollTrigger: { trigger: section, start: "top 85%", once: true },
      },
    );

    const sine = { ease: "sine.inOut", repeat: -1, yoyo: true } as const;
    const loops: gsap.core.Animation[] = [
      gsap.to(swirl, { rotation: 360, duration: timing.swirl, ease: "none", repeat: -1 }),
      gsap.to(swirlAlt, { rotation: -360, duration: timing.swirlAlt, ease: "none", repeat: -1 }),
      gsap
        .timeline({ repeat: -1, yoyo: true, defaults: { duration: timing.float, ease: "sine.inOut" } })
        .to(float, { yPercent: -3.2 }, 0)
        .to(floor, { scaleX: 0.84, scaleY: 0.78, opacity: 0.55 }, 0),
      gsap.fromTo(
        sphere,
        { scaleX: 1.014, scaleY: 0.986 },
        { scaleX: 0.986, scaleY: 1.014, duration: timing.breathe, ...sine },
      ),
      gsap.to(light, { xPercent: 9, duration: timing.lightX, ...sine }),
      gsap.to(light, { yPercent: 11, duration: timing.lightY, ...sine }),
      gsap.to(haze, { rotation: 12, scale: 1.06, duration: timing.haze, ...sine }),
    ];

    const visibility = ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => loops.forEach((loop) => loop.paused(!self.isActive)),
    });
    loops.forEach((loop) => loop.paused(!visibility.isActive));

    if (parallax) {
      gsap.to(root, {
        yPercent: 14,
        scale: 0.9,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
      });
    }

    if (!interactive || !window.matchMedia("(pointer: fine)").matches) return;

    const lean = { duration: 1.4, ease: "power3.out" };
    const lag = { duration: 1.9, ease: "power3.out" };
    const moveX = gsap.quickTo(follow, "x", lean);
    const moveY = gsap.quickTo(follow, "y", lean);
    const lightX = gsap.quickTo(light, "x", lag);
    const lightY = gsap.quickTo(light, "y", lag);

    const onMove = (event: PointerEvent) => {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      moveX(nx * 26);
      moveY(ny * 18);
      lightX(nx * -24);
      lightY(ny * -18);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  });

  return (
    <div ref={ref} className={className} aria-hidden>
      <div className={styles.frame}>
        <div className={styles.intro} data-orb="intro">
          <div className={styles.haze} data-orb="haze" />
          <div className={styles.floor} data-orb="floor" />
          <div className={styles.follow} data-orb="follow">
            <div className={styles.float} data-orb="float">
              <div className={styles.shadow} />
              <div className={styles.sphere} data-orb="sphere">
                <div className={styles.glass}>
                  <div className={styles.swirl} data-orb="swirl" />
                  <div className={styles.swirlAlt} data-orb="swirl-alt" />
                  <div className={styles.rim} />
                  <div className={styles.light} data-orb="light">
                    <span className={styles.spec} />
                    <span className={styles.glint} />
                  </div>
                </div>
                <div className={styles.edge} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
