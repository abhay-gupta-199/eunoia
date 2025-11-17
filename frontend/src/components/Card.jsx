import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const Card = ({ children, className, onClick, hoverable = false }) => {
  return (
    <motion.div
      onClick={onClick}
      className={cn(
        "glass rounded-2xl p-6 shadow-premium transition-smooth",
        hoverable &&
          "cursor-pointer hover:shadow-premium-lg hover:-translate-y-1",
        className
      )}
      whileHover={hoverable ? { scale: 1.01 } : undefined}
    >
      {children}
    </motion.div>
  );
};
