"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

type Variant = "up" | "down" | "left" | "right" | "zoom" | "blur";

interface RevealProps {
  children: ReactNode;
  variant?: Variant;
  delay?: number;
  className?: string;
  as?: ElementType;
  style?: CSSProperties;
  once?: boolean;
  /** Above-the-fold content: render visible straight from the server so it can paint (and count as LCP) before JS loads. */
  eager?: boolean;
}

export default function Reveal({
  children,
  variant = "up",
  delay = 0,
  className = "",
  as: Tag = "div",
  style,
  once = true,
  eager = false,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || eager) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in");
          if (once) io.unobserve(el);
        } else if (!once) {
          el.classList.remove("in");
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, eager]);

  return (
    <Tag
      ref={ref}
      data-v={variant}
      className={eager ? className : `rv ${className}`}
      style={{ "--d": `${delay}ms`, ...style } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
