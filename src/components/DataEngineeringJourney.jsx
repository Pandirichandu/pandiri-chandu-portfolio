import { motion } from "framer-motion";
import { SiPython, SiApachespark, SiDatabricks } from "react-icons/si";
import {
  TbBrandAzure,
  TbCloudDataConnection,
  TbDatabase,
  TbLayersDifference,
  TbSql,
} from "react-icons/tb";
import {
  FiDatabase,
  FiHardDrive,
  FiLayers,
  FiShield,
  FiGitMerge,
  FiServer,
  FiArrowRight,
} from "react-icons/fi";
import { FaMicrosoft } from "react-icons/fa6";
import {
  sectionVariants,
  childVariants,
  staggerContainer,
} from "../utils/motionVariants";

const deCategories = [
  {
    title: "Languages & Distributed Compute",
    accent: "from-cyan-400 to-blue-500",
    borderHover: "hover:border-cyan-500/40",
    items: [
      { name: "SQL", icon: TbSql, color: "text-cyan-300", tag: "Querying & DDL" },
      { name: "Python", icon: SiPython, color: "text-blue-400", tag: "Data Scripting" },
      { name: "PySpark", icon: SiApachespark, color: "text-orange-400", tag: "Distributed ETL" },
      { name: "Apache Spark", icon: SiApachespark, color: "text-amber-400", tag: "Big Data Engine" },
    ],
  },
  {
    title: "Microsoft Azure & Fabric",
    accent: "from-blue-400 to-indigo-500",
    borderHover: "hover:border-blue-500/40",
    items: [
      { name: "Microsoft Azure", icon: TbBrandAzure, color: "text-blue-400", tag: "Cloud Platform" },
      { name: "Azure Data Factory", icon: TbCloudDataConnection, color: "text-cyan-400", tag: "Orchestration" },
      { name: "Azure Blob Storage", icon: FiHardDrive, color: "text-sky-400", tag: "Data Lake Storage" },
      { name: "ADLS Gen2", icon: FiHardDrive, color: "text-cyan-300", tag: "Hierarchical Lake" },
      { name: "Azure SQL Database", icon: TbDatabase, color: "text-blue-300", tag: "Cloud RDBMS" },
      { name: "Microsoft Fabric", icon: FaMicrosoft, color: "text-teal-400", tag: "Unified Analytics" },
    ],
  },
  {
    title: "Databricks & Lakehouse",
    accent: "from-orange-400 to-rose-500",
    borderHover: "hover:border-orange-500/40",
    items: [
      { name: "Azure Databricks", icon: SiDatabricks, color: "text-orange-500", tag: "Lakehouse Compute" },
      { name: "Delta Lake", icon: TbLayersDifference, color: "text-cyan-400", tag: "ACID Storage" },
      { name: "Unity Catalog", icon: FiShield, color: "text-purple-400", tag: "Data Governance" },
    ],
  },
  {
    title: "Architectures & Patterns",
    accent: "from-purple-400 to-pink-500",
    borderHover: "hover:border-purple-500/40",
    items: [
      { name: "ETL/ELT", icon: FiGitMerge, color: "text-emerald-400", tag: "Data Pipelines" },
      { name: "Data Warehousing", icon: FiServer, color: "text-purple-400", tag: "STG • ODS • RPT" },
      { name: "Data Modeling", icon: FiDatabase, color: "text-blue-400", tag: "Dimensional & Relational" },
      { name: "Medallion Architecture", icon: FiLayers, color: "text-amber-400", tag: "Bronze • Silver • Gold" },
    ],
  },
];

const pipelineStages = [
  {
    stage: "01. Ingest & Bronze",
    detail: "Azure Data Factory, Blob Storage & Raw Ingestion",
    color: "text-amber-400",
    border: "border-amber-500/20",
  },
  {
    stage: "02. Transform & Silver",
    detail: "PySpark, Spark & Delta Lake Cleansing",
    color: "text-cyan-400",
    border: "border-cyan-500/20",
  },
  {
    stage: "03. Curate & Gold",
    detail: "Unity Catalog, Data Warehousing & Analytics",
    color: "text-purple-400",
    border: "border-purple-500/20",
  },
];

