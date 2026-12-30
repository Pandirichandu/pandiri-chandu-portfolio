import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { FiDatabase } from "react-icons/fi";
import ResumeButtons from "./ResumeButtons";
import {
  sectionVariants,
  childVariants,
  staggerContainer,
} from "../utils/motionVariants";

const Counter = ({ from, to, duration = 2, suffix = "" }) => {
  const [count, setCount] = useState(from);
  const nodeRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = nodeRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.5 },
    );
    if (el) observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!inView) return;

    let startTimestamp = null;
    let frameId;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min(
        (timestamp - startTimestamp) / (duration * 1000),
        1,
      );
      setCount(Math.floor(progress * (to - from) + from));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };
    frameId = window.requestAnimationFrame(step);
    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [inView, from, to, duration]);

  return (
    <span ref={nodeRef}>
      {count}
      {suffix}
    </span>
  );
};

const About = () => {
  return (
    <motion.section
      id="about"
      className="py-24 relative"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="container mx-auto px-6">
        <motion.div
          variants={childVariants}
          className="flex items-center gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            About Me
          </h2>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-cyan-500/50 to-transparent" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            variants={childVariants}
            className="space-y-6 text-lg text-gray-300 leading-relaxed"
          >
            <p>
              I am a Computer Science and Engineering graduate (2026) from{" "}
              <span className="text-white font-medium">
                GMR Institute of Technology
              </span>
              , passionate about Data Engineering, Cloud Technologies, and
              building scalable, reliable data and software solutions.
            </p>
            <p>
              My primary career focus is{" "}
              <span className="text-cyan-400 font-medium">
                Azure Data Engineering
              </span>
              , with hands-on project experience in SQL, Python, PySpark, Azure
              Data Factory, Azure Databricks, Microsoft Fabric, and Delta Lake,
              alongside Full Stack & AI application development using React.js,
              Django, and REST APIs.
            </p>
            <p>
              Certified as a{" "}
              <span className="text-white font-medium">
                Databricks Certified Data Engineer Associate
              </span>{" "}
              and Microsoft Certified across{" "}
              <span className="text-white font-medium">
                Fabric Data Engineer (DP-700)
              </span>
              ,{" "}
              <span className="text-white font-medium">
                Fabric Analytics Engineer (DP-600)
              </span>
              ,{" "}
              <span className="text-white font-medium">
                SQL AI Developer (DP-800)
              </span>
              , and{" "}
              <span className="text-white font-medium">
                Azure Fundamentals (AZ-900)
              </span>
              , backed by a strong foundation in DSA, DBMS, and OOP.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            className="grid grid-cols-2 gap-6"
            variants={staggerContainer}
          >
            {[
              {
                label: "Projects",
                value: 10,
                suffix: "+",
                color: "from-cyan-400 to-blue-500",
              },
              {
                label: "Users Served",
                value: 100,
                suffix: "+",
                color: "from-purple-400 to-pink-500",
              },
              {
                label: "Technologies",
                value: 15,
                suffix: "+",
                color: "from-green-400 to-emerald-500",
              },
              {
                label: "AI Systems Built",
                value: 3,
                suffix: "+",
                color: "from-yellow-400 to-orange-500",
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={childVariants}
                className="glass-card p-6 flex flex-col justify-center items-center text-center border border-white/5 hover:border-white/20 transition-colors group relative overflow-hidden"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />
                <div
                  className={`text-4xl md:text-5xl font-black mb-2 bg-clip-text text-transparent bg-gradient-to-br ${stat.color}`}
                >
                  <Counter from={0} to={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-gray-400 font-mono tracking-wide uppercase">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* My Journey into Data Engineering Subsection */}
        <motion.div
          variants={childVariants}
          className="mt-16 glass-card p-6 md:p-8 rounded-2xl border border-cyan-500/20 relative overflow-hidden"
        >
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-cyan-500/10 blur-[60px] pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-400">
                <FiDatabase size={14} /> Continuous Technical Growth
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                My Journey into Data Engineering
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Alongside my background in Full Stack Software Development, my primary focus is{" "}
                <span className="text-cyan-400 font-medium">
                  Azure Data Engineering, ETL/ELT pipelines, Medallion Architecture, and big data analytics
                </span>
                . Building on my software engineering foundation, I have developed practical Data Engineering projects across Azure Data Factory, ADLS Gen2 / Blob Storage, Azure SQL Database, Azure Databricks, PySpark, Delta Lake, and Microsoft Fabric.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "Entry-Level Data Engineer",
                  "Junior Data Engineer",
                  "Data Engineering Intern",
                ].map((role) => (
                  <span
                    key={role}
                    className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300"
                  >
                    Open to: {role}
                  </span>
                ))}
              </div>
            </div>
            <div className="shrink-0">
              <div className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-3">
                Download Resumes
              </div>
              <ResumeButtons variant="rounded" compact />
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;
