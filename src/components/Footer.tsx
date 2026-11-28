import React from "react";
import { Mail, Code2 } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

const FOOTER_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export const Footer: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 w-full bg-[#05020D]/80 border-t border-[#A855F7]/20 backdrop-blur-md">
      <div className="content-container py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#0B0715] border border-[#A855F7]/40 flex items-center justify-center text-[#FFFFFF] font-heading font-extrabold text-xs">
            <span>A</span>
            <span className="text-[#A855F7]">M</span>
          </div>
          <div>
            <p className="font-heading font-bold text-sm text-[#FFFFFF] tracking-wider">
              ABINAYA M
            </p>
            <p className="font-mono-tag text-[10px] text-[#D8B4FE]/75">
              © 2026 Abinaya M
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav
          className="flex flex-wrap items-center justify-center gap-5"
          aria-label="Footer Navigation"
        >
          {FOOTER_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollTo(link.id)}
              className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FFFFFF]/70 hover:text-[#D8B4FE] transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Available Social Links */}
        <div className="flex items-center gap-3">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 rounded-full bg-[#0B0715] border border-[#A855F7]/30 hover:border-[#C084FC] flex items-center justify-center text-[#D8B4FE] hover:text-[#FFFFFF] transition-colors"
          >
            <Code2 size={15} />
          </a>

          {personalInfo.linkedin && (
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-full bg-[#0B0715] border border-[#A855F7]/30 hover:border-[#C084FC] flex items-center justify-center text-[#D8B4FE] hover:text-[#FFFFFF] font-heading font-bold text-xs transition-colors"
            >
              in
            </a>
          )}

          <a
            href={`mailto:${personalInfo.email}`}
            aria-label="Email"
            className="w-9 h-9 rounded-full bg-[#0B0715] border border-[#A855F7]/30 hover:border-[#C084FC] flex items-center justify-center text-[#D8B4FE] hover:text-[#FFFFFF] transition-colors"
          >
            <Mail size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
