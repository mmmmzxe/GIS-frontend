import type { ReactNode, CSSProperties } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  style?: CSSProperties;
  as?: keyof JSX.IntrinsicElements;
}

/**
 * Wraps children in a scroll-triggered reveal container.
 * Replaces the old no-op FadeSection.
 */
export default function FadeSection({
  children,
  className = "",
  delay = 0,
  style,
  as: Tag = "div",
}: RevealProps) {
  const ref = useScrollReveal<HTMLDivElement>({ delay });
  return (
    // @ts-expect-error — polymorphic tag typing is sufficient here
    <Tag ref={ref} className={className} style={style}>
      {children}
    </Tag>
  );
}