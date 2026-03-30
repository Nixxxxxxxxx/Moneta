"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { StatAnimation } from "@/lib/types";

type AnimatedMetricProps = {
  value: string;
  animation?: StatAnimation;
};

function formatValue(current: number, animation: StatAnimation) {
  const decimals = animation.decimals ?? 0;
  let numeric = current.toFixed(decimals);

  if (animation.format === "space") {
    numeric = Math.round(current)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  if (animation.format === "decimal-comma") {
    numeric = current.toFixed(decimals).replace(".", ",");
  }

  if (animation.format === "plain") {
    numeric = current.toFixed(decimals);
  }

  return `${animation.prefix ?? ""}${numeric}${animation.suffix ?? ""}`;
}

export function AnimatedMetric({ value, animation }: AnimatedMetricProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [display, setDisplay] = useState(value);

  const targetValue = useMemo(() => animation?.to ?? 0, [animation]);

  useEffect(() => {
    const node = ref.current;
    if (!node || !animation) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.45 },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [animation]);

  useEffect(() => {
    if (!animation || !visible) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      return;
    }

    const start = performance.now();
    const duration = 1200;
    let frame = 0;

    const tick = (timestamp: number) => {
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextValue = targetValue * eased;
      setDisplay(formatValue(nextValue, animation));

      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    frame = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(frame);
  }, [animation, targetValue, value, visible]);

  return <span ref={ref}>{animation && visible ? display : value}</span>;
}
