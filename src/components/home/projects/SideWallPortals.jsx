import { useNavigate } from "react-router-dom";
import { FiArrowRight, FiGrid, FiLayers } from "react-icons/fi";

export default function SideWallPortals({
  isDark,
  totalCount,
  isCardHovered,
  companyCount,
  internshipCount,
  personalCount,
}) {
  const navigate = useNavigate();

  const portalBase = `hidden xl:flex flex-col justify-between absolute top-8 bottom-28 w-[145px] 2xl:w-[205px] rounded-2xl p-4 border cursor-pointer select-none transition-all duration-500 z-20 group`;

  const idleStyle = isDark
    ? "opacity-35 hover:opacity-100 bg-[#0d0724]/40 border-indigo-500/20 text-indigo-200"
    : "opacity-45 hover:opacity-100 bg-white/40 border-indigo-400/30 text-slate-700";

  const activeGlowLeft = isDark
    ? "opacity-95 bg-[#0d0726]/80 border-cyan-400/60 shadow-[0_0_35px_rgba(34,211,238,0.22)] text-white"
    : "opacity-95 bg-white/85 border-cyan-500/60 shadow-[0_12px_35px_rgba(34,211,238,0.18)] text-slate-900";

  const activeGlowRight = isDark
    ? "opacity-95 bg-[#0d0726]/80 border-pink-400/60 shadow-[0_0_35px_rgba(236,72,153,0.22)] text-white"
    : "opacity-95 bg-white/85 border-pink-500/60 shadow-[0_12px_35px_rgba(236,72,153,0.18)] text-slate-900";

  return (
    <>
      {/* LEFT WALL PORTAL */}
      <div
        onClick={() => navigate("/projects")}
        style={{ transform: "perspective(900px) rotateY(16deg)" }}
        className={`${portalBase} left-3 2xl:left-8 origin-left ${
          isCardHovered ? activeGlowLeft : idleStyle
        } hover:border-cyan-400 hover:shadow-[0_0_40px_rgba(34,211,238,0.35)]`}
      >
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[10px] font-mono font-bold tracking-widest text-cyan-400">
            <span>WALL // L-01</span>
            <FiGrid className="w-3.5 h-3.5" />
          </div>
          <p className="text-2xl 2xl:text-3xl font-black tracking-tight">
            {totalCount}+
          </p>
          <p className="text-[11px] font-bold uppercase tracking-wider opacity-75">
            Total Systems
          </p>
        </div>

        <div className="space-y-1.5 text-[10px] font-mono opacity-80 border-y border-indigo-500/20 py-2.5">
          <div className="flex justify-between">
            <span>Company</span>
            <span className="font-bold text-cyan-400">{companyCount}</span>
          </div>
          <div className="flex justify-between">
            <span>Internship</span>
            <span className="font-bold text-indigo-400">{internshipCount}</span>
          </div>
          <div className="flex justify-between">
            <span>Personal</span>
            <span className="font-bold text-pink-400">{personalCount}</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs font-extrabold text-cyan-400">
          <span>All Projects</span>
          <FiArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
        </div>
      </div>

      {/* RIGHT WALL PORTAL */}
      <div
        onClick={() => navigate("/projects")}
        style={{ transform: "perspective(900px) rotateY(-16deg)" }}
        className={`${portalBase} right-3 2xl:right-8 origin-right ${
          isCardHovered ? activeGlowRight : idleStyle
        } hover:border-pink-400 hover:shadow-[0_0_40px_rgba(236,72,153,0.35)]`}
      >
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[10px] font-mono font-bold tracking-widest text-pink-400">
            <span>WALL // R-02</span>
            <FiLayers className="w-3.5 h-3.5" />
          </div>
          <p className="text-sm 2xl:text-base font-black uppercase tracking-wide leading-snug">
            Full Project Archive
          </p>
        </div>

        <p className="text-[11px] font-medium leading-relaxed opacity-80">
          Explore all web apps, mobile apps, enterprise, and personal builds in
          one place.
        </p>

        <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-gradient-to-r from-indigo-500/20 to-pink-500/20 border border-pink-400/30 text-xs font-extrabold text-pink-300">
          <span>Enter Vault</span>
          <FiArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
        </div>
      </div>
    </>
  );
}
