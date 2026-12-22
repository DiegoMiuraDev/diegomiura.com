import { useEffect, useRef, type ReactNode } from "react";
import { mountTopografia } from "../lib/topografia-shader";
import styles from "./TopografiaStage.module.css";

type TopografiaStageProps = Readonly<{
  className?: string;
  children?: ReactNode;
}>;

export function TopografiaStage({ className, children }: TopografiaStageProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const handle = mountTopografia(host, {
      c1: "#ffffff",
      c2: "#cfe0f5",
      c3: "#6ba8e8",
      c4: "#05070a",
    });
    return () => handle.dispose();
  }, []);

  return (
    <div ref={ref} className={`${styles.stage} ${className ?? ""}`}>
      {children}
    </div>
  );
}
