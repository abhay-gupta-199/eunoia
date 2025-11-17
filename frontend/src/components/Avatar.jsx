import { cn } from "@/lib/utils";

export const Avatar = ({ src, alt, size = "md", className }) => {
  const sizes = {
    sm: "w-10 h-10",
    md: "w-12 h-12",
    lg: "w-16 h-16",
    xl: "w-24 h-24",
  };

  return (
    <img
      src={src}
      alt={alt}
      className={cn(
        "rounded-full object-cover border-2 border-border",
        sizes[size],
        className
      )}
    />
  );
};
