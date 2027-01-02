import { useState } from "react";
import { FiDownload, FiDatabase, FiFileText } from "react-icons/fi";
import toast from "react-hot-toast";

const RESUMES = [
  {
    id: "data-engineering",
    label: "Download Data Engineering Resume",
    shortLabel: "Data Engineering Resume",
    href: "/data-engineering-resume.pdf",
    filename: "Pandiri_Chandu_Data_Engineer_Resume.pdf",
    Icon: FiDatabase,
    primary: true,
  },
  {
    id: "general",
    label: "Download General Resume",
    shortLabel: "General Resume",
    href: "/resume.pdf",
    filename: "Pandiri_Chandu_Resume.pdf",
    Icon: FiFileText,
    primary: false,
  },
];

async function triggerPdfDownload(e, resume, setDownloadingId) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  setDownloadingId(resume.id);

  try {
    const response = await fetch(resume.href);
    const contentType = response.headers.get("content-type") || "";

    if (!response.ok) {
      throw new Error("Resume file not found");
    }

    const blob = await response.blob();
    const headerSlice = await blob.slice(0, 5).text();
    const isPdf =
      contentType.toLowerCase().includes("pdf") || headerSlice === "%PDF-";

    if (!isPdf) {
      toast.error(
        `Resume PDF not found at ${resume.href}. Please place the PDF file in the public folder.`,
      );
      return;
    }

    const blobUrl = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = resume.filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(blobUrl);

    toast.success(`Downloading ${resume.shortLabel}...`);
  } catch {
    toast.error(
      `Unable to download ${resume.shortLabel}. Ensure ${resume.href} exists in public/.`,
    );
  } finally {
    setDownloadingId(null);
  }
}

const ResumeButtons = ({
  variant = "pill",
  className = "",
  compact = false,
}) => {
  const [downloadingId, setDownloadingId] = useState(null);

  const radiusClass = variant === "pill" ? "rounded-full" : "rounded-xl";
  const paddingClass = compact ? "px-4 py-2.5 text-xs sm:text-sm" : "px-5 sm:px-6 py-3 text-sm sm:text-base";

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {RESUMES.map((resume) => {
        const isLoading = downloadingId === resume.id;
        return (
          <a
            key={resume.id}
            href={resume.href}
            download={resume.filename}
            onClick={(e) => triggerPdfDownload(e, resume, setDownloadingId)}
            aria-label={resume.label}
            className={`${radiusClass} ${paddingClass} font-medium transition-all duration-200 flex items-center gap-2 ${
              resume.primary
                ? "bg-sky-500/15 text-sky-300 border border-sky-500/40 hover:bg-sky-500/25 hover:border-sky-400 hover:text-white"
                : "bg-zinc-900/80 text-zinc-200 border border-zinc-700/80 hover:bg-zinc-800 hover:border-zinc-600 hover:text-white"
            } ${isLoading ? "opacity-70 pointer-events-none" : ""}`}
          >
            <FiDownload
              className={`shrink-0 ${resume.primary ? "text-sky-400" : "text-zinc-400"} ${
                isLoading ? "animate-bounce" : ""
              }`}
            />
            <span>{isLoading ? "Preparing PDF..." : resume.label}</span>
          </a>
        );
      })}
    </div>
  );
};

export default ResumeButtons;
