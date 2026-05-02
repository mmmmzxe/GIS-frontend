import { motion } from "framer-motion";
import type { ReactNode, ButtonHTMLAttributes } from "react";

type Variant = "primary" | "outline" | "ghost";

interface GlowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  icon?: ReactNode;
  iconRight?: ReactNode;
  loading?: boolean;
  as?: "button";
}

const sizeMap = {
  sm: "px-5 py-2 text-xs",
  md: "px-7 py-3 text-sm",
  lg: "px-10 py-4 text-sm",
};

export default function GlowButton({
  children,
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  loading = false,
  className = "",
  ...props
}: GlowButtonProps) {
  const base =
    "relative inline-flex items-center justify-center gap-2.5 rounded-sm font-bold tracking-wide overflow-hidden transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--gis-bg)] disabled:opacity-60 disabled:cursor-not-allowed";

  const variants: Record<Variant, string> = {
    primary: "text-[var(--gis-bg)] hover:bg-[#E6B80F]",
    outline: "text-[#941709] border border-[#941709]/50 hover:border-[#941709] hover:text-[var(--brand-primary)]",
    ghost:   "text-[var(--gis-text-muted)] border border-[var(--gis-border)] hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={`${base} ${variants[variant]} ${sizeMap[size]} ${className}`}
      style={
        variant === "primary"
          ? {
              background: "#D3A806",
              boxShadow: "0 0 20px rgba(211,168,6,0.3)",
            }
          : variant === "outline"
          ? { background: "rgba(149,23,9,0.06)", boxShadow: "0 0 20px rgba(148,23,9,0.3)" }
          : {}
      }
      disabled={loading || props.disabled}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {/* Shimmer sweep on hover */}
      {variant === "primary" && (
        <span className="absolute inset-0 -translate-x-full hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
      )}

      {/* Loading spinner */}
      {loading ? (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
          className="h-4 w-4 border-2 border-current border-t-transparent rounded-full"
        />
      ) : (
        icon && <span className="flex-shrink-0">{icon}</span>
      )}

      <span>{children}</span>

      {!loading && iconRight && (
        <motion.span
          className="flex-shrink-0"
          initial={false}
          whileHover={{ x: 3 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          {iconRight}
        </motion.span>
      )}
    </motion.button>
  );
}
