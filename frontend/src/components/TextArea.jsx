import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export const TextArea = forwardRef(({ label, className, ...props }, ref) => {
  return (
    <div className="space-y-2">
      {label && (
        <label className="text-sm font-medium text-foreground">{label}</label>
      )}
      <textarea
        ref={ref}
        className={cn(
          "w-full px-4 py-3 rounded-xl border border-border",
          "bg-surface text-foreground",
          "focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
          "transition-smooth resize-none",
          className
        )}
        {...props}
      />
    </div>
  );
});

TextArea.displayName = "TextArea";
