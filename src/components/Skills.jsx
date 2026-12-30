import { motion } from "framer-motion";
import {
  SiPython,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiDjango,
  SiTailwindcss,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiPandas,
  SiNumpy,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiApachespark,
  SiDatabricks,
  SiJupyter,
} from "react-icons/si";
import {
  FaDatabase,
  FaServer,
  FaNetworkWired,
  FaJava,
  FaHtml5,
} from "react-icons/fa";
import { FaMicrosoft, FaChartBar } from "react-icons/fa6";
import { TbBrandAzure, TbSql } from "react-icons/tb";
import { VscCode } from "react-icons/vsc";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Python", icon: SiPython, color: "text-blue-400" },
      { name: "Java", icon: FaJava, color: "text-red-400" },
      { name: "SQL", icon: FaDatabase, color: "text-cyan-300" },
      { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
    ],
  },
  {
    title: "Web Development",
    skills: [
      { name: "React.js", icon: SiReact, color: "text-cyan-400" },
      { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
      { name: "Django", icon: SiDjango, color: "text-green-500" },
      { name: "REST APIs", icon: FaServer, color: "text-gray-200" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-300" },
      { name: "HTML5 & CSS3", icon: FaHtml5, color: "text-orange-500" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MySQL", icon: SiMysql, color: "text-blue-400" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "text-blue-500" },
      { name: "MongoDB", icon: SiMongodb, color: "text-green-400" },
      { name: "Azure SQL Database", icon: FaDatabase, color: "text-cyan-400" },
    ],
  },
  {
    title: "Cloud & Data Engineering",
    skills: [
      { name: "Microsoft Azure", icon: TbBrandAzure, color: "text-blue-400" },
      { name: "Microsoft Fabric", icon: FaMicrosoft, color: "text-cyan-400" },
      { name: "Pandas", icon: SiPandas, color: "text-purple-400" },
      { name: "NumPy", icon: SiNumpy, color: "text-blue-400" },
      { name: "Power BI & Analytics", icon: FaChartBar, color: "text-yellow-400" },
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "Git", icon: SiGit, color: "text-orange-600" },
      { name: "GitHub", icon: SiGithub, color: "text-white" },
      { name: "Jupyter Notebook", icon: SiJupyter, color: "text-orange-400" },
      { name: "VS Code", icon: VscCode, color: "text-blue-400" },
      { name: "Vercel", icon: SiVercel, color: "text-white" },
      { name: "Postman", icon: SiPostman, color: "text-orange-400" },
    ],
  },
  {
    title: "Core CS Concepts",
    skills: [
      { name: "DSA", icon: FaNetworkWired, color: "text-purple-400" },
      { name: "DBMS", icon: FaDatabase, color: "text-cyan-400" },
      { name: "OOP", icon: FaServer, color: "text-yellow-400" },
      { name: "Operating Systems", icon: FaServer, color: "text-green-400" },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Neural Network Abstract Background */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, rgba(0,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 10% 20%, rgba(138,43,226,0.1) 0%, transparent 40%)`,
          backgroundSize: "100% 100%",
        }}
      >
        <svg
          className="absolute w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <pattern
            id="net"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 60 0 L 0 60 M 0 0 L 60 60"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="0.5"
            />
            <circle cx="30" cy="30" r="1.5" fill="rgba(0,255,255,0.3)" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#net)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold tracking-tight mb-4"
          >
            Technical Arsenal
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            A comprehensive overview of my technical capabilities, specializing
            in building modern web applications and AI-integrated systems.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6 border border-white/5 hover:border-cyan-500/30 transition-all duration-300 group relative"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-full blur-2xl group-hover:blur-3xl transition-all" />

              <h3 className="text-xl font-semibold mb-6 text-white border-b border-white/10 pb-2 inline-block">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-4">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2 bg-gray-800/50 hover:bg-gray-700/50 px-3 py-2 rounded-lg border border-white/5 hover:border-cyan-500/50 transition-colors cursor-default"
                  >
                    <skill.icon className={`text-xl ${skill.color}`} />
                    <span className="text-sm text-gray-300">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Orbiting Tech Spheres Animation */}
        <div className="mt-20 relative h-[450px] hidden md:flex items-center justify-center overflow-hidden">
          <div className="absolute w-[200px] h-[200px] border border-white/10 rounded-full animate-[spin_10s_linear_infinite]" />
          <div className="absolute w-[300px] h-[300px] border border-cyan-500/20 border-dashed rounded-full animate-[spin_15s_linear_infinite_reverse]" />
          <div className="absolute w-[400px] h-[400px] border border-purple-500/20 border-dotted rounded-full animate-[spin_20s_linear_infinite]" />

          <div className="w-20 h-20 rounded-full glass flex items-center justify-center z-10 shadow-[0_0_30px_rgba(0,255,255,0.2)]">
            <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              PC
            </span>
          </div>

          {/* Inner Ring (200px): React */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute w-[200px] h-[200px] pointer-events-none"
          >
            <div
              title="React.js"
              className="absolute -top-3 left-1/2 -translate-x-1/2 bg-black rounded-full p-1.5 border border-white/10"
            >
              <SiReact className="text-cyan-400 text-xl" />
            </div>
          </motion.div>

          {/* Middle Ring (300px): Python & Django */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute w-[300px] h-[300px] pointer-events-none"
          >
            <div
              title="Python"
              className="absolute -top-4 left-1/2 -translate-x-1/2 bg-black rounded-full p-2 border border-white/10"
            >
              <SiPython className="text-blue-400 text-2xl" />
            </div>
            <div
              title="Django"
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-black rounded-full p-2 border border-white/10"
            >
              <SiDjango className="text-green-500 text-2xl" />
            </div>
          </motion.div>

          {/* Outer Ring (400px): Azure, Databricks, PySpark & SQL */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute w-[400px] h-[400px] pointer-events-none"
          >
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              title="Microsoft Azure"
              className="absolute -top-5 left-1/2 -translate-x-1/2 bg-black rounded-full p-2 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.25)]"
            >
              <TbBrandAzure className="text-blue-400 text-2xl" />
            </motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              title="Databricks"
              className="absolute top-1/2 -right-5 -translate-y-1/2 bg-black rounded-full p-2 border border-orange-500/30 shadow-[0_0_15px_rgba(249,115,22,0.25)]"
            >
              <SiDatabricks className="text-orange-500 text-2xl" />
            </motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              title="PySpark"
              className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-black rounded-full p-2 border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.25)]"
            >
              <SiApachespark className="text-amber-400 text-2xl" />
            </motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              title="SQL"
              className="absolute top-1/2 -left-5 -translate-y-1/2 bg-black rounded-full p-2 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.25)]"
            >
              <TbSql className="text-cyan-300 text-2xl" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
