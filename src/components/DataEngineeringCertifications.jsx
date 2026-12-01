import { motion } from "framer-motion";
import { SiDatabricks, SiHackerrank } from "react-icons/si";
import { TbBrandAzure } from "react-icons/tb";
import { FaMicrosoft } from "react-icons/fa6";
import {
  FiAward,
  FiCheckCircle,
  FiExternalLink,
  FiShield,
} from "react-icons/fi";
import {
  sectionVariants,
  childVariants,
  staggerContainer,
} from "../utils/motionVariants";

const certifications = [
  {
    title: "Microsoft Certified: Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    badge: "AZ-900",
    category: "Cloud Fundamentals",
    icon: TbBrandAzure,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    focus: "Cloud concepts, core Azure services, security, compliance, and pricing.",
    credentialUrl:
      "https://learn.microsoft.com/api/credentials/share/en-us/PandiriChandu-8694/1AD9E782BA7F709D?sharingId=1DAC4390FB0E739",
  },
  {
    title: "Microsoft Certified: Fabric Data Engineer Associate (DP-700)",
    issuer: "Microsoft",
    badge: "DP-700",
    category: "Data Engineering",
    icon: FaMicrosoft,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    focus: "Designing and implementing lakehouses, data pipelines, and analytics in Microsoft Fabric.",
    credentialUrl:
      "https://learn.microsoft.com/api/credentials/share/en-us/PandiriChandu-8694/D012631E0F2B5EB2?sharingId=1DAC4390FB0E739",
  },
  {
    title: "Databricks Fundamentals Academy Accreditation",
    issuer: "Databricks",
    badge: "Accreditation",
    category: "Lakehouse Platform",
    icon: SiDatabricks,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-500/20",
    focus: "Databricks Lakehouse architecture, Delta Lake, and collaborative data workloads.",
    credentialUrl: null,
  },
  {
    title: "Get Started with Databricks for Data Engineering",
    issuer: "Simplilearn",
    badge: "Course Certificate",
    category: "Data Engineering",
    icon: SiDatabricks,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    focus: "Hands-on Databricks workflows, PySpark transformations, and data engineering pipelines.",
    credentialUrl: null,
  },
  {
    title: "Databricks Academy Accreditation – Generative AI Fundamentals",
    issuer: "Databricks",
    badge: "Accreditation",
    category: "Generative AI",
    icon: SiDatabricks,
    color: "text-rose-400",
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
    focus: "Foundational LLM concepts, retrieval-augmented generation, and AI workflows on Databricks.",
    credentialUrl: null,
  },
  {
    title: "HackerRank SQL Basic",
    issuer: "HackerRank",
    badge: "SQL Basic",
    category: "SQL Proficiency",
    icon: SiHackerrank,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    focus: "Core SQL querying, filtering, aggregations, and relational table joins.",
    credentialUrl: null,
  },
  {
    title: "HackerRank SQL Intermediate",
    issuer: "HackerRank",
    badge: "SQL Intermediate",
    category: "SQL Proficiency",
    icon: SiHackerrank,
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
    focus: "Complex joins, subqueries, window functions, and analytical SQL problem solving.",
    credentialUrl: null,
  },
  {
    title: "ServiceNow Certified System Administrator (CSA)",
    issuer: "ServiceNow",
    badge: "CSA",
    category: "Cloud Platform",
    icon: FiShield,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    focus: "Enterprise cloud platform administration, workflows, data schemas, and security.",
    credentialUrl:
      "https://drive.google.com/file/d/1dy_iTrxgWMHmm9TiU6xpANImjoXfHsZu/view?usp=sharing",
  },
];

const DataEngineeringCertifications = () => {
  return (
    <motion.section
      id="certifications"
      className="py-24 relative overflow-hidden"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="absolute top-0 left-1/3 w-[500px] h-[350px] bg-cyan-900/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            variants={childVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-mono uppercase tracking-widest mb-4"
          >
            <FiAward size={14} /> Verified Cloud, Data & SQL Credentials
          </motion.div>
          <motion.h2
            variants={childVariants}
            className="text-3xl md:text-5xl font-bold tracking-tight mb-4"
          >
            Data Engineering & Cloud Certifications
          </motion.h2>
          <motion.p
            variants={childVariants}
            className="text-gray-400 max-w-2xl mx-auto mb-6"
          >
            Industry certifications spanning Microsoft Azure, Microsoft Fabric,
            Databricks, SQL, and enterprise cloud platforms.
          </motion.p>
          <motion.div
            variants={childVariants}
            className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto"
          />
        </div>

        {/* Certifications Grid */}
        <motion.div
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto"
        >
          {certifications.map((cert) => {
            const Icon = cert.icon;
            return (
              <motion.div
                key={cert.title}
                variants={childVariants}
                whileHover={{ y: -4 }}
                className={`glass-card p-6 rounded-2xl border ${cert.border} hover:border-white/25 transition-all duration-300 group relative overflow-hidden flex flex-col`}
              >
                <div
                  className={`absolute -right-8 -top-8 w-28 h-28 ${cert.bg} rounded-full blur-2xl group-hover:blur-3xl transition-all pointer-events-none`}
                />

                <div className="flex items-start justify-between gap-3 mb-4 relative z-10">
                  <div
                    className={`w-11 h-11 rounded-xl ${cert.bg} ${cert.color} border ${cert.border} flex items-center justify-center shrink-0`}
                  >
                    <Icon size={22} />
                  </div>
                  <span
                    className={`text-[11px] font-mono px-2.5 py-1 rounded-full ${cert.bg} ${cert.color} border ${cert.border}`}
                  >
                    {cert.badge}
                  </span>
                </div>

                <div className="text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 relative z-10">
                  {cert.issuer} • {cert.category}
                </div>

                <h3 className="text-base font-bold text-white mb-2.5 leading-snug group-hover:text-cyan-300 transition-colors relative z-10">
                  {cert.title}
                </h3>

                <p className="text-xs text-gray-400 leading-relaxed flex-grow relative z-10">
                  {cert.focus}
                </p>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs relative z-10">
                  <span className="inline-flex items-center gap-1.5 text-gray-400 font-mono">
                    <FiCheckCircle className={cert.color} size={13} />
                    Earned
                  </span>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1 font-medium ${cert.color} hover:underline`}
                    >
                      Verify <FiExternalLink size={12} />
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default DataEngineeringCertifications;
