import { Canvas } from "@react-three/fiber";
import { Environment, PerspectiveCamera } from "@react-three/drei";

// --- Room Geometry ---
function RoomShell() {
  const wallMat = {
    color: "#0a0520",
    roughness: 0.8,
    metalness: 0.1,
  };

  return (
    <group>
      {/* Back Wall */}
      <mesh position={[0, 0, -4]} receiveShadow>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#0d0628" roughness={0.9} />
      </mesh>

      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]} receiveShadow>
        <planeGeometry args={[20, 12]} />
        <meshStandardMaterial
          color="#08041a"
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 3.5, 0]}>
        <planeGeometry args={[20, 12]} />
        <meshStandardMaterial color="#06031a" roughness={1} />
      </mesh>

      {/* Left Wall */}
      <mesh rotation={[0, Math.PI / 2, 0]} position={[-6, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial {...wallMat} />
      </mesh>

      {/* Right Wall */}
      <mesh rotation={[0, -Math.PI / 2, 0]} position={[6, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial {...wallMat} />
      </mesh>
    </group>
  );
}

// --- Lighting ---
function RoomLighting() {
  return (
    <>
      {/* Ambient base light */}
      <ambientLight intensity={0.15} />

      {/* Ceiling center glow — purple/indigo */}
      <pointLight
        position={[0, 3, -1]}
        intensity={8}
        color="#6366f1"
        distance={10}
        decay={2}
      />

      {/* Left accent */}
      <pointLight
        position={[-4, 1, -2]}
        intensity={4}
        color="#a855f7"
        distance={8}
        decay={2}
      />

      {/* Right accent */}
      <pointLight
        position={[4, 1, -2]}
        intensity={4}
        color="#ec4899"
        distance={8}
        decay={2}
      />
    </>
  );
}

// --- Main Export ---
export default function ProjectsRoom() {
  return (
    <div className="w-full h-[600px] rounded-[32px] overflow-hidden border border-indigo-500/20">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 0.5, 5]} fov={65} />
        <RoomLighting />
        <RoomShell />
      </Canvas>
    </div>
  );
}