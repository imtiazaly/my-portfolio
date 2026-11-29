import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiExternalLink, FiGithub, FiMonitor } from "react-icons/fi";

const TYPE_LABELS = {
  company: "Company Work",
  internship: "Internship",
  web: "Personal Web",
  mobile: "Mobile App",
};

export default function ProjectScreens({ projects, isDark, filterKey }) {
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

  // Subtle 3D curved monitor angles: Left tilted right, Center straight & elevated, Right tilted left
  const getSlotStyle = (index) => {
    if (index === 0)
      return "lg:[transform:perspective(1200px)_rotateY(12deg)_translateY(6px)]";
    if (index === 1)
      return "lg:[transform:perspective(1200px)_translateZ(10px)_translateY(-4px)] lg:scale-[1.02] z-20";
    return "lg:[transform:perspective(1200px)_rotateY(-12deg)_translateY(6px)]";
  };

  return (
    <div className="w-full max-w-[980px] mx-auto px-4 md:px-6 lg:scale-[0.94]">
      <AnimatePresence mode="wait">
        <motion.div
          key={filterKey}
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.98 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch"
        >
          {[0, 1, 2].map((slotIdx) => {
            const project = projects[slotIdx] || null;

            return (
              <div
                key={slotIdx}
                className={`transition-transform duration-500 ease-out ${getSlotStyle(slotIdx)}`}
              >
                {project ? (
                  <div
                    onClick={(e) => handleCardClick(project.slug, e)}
                    className="group relative h-full rounded-[24px] p-[2px] overflow-hidden cursor-pointer select-none transition-all duration-300 hover:-translate-y-1.5"
                  >
                    {/* Moving Neon Border */}
                    <div className="glow-card-border rounded-[24px]" />

                    <div
                      className={`relative z-10 w-full h-full rounded-[23px] overflow-hidden flex flex-col border backdrop-blur-md ${
                        isDark
                          ? "bg-[#160f38]/95 border-[#2d1e5a] text-white shadow-[0_20px_50px_rgba(15,8,45,0.75)]"
                          : "bg-white/95 border-slate-200 text-slate-900 shadow-[0_20px_45px_rgba(79,70,229,0.12)]"
                      }`}
                    >
                      {/* Mock Browser Frame */}
                      <div className="relative overflow-hidden bg-slate-950 flex flex-col shrink-0 border-b border-slate-200 dark:border-[#2d1e5a] w-full aspect-[16/9]">
                        <div
                          className={`h-8 border-b flex items-center px-3.5 gap-2 shrink-0 ${
                            isDark
                              ? "bg-[#11092e] border-[#2d1e5a]/80"
                              : "bg-slate-100 border-slate-200"
                          }`}
                        >
                          <div className="flex gap-1.5 shrink-0">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                          </div>
                          <div
                            className={`flex-grow mx-2 h-5 rounded-md px-2.5 flex items-center text-[10px] gap-1.5 ${
                              isDark
                                ? "bg-black/30 text-[#beafdc]/75 border border-white/[0.05]"
                                : "bg-white text-slate-500 border border-slate-200"
                            }`}
                          >
                            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                            <span className="truncate font-mono">
                              {project.slug}.imtiaz.dev
                            </span>
                          </div>
                          <FiExternalLink className="text-slate-400 w-3 h-3 shrink-0" />
                        </div>

                        <div className="relative flex-grow overflow-hidden bg-slate-950">
                          <img
                            src={project.image}
                            alt={project.title}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <span className="text-[10px] font-extrabold text-white tracking-[0.2em] uppercase bg-indigo-600/90 border border-indigo-400/40 px-3.5 py-2 rounded-xl shadow-lg">
                              Launch Details
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-5 flex flex-col justify-between flex-grow">
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            {project.category && (
                              <span className="text-[10px] font-extrabold tracking-[0.15em] uppercase text-indigo-500 dark:text-indigo-400">
                                {project.category}
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1.5 text-[9px] font-extrabold uppercase bg-indigo-500/15 text-indigo-500 dark:text-indigo-300 border border-indigo-500/30 px-2.5 py-0.5 rounded-full">
                              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" />
                              {TYPE_LABELS[project.type] || "Project"}
                            </span>
                          </div>

                          <h3 className="text-lg font-black leading-snug line-clamp-1 group-hover:text-indigo-400 transition-colors">
                            {project.title}
                          </h3>

                          <p
                            className={`text-xs font-medium leading-relaxed line-clamp-2 ${
                              isDark ? "text-[#beafdc]" : "text-slate-600"
                            }`}
                          >
                            {project.description}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-[#2d1e5a]/50 space-y-3">
                          {project.stack && project.stack.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {project.stack.slice(0, 4).map((tech, idx) => (
                                <span
                                  key={idx}
                                  className={`text-[9px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                                    isDark
                                      ? "bg-[#78699b]/15 text-[#beafdc] border-[#78699b]/25"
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
                              className="font-bold text-indigo-500 dark:text-indigo-400 hover:text-indigo-300 flex items-center gap-1 bg-transparent border-0 cursor-pointer"
                            >
                              <span>Workspace</span>
                              <span>&rarr;</span>
                            </button>

                            <div className="flex items-center gap-2">
                              {project.live && project.live !== "#" && (
                                <a
                                  href={project.live}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-extrabold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow hover:scale-[1.03] transition-transform"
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
                                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-extrabold border hover:scale-[1.03] transition-transform ${
                                    isDark
                                      ? "bg-[#0f0a28]/70 text-[#beafdc] border-[#2d1e5a]"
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
                    className={`h-full min-h-[360px] rounded-[24px] border backdrop-blur-md flex flex-col items-center justify-center gap-3 select-none ${
                      isDark
                        ? "bg-[#0e0828]/80 border-indigo-500/25 text-indigo-300/60"
                        : "bg-white/80 border-indigo-300 text-slate-400"
                    }`}
                  >
                    <FiMonitor className="w-10 h-10 opacity-50" />
                    <p className="text-xs font-extrabold uppercase tracking-[0.25em]">
                      Standby Channel
                    </p>
                    <p className="text-[11px] opacity-75">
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
