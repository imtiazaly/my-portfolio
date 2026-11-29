import { Html } from "@react-three/drei";
import { useNavigate } from "react-router-dom";
import { FiArrowRight, FiLayers } from "react-icons/fi";

export default function ControlConsole({
  isDark,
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
    { id: "all", label: "All", emoji: "⭐", count: originCounts.all },
    {
      id: "company",
      label: "Company",
      emoji: "🏢",
      count: originCounts.company,
    },
    {
      id: "internship",
      label: "Internship",
      emoji: "🎓",
      count: originCounts.internship,
    },
    {
      id: "personal",
      label: "Personal",
      emoji: "🚀",
      count: originCounts.personal,
    },
  ];

  const platformTabs = [
    {
      id: "all",
      label: "All Platforms",
      emoji: "⚡",
      count: platformCounts.all,
    },
    { id: "web", label: "Web Apps", emoji: "🌐", count: platformCounts.web },
    {
      id: "mobile",
      label: "Mobile Apps",
      emoji: "📱",
      count: platformCounts.mobile,
    },
  ];

  const deskColor = isDark ? "#1a103d" : "#cbc3e8";
  const trimColor = isDark ? "#6366f1" : "#4f46e5";

   return (
    <group position={[0, -1.25, 0.9]}>
      {/* Console Pedestal Base (touches floor at y = -2.5) */}
      <mesh position={[0, -0.68, -0.15]} castShadow receiveShadow>
        <boxGeometry args={[2.0, 1.15, 0.65]} />
        <meshStandardMaterial
          color={deskColor}
          roughness={0.4}
          metalness={0.6}
        />
      </mesh>

      {/* Tilted Console Top Deck (tilted +0.52 rad toward camera) */}
      <group rotation={[0.52, 0, 0]} position={[0, 0, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[4.6, 0.12, 1.45]} />
          <meshStandardMaterial
            color={isDark ? "#120a2e" : "#dcd6f2"}
            roughness={0.25}
            metalness={0.7}
          />
        </mesh>

        {/* Neon Front Edge Trim */}
        <mesh position={[0, 0.04, 0.73]}>
          <boxGeometry args={[4.62, 0.04, 0.035]} />
          <meshBasicMaterial color={trimColor} />
        </mesh>

        {/* Interactive HTML Control Panel mounted on Deck */}
        <Html
          transform
          occlude={false}
          position={[0, 0.09, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={0.16}
        >
          <div
            className={`w-[1160px] px-7 py-5 rounded-3xl border backdrop-blur-xl select-none transition-colors ${
              isDark
                ? "bg-[#0d0726]/90 border-indigo-500/40 text-white shadow-[0_0_40px_rgba(99,102,241,0.25)]"
                : "bg-white/90 border-indigo-400/50 text-slate-900 shadow-[0_10px_35px_rgba(79,70,229,0.18)]"
            }`}
          >
            {/* Top Row: Origin Filters + Explore All CTA */}
            <div className="flex items-center justify-between gap-4 pb-3.5 border-b border-indigo-500/20">
              <div className="flex items-center gap-2.5">
                {originTabs.map((tab) => {
                  const active = originFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setOriginFilter(tab.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-extrabold tracking-wide transition-all cursor-pointer border ${
                        active
                          ? "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white border-transparent shadow-[0_0_18px_rgba(168,85,247,0.45)] scale-[1.03]"
                          : isDark
                            ? "bg-[#1a1040]/80 text-indigo-200/80 border-indigo-500/25 hover:border-indigo-400/60 hover:text-white"
                            : "bg-slate-100 text-slate-700 border-slate-300 hover:border-indigo-400"
                      }`}
                    >
                      <span>{tab.emoji}</span>
                      <span>{tab.label}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-black ${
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
                className="group flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-black uppercase tracking-wider bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-[0_0_20px_rgba(34,211,238,0.35)] hover:scale-[1.04] active:scale-[0.97] transition-all cursor-pointer border-0"
              >
                <FiLayers className="w-4 h-4" />
                <span>Explore All {totalCount}+</span>
                <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Bottom Row: Platform Filters */}
            <div className="flex items-center justify-between pt-3">
              <span
                className={`text-xs font-extrabold uppercase tracking-[0.2em] ${
                  isDark ? "text-cyan-300/80" : "text-indigo-600"
                }`}
              >
                Platform Filter
              </span>

              <div className="flex items-center gap-2.5">
                {platformTabs.map((tab) => {
                  const active = platformFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setPlatformFilter(tab.id)}
                      className={`flex items-center gap-2 px-4 py-1.5 rounded-xl text-xs font-extrabold tracking-wide transition-all cursor-pointer border ${
                        active
                          ? "bg-cyan-500/20 text-cyan-300 border-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.35)]"
                          : isDark
                            ? "bg-[#150c36]/80 text-slate-300 border-indigo-500/20 hover:border-cyan-400/50"
                            : "bg-slate-100 text-slate-700 border-slate-300 hover:border-indigo-400"
                      }`}
                    >
                      <span>{tab.emoji}</span>
                      <span>{tab.label}</span>
                      <span className="opacity-75 font-black">
                        ({tab.count})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Html>
      </group>
    </group>
  );
}
