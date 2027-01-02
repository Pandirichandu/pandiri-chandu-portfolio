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
          className="flex items-center gap-4 mb-14"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-50">
            About Me
          </h2>
          <div className="h-[1px] flex-1 bg-zinc-800" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Text Content */}
          <motion.div
            variants={childVariants}
            className="space-y-5 text-base md:text-lg text-zinc-300 leading-relaxed"
          >
            <p>
              I am a Computer Science and Engineering graduate (2026) from{" "}
              <span className="text-white font-semibold">
                GMR Institute of Technology
              </span>
              , passionate about Data Engineering, Cloud Technologies, and
              building scalable, reliable data and software solutions.
            </p>
            <p>
              My primary career focus is{" "}
              <span className="text-sky-400 font-medium">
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
            className="grid grid-cols-2 gap-5"
            variants={staggerContainer}
          >
            {[
              {
                label: "Projects",
                value: 10,
                suffix: "+",
                accent: "text-sky-400",
              },
              {
                label: "Users Served",
                value: 100,
                suffix: "+",
                accent: "text-zinc-100",
              },
              {
                label: "Technologies",
                value: 15,
                suffix: "+",
                accent: "text-emerald-400",
              },
              {
                label: "AI Systems Built",
                value: 3,
                suffix: "+",
                accent: "text-amber-400",
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={childVariants}
                className="glass-card p-6 flex flex-col justify-center items-center text-center border border-zinc-800 hover:border-zinc-700 transition-colors"
              >
                <div className={`text-4xl md:text-5xl font-bold mb-2 tracking-tight ${stat.accent}`}>
                  <Counter from={0} to={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs text-zinc-400 font-mono tracking-wider uppercase">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* My Journey into Data Engineering Subsection */}
        <motion.div
          variants={childVariants}
          className="mt-14 glass-card p-6 md:p-8 rounded-2xl border border-zinc-800 relative overflow-hidden"
        >
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-sky-400">
                <FiDatabase size={14} /> Continuous Technical Growth
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-zinc-100">
                My Journey into Data Engineering
              </h3>
              <p className="text-zinc-300 leading-relaxed text-sm md:text-base">
                Alongside my background in Full Stack Software Development, my primary focus is{" "}
                <span className="text-sky-400 font-medium">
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
                    className="text-xs font-mono px-3 py-1 rounded-full bg-zinc-800/90 border border-zinc-700 text-zinc-200"
                  >
                    Open to: {role}
                  </span>
                ))}
              </div>
            </div>
            <div className="shrink-0">
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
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
