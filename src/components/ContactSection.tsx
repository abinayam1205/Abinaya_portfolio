import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Send, ArrowUpRight, Code2 } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!sectionRef.current || !cardRef.current) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    setNotice(
      `Opening your email client to send this message to ${personalInfo.email}...`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label="Contact"
      className="relative w-full bg-transparent py-24 lg:py-28 overflow-hidden"
    >
      <div className="content-container relative z-10 max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 lg:mb-14">
          <span className="font-mono-tag text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#D8B4FE] mb-3">
            GET IN TOUCH
          </span>
          <h2
            className="font-heading font-extrabold uppercase tracking-tight text-[#FFFFFF] leading-none"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)" }}
          >
            CONTACT.
          </h2>
          <div
            aria-hidden="true"
            className="mt-4 h-[3px] w-14 rounded-full bg-[#A855F7] shadow-[0_0_16px_rgba(168,85,247,0.75)]"
          />
        </div>

        <div
          ref={cardRef}
          className="rounded-3xl bg-[#0B0715]/75 border border-[#A855F7]/30 backdrop-blur-xl p-7 sm:p-10 lg:p-12 shadow-[0_0_50px_rgba(192,132,252,0.14)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left: Invitation & Direct Links */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <h3 className="font-heading font-bold text-2xl text-[#FFFFFF] mb-3">
                  Let&apos;s build something meaningful.
                </h3>
                <p className="font-body text-sm sm:text-base text-[#FFFFFF]/75 leading-relaxed mb-8">
                  Open to software engineering internships, collaborative builds,
                  and technical discussions. Reach out directly or compose a
                  message using the form.
                </p>
              </div>

              <div className="flex flex-col gap-3.5">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="group flex items-center justify-between px-4 py-3.5 rounded-2xl bg-[#05020D]/80 border border-[#A855F7]/30 hover:border-[#C084FC] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Mail size={17} className="text-[#A855F7]" />
                    <span className="font-body text-sm text-[#FFFFFF]">
                      {personalInfo.email}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="text-[#D8B4FE] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </a>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between px-4 py-3.5 rounded-2xl bg-[#05020D]/80 border border-[#A855F7]/30 hover:border-[#C084FC] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Code2 size={17} className="text-[#A855F7]" />
                    <span className="font-body text-sm text-[#FFFFFF]">
                      github.com/abinayam1205
                    </span>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="text-[#D8B4FE] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </a>

                {personalInfo.linkedin && (
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between px-4 py-3.5 rounded-2xl bg-[#05020D]/80 border border-[#A855F7]/30 hover:border-[#C084FC] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-heading font-extrabold text-xs text-[#A855F7] w-[17px] text-center">
                        in
                      </span>
                      <span className="font-body text-sm text-[#FFFFFF]">
                        linkedin.com/in/mabinaya12
                      </span>
                    </div>
                    <ArrowUpRight
                      size={15}
                      className="text-[#D8B4FE] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </a>
                )}
              </div>
            </div>

            {/* Right: Clean Contact Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 flex flex-col gap-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-tag text-[10px] uppercase tracking-[0.18em] text-[#D8B4FE] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full rounded-xl bg-[#05020D]/85 border border-[#A855F7]/30 px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/35 focus:outline-none focus:border-[#C084FC] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-tag text-[10px] uppercase tracking-[0.18em] text-[#D8B4FE] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-[#05020D]/85 border border-[#A855F7]/30 px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/35 focus:outline-none focus:border-[#C084FC] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono-tag text-[10px] uppercase tracking-[0.18em] text-[#D8B4FE] mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project / Internship Inquiry"
                  className="w-full rounded-xl bg-[#05020D]/85 border border-[#A855F7]/30 px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/35 focus:outline-none focus:border-[#C084FC] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-tag text-[10px] uppercase tracking-[0.18em] text-[#D8B4FE] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about what you're building..."
                  className="w-full rounded-xl bg-[#05020D]/85 border border-[#A855F7]/30 px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/35 focus:outline-none focus:border-[#C084FC] transition-colors resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#A855F7] hover:bg-[#C084FC] text-[#FFFFFF] font-heading font-bold text-xs tracking-[0.16em] uppercase shadow-[0_0_24px_rgba(168,85,247,0.45)] hover:shadow-[0_0_34px_rgba(192,132,252,0.65)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
                >
                  <span>Send Message</span>
                  <Send size={14} />
                </button>

                {notice && (
                  <p className="font-mono-tag text-[10px] text-[#D8B4FE]">
                    {notice}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
