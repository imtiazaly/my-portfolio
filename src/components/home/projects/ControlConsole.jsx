import { useNavigate } from "react-router-dom";
import {
  FiArrowRight,
  FiLayers,
  FiStar,
  FiBriefcase,
  FiAward,
  FiCode,
  FiZap,
  FiGlobe,
  FiSmartphone,
  FiSun,
  FiMoon,
} from "react-icons/fi";

export default function ControlConsole({
  isDark,
  onToggleRoomTheme,
  originFilter,
  setOriginFilter,
  platformFilter,
  setPlatformFilter,
  originCounts,
  platformCounts,
  totalCount,
}) {
  const navigate = useNavigate();

  const originTabs = [
    { id: "all", label: "All", Icon: FiStar, count: originCounts.all },
    {
      id: "company",
      label: "Company",
      Icon: FiBriefcase,
      count: originCounts.company,
    },
    {
      id: "internship",
      label: "Internship",
      Icon: FiAward,
      count: originCounts.internship,
    },
    {
      id: "personal",
      label: "Personal",
      Icon: FiCode,
      count: originCounts.personal,
    },
  ];

  const platformTabs = [
    {
      id: "all",
      label: "All Platforms",
      Icon: FiZap,
      count: platformCounts.all,
    },
    { id: "web", label: "Web Apps", Icon: FiGlobe, count: platformCounts.web },
    {
      id: "mobile",
      label: "Mobile Apps",
      Icon: FiSmartphone,
      count: platformCounts.mobile,
    },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 md:px-6 mt-3">
      <div
        className={`relative rounded-[24px] p-4 md:p-5 border backdrop-blur-xl select-none transition-colors ${
          isDark
            ? "bg-[#0d0726]/85 border-indigo-500/40 text-white shadow-[0_15px_50px_rgba(99,102,241,0.25)]"
            : "bg-white/90 border-indigo-300/70 text-slate-900 shadow-[0_15px_40px_rgba(79,70,229,0.15)]"
        }`}
      >
        {/* Top Glow Accent Line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

        {/* Row 1: Origin Filters + Explore All */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-indigo-500/20">
          <div className="flex flex-wrap items-center gap-2">
            {originTabs
              .filter((tab) => tab.count > 0)
              .map((tab) => {
                const active = originFilter === tab.id;
                const Icon = tab.Icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setOriginFilter(tab.id)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs md:text-sm font-extrabold tracking-wide transition-all cursor-pointer border ${
                      active
                        ? "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white border-transparent shadow-[0_0_20px_rgba(168,85,247,0.45)] scale-[1.03]"
                        : isDark
                          ? "bg-[#1a1040]/85 text-indigo-200/85 border-indigo-500/25 hover:border-indigo-400/60 hover:text-white"
                          : "bg-slate-100 text-slate-700 border-slate-300 hover:border-indigo-400"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{tab.label}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-black ${
                        active
                          ? "bg-white/20 text-white"
                          : isDark
                            ? "bg-indigo-500/20 text-indigo-300"
                            : "bg-indigo-100 text-indigo-700"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
          </div>

          <button
            onClick={() => navigate("/projects")}
            className="group flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs md:text-sm font-black uppercase tracking-wider bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-[0_0_22px_rgba(34,211,238,0.35)] hover:scale-[1.04] active:scale-[0.97] transition-all cursor-pointer border-0"
          >
            <FiLayers className="w-4 h-4" />
            <span>Explore All {totalCount}+</span>
            <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Row 2: Platform Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
          <div className="flex items-center gap-3">
            <span
              className={`text-[11px] font-extrabold uppercase tracking-[0.22em] ${
                isDark ? "text-cyan-300/80" : "text-indigo-600"
              }`}
            >
              Platform Matrix
            </span>

            <button
              onClick={onToggleRoomTheme}
              title="Toggle Control Room Lighting"
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] font-extrabold tracking-wide border transition-all cursor-pointer ${
                isDark
                  ? "bg-[#1a1040] text-amber-300 border-amber-400/35 hover:border-amber-400 hover:shadow-[0_0_12px_rgba(251,191,36,0.25)]"
                  : "bg-indigo-50 text-indigo-700 border-indigo-300 hover:bg-indigo-100"
              }`}
            >
              {isDark ? (
                <>
                  <FiSun className="w-3.5 h-3.5" />
                  <span>Lights: On</span>
                </>
              ) : (
                <>
                  <FiMoon className="w-3.5 h-3.5" />
                  <span>Lights: Dim</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {platformTabs
              .filter((tab) => tab.count > 0)
              .map((tab) => {
                const active = platformFilter === tab.id;
                const Icon = tab.Icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setPlatformFilter(tab.id)}
                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-extrabold tracking-wide transition-all cursor-pointer border ${
                      active
                        ? isDark
                          ? "bg-cyan-500/20 text-cyan-300 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.35)]"
                          : "bg-indigo-600 text-white border-indigo-600 shadow-md"
                        : isDark
                          ? "bg-[#150c36]/85 text-slate-300 border-indigo-500/20 hover:border-cyan-400/50"
                          : "bg-slate-100 text-slate-700 border-slate-300 hover:border-indigo-400"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{tab.label}</span>
                    <span className="opacity-80 font-black">({tab.count})</span>
                  </button>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
}
