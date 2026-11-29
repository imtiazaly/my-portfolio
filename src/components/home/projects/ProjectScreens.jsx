import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiExternalLink,
  FiGithub,
  FiMonitor,
  FiTerminal,
} from "react-icons/fi";

const TYPE_LABELS = {
  company: "ENTERPRISE",
  internship: "INTERNSHIP",
  web: "WEB SYSTEM",
  mobile: "MOBILE APP",
};

const SLOT_ACCENTS = [
  {
    channel: "CH-01",
    color: "cyan",
    dot: "bg-cyan-400",
    text: "text-cyan-400",
    border: "border-cyan-400/50",
  },
  {
    channel: "CH-02",
    color: "indigo",
    dot: "bg-indigo-400",
    text: "text-indigo-400",
    border: "border-indigo-400/50",
  },
  {
    channel: "CH-03",
    color: "pink",
    dot: "bg-pink-400",
    text: "text-pink-400",
    border: "border-pink-400/50",
  },
];

export default function ProjectScreens({
  projects,
  isDark,
  filterKey,
  onHoverSlot,
}) {
  const navigate = useNavigate();

  const handleCardClick = (slug, e) => {
    if (
      e.target.tagName.toLowerCase() === "a" ||
      e.target.closest("a") ||
      e.target.tagName.toLowerCase() === "button" ||
      e.target.closest("button")
    ) {
      return;
    }
    navigate(`/projects/${slug}`, { state: { from: "home" } });
  };

  const getSlotStyle = (index) => {
    if (index === 0)
      return "lg:[transform:perspective(1200px)_rotateY(12deg)_translateY(6px)]";
    if (index === 1)
      return "lg:[transform:perspective(1200px)_translateZ(12px)_translateY(-6px)] lg:scale-[1.03] z-20";
    return "lg:[transform:perspective(1200px)_rotateY(-12deg)_translateY(6px)]";
  };

  return (
    <div className="w-full max-w-[1000px] mx-auto px-4 md:px-6 lg:scale-[0.94]">
      <AnimatePresence mode="wait">
        <motion.div
          key={filterKey}
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.98 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch"
        >
          {[0, 1, 2].map((slotIdx) => {
            const project = projects[slotIdx] || null;
            const accent = SLOT_ACCENTS[slotIdx];

            return (
              <div
                key={slotIdx}
                onMouseEnter={() => onHoverSlot?.(slotIdx)}
                onMouseLeave={() => onHoverSlot?.(null)}
                className={`transition-transform duration-500 ease-out ${getSlotStyle(slotIdx)}`}
              >
                {project ? (
                  <div
                    onClick={(e) => handleCardClick(project.slug, e)}
                    className="group glow-card-wrapper rounded-[22px] p-[1px] h-full cursor-pointer select-none transition-all duration-300 hover:-translate-y-1.5"
                  >
                    {/* Moving Neon Border */}
                    <div className="glow-card-border rounded-[22px]" />

                    {/* Cockpit Terminal Body */}
                    <div
                      className={`relative z-10 w-full h-full rounded-[21px] overflow-hidden flex flex-col border ${
                        isDark
                          ? "bg-[#110a2b] border-[#2d1e5a] text-white shadow-[0_20px_50px_rgba(10,5,35,0.85)]"
                          : "bg-[#ffffff] border-slate-200 text-slate-900 shadow-[0_20px_45px_rgba(79,70,229,0.14)]"
                      }`}
                    >
                      {/* HUD Corner Targeting Brackets */}
                      <span
                        className={`pointer-events-none absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 ${accent.border} z-30 rounded-tl-sm`}
                      />
                      <span
                        className={`pointer-events-none absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 ${accent.border} z-30 rounded-tr-sm`}
                      />
                      <span
                        className={`pointer-events-none absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 ${accent.border} z-30 rounded-bl-sm`}
                      />
                      <span
                        className={`pointer-events-none absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 ${accent.border} z-30 rounded-br-sm`}
                      />

                      {/* Telemetry Top Bar */}
                      <div
                        className={`h-8 px-4 flex items-center justify-between border-b text-[10px] font-mono font-bold tracking-wider shrink-0 ${
                          isDark
                            ? "bg-[#0a051d] border-[#2d1e5a] text-indigo-200/80"
                            : "bg-slate-100 border-slate-200 text-slate-600"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-2 h-2 rounded-full ${accent.dot} animate-pulse`}
                          />
                          <span className={accent.text}>{accent.channel}</span>
                          <span className="opacity-40">//</span>
                          <span className="truncate max-w-[115px]">
                            {project.slug}.dev
                          </span>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded text-[8px] font-black tracking-widest ${
                            isDark
                              ? "bg-indigo-500/20 text-indigo-300"
                              : "bg-indigo-100 text-indigo-700"
                          }`}
                        >
                          {TYPE_LABELS[project.type] || "PROJECT"}
                        </span>
                      </div>

                      {/* Viewport Screen with Subtle Scanline */}
                      <div className="relative overflow-hidden bg-slate-950 w-full aspect-[16/9] shrink-0 border-b border-slate-200 dark:border-[#2d1e5a]">
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-95 group-hover:brightness-105"
                        />
                        {/* Subtle HUD Scanline Overlay */}
                        <div
                          className="pointer-events-none absolute inset-0 opacity-20"
                          style={{
                            backgroundImage:
                              "repeating-linear-gradient(0deg, rgba(0,0,0,0.35) 0px, rgba(0,0,0,0.35) 1px, transparent 1px, transparent 3px)",
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#110a2b]/80 via-transparent to-transparent pointer-events-none" />

                        {/* Hover Launch Overlay */}
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-extrabold text-white tracking-[0.2em] uppercase bg-indigo-600/90 border border-indigo-400/50 px-3.5 py-1.5 rounded-lg shadow-lg">
                            <FiTerminal className="w-3.5 h-3.5" />
                            Initialize View
                          </span>
                        </div>
                      </div>

                      {/* Terminal Telemetry Body */}
                      <div className="p-4 flex flex-col justify-between flex-grow">
                        <div className="space-y-1.5">
                          {project.category && (
                            <span
                              className={`text-[9px] font-mono font-extrabold tracking-[0.2em] uppercase ${accent.text}`}
                            >
                              [{project.category}]
                            </span>
                          )}

                          <h3 className="text-base font-black leading-snug line-clamp-1 group-hover:text-indigo-400 transition-colors">
                            {project.title}
                          </h3>

                          <p
                            className={`text-xs font-medium leading-relaxed line-clamp-2 ${
                              isDark ? "text-[#beafdc]/90" : "text-slate-600"
                            }`}
                          >
                            {project.description}
                          </p>
                        </div>

                        <div className="mt-3 pt-3 border-t border-slate-200/60 dark:border-[#2d1e5a]/60 space-y-2.5">
                          {project.stack && project.stack.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {project.stack.slice(0, 4).map((tech, idx) => (
                                <span
                                  key={idx}
                                  className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded border ${
                                    isDark
                                      ? "bg-[#1a1040] text-indigo-200/90 border-indigo-500/25"
                                      : "bg-slate-100 text-slate-700 border-slate-200"
                                  }`}
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          )}

                          <div className="flex items-center justify-between text-xs pt-0.5">
                            <button
                              onClick={() =>
                                navigate(`/projects/${project.slug}`, {
                                  state: { from: "home" },
                                })
                              }
                              className={`font-mono font-bold ${accent.text} hover:underline flex items-center gap-1 bg-transparent border-0 cursor-pointer`}
                            >
                              <span>&gt; Workspace</span>
                            </button>

                            <div className="flex items-center gap-1.5">
                              {project.live && project.live !== "#" && (
                                <a
                                  href={project.live}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-extrabold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow hover:scale-[1.04] transition-transform"
                                >
                                  <FiExternalLink />
                                  <span>Live</span>
                                </a>
                              )}
                              {project.github && project.github !== "#" && (
                                <a
                                  href={project.github}
                                  target="_blank"
                                  rel="noreferrer"
                                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-extrabold border hover:scale-[1.04] transition-transform ${
                                    isDark
                                      ? "bg-[#0a051d] text-[#beafdc] border-[#2d1e5a]"
                                      : "bg-slate-50 text-slate-700 border-slate-200"
                                  }`}
                                >
                                  <FiGithub />
                                  <span>Repo</span>
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    className={`h-full min-h-[340px] rounded-[22px] border flex flex-col items-center justify-center gap-2.5 select-none ${
                      isDark
                        ? "bg-[#0d0724]/90 border-indigo-500/25 text-indigo-300/60"
                        : "bg-white/85 border-indigo-300 text-slate-400"
                    }`}
                  >
                    <FiMonitor className="w-9 h-9 opacity-50" />
                    <p className="text-[11px] font-mono font-extrabold uppercase tracking-[0.25em]">
                      {accent.channel} // STANDBY
                    </p>
                    <p className="text-[11px] opacity-70">
                      Switch filter on console below
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
