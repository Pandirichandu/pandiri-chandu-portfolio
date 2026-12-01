import { motion } from "framer-motion";
import { FiBriefcase, FiCalendar, FiMapPin } from "react-icons/fi";

const experiences = [
  {
    duration: "August 2026 – November 2026",
    role: "Software Development Intern",
    company: "Heloix Startup Minds Private Limited",
    mode: "Remote",
    accent: "blue",
    bullets: [
      "Completed a three-month Software Development Internship.",
      "Worked on the Heloix Hiring Portal.",
      "Worked on the NetOrbit Web Application.",
      "Gained practical software development and application development experience.",
    ],
  },
  {
    duration: "2026",
    role: "Full Stack Developer Intern",
    company: "Hippocloud Technologies",
    mode: null,
    accent: "cyan",
    bullets: [
      "Developed web application features using Python and Django.",
      "Worked with REST APIs and databases for application development.",
      "Performed debugging and testing to improve application functionality.",
    ],
  },
  {
    duration: "June 2024",
    role: "Community Project – Digital Awareness & Education",
    company: "Community Outreach Initiative",
    mode: null,
    accent: "purple",
    bullets: [
      "Conducted workshops for 10th-grade students on digital skills and career awareness.",
      "Taught basic MS Excel and PowerPoint through practical activities.",
      "Helped students improve their communication and digital literacy skills.",
    ],
  },
];

const accentStyles = {
  blue: {
    nodeBorder: "border-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.8)]",
    nodeDot: "bg-blue-400",
    cardBorder:
      "border-blue-500/30 hover:border-blue-400 hover:shadow-[0_0_30px_rgba(59,130,246,0.12)]",
    glow: "from-blue-500/5",
    text: "text-blue-400",
    hoverTitle: "group-hover:text-blue-400",
  },
  cyan: {
    nodeBorder: "border-cyan-400 shadow-[0_0_15px_rgba(0,255,255,0.8)]",
    nodeDot: "bg-cyan-400",
    cardBorder:
      "border-cyan-500/30 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(0,255,255,0.1)]",
    glow: "from-cyan-500/5",
    text: "text-cyan-400",
    hoverTitle: "group-hover:text-cyan-400",
  },
  purple: {
    nodeBorder: "border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.8)]",
    nodeDot: "bg-purple-400",
    cardBorder:
      "border-purple-500/30 hover:border-purple-400 hover:shadow-[0_0_30px_rgba(168,85,247,0.1)]",
    glow: "from-purple-500/5",
    text: "text-purple-400",
    hoverTitle: "group-hover:text-purple-400",
  },
};

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold tracking-tight mb-4"
          >
            Professional Experience
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto" />
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Animated Timeline Path */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="absolute left-[28px] md:left-1/2 md:-translate-x-1/2 top-0 w-[2px] bg-gradient-to-b from-blue-500 via-cyan-500 to-purple-500 z-0"
          />

          {experiences.map((exp, idx) => {
            const isRightOnDesktop = idx % 2 === 0;
            const style = accentStyles[exp.accent];
            const isLast = idx === experiences.length - 1;

            return (
              <div
                key={exp.company + exp.role}
                className={`relative z-10 w-full flex flex-col md:flex-row items-center justify-between ${
                  isLast ? "mb-8" : "mb-16"
                }`}
              >
                {/* Spacer on opposite side for alternating desktop alignment */}
                {isRightOnDesktop && <div className="hidden md:block md:w-5/12" />}

                {/* Glowing Node */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className={`absolute left-[16px] md:left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-black border-4 ${style.nodeBorder} z-20 flex items-center justify-center ${
                    !isRightOnDesktop ? "order-1 md:order-2" : ""
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full ${style.nodeDot} animate-pulse`} />
                </motion.div>

                {/* Content Card */}
                <motion.div
                  initial={{ opacity: 0, x: isRightOnDesktop ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className={`w-full md:w-5/12 pl-16 md:pl-0 mt-8 md:mt-0 ${
                    !isRightOnDesktop ? "order-2 md:order-1" : ""
                  }`}
                >
                  <div
                    className={`glass-card p-6 md:p-8 rounded-2xl border ${style.cardBorder} transition-all duration-300 relative group overflow-hidden`}
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${style.glow} to-transparent opacity-0 group-hover:opacity-100 transition-opacity`}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3 relative z-10">
                      <div className={`flex items-center gap-2 ${style.text} text-sm font-mono`}>
                        <FiCalendar />
                        <span>{exp.duration}</span>
                      </div>
                      {exp.mode && (
                        <span className="inline-flex items-center gap-1 text-xs font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-300">
                          <FiMapPin size={11} className={style.text} />
                          {exp.mode}
                        </span>
                      )}
                    </div>

                    <h3
                      className={`text-2xl font-bold mb-1 ${style.hoverTitle} transition-colors relative z-10`}
                    >
                      {exp.role}
                    </h3>
                    <h4 className="text-lg text-gray-300 font-medium mb-4 flex items-center gap-2 relative z-10">
                      <FiBriefcase className="text-gray-500 shrink-0" />
                      <span>{exp.company}</span>
                    </h4>

                    <ul className="space-y-3 text-gray-400 text-sm leading-relaxed relative z-10">
                      {exp.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2">
                          <span className={`${style.text} mt-1`}>▹</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>

                {!isRightOnDesktop && (
                  <div className="hidden md:block md:w-5/12 order-3" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
