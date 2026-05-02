import { X } from "lucide-react";
import { useToast } from "@/shared/hooks/use-toast";
import { cn } from "@/lib/utils";

function getToastClasses(variant?: "default" | "destructive") {
  return cn(
    "pointer-events-auto relative flex w-full items-start justify-between gap-4 overflow-hidden rounded-md border p-4 pr-10 shadow-lg transition-all",
    variant === "destructive"
      ? "border-destructive bg-destructive text-destructive-foreground"
      : "bg-background text-foreground",
  );
}

export function Toaster() {
  const { toasts, dismiss } = useToast();

  return (
    <div className="pointer-events-none fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]">
      {toasts.map(({ id, title, description, action, ...props }) => {
        if (props.open === false) {
          return null;
        }

        return (
          <div key={id} className={getToastClasses(props.variant)} role="status" aria-live="polite">
            <div className="grid gap-1">
              {title ? <div className="text-sm font-semibold">{title}</div> : null}
              {description ? <div className="text-sm opacity-90">{description}</div> : null}
            </div>
            {action}
            <button
              type="button"
              onClick={() => dismiss(id)}
              className="absolute right-2 top-2 rounded-md p-1 text-foreground/50 transition-opacity hover:text-foreground focus:outline-none focus:ring-2"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}