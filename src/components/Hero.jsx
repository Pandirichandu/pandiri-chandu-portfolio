import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiGithub, FiMail } from "react-icons/fi";
import {
  SiReact,
  SiDjango,
  SiPython,
  SiApachespark,
  SiDatabricks,
} from "react-icons/si";
import { TbBrandAzure, TbSql } from "react-icons/tb";
import ResumeButtons from "./ResumeButtons";

const roles = [
  "Data Engineer.",
  "AI Enthusiast.",
  "Full Stack Developer.",
  "Problem Solver.",
];

const Hero = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [text, setText] = useState("");

  useEffect(() => {
    const role = roles[currentRoleIndex];

    if (isTyping) {
      if (text.length < role.length) {
        const timeout = setTimeout(() => {
          setText(role.slice(0, text.length + 1));
        }, 100);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => setIsTyping(false), 2000);
        return () => clearTimeout(timeout);
      }
    } else {
      if (text.length > 0) {
        const timeout = setTimeout(() => {
          setText(text.slice(0, -1));
        }, 50);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          setIsTyping(true);
        }, 50);
        return () => clearTimeout(timeout);
      }
    }
  }, [text, isTyping, currentRoleIndex]);

  const floatingIcons = [
    { Icon: TbBrandAzure, label: "Microsoft Azure", color: "#38BDF8", delay: 0.1, x: 0, y: -205 },
    { Icon: SiDjango, label: "Django", color: "#44B78B", delay: 0.25, x: 160, y: -128 },
    { Icon: SiDatabricks, label: "Databricks", color: "#FF3621", delay: 0.4, x: 200, y: 46 },
    { Icon: SiApachespark, label: "PySpark", color: "#F59E0B", delay: 0.55, x: 89, y: 185 },
    { Icon: SiPython, label: "Python", color: "#3776AB", delay: 0.7, x: -89, y: 185 },
    { Icon: TbSql, label: "SQL", color: "#38BDF8", delay: 0.85, x: -200, y: 46 },
    { Icon: SiReact, label: "React.js", color: "#61DAFB", delay: 1.0, x: -160, y: -128 },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Subtle Top Studio Radial Highlight */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-sky-500/[0.06] blur-[140px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-5"
        >
          <div className="inline-flex items-center gap-2.5 w-max px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-xs sm:text-sm text-zinc-300 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Open to Data Engineering & Software Roles</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] text-zinc-50">
            <span className="block text-lg sm:text-xl font-medium text-zinc-400 mb-2 tracking-normal">
              Hello, I'm
            </span>
            Pandiri Chandu
          </h1>

          <div className="text-xl sm:text-2xl md:text-3xl font-normal text-zinc-400 min-h-[2.5rem] flex items-center gap-2">
            <span>I am a</span>
            <span className="font-semibold text-sky-400">{text}</span>
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="w-[2px] h-6 sm:h-7 bg-sky-400 inline-block shrink-0"
            />
          </div>

          <p className="text-zinc-400 text-base md:text-lg max-w-xl leading-relaxed">
            Computer Science & Engineering graduate (2026) focused on Azure Data
            Engineering, scalable ETL/ELT pipelines, AI-powered solutions, and
            modern full-stack applications.
          </p>

          <div className="flex flex-col gap-3.5 mt-2 sm:mt-4">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="px-6 sm:px-7 py-3 bg-zinc-100 hover:bg-white text-zinc-950 font-semibold rounded-full transition-colors flex items-center gap-2 text-sm sm:text-base group"
              >
                <span>View Projects</span>
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="p-3 bg-zinc-900/80 border border-zinc-800 hover:border-zinc-600 text-zinc-300 hover:text-white rounded-full transition-colors"
                aria-label="Contact me"
              >
                <FiMail size={19} />
              </a>
              <a
                href="https://github.com/Pandirichandu"
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-zinc-900/80 border border-zinc-800 hover:border-zinc-600 text-zinc-300 hover:text-white rounded-full transition-colors"
                aria-label="GitHub profile"
              >
                <FiGithub size={19} />
              </a>
            </div>
            <ResumeButtons variant="pill" />
          </div>
        </motion.div>

        {/* Right Content - Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center items-center h-[340px] sm:h-[500px] md:h-[520px]"
        >
          {/* Architectural Concentric Rings */}
          <div className="absolute w-[260px] h-[260px] sm:w-[330px] sm:h-[330px] md:w-[410px] md:h-[410px] rounded-full border border-zinc-800/90 pointer-events-none" />
          <div className="absolute w-[310px] h-[310px] sm:w-[390px] sm:h-[390px] md:w-[470px] md:h-[470px] rounded-full border border-dashed border-zinc-800/60 pointer-events-none" />

          {/* Profile Image Container */}
          <div className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full p-1.5 bg-gradient-to-b from-zinc-700/80 via-zinc-800/40 to-zinc-900 shadow-[0_20px_60px_rgba(0,0,0,0.7)]">
            <div className="w-full h-full rounded-full overflow-hidden bg-zinc-900 flex justify-center items-center border-2 border-zinc-950">
              <img
                src="/Chandu.png"
                alt="Pandiri Chandu"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* Floating Tech Badges */}
          {floatingIcons.map((item, index) => (
            <motion.div
              key={index}
              title={item.label}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 4.5,
                delay: item.delay,
                ease: "easeInOut",
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 bg-zinc-900/90 backdrop-blur-md p-2.5 sm:p-3 rounded-xl border border-zinc-800 shadow-lg hidden sm:flex items-center justify-center pointer-events-none"
              style={{
                top: `calc(50% + ${item.y}px)`,
                left: `calc(50% + ${item.x}px)`,
              }}
            >
              <item.Icon className="text-xl md:text-2xl" color={item.color} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[11px] tracking-widest text-zinc-500 uppercase font-mono">
          Scroll
        </span>
        <div className="w-[1px] h-10 bg-zinc-800 relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 40] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "linear" }}
            className="w-full h-1/2 bg-gradient-to-b from-sky-400 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
