import { useState, useMemo, useEffect } from "react";
import ProjectScreens from "./ProjectScreens";
import SideWallPortals from "./SideWallPortals";
import projectsData from "../../../data/projects";
import ControlConsole from "./ControlConsole";
import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera, MeshReflectorMaterial } from "@react-three/drei";
import { useTheme } from "../../../context/ThemeContext";

const PILLAR_Z_POSITIONS = [0.6, 3.2];

// --- Room Geometry & Architecture ---
function RoomShell({ isDark }) {
  const wallColor = isDark ? "#28195e" : "#d8d2ee";
  const sideWallColor = isDark ? "#211450" : "#cfc8e8";
  const pillarColor = isDark ? "#342278" : "#beb5df";
  const neonIndigo = isDark ? "#6366f1" : "#4f46e5";
  const neonPink = isDark ? "#ec4899" : "#db2777";
  const neonCyan = isDark ? "#22d3ee" : "#0891b2";

  return (
    <group>
      {/* Back Wall */}
      <mesh position={[0, 0.5, -2.4]} receiveShadow>
        <planeGeometry args={[16, 8]} />
        <meshStandardMaterial
          color={wallColor}
          roughness={0.85}
          metalness={0.15}
        />
      </mesh>

      {/* Left Wall */}
      <mesh
        rotation={[0, Math.PI / 2, 0]}
        position={[-6.5, 0.5, 0]}
        receiveShadow
      >
        <planeGeometry args={[14, 8]} />
        <meshStandardMaterial
          color={sideWallColor}
          roughness={0.85}
          metalness={0.15}
        />
      </mesh>

      {/* Right Wall */}
      <mesh
        rotation={[0, -Math.PI / 2, 0]}
        position={[6.5, 0.5, 0]}
        receiveShadow
      >
        <planeGeometry args={[14, 8]} />
        <meshStandardMaterial
          color={sideWallColor}
          roughness={0.85}
          metalness={0.15}
        />
      </mesh>

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 3.6, 0]}>
        <planeGeometry args={[16, 14]} />
        <meshStandardMaterial
          color={isDark ? "#1a0f42" : "#e5e0f5"}
          roughness={0.95}
        />
      </mesh>

      {/* Reflective Glossy Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -2.5, 0]}
        receiveShadow
      >
        <planeGeometry args={[16, 14]} />
        <MeshReflectorMaterial
          blur={[300, 80]}
          resolution={512}
          mixBlur={0.9}
          mixStrength={isDark ? 35 : 15}
          roughness={0.35}
          depthScale={1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color={isDark ? "#09041c" : "#c7bfe3"}
          metalness={0.65}
          mirror={isDark ? 0.5 : 0.25}
        />
      </mesh>

      {/* Subtle Floor Tech Grid */}
      <gridHelper
        args={[
          14,
          24,
          isDark ? "#4f46e5" : "#818cf8",
          isDark ? "#23174d" : "#b8b0d8",
        ]}
        position={[0, -2.49, 0]}
      />

      {/* Side Structural Pillars + Vertical Neon Strips */}
      {PILLAR_Z_POSITIONS.map((z, idx) => (
        <group key={idx}>
          {/* Left Pillar */}
          <mesh position={[-6.25, 0.5, z]} castShadow receiveShadow>
            <boxGeometry args={[0.5, 6.2, 0.45]} />
            <meshStandardMaterial
              color={pillarColor}
              roughness={0.5}
              metalness={0.4}
            />
          </mesh>
          <mesh position={[-5.99, 0.5, z]}>
            <boxGeometry args={[0.04, 5.6, 0.06]} />
            <meshBasicMaterial color={idx % 2 === 0 ? neonIndigo : neonCyan} />
          </mesh>

          {/* Right Pillar */}
          <mesh position={[6.25, 0.5, z]} castShadow receiveShadow>
            <boxGeometry args={[0.5, 6.2, 0.45]} />
            <meshStandardMaterial
              color={pillarColor}
              roughness={0.5}
              metalness={0.4}
            />
          </mesh>
          <mesh position={[5.99, 0.5, z]}>
            <boxGeometry args={[0.04, 5.6, 0.06]} />
            <meshBasicMaterial color={idx % 2 === 0 ? neonPink : neonCyan} />
          </mesh>
        </group>
      ))}

      {/* Back Wall Baseboard & Top Neon Cove Strips */}
      <mesh position={[0, -2.42, -2.35]}>
        <boxGeometry args={[12.8, 0.06, 0.06]} />
        <meshBasicMaterial color={neonIndigo} />
      </mesh>
      <mesh position={[0, 3.45, -2.35]}>
        <boxGeometry args={[12.8, 0.06, 0.06]} />
        <meshBasicMaterial color={neonPink} />
      </mesh>

      {/* Side Wall Floor Neon Rails */}
      <mesh position={[-6.42, -2.44, 0]}>
        <boxGeometry args={[0.06, 0.06, 11]} />
        <meshBasicMaterial color={neonCyan} />
      </mesh>
      <mesh position={[6.42, -2.44, 0]}>
        <boxGeometry args={[0.06, 0.06, 11]} />
        <meshBasicMaterial color={neonPink} />
      </mesh>

      {/* Ceiling Central Light Fixture */}
      <group position={[0, 3.52, -1]}>
        <mesh>
          <boxGeometry args={[5.5, 0.08, 1.2]} />
          <meshStandardMaterial
            color={pillarColor}
            roughness={0.4}
            metalness={0.6}
          />
        </mesh>
        <mesh position={[0, -0.05, 0]}>
          <planeGeometry args={[5.1, 0.9]} />
          <meshBasicMaterial color={isDark ? "#818cf8" : "#ffffff"} />
        </mesh>
      </group>
    </group>
  );
}