const DataEngineeringJourney = () => {
  return (
    <motion.section
      id="data-engineering"
      className="py-24 relative overflow-hidden"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      {/* Subtle Ambient Glows */}
      <div className="absolute top-1/4 -left-32 w-[420px] h-[420px] bg-cyan-900/15 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-[420px] h-[420px] bg-purple-900/15 blur-[130px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div variants={childVariants} className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-cyan-400" />
            <span className="text-cyan-400 font-mono text-xs sm:text-sm tracking-widest uppercase flex items-center gap-2">
              <FiDatabase /> Cloud & Big Data Specialization
            </span>
          </div>
          <div className="flex items-center gap-4 mb-6">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              Data Engineering{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">
                Journey
              </span>
            </h2>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-cyan-500/50 to-transparent hidden sm:block" />
          </div>

          <div className="glass-card p-6 md:p-8 rounded-2xl border border-white/10 max-w-4xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/10 blur-[60px] pointer-events-none" />
            <p className="text-gray-300 text-base md:text-lg leading-relaxed relative z-10">
              Alongside my background in Full Stack Development and Artificial
              Intelligence, I have been expanding my technical skills into Data
              Engineering. I am developing practical knowledge of SQL, Python,
              PySpark, Microsoft Azure, Azure Databricks and modern data
              engineering architectures. My focus is on building ETL pipelines,
              processing large datasets, transforming data and developing
              analytical solutions.
            </p>
          </div>
        </motion.div>

        {/* Architecture Flow Strip */}
        <motion.div
          variants={childVariants}
          className="grid md:grid-cols-3 gap-4 mb-12"
        >
          {pipelineStages.map((item, idx) => (
            <div
              key={item.stage}
              className={`glass-card px-5 py-4 rounded-xl border ${item.border} flex items-center justify-between gap-3`}
            >
              <div>
                <div className={`text-xs font-mono uppercase tracking-wider mb-1 ${item.color}`}>
                  {item.stage}
                </div>
                <div className="text-sm text-gray-300">{item.detail}</div>
              </div>
              {idx < pipelineStages.length - 1 && (
                <FiArrowRight className="text-gray-600 hidden md:block shrink-0" />
              )}
            </div>
          ))}
        </motion.div>

        {/* Categorized Technology Cards */}
        <motion.div
          variants={staggerContainer}
          className="grid md:grid-cols-2 gap-8"
        >
          {deCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={childVariants}
              className={`glass-card p-6 md:p-7 rounded-2xl border border-white/5 ${category.borderHover} transition-all duration-300 group relative overflow-hidden`}
            >
              <div
                className={`absolute -top-12 -right-12 w-36 h-36 bg-gradient-to-br ${category.accent} opacity-10 blur-3xl group-hover:opacity-20 transition-opacity pointer-events-none`}
              />

              <h3 className="text-xl font-semibold text-white mb-5 flex items-center gap-3">
                <span
                  className={`w-2 h-6 rounded-full bg-gradient-to-b ${category.accent}`}
                />
                {category.title}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {category.items.map((tech) => (
                  <motion.div
                    key={tech.name}
                    whileHover={{ y: -2 }}
                    className="flex items-center gap-3 bg-gray-900/60 hover:bg-gray-800/70 px-3.5 py-3 rounded-xl border border-white/5 hover:border-cyan-500/40 transition-all"
                  >
                    <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                      <tech.icon className={`text-xl ${tech.color}`} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-white truncate">
                        {tech.name}
                      </div>
                      <div className="text-[11px] font-mono text-gray-500 truncate">
                        {tech.tag}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default DataEngineeringJourney;
