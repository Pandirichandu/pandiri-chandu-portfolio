import { useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiFolder } from "react-icons/fi";
import ProjectModal from "./ProjectModal";
import {
  sectionVariants,
  staggerContainer,
  childVariants,
} from "../utils/motionVariants";
import intelliViewImg from "../assets/projects/intelliview.png";
import aiWarfareImg from "../assets/projects/aiwarfare.png";
import chessImg from "../assets/projects/chess.png";
import neverBreakImg from "../assets/projects/neverbreak.jpg";

const otherProjects = [
  {
    title: "PC CHESS — Grandmaster Engine Suite",
    description:
      "A high-performance chess platform featuring Stockfish 15 engine integration, real-time board evaluation, multiple game modes, and a full analysis sandbox.",
    fullDescription:
      "PC CHESS is an advanced, offline-first interactive chess application designed for gameplay, training, and deep board analysis. It features custom chess rules validation, a multi-skin interactive chessboard, and an analytics dashboard.",
    tech: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: chessImg,
    github: "https://github.com/Pandirichandu/Chess-Game",
    live: "https://chess-game-two-sigma.vercel.app/",
    architecture:
      "The application leverages a decoupled state management system interacting with a custom validation engine and notation parser. An asynchronous Web Worker handles CPU-heavy Stockfish engine calculations off the main thread to ensure high-performance UI rendering.",
    challenges: [
      "Executing CPU-heavy Stockfish evaluations in background Web Worker threads to preserve 60 FPS UI rendering.",
      "Developing a bug-free, pure TypeScript move validation engine handling en passant, castling rights, and complex draws.",
      "Designing a responsive, gesture-friendly chess grid supporting responsive layouts and tactile sound feedback.",
    ],
    features: [
      "Real-time Stockfish AI opponent matches",
      "Live centipawn evaluation & blunder categorization",
      "Analysis sandbox with FEN/PGN import/export",
      "PWA support for fully offline-first capabilities",
    ],
    scalability:
      "The stateless game controller and notation system support instant multiplayer syncing. Heavy assets and audio files are cached locally via a registered service worker for rapid loading.",
  },
  {
    title: "Intelli View (AI Mock Interview)",
    description:
      "An AI-based interview preparation platform using speech-to-text and NLP for communication analysis and personalized feedback.",
    fullDescription:
      "A comprehensive AI system that helps candidates prepare for interviews. It records audio, transcribes it using speech-to-text APIs, and analyzes the responses using NLP models to score communication skills, confidence, and relevance.",
    tech: ["React.js", "Python", "NLP APIs", "Speech Processing"],
    image: intelliViewImg,
    github: "https://github.com/Pandirichandu/Ai-powered-Mock-interview",
    live: "https://intelliview-frontend.onrender.com",
    architecture:
      "Frontend built with React.js captures audio and streams it to a Python FastAPI backend. The backend processes the audio using Whisper API for transcription, and Hugging Face Transformers for sentiment and semantic analysis.",
    challenges: [
      "Minimizing audio processing latency to provide near real-time feedback.",
      "Ensuring accurate transcription for various accents and background noise levels.",
    ],
    features: [
      "Speech-to-text transcription",
      "Sentiment and confidence analysis",
      "Customized improvement suggestions",
    ],
    scalability:
      "Stateless backend APIs allow for easy scaling of the NLP processing nodes using Kubernetes.",
  },
  {
    title: "AI Warfare Dashboard",
    description:
      "AI-powered defense analytics system for automated threat detection and strategic decision-making using deep learning.",
    fullDescription:
      "An advanced analytics tool designed to process battlefield data, detect threats from satellite imagery and sensor inputs, and recommend strategic actions.",
    tech: ["Python", "Deep Learning", "AI Models", "Data Analytics"],
    image: aiWarfareImg,
    github: "https://github.com/Pandirichandu/AI-Warfare-Military-Application",
    live: null,
    architecture:
      "A data pipeline ingests multi-modal sensor data. Deep learning models (CNNs and RNNs) implemented in PyTorch analyze the data and feed insights into a command dashboard.",
    challenges: [
      "Handling massive amounts of high-resolution imagery in real-time.",
      "Achieving high precision in object detection to avoid false positives.",
    ],
    features: [
      "Automated threat detection",
      "Predictive resource allocation",
      "Interactive command dashboard",
    ],
    scalability:
      "Utilizes distributed GPU computing for training and inference to handle large-scale data streams.",
  },
  {
    title: "Emotion Monitoring & Student Engagement System",
    description:
      "An academic computer-vision system for monitoring classroom engagement and emotional states to support educator insights.",
    fullDescription:
      "An academic AI project analyzing facial expressions and engagement indicators in real time to provide actionable feedback on student attentiveness and learning trends.",
    tech: ["Python", "OpenCV", "Deep Learning", "Computer Vision"],
    github: "#",
    live: "#",
    architecture:
      "Video frame processing pipeline in Python and OpenCV extracts facial landmarks and feeds them into a trained emotion classification model to aggregate session-level engagement metrics.",
    challenges: [
      "Maintaining accurate facial emotion classification across varying lighting and head poses.",
      "Optimizing inference frame rates for smooth real-time engagement tracking.",
    ],
    features: [
      "Real-time facial emotion detection",
      "Student engagement trend tracking",
      "Session analytics summary",
    ],
    scalability:
      "Modular frame sampling and lightweight inference pipelines allow the analyzer to process concurrent classroom streams efficiently.",
  },
  {
    title: "Never Break — Daily Streak To-Do",
    description:
      "A multilingual (English, Telugu & Hindi) daily habit and streak-tracking web & installable app with private user accounts, Google sign-in, 9 PM check-ins, and growth heatmaps.",
    fullDescription:
      "Never Break is a daily streak and habit-building application designed for students, parents, elders, and professionals. Every account gets private task lists, unbroken daily streak tracking, a growth heatmap, gentle 9 PM nightly reminders, multi-language reading (English, తెలుగు, हिन्दी), and installable Browser + App/APK support.",
    tech: ["React.js", "Tailwind CSS", "Google Auth", "PWA / APK", "Vercel"],
    image: neverBreakImg,
    github: null,
    live: "https://never-break-todo.vercel.app/",
    featuredSpan: true,
    architecture:
      "Responsive web application with per-user authentication (username/password & Google sign-in), dynamic multilingual UI switching across English, Telugu, and Hindi, theme switching, and installable PWA/APK packaging.",
    challenges: [
      "Supporting simultaneous multi-language UI rendering across English, Telugu, and Hindi (single or combined view).",
      "Providing private per-user task lists, streak tracking, growth heatmaps, and 9 PM check-in reminders across web and mobile.",
    ],
    features: [
      "Private per-user accounts + Google Sign-In",
      "English, Telugu (తెలుగు) & Hindi (हिन्दी) multi-language mode",
      "Growth Heatmap & 9 PM nightly check-in reminders",
      "Installable across Browser, Android APK, iPhone, Tablet & PC",
    ],
    scalability:
      "Cloud-hosted on Vercel with cross-device user authentication and installable app distribution for mobile and desktop.",
  },
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <motion.section
      id="projects"
      className="py-24 relative"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="container mx-auto px-6">
        <div className="mb-14">
          <motion.div
            variants={childVariants}
            className="flex items-center gap-3 mb-3"
          >
            <div className="h-[1px] w-8 bg-sky-400" />
            <span className="text-sky-400 font-mono text-xs tracking-widest uppercase">
              Software, AI & Academic Work
            </span>
          </motion.div>
          <motion.h2
            variants={childVariants}
            className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-50"
          >
            Selected Projects
          </motion.h2>
        </div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-2 gap-6"
          variants={staggerContainer}
        >
          {otherProjects.map((project) => (
            <motion.div
              key={project.title}
              variants={childVariants}
              onClick={() => setSelectedProject(project)}
              className={`glass-card rounded-2xl border border-zinc-800 hover:-translate-y-1 hover:border-zinc-700 transition-all duration-300 group flex flex-col h-full relative overflow-hidden cursor-pointer ${
                project.featuredSpan ? "md:col-span-2" : ""
              }`}
            >
              {project.image ? (
                <div
                  className={`w-full relative overflow-hidden border-b border-zinc-800 ${
                    project.featuredSpan ? "h-52 md:h-72" : "h-52"
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-zinc-950/15 group-hover:bg-transparent transition-colors duration-300" />
                </div>
              ) : (
                <div className="absolute top-0 right-0 p-8 opacity-[0.04] group-hover:opacity-[0.08] transition-opacity pointer-events-none z-0">
                  <FiFolder size={110} />
                </div>
              )}

              <div className="p-7 flex flex-col flex-grow relative z-10">
                <div className="flex justify-between items-start mb-5 relative z-10">
                  <div className="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 group-hover:bg-sky-500/15 transition-colors">
                    <FiFolder size={21} />
                  </div>
                  <div className="flex gap-3">
                    {project.github && project.github !== "#" && (
                      <a
                        href={project.github}
                        onClick={(e) => e.stopPropagation()}
                        target="_blank"
                        rel="noreferrer"
                        className="text-zinc-400 hover:text-white transition-colors"
                      >
                        <FiGithub size={19} />
                      </a>
                    )}
                    {project.live && project.live !== "#" && (
                      <a
                        href={project.live}
                        onClick={(e) => e.stopPropagation()}
                        target="_blank"
                        rel="noreferrer"
                        className="text-zinc-400 hover:text-sky-400 transition-colors"
                      >
                        <FiExternalLink size={19} />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-xl font-semibold mb-2.5 text-zinc-100 group-hover:text-sky-400 transition-colors relative z-10">
                  {project.title}
                </h3>

                <p className="text-zinc-400 text-sm leading-relaxed mb-6 flex-grow relative z-10">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto relative z-10">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono text-zinc-300 bg-zinc-800/80 border border-zinc-700/60 px-2.5 py-1 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={childVariants} className="text-center mt-12">
          <a
            href="https://github.com/Pandirichandu?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sky-400 hover:text-sky-300 transition-colors border-b border-sky-400/30 hover:border-sky-400 pb-1 text-sm"
          >
            View full archive on GitHub <FiExternalLink />
          </a>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </motion.section>
  );
};

export default Projects;
