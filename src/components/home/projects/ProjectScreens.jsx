import { Html } from "@react-three/drei";
import { useNavigate } from "react-router-dom";
import { FiExternalLink, FiGithub, FiMonitor } from "react-icons/fi";

const SCREEN_SLOTS = [
  { position: [-3.35, 1.0, -1.65], rotation: [0, 0.28, 0], accent: "#22d3ee" },
  { position: [0, 1.15, -2.15], rotation: [0, 0, 0], accent: "#6366f1" },
  { position: [3.35, 1.0, -1.65], rotation: [0, -0.28, 0], accent: "#ec4899" },
];

const TYPE_LABELS = {
  company: "Company Work",
  internship: "Internship",
  web: "Personal Web",
  mobile: "Mobile App",
};

function MonitorSlot({ project, slot, isDark, onCardClick, onNavigate }) {
  const frameColor = isDark ? "#150c36" : "#c7bfe3";

  return (
    <group position={slot.position} rotation={slot.rotation}>
      {/* Monitor Chassis */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.85, 2.55, 0.08]} />
        <meshStandardMaterial
          color={frameColor}
          roughness={0.35}
          metalness={0.7}
        />
      </mesh>

      {/* Top & Bottom Neon Bezel Strips */}
      <mesh position={[0, 1.29, 0.03]}>
        <boxGeometry args={[2.86, 0.03, 0.03]} />
        <meshBasicMaterial color={slot.accent} />
      </mesh>
      <mesh position={[0, -1.29, 0.03]}>
        <boxGeometry args={[2.86, 0.03, 0.03]} />
        <meshBasicMaterial color={slot.accent} />
      </mesh>

      {/* Floor Mounting Pylon */}
      <mesh position={[0, -2.35, -0.06]} castShadow>
        <boxGeometry args={[0.16, 2.2, 0.14]} />
        <meshStandardMaterial
          color={frameColor}
          roughness={0.4}
          metalness={0.6}
        />
      </mesh>

      {/* Screen Content */}
      <Html transform occlude={false} position={[0, 0, 0.06]} scale={0.22}>
        {project ? (
          <div
            onClick={(e) => onCardClick(project.slug, e)}
            className="group relative w-[400px] h-[475px] rounded-[24px] p-[2px] cursor-pointer select-none transition-transform duration-300 hover:scale-[1.02]"
          >
            {/* Moving Neon Border (Same pattern as About/Hero) */}
            <div className="glow-card-border rounded-[24px]" />

            <div
              className={`relative z-10 w-full h-full rounded-[23px] overflow-hidden flex flex-col border ${
                isDark
                  ? "bg-[#160f38] border-[#2d1e5a] text-white"
                  : "bg-white border-slate-200 text-slate-900"
              }`}
            >
              {/* Mock Browser Frame */}
              <div className="relative overflow-hidden bg-slate-950 flex flex-col shrink-0 border-b border-slate-200 dark:border-[#2d1e5a] w-full h-[185px]">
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
                        ? "bg-black/30 text-[#beafdc]/70 border border-white/[0.05]"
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
                    <span className="text-[10px] font-extrabold text-white tracking-[0.2em] uppercase bg-indigo-600/90 border border-indigo-400/40 px-3.5 py-1.5 rounded-xl shadow-lg">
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

                <div className="pt-3 border-t border-slate-200/60 dark:border-[#2d1e5a]/50 space-y-3">
                  {project.stack && project.stack.length > 0 && (
                    <div className="flex flex-wrap gap-1">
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
                      onClick={() => onNavigate(project.slug)}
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
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-extrabold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow"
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
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-extrabold border ${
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
          /* Standby Screen when fewer than 3 projects match */
          <div
            className={`w-[400px] h-[475px] rounded-[24px] border flex flex-col items-center justify-center gap-3 select-none ${
              isDark
                ? "bg-[#0d0726]/90 border-indigo-500/25 text-indigo-300/60"
                : "bg-white/85 border-indigo-300 text-slate-400"
            }`}
          >
            <FiMonitor className="w-10 h-10 opacity-50" />
            <p className="text-xs font-extrabold uppercase tracking-[0.25em]">
              Standby Channel
            </p>
            <p className="text-[11px] opacity-70">
              Switch filter on console below
            </p>
          </div>
        )}
      </Html>
    </group>
  );
}

export default function ProjectScreens({ projects, isDark }) {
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

  const handleNavigate = (slug) => {
    navigate(`/projects/${slug}`, { state: { from: "home" } });
  };

  return (
    <group>
      {SCREEN_SLOTS.map((slot, index) => (
        <MonitorSlot
          key={index}
          project={projects[index] || null}
          slot={slot}
          isDark={isDark}
          onCardClick={handleCardClick}
          onNavigate={handleNavigate}
        />
      ))}
    </group>
  );
}
