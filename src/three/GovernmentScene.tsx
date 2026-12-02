import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { CedarEmblem3D, Character, Flag3D, paletteFor } from "./characters";

const TIERS = [
  { radius: 3.7, count: 8, tier: 0 },
  { radius: 4.8, count: 10, tier: 0.16 },
  { radius: 5.9, count: 12, tier: 0.32 },
  { radius: 7.0, count: 14, tier: 0.48 },
];

const COMPACT_TIERS = [
  { radius: 3.9, count: 7, tier: 0 },
  { radius: 5.3, count: 9, tier: 0.18 },
  { radius: 6.7, count: 11, tier: 0.36 },
];

const SUITS = ["#1c2a35", "#252a31", "#1f2f2b", "#2a2530", "#20303a", "#2d2b25", "#1d3330"];

function Seat({
  x,
  z,
  yaw,
  tier,
  seed,
  gesture,
  motion,
}: {
  x: number;
  z: number;
  yaw: number;
  tier: number;
  seed: number;
  gesture: "vote" | "none";
  motion: boolean;
}) {
  const palette = paletteFor(seed);
  const suit = SUITS[seed % SUITS.length];
  return (
    <group position={[x, tier, z]} rotation={[0, yaw, 0]}>
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.74, 0.12, 0.6]} />
        <meshStandardMaterial color="#607c5a" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.69, -0.31]} castShadow>
        <boxGeometry args={[0.74, 0.46, 0.08]} />
        <meshStandardMaterial color="#829071" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.52, 0.6]} castShadow>
        <boxGeometry args={[0.82, 0.05, 0.34]} />
        <meshStandardMaterial color="#4a3d29" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.4, 0.6]}>
        <boxGeometry args={[0.82, 0.22, 0.05]} />
        <meshStandardMaterial color="#332b1d" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.56, 0.66]}>
        <boxGeometry args={[0.32, 0.16, 0.02]} />
        <meshStandardMaterial color="#0b1a17" emissive="#8fca9a" emissiveIntensity={0.35} roughness={0.3} />
      </mesh>
      <mesh position={[0.3, 0.56, 0.66]}>
        <sphereGeometry args={[0.035, 8, 6]} />
        <meshStandardMaterial color="#f0d08a" emissive="#f0d08a" emissiveIntensity={0.8} />
      </mesh>
      <Character
        position={[0, 0.38, 0]}
        pose="sit"
        gesture={gesture}
        phase={seed * 0.9}
        skin={palette.skin}
        hair={palette.hair}
        outfit={suit}
        accent={palette.accent}
        pants="#141b18"
        suit
        simple={seed % 2 === 0}
        longHair={seed % 6 === 0}
        headscarf={seed % 7 === 0}
        glasses={seed % 9 === 0}
        motion={motion}
      />
    </group>
  );
}