// --- Lighting ---
function RoomLighting({ isDark, accentColor }) {
  return (
    <>
      <ambientLight intensity={isDark ? 1.8 : 1.3} />
      <hemisphereLight
        args={[
          isDark ? "#818cf8" : "#ffffff",
          isDark ? "#1e1045" : "#c8c0e8",
          isDark ? 1.4 : 0.4,
        ]}
      />

      {/* Main Ceiling Downlight */}
      <pointLight
        position={[0, 3.1, -1]}
        intensity={isDark ? 45 : 6}
        color={accentColor}
        distance={20}
        decay={1.5}
      />

      {/* Left Purple Accent */}
      <pointLight
        position={[-4.5, 1.2, -1.5]}
        intensity={isDark ? 30 : 4}
        color="#a855f7"
        distance={16}
        decay={1.5}
      />

      {/* Right Pink Accent */}
      <pointLight
        position={[4.5, 1.2, -1.5]}
        intensity={isDark ? 30 : 4}
        color="#ec4899"
        distance={16}
        decay={1.5}
      />

      {/* Front Fill Light */}
      <pointLight
        position={[0, 0.5, 4]}
        intensity={isDark ? 20 : 3}
        color="#22d3ee"
        distance={16}
        decay={1.5}
      />
    </>
  );
}

