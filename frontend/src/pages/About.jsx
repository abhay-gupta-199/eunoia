import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      <motion.div
        className="absolute top-1/3 right-1/3 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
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

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold">
              About <span className="text-gradient">Eunoia</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The art and science of beautiful thinking
            </p>
          </div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="glass-strong rounded-3xl p-8 md:p-12 space-y-8"
          >
            <section className="space-y-4">
              <h2 className="text-3xl font-bold">What is Eunoia?</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Eunoia (εὔνοιᾰ) is a Greek word meaning "beautiful thinking" or
                "well mind." It represents the perfect state of mind—where
                clarity meets creativity, where thoughts flow with intention,
                and where every idea finds its most elegant expression.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-bold">Our Philosophy</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We believe that the quality of our thinking shapes the quality
                of our lives. In a world of noise and distraction, Eunoia
                provides a sanctuary—a space designed to nurture your thoughts,
                amplify your insights, and help you discover the profound
                clarity that comes from truly beautiful thinking.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-bold">The Experience</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Every pixel, every interaction, every moment on Eunoia is
                crafted with intention. Our design isn't just aesthetic—it's
                purposeful, guiding you toward deeper understanding and clearer
                expression. We've built a platform that feels as good as the
                ideas it helps you explore.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-bold">Join the Journey</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Eunoia is more than a platform—it's a community of thinkers,
                creators, and dreamers who believe in the power of beautiful
                thinking. Whether you're capturing fleeting thoughts, developing
                complex ideas, or simply seeking clarity, you'll find a home
                here.
              </p>
            </section>
          </motion.div>

          {/* Quote */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-center space-y-4 py-12"
          >
            <p className="text-2xl md:text-3xl font-medium italic text-gradient">
              "The greatest ideas emerge not from forced thinking,
              <br />
              but from minds at peace with themselves."
            </p>
            <p className="text-muted-foreground">— The Eunoia Philosophy</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