function TieredFloor({ tiers }: { tiers: typeof TIERS }) {
  return (
    <group>
      {tiers.map((row, i) => (
        <group key={i}>
          <mesh position={[0, row.tier + 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <ringGeometry args={[row.radius - 0.68, row.radius + 0.68, 64]} />
            <meshStandardMaterial color={i % 2 ? "#71896a" : "#829574"} roughness={0.86} />
          </mesh>
          <mesh position={[0, row.tier - 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[row.radius + 0.66, row.radius + 0.72, 64]} />
            <meshStandardMaterial color="#c9ae72" emissive="#c9ae72" emissiveIntensity={0.18} roughness={0.6} metalness={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Podium({ motion }: { motion: boolean }) {
  const palette = paletteFor(41);
  return (
    <group position={[2.7, 0, -1.3]} rotation={[0, 0.5, 0]}>
      <mesh position={[0, 0.1, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.35, 1.5, 0.2, 28]} />
        <meshStandardMaterial color="#2a3a30" roughness={0.8} />
      </mesh>
      <RoundedBox args={[1.75, 0.95, 0.8]} radius={0.07} smoothness={3} position={[0, 0.66, 0.16]} castShadow>
        <meshStandardMaterial color="#4a3a26" roughness={0.7} metalness={0.1} />
      </RoundedBox>
      <mesh position={[0, 1.15, 0.16]} rotation={[-0.18, 0, 0]} castShadow>
        <boxGeometry args={[1.55, 0.06, 0.66]} />
        <meshStandardMaterial color="#5b482f" roughness={0.65} />
      </mesh>
      <mesh position={[0.4, 0.92, 0.52]}>
        <boxGeometry args={[0.42, 0.26, 0.03]} />
        <meshStandardMaterial color="#0b1b17" emissive="#f0d08a" emissiveIntensity={0.5} roughness={0.3} />
      </mesh>
      <mesh position={[0.34, 1.33, 0.2]}>
        <cylinderGeometry args={[0.014, 0.014, 0.3, 6]} />
        <meshStandardMaterial color="#9aa99a" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0.34, 1.5, 0.2]}>
        <sphereGeometry args={[0.05, 10, 8]} />
        <meshStandardMaterial color="#d8ddd0" metalness={0.5} roughness={0.35} />
      </mesh>
      <Character
        position={[0, 0.2, -0.5]}
        rotationY={0.12}
        pose="stand"
        gesture="point"
        phase={2.2}
        skin={palette.skin}
        hair="#5d4632"
        outfit="#1e2c36"
        accent="#d9b45f"
        pants="#161d1a"
        suit
        glasses
        motion={motion}
      />
    </group>
  );
}

function Wall({ accent }: { accent: string }) {
  return (
    <group>
      <mesh position={[0, 6, 10.8]} receiveShadow>
        <boxGeometry args={[34, 12, 0.5]} />
        <meshStandardMaterial color="#c5c1a8" roughness={0.92} />
      </mesh>
      <mesh position={[0, 6, 10.52]}>
        <boxGeometry args={[33, 11, 0.06]} />
        <meshStandardMaterial color="#ddd4bb" roughness={0.88} />
      </mesh>
      {[-13, -9, -5.5, 5.5, 9, 13].map((x) => (
        <mesh key={x} position={[x, 5.6, 10.45]}>
          <boxGeometry args={[0.1, 9.2, 0.06]} />
          <meshStandardMaterial color="#9a8352" emissive="#9a8352" emissiveIntensity={0.18} metalness={0.5} roughness={0.5} />
        </mesh>
      ))}
      {[2.2, 6.4, 9.3].map((y) => (
        <mesh key={y} position={[0, y, 10.46]}>
          <boxGeometry args={[29, 0.08, 0.06]} />
          <meshStandardMaterial color="#8a7548" emissive="#8a7548" emissiveIntensity={0.14} metalness={0.4} roughness={0.55} />
        </mesh>
      ))}

      {[-10.6, -7.2, -3.6, 3.6, 7.2, 10.6].map((x) => (
        <group key={x} position={[x, 0, 9.7]}>
          <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.05, 0.5, 1.05]} />
            <meshStandardMaterial color="#3b4a3c" roughness={0.8} />
          </mesh>
          <mesh position={[0, 3.6, 0]} castShadow>
            <cylinderGeometry args={[0.34, 0.4, 6.6, 16]} />
            <meshStandardMaterial color="#65705c" roughness={0.7} metalness={0.15} />
          </mesh>
          <mesh position={[0, 7.05, 0]} castShadow>
            <boxGeometry args={[1.1, 0.35, 1.1]} />
            <meshStandardMaterial color="#8a7c56" roughness={0.6} metalness={0.25} />
          </mesh>
          <mesh position={[0, 7.32, 0]} castShadow>
            <boxGeometry args={[0.8, 0.2, 0.8]} />
            <meshStandardMaterial color="#a08f5f" roughness={0.6} metalness={0.3} />
          </mesh>
        </group>
      ))}

      <mesh position={[0, 6.2, 10.2]}>
        <torusGeometry args={[3.25, 0.09, 8, 56]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.55} metalness={0.5} roughness={0.4} />
      </mesh>
      <CedarEmblem3D position={[0, 6.2, 10.15]} scale={2.15} color="#cfe6b8" />
      <pointLight position={[0, 6, 8.4]} intensity={16} distance={16} color="#f3d79a" />
    </group>
  );
}

function Gallery({ motion, compact }: { motion: boolean; compact: boolean }) {
  const count = compact ? 6 : 10;
  return (
    <group>
      <mesh position={[0, 3.35, 8.35]} receiveShadow castShadow>
        <boxGeometry args={[19, 0.28, 1.5]} />
        <meshStandardMaterial color="#a7aa8c" roughness={0.85} />
      </mesh>
      <mesh position={[0, 3.78, 7.66]}>
        <boxGeometry args={[19, 0.06, 0.08]} />
        <meshStandardMaterial color="#9a8352" metalness={0.5} roughness={0.45} />
      </mesh>
      {[-8.5, -4.6, 0, 4.6, 8.5].map((x) => (
        <mesh key={x} position={[x, 3.66, 7.66]}>
          <boxGeometry args={[0.06, 0.6, 0.06]} />
          <meshStandardMaterial color="#8a7548" metalness={0.5} roughness={0.45} />
        </mesh>
      ))}
      {Array.from({ length: count }).map((_, i) => {
        const p = paletteFor(60 + i * 5);
        const x = -7.8 + (i * 15.6) / Math.max(1, count - 1);
        return (
          <Character
            key={i}
            position={[x, 3.55, 8.35]}
            rotationY={Math.PI}
            scale={0.68}
            pose="stand"
            phase={i * 1.4}
            skin={p.skin}
            hair={p.hair}
            outfit={p.outfit}
            accent={p.accent}
            pants={p.hair}
            simple
            headscarf={i % 4 === 0}
            longHair={i % 5 === 0}
            motion={motion}
          />
        );
      })}
    </group>
  );
}

function GovernmentCamera({ view, motion }: { view: number; motion: boolean }) {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 1.8, 3.6));
  const desiredPos = useRef(new THREE.Vector3(0, 7, -12));
  const desiredTarget = useRef(new THREE.Vector3(0, 1.8, 3.6));

  useFrame((state, delta) => {
    const shots = [
      { pos: [0, 7, -12] as [number, number, number], look: [0, 1.8, 3.6] as [number, number, number] },
      { pos: [8.4, 5.4, -6.6] as [number, number, number], look: [4.2, 1.6, 2.8] as [number, number, number] },
      { pos: [3.4, 4.4, -3.9] as [number, number, number], look: [2.4, 1.7, -0.7] as [number, number, number] },
      { pos: [-5.8, 6, -6.8] as [number, number, number], look: [-3.2, 4.2, 8.6] as [number, number, number] },
    ];
    const shot = shots[Math.max(0, Math.min(3, view))];
    const drift = motion ? Math.sin(state.clock.elapsedTime * 0.12) * 0.5 : 0;
    const bob = motion ? Math.sin(state.clock.elapsedTime * 0.45) * 0.12 : 0;
    desiredPos.current.set(shot.pos[0] + drift + pointer.x * 0.9, shot.pos[1] + bob + pointer.y * 0.4, shot.pos[2]);
    desiredTarget.current.set(shot.look[0], shot.look[1], shot.look[2]);
    const k = 1 - Math.pow(0.0015, Math.min(delta, 0.05));
    camera.position.lerp(desiredPos.current, k);
    target.current.lerp(desiredTarget.current, k);
    camera.lookAt(target.current);
  });
  return null;
}

function ChamberFloor({ tiers }: { tiers: typeof TIERS }) {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[18, 64]} />
        <meshStandardMaterial color="#d8d1ba" roughness={0.92} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <circleGeometry args={[8.2, 64]} />
        <meshStandardMaterial color="#819775" roughness={0.9} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[2.4, 48]} />
        <meshStandardMaterial color="#4a2a26" roughness={0.9} />
      </mesh>
      {[2.5, 3.1, 8.3, 9.1].map((r) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
          <ringGeometry args={[r, r + 0.045, 72]} />
          <meshStandardMaterial color="#b59a63" emissive="#b59a63" emissiveIntensity={0.25} metalness={0.4} roughness={0.5} />
        </mesh>
      ))}
      <TieredFloor tiers={tiers} />
    </group>
  );
}

