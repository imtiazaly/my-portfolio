import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import { useTheme } from "../../../context/ThemeContext";

// --- Room Geometry ---
function RoomShell({ isDark }) {
  return (
    <group>
      {/* Back Wall */}
      <mesh position={[0, 0, -4]} receiveShadow>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial
          color={isDark ? "#1a0f3d" : "#c8c0e8"}
          roughness={0.9}
        />
      </mesh>

      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]} receiveShadow>
        <planeGeometry args={[20, 12]} />
        <meshStandardMaterial
          color={isDark ? "#120a30" : "#d0c8e8"}
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 3.5, 0]}>
        <planeGeometry args={[20, 12]} />
        <meshStandardMaterial
          color={isDark ? "#0f0828" : "#dcd8f0"}
          roughness={1}
        />
      </mesh>

      {/* Left Wall */}
      <mesh rotation={[0, Math.PI / 2, 0]} position={[-6, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial
          color={isDark ? "#160d38" : "#ccc4e4"}
          roughness={0.8}
        />
      </mesh>

      {/* Right Wall */}
      <mesh rotation={[0, -Math.PI / 2, 0]} position={[6, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial
          color={isDark ? "#160d38" : "#ccc4e4"}
          roughness={0.8}
        />
      </mesh>
    </group>
  );
}

// --- Lighting ---
function RoomLighting({ isDark }) {
  return (
    <>
      <ambientLight intensity={isDark ? 1.5 : 1.2} />

      <pointLight
        position={[0, 3, -1]}
        intensity={isDark ? 15 : 5}
        color="#6366f1"
        distance={15}
        decay={2}
      />

      <pointLight
        position={[-4, 1, -2]}
        intensity={isDark ? 10 : 3}
        color="#a855f7"
        distance={12}
        decay={2}
      />

      <pointLight
        position={[4, 1, -2]}
        intensity={isDark ? 10 : 3}
        color="#ec4899"
        distance={12}
        decay={2}
      />
    </>
  );
}

// --- Main Export ---
export default function ProjectsRoom() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="w-full h-[600px] rounded-[32px] overflow-hidden border border-indigo-500/20">
      <Canvas
        shadows
        gl={{ alpha: false }}
        style={{ background: isDark ? "#080418" : "#e8e4f5" }}
      >
        <PerspectiveCamera makeDefault position={[0, 0.5, 5]} fov={65} />
        <RoomLighting isDark={isDark} />
        <RoomShell isDark={isDark} />
      </Canvas>
    </div>
  );
}
