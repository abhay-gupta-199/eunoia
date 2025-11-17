import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/Button";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background" />

      <motion.div
        className="absolute top-1/4 right-1/3 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-center space-y-6 px-4"
      >
        <h1 className="text-8xl md:text-9xl font-bold text-gradient">404</h1>
        <h2 className="text-3xl md:text-4xl font-bold">Lost in Thought</h2>
        <p className="text-xl text-muted-foreground max-w-md mx-auto">
          The page you're looking for has wandered into the philosophical ether
        </p>
        <Link to="/">
          <Button variant="primary" size="lg">
            Return to Reality
          </Button>
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