// --- Main Export ---
export default function ProjectsRoom() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const bgColor = isDark ? "#070316" : "#e8e4f5";

  const [originFilter, setOriginFilter] = useState("all");
  const [platformFilter, setPlatformFilter] = useState("all");

  const [isPaused, setIsPaused] = useState(false);

  const [hoveredSlot, setHoveredSlot] = useState(null);
  const activeLightColor =
    hoveredSlot === 0 ? "#22d3ee" : hoveredSlot === 2 ? "#ec4899" : "#6366f1";

  // Auto-cycle: all valid platforms of current origin -> then next valid origin
  useEffect(() => {
    if (isPaused) return;

    const timer = setTimeout(() => {
      const validPlatforms = ["all", "web", "mobile"].filter((plat) =>
        projectsData.some(
          (p) => matchOrigin(p, originFilter) && matchPlatform(p, plat),
        ),
      );

      const currentPlatIdx = validPlatforms.indexOf(platformFilter);

      if (currentPlatIdx !== -1 && currentPlatIdx < validPlatforms.length - 1) {
        // Move to next platform within same origin
        setPlatformFilter(validPlatforms[currentPlatIdx + 1]);
      } else {
        // Move to next valid origin and reset platform to first valid ("all")
        const validOrigins = [
          "all",
          "company",
          "internship",
          "personal",
        ].filter((orig) => projectsData.some((p) => matchOrigin(p, orig)));
        const currentOrigIdx = validOrigins.indexOf(originFilter);
        const nextOrigin =
          validOrigins[(currentOrigIdx + 1) % validOrigins.length];

        setOriginFilter(nextOrigin);
        setPlatformFilter("all");
      }
    }, 4000);

    return () => clearTimeout(timer);
  }, [isPaused, originFilter, platformFilter]);

  // Helper to match origin
  const matchOrigin = (p, origin) => {
    if (origin === "all") return true;
    if (origin === "company") return p.type === "company";
    if (origin === "internship") return p.type === "internship";
    return p.type === "web" || p.type === "mobile"; // personal
  };

  // Helper to match platform
  const matchPlatform = (p, platform) => {
    const isMobile = p.type === "mobile" || p.category === "Mobile App";
    if (platform === "all") return true;
    if (platform === "mobile") return isMobile;
    return !isMobile; // web / desktop / backend
  };

  // Origin counts (filtered by active platform)
  const originCounts = useMemo(() => {
    const base = projectsData.filter((p) => matchPlatform(p, platformFilter));
    return {
      all: base.length,
      company: base.filter((p) => matchOrigin(p, "company")).length,
      internship: base.filter((p) => matchOrigin(p, "internship")).length,
      personal: base.filter((p) => matchOrigin(p, "personal")).length,
    };
  }, [platformFilter]);

  // Platform counts (filtered by active origin)
  const platformCounts = useMemo(() => {
    const base = projectsData.filter((p) => matchOrigin(p, originFilter));
    return {
      all: base.length,
      web: base.filter((p) => matchPlatform(p, "web")).length,
      mobile: base.filter((p) => matchPlatform(p, "mobile")).length,
    };
  }, [originFilter]);

  // Final top 3 projects for Phase 3 screens
  const featuredProjects = useMemo(() => {
    return projectsData
      .filter(
        (p) => matchOrigin(p, originFilter) && matchPlatform(p, platformFilter),
      )
      .slice(0, 3);
  }, [originFilter, platformFilter]);

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full min-h-[670px] lg:h-[calc(100vh-190px)] lg:max-h-[660px] overflow-hidden border-y border-indigo-500/20 flex flex-col justify-center py-5"
    >
      <div className="absolute inset-0 z-0">
        <Canvas
          shadows
          dpr={[1, 1.5]}
          gl={{ alpha: false }}
          style={{ background: bgColor }}
        >
          <fog attach="fog" args={[bgColor, 11, 22]} />
          <PerspectiveCamera makeDefault position={[0, 0.2, 5.2]} fov={60} />
          <RoomLighting isDark={isDark} accentColor={activeLightColor} />
          <RoomShell isDark={isDark} />
        </Canvas>
      </div>

      <SideWallPortals
        isDark={isDark}
        totalCount={projectsData.length}
        isCardHovered={hoveredSlot !== null}
        companyCount={projectsData.filter((p) => p.type === "company").length}
        internshipCount={
          projectsData.filter((p) => p.type === "internship").length
        }
        personalCount={
          projectsData.filter((p) => p.type === "web" || p.type === "mobile")
            .length
        }
      />

      {/* Crisp Interactive Screens & Console Inside the Room */}
      <div className="relative z-10 w-full flex flex-col items-center">
        <ProjectScreens
          projects={featuredProjects}
          isDark={isDark}
          filterKey={`${originFilter}-${platformFilter}`}
          onHoverSlot={setHoveredSlot}
        />
        <ControlConsole
          isDark={isDark}
          originFilter={originFilter}
          setOriginFilter={setOriginFilter}
          platformFilter={platformFilter}
          setPlatformFilter={setPlatformFilter}
          originCounts={originCounts}
          platformCounts={platformCounts}
          totalCount={projectsData.length}
        />
      </div>
    </div>
  );
}
