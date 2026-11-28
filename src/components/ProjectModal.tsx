import React, { useEffect } from "react";
import { X, ExternalLink, Code2 } from "lucide-react";
import type { FeaturedProjectItem } from "../data/portfolioData";

interface ProjectModalProps {
  project: FeaturedProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
      onClick={onClose}
      className="fixed inset-0 z-[9990] flex items-center justify-center bg-[#05020D]/85 backdrop-blur-xl p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl rounded-3xl bg-[#0B0715] border border-[#A855F7]/40 shadow-[0_0_60px_rgba(192,132,252,0.25)] overflow-hidden"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project modal"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#05020D]/80 border border-[#A855F7]/40 text-[#FFFFFF] hover:bg-[#A855F7] hover:border-[#A855F7] flex items-center justify-center transition-colors duration-200 cursor-pointer"
        >
          <X size={18} />
        </button>

        {/* Preview Image */}
        <div className="relative h-56 sm:h-72 w-full bg-[#05020D] overflow-hidden border-b border-[#A855F7]/20">
          <img
            src={project.previewImage}
            alt={project.name}
            loading="lazy"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B0715] via-transparent to-transparent"
          />
          <span className="absolute bottom-4 left-6 font-heading font-extrabold text-4xl sm:text-5xl text-[#D8B4FE]/30 select-none">
            {project.number}
          </span>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          <p className="font-mono-tag text-[11px] uppercase tracking-[0.22em] text-[#D8B4FE] mb-2">
            {project.type}
          </p>
          <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#FFFFFF] mb-3">
            {project.name}
          </h3>
          <p className="font-body text-sm sm:text-base text-[#FFFFFF]/80 leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Tech Pills */}
          <div className="flex flex-wrap gap-2 mb-7">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1 rounded-full bg-[#05020D] border border-[#A855F7]/40 text-[#D8B4FE] font-mono-tag text-[11px]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#A855F7] hover:bg-[#C084FC] text-[#FFFFFF] font-heading font-bold text-xs tracking-[0.16em] uppercase shadow-[0_0_24px_rgba(168,85,247,0.45)] transition-all duration-200"
            >
              <span>LIVE DEMO</span>
              <ExternalLink size={14} />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#05020D] border border-[#A855F7]/45 hover:border-[#D8B4FE] text-[#FFFFFF] font-heading font-bold text-xs tracking-[0.16em] uppercase transition-all duration-200"
            >
              <Code2 size={14} className="text-[#D8B4FE]" />
              <span>GITHUB</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
