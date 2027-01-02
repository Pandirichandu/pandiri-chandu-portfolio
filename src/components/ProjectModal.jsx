import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiX,
  FiGithub,
  FiExternalLink,
  FiServer,
  FiLayers,
  FiAlertCircle,
  FiStar,
  FiTrendingUp,
} from "react-icons/fi";
import { modalVariants } from "../utils/motionVariants";

const ProjectModal = ({ project, isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(10px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-black/60"
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-card bg-zinc-950/95 rounded-2xl border border-zinc-800 shadow-2xl z-10 custom-scrollbar"
          >
            {/* Header */}
            <div className="sticky top-0 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800 p-6 flex justify-between items-center z-20">
              <h3 className="text-2xl md:text-3xl font-bold text-zinc-50">
                {project.title}
              </h3>
              <button
                onClick={onClose}
                aria-label="Close project details"
                className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
              >
                <FiX size={20} />
              </button>
            </div>

            <div className="p-6 md:p-8 space-y-10">
              {/* Overview & Links */}
              <div className="flex flex-col md:flex-row gap-6 justify-between items-start">
                <div className="flex-1">
                  <p className="text-zinc-300 text-base md:text-lg leading-relaxed">
                    {project.fullDescription || project.description}
                  </p>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                  {project.github && project.github !== "#" && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-200 text-sm font-medium transition-colors"
                    >
                      <FiGithub /> Source
                    </a>
                  )}
                  {project.live && project.live !== "#" && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 text-sm font-semibold transition-colors"
                    >
                      <FiExternalLink /> Live Demo
                    </a>
                  )}
                </div>
              </div>

              {/* Architecture & Tech Stack Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="glass-card p-6 rounded-2xl border border-zinc-800">
                  <div className="flex items-center gap-3 mb-4">
                    <FiServer className="text-sky-400 text-xl" />
                    <h4 className="text-lg font-semibold text-zinc-100">
                      System Architecture
                    </h4>
                  </div>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {project.architecture ||
                      "Microservices-based architecture with separated frontend and backend clusters, utilizing RESTful APIs and real-time WebSockets for communication."}
                  </p>
                </div>

                <div className="glass-card p-6 rounded-2xl border border-zinc-800">
                  <div className="flex items-center gap-3 mb-4">
                    <FiLayers className="text-sky-400 text-xl" />
                    <h4 className="text-lg font-semibold text-zinc-100">Tech Stack</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(project.tech || []).map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Challenges & Solutions */}
              <div className="glass-card p-6 rounded-2xl border border-white/5">
                <div className="flex items-center gap-3 mb-6">
                  <FiAlertCircle className="text-yellow-400 text-xl" />
                  <h4 className="text-xl font-semibold">Challenges Solved</h4>
                </div>
                <ul className="space-y-4">
                  {(
                    project.challenges || [
                      "Optimized database queries reducing load times by 40%.",
                      "Implemented secure authentication to prevent unauthorized access.",
                      "Handled real-time data synchronization across multiple clients.",
                    ]
                  ).map((challenge, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-gray-400 text-sm leading-relaxed"
                    >
                      <span className="text-yellow-500 mt-1">•</span>{" "}
                      {challenge}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Features & Scalability */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="glass-card p-6 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-3 mb-4">
                    <FiStar className="text-pink-400 text-xl" />
                    <h4 className="text-xl font-semibold">Key Features</h4>
                  </div>
                  <ul className="space-y-2">
                    {(
                      project.features || [
                        "User Authentication",
                        "Real-time updates",
                        "Analytics Dashboard",
                        "Responsive UI",
                      ]
                    ).map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-sm text-gray-400"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-pink-500" />{" "}
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="glass-card p-6 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-3 mb-4">
                    <FiTrendingUp className="text-green-400 text-xl" />
                    <h4 className="text-xl font-semibold">Scalability</h4>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {project.scalability ||
                      "Designed to scale horizontally with load balancers and caching mechanisms (Redis) to support a growing user base efficiently without performance degradation."}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
