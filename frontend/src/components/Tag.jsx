import { cn } from "@/lib/utils";

export const Tag = ({ label, className, onClick }) => {
  return (
    <span
      onClick={onClick}
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium",
        "bg-primary/10 text-primary border border-primary/20",
        "transition-smooth hover:bg-primary/20",
        onClick && "cursor-pointer",
        className
      )}
    >
      #{label}
    </span>
  );
};
