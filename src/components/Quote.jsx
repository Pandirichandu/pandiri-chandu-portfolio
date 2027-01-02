import { motion } from "framer-motion";

const Quote = () => {
  return (
    <section className="py-24 relative overflow-hidden flex items-center justify-center border-y border-zinc-900 bg-zinc-950/50">
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <p className="text-2xl md:text-4xl font-light leading-snug tracking-tight text-zinc-300">
            "Passionate about building scalable systems that combine{" "}
            <span className="text-zinc-50 font-semibold">data engineering</span>{" "}
            and{" "}
            <span className="text-sky-400 font-semibold">
              real-world impact.
            </span>
            "
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Quote;
