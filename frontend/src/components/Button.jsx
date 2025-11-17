import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const Button = ({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  className,
  disabled,
  onClick,
  type = "button",
  ...props
}) => {
  const baseStyles =
    "rounded-xl font-medium transition-smooth relative overflow-hidden";

  const variants = {
    primary:
      "gradient-primary text-primary-foreground shadow-premium hover:shadow-premium-lg hover:glow-primary",
    secondary:
      "bg-surface text-foreground border border-border hover:bg-muted shadow-premium",
    outline:
      "border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground",
    ghost: "text-foreground hover:bg-muted",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        (disabled || isLoading) && "opacity-50 pointer-events-none",
        className
      )}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center justify-center gap-2">
          <motion.span
            className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          Loading...
        </span>
      ) : (
        children
      )}
    </motion.button>
  );
};
