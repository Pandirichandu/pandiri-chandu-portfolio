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
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-[1px] w-8 bg-sky-400" />
            <span className="text-sky-400 font-mono text-xs tracking-widest uppercase">
              Core Engineering Stack
            </span>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold tracking-tight mb-3 text-zinc-50"
          >
            Technical Skills
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 max-w-2xl"
          >
            Tools, languages, databases, and cloud platforms I use across
            Full Stack Development, AI systems, and Data Engineering.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="glass-card p-6 border border-zinc-800 hover:border-zinc-700 transition-all duration-300"
            >
              <h3 className="text-lg font-semibold mb-5 text-zinc-100 border-b border-zinc-800 pb-2.5">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2 bg-zinc-900/90 hover:bg-zinc-800 px-3 py-2 rounded-lg border border-zinc-800 hover:border-zinc-700 transition-colors cursor-default"
                  >
                    <skill.icon className={`text-lg ${skill.color}`} />
                    <span className="text-sm text-zinc-300">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Orbiting Tech Spheres */}
        <div className="mt-16 relative h-[440px] hidden md:flex items-center justify-center overflow-hidden">
          <div className="absolute w-[200px] h-[200px] border border-zinc-800 rounded-full animate-[spin_10s_linear_infinite]" />
          <div className="absolute w-[300px] h-[300px] border border-zinc-800/80 border-dashed rounded-full animate-[spin_15s_linear_infinite_reverse]" />
          <div className="absolute w-[400px] h-[400px] border border-zinc-800/60 border-dotted rounded-full animate-[spin_20s_linear_infinite]" />

          <div className="w-20 h-20 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center z-10 shadow-xl">
            <span className="font-bold text-zinc-100 tracking-tight">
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
              className="absolute -top-3 left-1/2 -translate-x-1/2 bg-zinc-950 rounded-full p-1.5 border border-zinc-800"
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
              className="absolute -top-4 left-1/2 -translate-x-1/2 bg-zinc-950 rounded-full p-2 border border-zinc-800"
            >
              <SiPython className="text-blue-400 text-2xl" />
            </div>
            <div
              title="Django"
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-zinc-950 rounded-full p-2 border border-zinc-800"
            >
              <SiDjango className="text-emerald-400 text-2xl" />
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
              className="absolute -top-5 left-1/2 -translate-x-1/2 bg-zinc-950 rounded-full p-2 border border-zinc-800"
            >
              <TbBrandAzure className="text-sky-400 text-2xl" />
            </motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              title="Databricks"
              className="absolute top-1/2 -right-5 -translate-y-1/2 bg-zinc-950 rounded-full p-2 border border-zinc-800"
            >
              <SiDatabricks className="text-orange-500 text-2xl" />
            </motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              title="PySpark"
              className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-zinc-950 rounded-full p-2 border border-zinc-800"
            >
              <SiApachespark className="text-amber-400 text-2xl" />
            </motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              title="SQL"
              className="absolute top-1/2 -left-5 -translate-y-1/2 bg-zinc-950 rounded-full p-2 border border-zinc-800"
            >
              <TbSql className="text-sky-300 text-2xl" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
