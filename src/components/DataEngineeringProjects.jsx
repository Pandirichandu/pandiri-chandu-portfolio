import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiDatabase,
  FiLayers,
  FiBarChart2,
  FiCheckCircle,
  FiArrowUpRight,
  FiExternalLink,
} from "react-icons/fi";
import ProjectModal from "./ProjectModal";
import {
  sectionVariants,
  staggerContainer,
  childVariants,
} from "../utils/motionVariants";

const deProjects = [
  {
    title: "Azure Data Factory ETL Pipeline – TPC-H Data Warehouse",
    category: "Cloud Data Warehousing & ETL",
    metric: "8 Source Files • STG / ODS / RPT",
    icon: FiDatabase,
    accent: "from-cyan-400 to-blue-500",
    badgeColor: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    description:
      "Built an ETL pipeline using Azure Data Factory to load 8 pipe-delimited TPC-H source files from Azure Blob Storage into Azure SQL Database.",
    fullDescription:
      "End-to-end cloud data warehouse ETL solution built with Azure Data Factory, Azure Blob Storage, and Azure SQL Database to ingest, transform, and model 8 pipe-delimited TPC-H benchmark datasets across staged, operational, and reporting layers.",
    tech: [
      "Azure Data Factory",
      "Azure Blob Storage",
      "Azure SQL Database",
      "SQL",
    ],
    github: null,
    live: null,
    highlights: [
      "Designed STG (8 tables), ODS (6 tables) and RPT (2 reporting views) layers.",
      "Created 2 Azure Data Factory pipelines.",
      "Configured 2 linked services.",
      "Created reusable parameterized datasets for dynamic ingestion.",
      "Implemented SQL DDL scripts with primary keys and INSERT_DATE audit columns.",
      "Developed Monthly Sales Growth reporting using LAG().",
      "Developed Top 10 Customers by Purchase Amount reporting.",
      "Prepared source-to-target mapping, ETL workflows and project documentation.",
    ],
    architecture:
      "Raw pipe-delimited TPC-H files stored in Azure Blob Storage are ingested via parameterized Azure Data Factory datasets and 2 linked services into Staging (STG, 8 tables), cleansed and structured into the Operational Data Store (ODS, 6 tables) with primary keys and INSERT_DATE audit columns, and surfaced through Reporting (RPT, 2 reporting views).",
    challenges: [
      "Building reusable parameterized datasets in Azure Data Factory for dynamic multi-file ingestion instead of duplicating dataset definitions.",
      "Enforcing referential integrity, primary keys, and INSERT_DATE audit tracking across STG and ODS DDL scripts.",
      "Writing analytical SQL queries using window functions like LAG() for accurate month-over-month sales growth tracking.",
    ],
    features: [
      "STG (8 tables), ODS (6 tables), RPT (2 reporting views)",
      "2 ADF pipelines & 2 linked services with parameterized datasets",
      "Monthly Sales Growth (LAG()) & Top 10 Customers reporting",
      "Complete source-to-target mapping & ETL documentation",
    ],
    scalability:
      "Parameterized ADF datasets and decoupled STG/ODS/RPT warehouse layers allow new TPC-H or enterprise source files to be onboarded through configuration rather than pipeline duplication.",
  },
  {
    title: "Airline Data Engineering and Flight Performance Analytics",
    category: "Lakehouse & Big Data Processing",
    metric: "~5.8M Records • Medallion Lakehouse",
    icon: FiLayers,
    accent: "from-orange-400 to-purple-500",
    badgeColor: "text-orange-400 bg-orange-500/10 border-orange-500/20",
    description:
      "Developed a data engineering workflow to process approximately 5.8 million flight records using Azure Databricks and PySpark.",
    fullDescription:
      "Large-scale data engineering pipeline built on Azure Databricks and Apache Spark (PySpark) to ingest, cleanse, govern, and analyze ~5.8 million flight records across flight, airline, and airport datasets using Medallion Architecture.",
    tech: [
      "Azure Databricks",
      "PySpark",
      "Apache Spark",
      "Delta Lake",
      "Unity Catalog",
      "Python",
      "SQL",
    ],
    github: null,
    live: null,
    highlights: [
      "Implemented Medallion Architecture with Bronze, Silver and Gold layers.",
      "Performed data ingestion, cleaning and transformation.",
      "Processed flight, airline and airport datasets.",
      "Analyzed flight delays, cancellations, diversions and airline performance.",
      "Used Unity Catalog to organize and manage Databricks data assets.",
      "Created Gold-layer analytical datasets.",
    ],
    architecture:
      "Multi-hop Medallion Lakehouse on Azure Databricks backed by Delta Lake and governed through Unity Catalog: Bronze stores raw ingested flight, airline, and airport files; Silver performs PySpark schema enforcement, deduplication, and data cleaning; Gold aggregates analytical tables for delay, cancellation, diversion, and carrier performance.",
    challenges: [
      "Processing and joining ~5.8 million flight records efficiently with distributed PySpark transformations.",
      "Standardizing inconsistent delay codes, missing values, and lookup keys across flight, airline, and airport datasets.",
      "Structuring catalogs, schemas, and tables cleanly under Unity Catalog for governed downstream analytics.",
    ],
    features: [
      "Bronze, Silver & Gold Medallion Delta Lake layers",
      "Distributed PySpark & Spark SQL transformations",
      "Flight delay, cancellation & diversion analytics",
      "Unity Catalog asset organization & governance",
    ],
    scalability:
      "Built on distributed Apache Spark compute and ACID-compliant Delta Lake tables, enabling partitioned reads and incremental scaling well beyond 5.8M records.",
  },
  {
    title: "Flight Analytics Databricks App",
    category: "Interactive Data Application",
    metric: "Streamlit Dashboard • Databricks Apps",
    icon: FiBarChart2,
    accent: "from-emerald-400 to-cyan-500",
    badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    description:
      "Built an interactive Streamlit-based application to present flight performance analytics through a dashboard.",
    fullDescription:
      "An interactive analytical web application built with Streamlit and deployed as a Databricks App to visualize Gold-layer airline and flight performance metrics in an accessible, decision-ready dashboard.",
    tech: ["Databricks Apps", "Python", "Streamlit"],
    github: null,
    live: null,
    highlights: [
      "Interactive Streamlit dashboard hosted on Databricks Apps.",
      "Presents airline and airport flight performance analytics.",
      "Visualizes delays, cancellations, diversions, and carrier comparisons.",
      "Connects analytical Gold-layer outputs directly to an intuitive UI.",
    ],
    architecture:
      "Python and Streamlit frontend running inside Databricks Apps, querying curated flight performance analytical datasets to render interactive KPIs, filters, and performance breakdowns.",
    challenges: [
      "Designing responsive interactive filters and charts over multi-million-row aggregated flight datasets without UI lag.",
      "Translating complex aviation delay and diversion metrics into clear visual comparisons for stakeholders.",
    ],
    features: [
      "Interactive Streamlit analytics dashboard",
      "Databricks Apps deployment architecture",
      "Carrier, airport & delay performance breakdowns",
      "Clean, user-friendly analytical presentation",
    ],
    scalability:
      "Backed by pre-aggregated Gold-layer datasets so dashboard queries remain fast and responsive under concurrent analytical exploration.",
  },
];

