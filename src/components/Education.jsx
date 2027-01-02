import { motion } from "framer-motion";

const educationData = [
  {
    institution: "GMR Institute of Technology",
    degree: "B.Tech in Computer Science and Engineering",
    score: "CGPA: 8.01",
    year: "2022 – 2026",
  },
  {
    institution: "Tirumala Junior College",
    degree: "Intermediate Education",
    score: "71.3%",
    year: "Graduated",
  },
  {
    institution: "VVK Sisumandir High School",
    degree: "Secondary Education",
    score: "69.16%",
    year: "Graduated",
  },
];

const Education = () => {
  return (
    <section id="education" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="flex items-center gap-4 mb-14">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-50">
            Education
          </h2>
          <div className="h-[1px] flex-1 bg-zinc-800" />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {educationData.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="glass-card p-7 rounded-2xl border border-zinc-800 hover:border-zinc-700 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="mb-6">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-mono mb-4 bg-zinc-800/80 border border-zinc-700 text-sky-400">
                  {edu.year}
                </span>
                <h3 className="text-xl font-bold text-zinc-100 mb-1.5">
                  {edu.institution}
                </h3>
                <h4 className="text-zinc-400 text-sm font-medium">
                  {edu.degree}
                </h4>
              </div>

              <div className="pt-5 border-t border-zinc-800 flex justify-between items-center">
                <span className="text-xs text-zinc-500 font-mono uppercase tracking-widest">
                  Score
                </span>
                <span className="font-mono text-base text-zinc-100 font-semibold">
                  {edu.score}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