export function GovernmentWorld({ view, motion }: { view: number; motion: boolean }) {
  const { size } = useThree();
  const compact = size.width < 720;
  const tiers = compact ? COMPACT_TIERS : TIERS;
  const accent = ["#8fca9a", "#f4efe2", "#c8362f", "#2f7a4f"][Math.max(0, Math.min(3, view))];

  const seats = useMemo(() => {
    const a0 = Math.PI * 0.2;
    const a1 = Math.PI * 0.8;
    return tiers.flatMap((row, ri) =>
      Array.from({ length: row.count }).map((_, i) => {
        const a = a0 + (i / Math.max(1, row.count - 1)) * (a1 - a0);
        const x = Math.cos(a) * row.radius;
        const z = Math.sin(a) * row.radius;
        return {
          x,
          z,
          yaw: Math.atan2(-x, -z),
          tier: row.tier,
          seed: ri * 37 + i * 5 + 3,
          gesture: (i + ri) % 3 === 0 ? ("vote" as const) : ("none" as const),
        };
      }),
    );
  }, [tiers]);

  return (
    <>
      <color attach="background" args={["#a8cfe5"]} />
      <fog attach="fog" args={["#d7e8ec", 30, 70]} />
      <GovernmentCamera view={view} motion={motion} />

      <hemisphereLight args={["#f5fbff", "#809875", 0.95]} />
      <ambientLight intensity={0.62} color="#fff2df" />
      <directionalLight
        position={[2, 14, -6]}
        intensity={2.0}
        color="#ffe4bd"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-camera-near={1}
        shadow-camera-far={50}
        shadow-bias={-0.0006}
      />
      <directionalLight position={[-10, 11, 3]} intensity={0.85} color="#e0f1dd" />
      <pointLight position={[0, 8, 2]} intensity={14} distance={30} color="#ffe6b8" />
      <pointLight position={[-7, 5, 7]} intensity={6} distance={18} color="#f2d8a2" />
      <pointLight position={[7, 5, 7]} intensity={6} distance={18} color="#f2d8a2" />
      <pointLight position={[2.6, 2.4, -1.2]} intensity={8} distance={9} color={accent} />

      <ChamberFloor tiers={tiers} />
      {seats.map((seat, i) => (
        <Seat key={i} {...seat} motion={motion} />
      ))}

      <Podium motion={motion} />
      <Wall accent={accent} />
      <Gallery motion={motion} compact={compact} />

      <Flag3D position={[-9.8, 0, 7.6]} rotationY={0.25} />
      <Flag3D position={[9.8, 0, 7.6]} rotationY={-0.25} />

      {[2.4, 3.6, 4.8].map((r, i) => (
        <group key={r} position={[0, 6.1 + i * 0.35, 2.4]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[r, 0.035, 6, 56]} />
            <meshStandardMaterial color="#d9b45f" emissive="#d9b45f" emissiveIntensity={0.7} metalness={0.6} roughness={0.35} />
          </mesh>
          {Array.from({ length: 8 }).map((_, k) => {
            const a = (k / 8) * Math.PI * 2;
            return (
              <mesh key={k} position={[Math.cos(a) * r, 0, Math.sin(a) * r]}>
                <sphereGeometry args={[0.07, 8, 6]} />
                <meshStandardMaterial color="#fff1c6" emissive="#ffe5a8" emissiveIntensity={1.5} />
              </mesh>
            );
          })}
        </group>
      ))}

      <mesh position={[0, 6, 4]}>
        <coneGeometry args={[6, 14, 32, 1, true]} />
        <meshBasicMaterial color="#ffe0a8" transparent opacity={0.028} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>

      <mesh position={[-1.6, 0.16, -3.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.6, 1.7, 40]} />
        <meshBasicMaterial color={accent} transparent opacity={0.5} side={THREE.DoubleSide} />
      </mesh>

      {motion && (
        <Sparkles count={55} scale={[26, 10, 20]} size={1.4} speed={0.18} color="#f3d79a" opacity={0.35} position={[0, 4.4, 2]} />
      )}
    </>
  );
}

export default function GovernmentScene({ focus, motion }: { focus: number; motion: boolean }) {
  return <GovernmentWorld view={focus} motion={motion} />;
}
