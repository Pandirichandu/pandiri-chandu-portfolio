import { motion } from "framer-motion";
import {
  FiAward,
  FiBookOpen,
  FiCheckCircle,
  FiCloud,
  FiCode,
  FiExternalLink,
  FiLayers,
} from "react-icons/fi";
import { SiDatabricks } from "react-icons/si";
import { useEffect, useState, useRef } from "react";

const AnimatedCounter = ({ from, to, duration = 2, suffix = "" }) => {
  const [count, setCount] = useState(from);
  const nodeRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = nodeRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setInView(true);
      },
      { threshold: 0.3 },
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

const Achievements = () => {
  const achievements = [
    {
      icon: SiDatabricks,
      title: "Databricks Data Engineer Associate",
      counter: { from: 0, to: 1, suffix: " Cert" },
      desc: "Databricks Certified Data Engineer Associate — Lakehouse architecture, Apache Spark, Delta Lake, and Unity Catalog.",
      color: "text-orange-400",
      bg: "bg-orange-400/10",
      border: "border-orange-400/30",
      featured: true,
      credentialUrl:
        "https://credentials.databricks.com/388a9c8d-b871-4ca2-9553-99ae85c6f309#acc.2TqyBzgs",
    },
    {
      icon: FiCloud,
      title: "Azure Fundamentals",
      counter: { from: 0, to: 900, suffix: "" },
      desc: "Microsoft Certified: Azure Fundamentals (AZ-900) in cloud architecture, compute, and security.",
      color: "text-blue-400",
      bg: "bg-blue-400/10",
      border: "border-blue-400/20",
    },
    {
      icon: FiLayers,
      title: "Fabric Data Engineer",
      counter: { from: 0, to: 1, suffix: " Cert" },
      desc: "Microsoft Certified: Fabric Data Engineer Associate, building scalable pipelines and lakehouses.",
      color: "text-cyan-400",
      bg: "bg-cyan-400/10",
      border: "border-cyan-400/20",
    },
    {
      icon: FiCheckCircle,
      title: "ServiceNow CSA",
      counter: { from: 0, to: 1, suffix: " Cert" },
      desc: "Certified System Administrator, demonstrating proficiency in cloud platform and system workflows.",
      color: "text-green-400",
      bg: "bg-green-400/10",
      border: "border-green-400/20",
    },
    {
      icon: FiBookOpen,
      title: "Research Publication",
      counter: { from: 0, to: 1, suffix: " Paper" },
      desc: "Published 'Artificial Intelligence in Warfare Military Applications' in IJRPR journal.",
      color: "text-purple-400",
      bg: "bg-purple-400/10",
      border: "border-purple-400/20",
    },
    {
      icon: FiCode,
      title: "Core Languages",
      counter: { from: 0, to: 4, suffix: " Langs" },
      desc: "Certified proficiency across Python, SQL, Java, and JavaScript development.",
      color: "text-amber-400",
      bg: "bg-amber-400/10",
      border: "border-amber-400/20",
    },
    {
      icon: FiAward,
      title: "AP EAMCET State Rank",
      counter: { from: 10000, to: 8476, suffix: "" },
      desc: "Secured rank 8,476 out of 300,000+ candidates in the state engineering entrance exam.",
      color: "text-yellow-400",
      bg: "bg-yellow-400/10",
      border: "border-yellow-400/20",
    },
  ];

  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-14 max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-[1px] w-8 bg-sky-400" />
            <span className="text-sky-400 font-mono text-xs tracking-widest uppercase">
              Highlights & Recognition
            </span>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-50"
          >
            Certifications & Milestones
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {achievements.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={`glass-card p-7 rounded-2xl border ${
                item.featured ? "border-orange-500/40 md:col-span-2 lg:col-span-3" : "border-zinc-800"
              } hover:border-zinc-700 transition-all duration-300 group relative`}
            >
              <div className="flex items-start gap-5 relative z-10">
                <div
                  className={`w-12 h-12 rounded-xl ${item.bg} ${item.color} border ${item.border} flex items-center justify-center shrink-0`}
                >
                  <item.icon size={24} />
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <div className={`text-3xl font-bold tracking-tight ${item.color}`}>
                      <AnimatedCounter
                        from={item.counter.from}
                        to={item.counter.to}
                        suffix={item.counter.suffix}
                      />
                    </div>
                    {item.credentialUrl && (
                      <a
                        href={item.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full ${item.bg} ${item.color} border ${item.border} hover:border-zinc-600 transition-colors`}
                      >
                        Verify Credential <FiExternalLink size={12} />
                      </a>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-100 mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
