import { useId } from "react";
import { ease, gsap, useMotion } from "../motion";
import styles from "./Character.module.css";

export type CharacterMood = "idle" | "listen" | "speak";

type CharacterProps = Readonly<{
  className?: string;
  mood?: CharacterMood;
  interactive?: boolean;
  delay?: number;
  label?: string;
}>;

const CX = 100;
const CY = 90;
const R = 46;
/** ry / rx of the ring ellipses: how far we look down onto the ring plane. */
const K = 0.33;
const TILT = `rotate(-14 ${CX} ${CY})`;
const ORIGIN = `${CX} ${CY}`;
/**
 * How far the back copy runs past the equator. The fill is opaque, so the
 * overlap is invisible and the front clip's edge never shows a seam.
 */
const SEAM = 6;

const round = (value: number) => Math.round(value * 100) / 100;

function ellipsePath(rx: number) {
  const ry = round(rx * K);
  return `M${CX - rx} ${CY}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0z`;
}

const RING = ellipsePath(96) + ellipsePath(60);
const MOUTH = "M93 93Q100 94.6 107 93Q106 99.5 100 99.5Q94 99.5 93 93Z";

/**
 * Dimi — a little blue Saturn. One solid ring drawn twice: clipped to its back
 * half behind the planet, then to its front half over it.
 */
