import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type DetailMetadataVariant = "inline" | "card";

interface DetailMetadataGroupProps {
  children: ReactNode;
  variant?: DetailMetadataVariant;
  className?: string;
}

interface DetailMetadataItemProps {
  icon: LucideIcon;
  label: ReactNode;
  value: ReactNode;
  variant?: DetailMetadataVariant;
  className?: string;
}

export function DetailMetadataGroup({
  children,
  variant = "inline",
  className,
}: DetailMetadataGroupProps) {
  return (
    <div
      className={cn(
        variant === "inline"
          ? "flex flex-wrap items-center gap-6 text-muted-foreground py-6 border-y border-[var(--gis-border)]"
          : "bg-card border border-[var(--gis-border)] rounded-xl p-8 grid grid-cols-1 sm:grid-cols-2 gap-8",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function DetailMetadataItem({
  icon: Icon,
  label,
  value,
  variant = "inline",
  className,
}: DetailMetadataItemProps) {
  if (variant === "card") {
    return (
      <div className={className}>
        <div className="flex items-center gap-2 text-muted-foreground mb-2">
          <Icon className="w-4 h-4" /> {label}
        </div>
        <div className="font-semibold text-lg">{value}</div>
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Icon className="w-5 h-5 text-primary" />
      <span className="font-medium text-foreground">{value}</span>
    </div>
  );
}