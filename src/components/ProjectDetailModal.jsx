"use client";

import { Download, ExternalLink, FileSpreadsheet, FileText, X } from "lucide-react";

export const ProjectDetailModal = ({ project, onClose }) => {
  if (!project) return null;

  const pdfUrl = project.pdfUrl;
  const excelUrl = project.excelUrl;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-6"
    >
      <div
        className="absolute inset-0 bg-black/45 backdrop-blur-sm cursor-pointer"
        onClick={onClose}
      />

      <div className="relative w-full max-w-[84rem] h-[90vh] bg-[#FDFBF0] border-[3px] border-black rounded-[1.5rem] shadow-[12px_12px_0_0_#000000] overflow-hidden flex flex-col">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 md:px-8 py-3.5 bg-white border-b-[3px] border-black">
          <div className="flex items-center gap-2 min-w-0">
            <FileText size={18} className="shrink-0 text-black" />
            <h2 className="text-sm md:text-base font-black text-black truncate">
              {project.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {pdfUrl && (
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FFDE59] border-2 border-black rounded-xl text-xs font-black text-black shadow-[2px_2px_0_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
              >
                <ExternalLink size={14} />
                Buka PDF
              </a>
            )}
            {excelUrl && (
              <a
                href={excelUrl}
                download
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-400 border-2 border-black rounded-xl text-xs font-black text-black shadow-[2px_2px_0_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
              >
                <FileSpreadsheet size={14} />
                <Download size={14} />
                Excel
              </a>
            )}
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 bg-white border-2 border-black shadow-[2px_2px_0_#000] rounded-xl hover:bg-muted transition-all cursor-pointer"
            >
              <X size={18} strokeWidth={3} className="text-black" />
            </button>
          </div>
        </div>

        {/* Native PDF Embed */}
        <div className="flex-1 bg-neutral-200 overflow-hidden">
          {pdfUrl ? (
            <iframe
              src={pdfUrl}
              title={project.title}
              className="w-full h-full border-0"
            />
          ) : (
            <div className="h-full flex items-center justify-center p-8 text-center text-sm font-bold text-black/70">
              File PDF belum tersedia untuk project ini.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