export function Character({
  className,
  mood = "idle",
  interactive = false,
  delay = 0,
  label,
}: CharacterProps) {
  const uid = useId().replace(/[^\w-]/g, "");
  const id = (part: string) => `miu-${uid}-${part}`;
  const url = (part: string) => `url(#${id(part)})`;

  const ref = useMotion<HTMLDivElement>(
    (root, { reduce }) => {
      if (reduce) return;

      const part = <T extends Element>(name: string) =>
        root.querySelector<T>(`[data-miu=${name}]`);
      const float = part<HTMLElement>("float");
      const look = part<HTMLElement>("look");
      const shadow = part<HTMLElement>("shadow");
      const system = part<SVGGElement>("system");
      const face = part<SVGGElement>("face");
      const mouth = part<SVGGElement>("mouth");
      const eyes = gsap.utils.toArray<SVGGElement>("[data-miu=eye]", root);
      if (!float || !look || !shadow || !system || !face || !mouth) return;

      gsap.set(system, { svgOrigin: ORIGIN });
      gsap.set(eyes, { transformOrigin: "50% 50%" });
      gsap.set(mouth, { transformOrigin: "50% 0%" });

      gsap.from(root, {
        autoAlpha: 0,
        yPercent: 8,
        scale: 0.92,
        duration: 1,
        delay,
        ease: ease.out,
      });

      const bob = gsap
        .timeline({ repeat: -1, yoyo: true, defaults: { duration: 2.6, ease: "sine.inOut" } })
        .to(float, { yPercent: -2.6 }, 0)
        .to(shadow, { scale: 0.84, opacity: 0.6 }, 0);

      const sway = gsap.fromTo(
        system,
        { rotation: -1.6 },
        { rotation: 1.6, duration: 5.4, ease: "sine.inOut", yoyo: true, repeat: -1 },
      );

      const blink = gsap
        .timeline({ repeat: -1, repeatDelay: 3.2, delay: 1.4 })
        .to(eyes, { scaleY: 0.1, duration: 0.08, ease: "power2.in" })
        .to(eyes, { scaleY: 1, duration: 0.14, ease: "power2.out" })
        .to(eyes, { scaleY: 0.1, duration: 0.07, ease: "power2.in" }, "+=0.26")
        .to(eyes, { scaleY: 1, duration: 0.14, ease: "power2.out" });

      const talk = gsap.to(mouth, {
        scaleY: "random(0.7, 1.5)",
        scaleX: "random(0.9, 1.06)",
        duration: 0.12,
        ease: "sine.inOut",
        repeat: -1,
        repeatRefresh: true,
        paused: true,
      });
      const mouthY = gsap.quickTo(mouth, "scaleY", { duration: 0.3, ease: "power2.out" });
      const mouthX = gsap.quickTo(mouth, "scaleX", { duration: 0.3, ease: "power2.out" });

      const loops: Array<[gsap.core.Animation, number]> = [
        [bob, 0.4],
        [sway, 0.6],
      ];
      const energy = { value: 0 };
      const pace = gsap.quickTo(energy, "value", {
        duration: 0.8,
        ease: "power2.out",
        onUpdate: () => {
          for (const [loop, gain] of loops) {
            loop.timeScale(Math.max(0.25, 1 + gain * energy.value));
          }
        },
      });

      const syncMood = () => {
        const current = root.dataset.mood;
        if (current === "speak") {
          mouthY.tween.pause();
          mouthX.tween.pause();
          talk.invalidate().restart();
          pace(1);
          return;
        }
        const listening = current === "listen";
        talk.pause();
        mouthY(listening ? 0.55 : 1);
        mouthX(listening ? 0.88 : 1);
        pace(listening ? -0.3 : 0);
      };
      syncMood();

      const moodObserver = new MutationObserver(syncMood);
      moodObserver.observe(root, { attributes: true, attributeFilter: ["data-mood"] });

      const ambient = [bob, sway, blink];
      const visibility = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          for (const loop of ambient) loop.paused(!entry.isIntersecting);
        }
      });
      visibility.observe(root);

      const cleanups: Array<() => void> = [
        () => moodObserver.disconnect(),
        () => visibility.disconnect(),
      ];

      if (interactive && window.matchMedia("(pointer: fine)").matches) {
        const lookX = gsap.quickTo(look, "xPercent", { duration: 0.9, ease: "power3.out" });
        const lookY = gsap.quickTo(look, "yPercent", { duration: 0.9, ease: "power3.out" });
        const faceX = gsap.quickTo(face, "x", { duration: 0.6, ease: "power3.out" });
        const faceY = gsap.quickTo(face, "y", { duration: 0.6, ease: "power3.out" });
        const onMove = (event: PointerEvent) => {
          const nx = event.clientX / window.innerWidth - 0.5;
          const ny = event.clientY / window.innerHeight - 0.5;
          lookX(nx * 4);
          lookY(ny * 2.4);
          faceX(nx * 5);
          faceY(ny * 3);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        cleanups.push(() => window.removeEventListener("pointermove", onMove));
      }

      return () => cleanups.forEach((fn) => fn());
    },
    [interactive, delay],
  );

  return (
    <div
      ref={ref}
      className={`${styles.root} ${className ?? ""}`}
      data-mood={mood}
      aria-hidden={label ? undefined : true}
      aria-label={label}
    >
      <div className={styles.glow} />
      <div className={styles.shadow} data-miu="shadow" />
      <div className={styles.float} data-miu="float">
        <div className={styles.look} data-miu="look">
          <svg className={styles.svg} viewBox="0 0 200 180">
            <defs>
              <radialGradient id={id("planet")} cx="0.36" cy="0.3" r="0.8">
                <stop offset="0" className={styles.planetLight} />
                <stop offset="0.45" className={styles.planetBase} />
                <stop offset="1" className={styles.planetShade} />
              </radialGradient>
              <linearGradient id={id("ring")} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" className={styles.ringBack} />
                <stop offset="0.5" className={styles.ringSide} />
                <stop offset="1" className={styles.ringFront} />
              </linearGradient>
              <filter id={id("soft")} x="-10%" y="-40%" width="120%" height="180%">
                <feGaussianBlur stdDeviation="2.4" />
              </filter>
              <clipPath id={id("back")}>
                <rect x="-20" y="-20" width="240" height={CY + 20 + SEAM} />
              </clipPath>
              <clipPath id={id("front")}>
                <rect x="-20" y={CY} width="240" height="200" />
              </clipPath>
              <clipPath id={id("disc")}>
                <circle cx={CX} cy={CY} r={R} />
              </clipPath>
              <clipPath id={id("mouth")}>
                <path d={MOUTH} />
              </clipPath>
            </defs>

            <g data-miu="system">
              <g transform={TILT}>
                <g clipPath={url("back")}>
                  <path d={RING} fill={url("ring")} fillRule="evenodd" />
                </g>
              </g>

              <circle cx={CX} cy={CY} r={R} fill={url("planet")} className={styles.body} />
              <g clipPath={url("disc")}>
                <g transform={TILT}>
                  <g clipPath={url("front")}>
                    <path
                      d={RING}
                      transform="translate(0 4)"
                      fillRule="evenodd"
                      filter={url("soft")}
                      className={styles.ringShadow}
                    />
                  </g>
                </g>
              </g>
              <ellipse
                cx="77"
                cy="62"
                rx="11"
                ry="6"
                transform="rotate(-32 77 62)"
                className={styles.highlight}
              />
              <circle cx="92" cy="55.5" r="2.2" className={styles.sparkle} />

              <g data-miu="face">
                <ellipse cx="74" cy="90" rx="6" ry="3.4" className={styles.cheek} />
                <ellipse cx="126" cy="90" rx="6" ry="3.4" className={styles.cheek} />
                <g data-miu="eye">
                  <ellipse cx="84" cy="79" rx="5.4" ry="6.8" className={styles.eye} />
                  <circle cx="86" cy="76.4" r="2" className={styles.eyeShine} />
                  <circle cx="82.4" cy="82" r="0.9" className={styles.eyeShine} />
                </g>
                <g data-miu="eye">
                  <ellipse cx="116" cy="79" rx="5.4" ry="6.8" className={styles.eye} />
                  <circle cx="118" cy="76.4" r="2" className={styles.eyeShine} />
                  <circle cx="114.4" cy="82" r="0.9" className={styles.eyeShine} />
                </g>
                <g data-miu="mouth">
                  <path d={MOUTH} className={styles.mouth} />
                  <ellipse
                    cx="100"
                    cy="99.6"
                    rx="4"
                    ry="2.4"
                    clipPath={url("mouth")}
                    className={styles.tongue}
                  />
                </g>
              </g>

              <g transform={TILT}>
                <g clipPath={url("front")}>
                  <path d={RING} fill={url("ring")} fillRule="evenodd" />
                </g>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