const DataEngineeringProjects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <motion.section
      id="de-projects"
      className="py-24 relative overflow-hidden"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="absolute top-1/3 right-0 w-[450px] h-[450px] bg-blue-900/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            variants={childVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-4"
          >
            <FiDatabase size={14} /> Pipelines • Lakehouse • Analytics
          </motion.div>
          <motion.h2
            variants={childVariants}
            className="text-3xl md:text-5xl font-bold tracking-tight mb-4"
          >
            Data Engineering Projects
          </motion.h2>
          <motion.p
            variants={childVariants}
            className="text-gray-400 max-w-2xl mx-auto mb-6"
          >
            Practical cloud data warehousing, Medallion lakehouse pipelines, and
            interactive analytics applications built alongside my Full Stack & AI
            projects.
          </motion.p>
          <motion.div
            variants={childVariants}
            className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto"
          />
        </div>

        {/* Project Cards Grid */}
        <motion.div
          className="grid lg:grid-cols-3 gap-8"
          variants={staggerContainer}
        >
          {deProjects.map((project) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.title}
                variants={childVariants}
                onClick={() => setSelectedProject(project)}
                className="interactive glass-card rounded-2xl border border-white/10 hover:-translate-y-2 hover:border-cyan-500/40 transition-all duration-300 group flex flex-col h-full relative overflow-hidden cursor-pointer p-7"
              >
                <div
                  className={`absolute -top-16 -right-16 w-44 h-44 bg-gradient-to-br ${project.accent} opacity-10 blur-3xl group-hover:opacity-20 transition-opacity pointer-events-none`}
                />

                {/* Top Meta Row */}
                <div className="flex items-start justify-between gap-3 mb-5 relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-cyan-900/30 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-900/50 transition-colors shrink-0">
                    <Icon size={24} />
                  </div>
                  <span
                    className={`text-[11px] font-mono px-2.5 py-1 rounded-full border ${project.badgeColor}`}
                  >
                    {project.metric}
                  </span>
                </div>

                <div className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-2 relative z-10">
                  {project.category}
                </div>

                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors relative z-10">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed mb-5 relative z-10">
                  {project.description}
                </p>

                {/* Highlights */}
                <ul className="space-y-2 mb-6 flex-grow relative z-10">
                  {project.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-gray-300 leading-relaxed"
                    >
                      <FiCheckCircle
                        className="text-cyan-400 mt-0.5 shrink-0"
                        size={13}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-5 relative z-10">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono text-gray-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Modal Prompt Footer */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-cyan-400 group-hover:text-cyan-300 relative z-10">
                  <span>View Architecture & Case Study</span>
                  <FiArrowUpRight className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div variants={childVariants} className="text-center mt-12">
          <a
            href="https://github.com/Pandirichandu?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors border-b border-cyan-400/30 hover:border-cyan-400 pb-1 text-sm sm:text-base"
          >
            Explore GitHub Repositories <FiExternalLink />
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

export default DataEngineeringProjects;
