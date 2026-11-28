import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

interface NavbarProps {
  onContactClick?: () => void;
}

export default function Navbar({ onContactClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Highlight active section while scrolling
      const scrollMid = window.innerHeight * 0.38;
      let current = "home";
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= scrollMid && rect.bottom > 80) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    setActiveId(id);
    window.dispatchEvent(new CustomEvent("portfolio:warp"));
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleTalkClick = () => {
    setMobileMenuOpen(false);
    if (onContactClick) {
      onContactClick();
    } else {
      handleLinkClick("contact");
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-[#05020D]/80 backdrop-blur-xl border-b border-[#A855F7]/20 shadow-[0_4px_30px_rgba(5,2,13,0.85)]"
          : "py-4 bg-[#05020D]/30 backdrop-blur-md"
      }`}
    >
      <div className="content-container flex items-center justify-between gap-4">
        {/* Left: AM Logo */}
        <button
          type="button"
          onClick={() => handleLinkClick("home")}
          className="group flex items-center gap-2 focus:outline-none cursor-pointer"
          aria-label="Abinaya M - Home"
        >
          <div className="w-9 h-9 rounded-lg bg-[#0B0715] border border-[#A855F7]/40 flex items-center justify-center text-[#FFFFFF] font-heading font-extrabold text-sm tracking-wider shadow-[0_0_16px_rgba(168,85,247,0.3)] group-hover:border-[#C084FC] group-hover:shadow-[0_0_24px_rgba(192,132,252,0.55)] transition-all">
            <span>A</span>
            <span className="text-[#A855F7]">M</span>
          </div>
        </button>

        {/* Center: Smooth-Scroll Navigation Links */}
        <nav
          className="hidden lg:flex items-center gap-6 xl:gap-7"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className={`relative text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors duration-200 cursor-pointer py-1 ${
                  isActive
                    ? "text-[#D8B4FE]"
                    : "text-[#FFFFFF]/75 hover:text-[#FFFFFF]"
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#A855F7] shadow-[0_0_10px_#A855F7] transition-all duration-300 ${
                    isActive ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Right: LET'S TALK CTA + Mobile Menu Button */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleTalkClick}
            className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#A855F7]/20 border border-[#A855F7]/65 hover:bg-[#A855F7] text-[#FFFFFF] font-heading font-bold text-[11px] tracking-[0.18em] uppercase shadow-[0_0_20px_rgba(168,85,247,0.35)] hover:shadow-[0_0_30px_rgba(192,132,252,0.6)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 cursor-pointer"
          >
            LET&apos;S TALK
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg border border-[#A855F7]/30 bg-[#0B0715]/80 text-[#FFFFFF] hover:border-[#C084FC] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#05020D]/95 backdrop-blur-xl border-b border-[#A855F7]/25 px-6 py-5 flex flex-col gap-3">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className={`text-left text-xs font-semibold tracking-[0.2em] uppercase py-1.5 transition-colors cursor-pointer ${
                  isActive
                    ? "text-[#D8B4FE]"
                    : "text-[#FFFFFF]/80 hover:text-[#A855F7]"
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={handleTalkClick}
            className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-full bg-[#A855F7] text-[#FFFFFF] font-heading font-bold text-xs tracking-[0.18em] uppercase shadow-[0_0_24px_rgba(168,85,247,0.45)] cursor-pointer"
          >
            LET&apos;S TALK
          </button>
        </div>
      )}
    </header>
  );
}
