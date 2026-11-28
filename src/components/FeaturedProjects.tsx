import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, Layers } from "lucide-react";

interface ProjectPreview {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tech: string[];
}

const FEATURED_PROJECTS: ProjectPreview[] = [
  {
    id: "nexora-ai",
    title: "Nexora AI",
    category: "Autonomous Agent & NLP Framework",
    description:
      "Autonomous multi-modal artificial intelligence system featuring context-aware conversational pipelines, dynamic reasoning agents, and semantic knowledge retrieval.",
    image: "/assets/images/blood.jpg.png",
    tech: ["Python", "FastAPI", "NLP", "PyTorch", "React"],
  },
  {
    id: "visual-airscript",
    title: "AI-Based Visual AirScript",
    category: "Computer Vision & Gesture Computing",
    description:
      "Touchless vision system allowing users to write characters in free air using fingertip gestures, recognized in real time via deep learning and spatial tracking.",
    image: "/assets/images/air.jpg.png",
    tech: ["Python", "OpenCV", "MediaPipe", "TensorFlow", "NumPy"],
  },
  {
    id: "inventorypro",
    title: "InventoryPro",
    category: "Enterprise Systems & Transactions",
    description:
      "High-reliability enterprise inventory management engine with ACID transactional persistence via JDBC, automated stock forecasting, and POS billing.",
    image: "/assets/images/inventory.jpg.png",
    tech: ["Java", "MySQL", "JDBC", "REST Architecture", "Swing"],
  },
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-24 relative z-10 border-t border-purple-500/15">
      <div className="cosmic-container">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-950/40 text-xs font-mono-tag text-purple-300 mb-4">
              <Layers size={13} className="text-purple-400" />
              <span>STELLAR ARCHITECTURE</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white tracking-tight">
              Featured <span className="cosmic-text-gradient">Innovations</span>
            </h2>
            
            <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl">
              Compact previews of engineered software solutions across artificial intelligence, computer vision, and enterprise backend systems.
            </p>
          </div>

          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              alert("The dedicated Projects page will be revealed in the next development phase after Home page signoff.");
            }}
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-purple-500/30 hover:border-purple-400 bg-purple-950/30 hover:bg-purple-900/40 text-xs font-mono-tag font-semibold text-purple-200 hover:text-white transition-all w-fit"
          >
            <span>View All Projects</span>
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-purple-400" />
          </a>
        </div>

        {/* 3 Compact Featured Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURED_PROJECTS.map((proj, idx) => (
            <motion.article
              key={proj.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="cosmic-glass-card overflow-hidden flex flex-col justify-between group"
            >
              <div>
                {/* Visual Preview Image */}
                <div className="relative aspect-[16/10] overflow-hidden border-b border-purple-500/20 bg-purple-950/50">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0424] via-transparent to-transparent opacity-60" />
                  
                  {/* Category Pill */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#030014]/80 backdrop-blur-md text-[10px] font-mono-tag text-purple-200 border border-purple-500/30 flex items-center gap-1.5">
                    <Sparkles size={10} className="text-purple-400" />
                    <span>0{idx + 1}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <div className="text-[11px] font-mono-tag text-purple-400 font-semibold uppercase tracking-wider mb-2">
                    {proj.category}
                  </div>

                  <h3 className="text-xl font-bold font-heading text-white group-hover:text-purple-300 transition-colors mb-3">
                    {proj.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    {proj.description}
                  </p>
                </div>
              </div>

              {/* Technologies Bottom Strip */}
              <div className="px-6 pb-6 pt-3 border-t border-purple-500/15 flex flex-wrap gap-1.5">
                {proj.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded text-[11px] font-mono-tag bg-purple-950/40 border border-purple-500/20 text-purple-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
