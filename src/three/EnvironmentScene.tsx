import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { Bench3D, Cedar3D, Character, Flag3D, Gear3D, Lamp3D, paletteFor } from "./characters";
import { DistantCity } from "./DistantCity";
import { PALETTE } from "./theme";

const ZONES = [
  { pos: [-11, -8] as [number, number], accent: PALETTE.greenSoft },
  { pos: [0, -1] as [number, number], accent: PALETTE.greenPale },
  { pos: [11, -4] as [number, number], accent: PALETTE.greenSoft },
  { pos: [11, 9] as [number, number], accent: PALETTE.white },
  { pos: [-11, 8] as [number, number], accent: PALETTE.greenSoft },
];

const RIVER_POINTS: [number, number][] = [
  [-7, -8],
  [-4, -5],
  [-1, -1.5],
  [1.5, 2.5],
  [4.5, 5.8],
  [9, 8.8],
];

function ZoneAura({ pos, active, color }: { pos: [number, number]; active: boolean; color: string }) {
  return (
    <group position={[pos[0], 0.05, pos[1]]}>
      {active && (
        <>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[3.0, 3.3, 48]} />
            <meshBasicMaterial color={color} transparent opacity={0.85} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 2.2, 0]}>
            <cylinderGeometry args={[2.9, 3.1, 4.4, 40, 1, true]} />
            <meshBasicMaterial color={color} transparent opacity={0.035} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
        </>
      )}
    </group>
  );
}

function MountainRidge() {
  return (
    <group position={[-8, 0, -20]}>
      {[
        { x: -12, z: 0, r: 9, h: 12, c: "#63836a" },
        { x: 0, z: -2, r: 11, h: 16, c: "#587b65" },
        { x: 13, z: 1, r: 9, h: 12.5, c: "#6b8969" },
        { x: 24, z: -3, r: 7, h: 9, c: "#63836a" },
      ].map((m, i) => (
        <group key={i} position={[m.x, 0, m.z]}>
          <mesh castShadow>
            <coneGeometry args={[m.r, m.h, 7]} />
            <meshStandardMaterial color={m.c} roughness={0.96} flatShading />
          </mesh>
          <mesh position={[0, m.h * 0.37, 0]} scale={[0.42, 0.34, 0.42]}>
            <coneGeometry args={[m.r, m.h, 7]} />
            <meshStandardMaterial color={PALETTE.stone} roughness={0.9} flatShading />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function ForestZone({ active, motion }: { active: boolean; motion: boolean }) {
  const trees = useMemo(
    () => [
      [-14.5, -11.5, 2.0], [-12.2, -13.4, 1.7], [-10.6, -11.1, 1.9], [-8.2, -13.2, 1.6],
      [-6.6, -10.8, 1.8], [-15.4, -8.6, 1.5], [-13.4, -8.2, 1.75], [-11.3, -8.9, 1.55],
      [-9.0, -8.4, 1.8], [-7.2, -8.9, 1.5], [-15.8, -5.9, 1.35], [-13.8, -5.4, 1.55],
      [-11.8, -5.9, 1.45], [-9.8, -5.2, 1.6], [-7.9, -5.8, 1.35], [-5.9, -4.9, 1.5],
      [-14.6, -3.2, 1.25], [-12.6, -2.8, 1.4], [-10.6, -3.4, 1.3], [-8.6, -2.9, 1.35],
    ],
    [],
  );
  return (
    <group>
      <mesh position={[-11, 0.05, -8]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[6.4, 40]} />
        <meshStandardMaterial color="#52764b" roughness={0.98} />
      </mesh>
      <mesh position={[-11, 0.16, -8]} scale={[6.0, 0.5, 6.0]}>
        <sphereGeometry args={[1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#78965c" roughness={0.95} />
      </mesh>
      {trees.map(([x, z, s], i) => (
        <Cedar3D key={i} position={[x, 0, z]} scale={s} motion={motion} seed={i * 1.3} />
      ))}
      <mesh position={[-11, 0.08, -3.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.4, 2.7, 40]} />
        <meshBasicMaterial color={PALETTE.gold} transparent opacity={0.22} side={THREE.DoubleSide} />
      </mesh>
      {active && <pointLight position={[-11, 3, -7]} intensity={7} distance={10} color={PALETTE.greenSoft} />}
    </group>
  );
}

function WaterRipples({ motion }: { motion: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current || !motion) return;
    ref.current.children.forEach((child, i) => {
      const t = (state.clock.elapsedTime * 0.3 + i / 3) % 1;
      child.scale.setScalar(0.5 + t * 2.2);
      const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      if (mat) mat.opacity = 0.34 * (1 - t);
    });
  });
  return (
    <group ref={ref} position={[1.5, 0.09, 2.5]} rotation={[-Math.PI / 2, 0, 0]}>
      {[0, 1, 2].map((i) => (
        <mesh key={i}>
          <ringGeometry args={[0.42, 0.48, 28]} />
          <meshBasicMaterial color="#bfeff0" transparent opacity={0.3} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

function RiverZone({ active, motion }: { active: boolean; motion: boolean }) {
  const segments = useMemo(() => {
    const out: { x: number; z: number; len: number; yaw: number }[] = [];
    for (let i = 0; i < RIVER_POINTS.length - 1; i++) {
      const [ax, az] = RIVER_POINTS[i];
      const [bx, bz] = RIVER_POINTS[i + 1];
      const dx = bx - ax;
      const dz = bz - az;
      out.push({
        x: (ax + bx) / 2,
        z: (az + bz) / 2,
        len: Math.hypot(dx, dz) + 0.5,
        yaw: Math.atan2(dx, dz),
      });
    }
    return out;
  }, []);

  const rocks = useMemo(
    () => [
      [-6.2, -2.2, 0.5], [-3.2, 0.1, 0.4], [0.2, 3.4, 0.45], [3.1, 6.4, 0.4],
      [5.4, 7.6, 0.35], [-2.1, -3.4, 0.3], [1.9, 0.9, 0.3], [4.4, 4.2, 0.32],
    ],
    [],
  );

  return (
    <group>
      {segments.map((s, i) => (
        <mesh key={i} position={[s.x, 0.07, s.z]} rotation={[0, s.yaw, 0]} receiveShadow>
          <boxGeometry args={[2.1 - i * 0.12, 0.06, s.len]} />
          <meshStandardMaterial
            color="#55a4b2"
            emissive="#64aeb7"
            emissiveIntensity={0.12}
            roughness={0.24}
            metalness={0.12}
            transparent
            opacity={0.88}
          />
        </mesh>
      ))}
      {RIVER_POINTS.slice(1, 5).map(([x, z], i) => (
        <mesh key={i} position={[x + 1.25, 0.1, z]} rotation={[0, i * 0.8, 0]}>
          <boxGeometry args={[0.9, 0.03, 0.9]} />
          <meshStandardMaterial color="#3f7d8a" emissive="#5fa6ac" emissiveIntensity={0.25} transparent opacity={0.45} />
        </mesh>
      ))}
      {rocks.map(([x, z, s], i) => (
        <mesh key={i} position={[x, 0.16, z]} scale={[s, s * 0.7, s]} castShadow>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={i % 2 ? "#5c6257" : "#6d7265"} roughness={0.95} flatShading />
        </mesh>
      ))}
      <group position={[-7, 0, -8.6]}>
        {[
          [-1.6, 0, 0.7],
          [1.5, 0, 0.6],
          [-0.6, 0, -0.5],
          [0.9, 0, 0.9],
        ].map(([x, y, s], i) => (
          <mesh key={i} position={[x, 0.4 + y, -2.2]} scale={[s * 1.6, s * 2.2, s * 1.2]} castShadow>
            <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#898879" roughness={1} flatShading />
          </mesh>
        ))}
        <mesh position={[0, 2.1, -2.4]}>
          <boxGeometry args={[1.7, 3.6, 0.12]} />
          <meshStandardMaterial
            color="#3c7f8b"
            emissive="#5aa9b1"
            emissiveIntensity={0.3}
            transparent
            opacity={0.7}
            roughness={0.2}
          />
        </mesh>
        {[0.3, 0.1, -0.1].map((y, i) => (
          <mesh key={i} position={[0, y + 0.15, -1.9]} scale={[1 - i * 0.2, 1, 1]}>
            <sphereGeometry args={[0.3, 10, 8]} />
            <meshStandardMaterial color="#cfeaea" emissive="#cfeaea" emissiveIntensity={0.35} transparent opacity={0.5} />
          </mesh>
        ))}
      </group>

      <group position={[-2.9, 0, 1.6]}>
        <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.9, 1.05, 0.7, 20]} />
          <meshStandardMaterial color="#8f8873" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.62, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.78, 24]} />
          <meshStandardMaterial color="#2e6170" emissive="#3f7c86" emissiveIntensity={0.2} roughness={0.15} metalness={0.3} />
        </mesh>
        <mesh position={[0.4, 0.95, -0.55]} castShadow>
          <cylinderGeometry args={[0.32, 0.32, 0.9, 16]} />
          <meshStandardMaterial color="#b8b19b" roughness={0.7} metalness={0.15} />
        </mesh>
        <mesh position={[0.4, 1.45, -0.55]}>
          <cylinderGeometry args={[0.36, 0.3, 0.12, 16]} />
          <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.3} metalness={0.4} />
        </mesh>
        <mesh position={[0.4, 0.75, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.06, 0.06, 0.8, 8]} />
          <meshStandardMaterial color="#5f6b63" metalness={0.5} roughness={0.45} />
        </mesh>
        <Gear3D position={[0.4, 0.95, 0.1]} color={PALETTE.gold} scale={0.32} motion={motion} />
      </group>

      <WaterRipples motion={motion} />
      {active && <pointLight position={[0, 1.6, 2]} intensity={8} distance={12} color="#79c6d4" />}
    </group>
  );
}

function FarmZone({ active }: { active: boolean }) {
  const terraces = useMemo(
    () => [
      { w: 7.0, d: 5.0, y: 0.2, color: "#756b50" },
      { w: 5.9, d: 4.1, y: 0.65, color: "#726747" },
      { w: 4.8, d: 3.2, y: 1.1, color: "#6d6244" },
      { w: 3.7, d: 2.3, y: 1.55, color: "#746a4b" },
    ],
    [],
  );
  const crops = useMemo(() => {
    const out: { x: number; y: number; z: number; s: number }[] = [];
    terraces.forEach((t, ti) => {
      const cols = 4 - ti;
      const rows = 3;
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          out.push({
            x: -t.w / 2 + ((c + 0.5) * t.w) / cols,
            y: t.y + 0.12,
            z: -t.d / 2 + ((r + 0.6) * t.d) / rows,
            s: 0.8 - ti * 0.1,
          });
        }
      }
    });
    return out;
  }, [terraces]);

  return (
    <group position={[11, 0, -4]}>
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[5.2, 40]} />
        <meshStandardMaterial color="#78935a" roughness={0.98} />
      </mesh>
      {terraces.map((t, i) => (
        <group key={i} position={[0, 0, i * 0.15]}>
          <RoundedBox args={[t.w, 0.48, t.d]} radius={0.1} smoothness={2} position={[0, t.y, 0]} receiveShadow castShadow>
            <meshStandardMaterial color={t.color} roughness={0.92} />
          </RoundedBox>
          <mesh position={[0, t.y + 0.25, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[t.w * 0.44, t.w * 0.48, 40]} />
            <meshStandardMaterial color={PALETTE.green} roughness={0.85} />
          </mesh>
        </group>
      ))}
      {crops.map((c, i) => (
        <group key={i} position={[c.x, c.y, c.z]}>
          <mesh position={[0, 0.12 * c.s, 0]} castShadow>
            <cylinderGeometry args={[0.02, 0.03, 0.28 * c.s, 5]} />
            <meshStandardMaterial color="#3f6b3a" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.3 * c.s, 0]} castShadow>
            <sphereGeometry args={[0.13 * c.s, 8, 6]} />
            <meshStandardMaterial color={i % 3 === 0 ? "#8dbb5c" : i % 3 === 1 ? "#4c8c4a" : "#6aa356"} roughness={0.88} />
          </mesh>
        </group>
      ))}
      <group position={[4.4, 0, 1.6]}>
        <mesh position={[0, 0.75, 0]} castShadow>
          <boxGeometry args={[1.5, 1.5, 1.3]} />
          <meshStandardMaterial color="#c7bda4" roughness={0.88} />
        </mesh>
        <mesh position={[0, 1.62, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[1.25, 0.65, 4]} />
          <meshStandardMaterial color={PALETTE.redDeep} roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.62, 0.66]}>
          <boxGeometry args={[0.44, 0.9, 0.04]} />
          <meshStandardMaterial color="#28322a" emissive="#e3c078" emissiveIntensity={0.35} />
        </mesh>
        <mesh position={[0.45, 1.05, 0.66]}>
          <boxGeometry args={[0.34, 0.34, 0.04]} />
          <meshStandardMaterial color="#2b3630" emissive="#efd196" emissiveIntensity={0.45} />
        </mesh>
      </group>
      {[
        [3.0, 0.1, -1.5], [3.5, 0.1, -0.4], [3.2, 0.1, 0.7], [-3.1, 0.1, 1.2], [-2.4, 0.1, 1.9], [-3.7, 0.1, 0.5],
      ].map(([x, , z], i) => (
        <mesh key={i} position={[x, 0.16, z]} rotation={[0, i * 0.4, 0]}>
          <boxGeometry args={[0.5, 0.3, 0.5]} />
          <meshStandardMaterial color="#8a7c5c" roughness={0.9} />
        </mesh>
      ))}
      {active && <pointLight position={[0, 2, 2.5]} intensity={7} distance={10} color={PALETTE.gold} />}
    </group>
  );
}

function Fish({ cx, cz, radius, speed, phase, color, motion }: { cx: number; cz: number; radius: number; speed: number; phase: number; color: string; motion: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!group.current || !motion) return;
    const t = state.clock.elapsedTime * speed + phase;
    group.current.position.set(cx + Math.cos(t) * radius, 0.03 + Math.sin(t * 2.2) * 0.04, cz + Math.sin(t) * radius);
    group.current.rotation.y = -t + Math.PI / 2;
  });
  return (
    <group ref={group} position={[cx, 0.03, cz]}>
      <mesh scale={[0.42, 0.16, 0.2]}>
        <sphereGeometry args={[1, 10, 8]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.25} roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[-0.36, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.16, 0.26, 4]} />
        <meshStandardMaterial color={color} roughness={0.5} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function WaveLine({ z, width, x, speed, phase, motion }: { z: number; width: number; x: number; speed: number; phase: number; motion: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current || !motion) return;
    ref.current.position.x = x + Math.sin(state.clock.elapsedTime * speed + phase) * 0.7;
    const mat = ref.current.material as THREE.MeshStandardMaterial;
    if (mat) mat.emissiveIntensity = 0.4 + Math.sin(state.clock.elapsedTime * speed * 2 + phase) * 0.2;
  });
  return (
    <mesh ref={ref} position={[x, 0.11, z]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[width, 0.28]} />
      <meshStandardMaterial color="#d8f2ef" emissive="#d8f2ef" emissiveIntensity={0.4} transparent opacity={0.5} side={THREE.DoubleSide} />
    </mesh>
  );
}

function CoastZone({ active, motion }: { active: boolean; motion: boolean }) {
  const waves = useMemo(
    () => [
      { z: 5.4, width: 8.5, x: 11.5, speed: 0.5, phase: 0 },
      { z: 6.8, width: 10.0, x: 12.5, speed: 0.42, phase: 1.4 },
      { z: 8.4, width: 11.5, x: 13.5, speed: 0.55, phase: 2.6 },
      { z: 10.2, width: 13.0, x: 14.5, speed: 0.38, phase: 3.8 },
      { z: 12.4, width: 14.5, x: 15.5, speed: 0.47, phase: 5.1 },
    ],
    [],
  );

  return (
    <group>
      <mesh position={[15.5, 0.03, 11]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[19, 15]} />
        <meshStandardMaterial color="#4b9eaa" roughness={0.28} metalness={0.12} emissive="#4b9eaa" emissiveIntensity={0.08} />
      </mesh>
      <mesh position={[10.4, 0.08, 4.7]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[11, 3.4]} />
        <meshStandardMaterial color="#c9b98e" roughness={0.95} />
      </mesh>
      <mesh position={[10.4, 0.13, 6.35]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[11, 0.4]} />
        <meshStandardMaterial color="#e2d7b8" roughness={0.8} emissive="#e2d7b8" emissiveIntensity={0.1} />
      </mesh>
      {waves.map((w, i) => (
        <WaveLine key={i} {...w} motion={motion} />
      ))}
      {[[8.4, 4.4], [10.4, 3.6], [12.4, 4.2], [13.1, 5.3]].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 1.0, 0]} castShadow>
            <cylinderGeometry args={[0.035, 0.045, 2, 6]} />
            <meshStandardMaterial color="#9a8f74" roughness={0.8} />
          </mesh>
          <mesh position={[0, 2.05, 0]} castShadow>
            <coneGeometry args={[0.95, 0.42, 10]} />
            <meshStandardMaterial color={i % 2 ? PALETTE.red : PALETTE.white} roughness={0.8} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 0.16, 0]}>
            <boxGeometry args={[1.1, 0.03, 1.5]} />
            <meshStandardMaterial color={i % 2 ? "#b8493f" : "#e6dcc4"} roughness={0.9} />
          </mesh>
        </group>
      ))}
      <group position={[15.5, 0, 2.4]}>
        <mesh position={[0, 1.1, 0]} castShadow>
          <boxGeometry args={[2.2, 2.2, 1.8]} />
          <meshStandardMaterial color="#c7bda4" roughness={0.86} />
        </mesh>
        <mesh position={[0, 2.35, 0]} castShadow>
          <boxGeometry args={[2.5, 0.16, 2.1]} />
          <meshStandardMaterial color={PALETTE.greenDeep} roughness={0.8} />
        </mesh>
        <mesh position={[0, 1.35, 0.92]}>
          <boxGeometry args={[1.1, 0.6, 0.04]} />
          <meshStandardMaterial color="#173a3d" emissive="#79c6d4" emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[0, 3.2, 0]} castShadow>
          <cylinderGeometry args={[0.04, 0.05, 1.6, 6]} />
          <meshStandardMaterial color="#9a8f74" roughness={0.7} />
        </mesh>
        <mesh position={[0.5, 3.75, 0]} rotation={[0, 0, -0.3]}>
          <boxGeometry args={[0.75, 0.4, 0.03]} />
          <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.3} side={THREE.DoubleSide} />
        </mesh>
      </group>
      {[
        { cx: 15, cz: 9, radius: 1.6, speed: 0.5, phase: 0, color: "#6fae9f" },
        { cx: 17.5, cz: 11, radius: 1.1, speed: 0.62, phase: 1.9, color: "#8fc0a4" },
        { cx: 13.2, cz: 13, radius: 1.4, speed: 0.44, phase: 3.4, color: "#5f9e9a" },
        { cx: 19, cz: 8.2, radius: 0.9, speed: 0.55, phase: 4.8, color: "#7fb6a8" },
      ].map((f, i) => (
        <Fish key={i} {...f} motion={motion} />
      ))}
      <Bench3D position={[7.2, 0, 4.0]} rotationY={0.15} accent={PALETTE.greenSoft} />
      {active && <pointLight position={[12, 2.2, 8]} intensity={8} distance={12} color="#8fd8d2" />}
    </group>
  );
}

function CityZone({ active, motion }: { active: boolean; motion: boolean }) {
  const buildings = useMemo(
    () => [
      { x: -13.6, z: 6.0, w: 2.4, h: 2.6, d: 2.2, c: "#3d5a44" },
      { x: -10.6, z: 6.4, w: 2.0, h: 3.4, d: 2.0, c: "#45624a" },
      { x: -8.2, z: 7.6, w: 2.2, h: 2.1, d: 2.0, c: "#3a5742" },
      { x: -13.0, z: 9.8, w: 2.6, h: 1.8, d: 2.2, c: "#4a6650" },
      { x: -9.8, z: 10.4, w: 2.2, h: 2.8, d: 2.0, c: "#3f5d46" },
    ],
    [],
  );
  return (
    <group>
      <mesh position={[-11, 0.05, 8]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[6.0, 40]} />
      <meshStandardMaterial color="#779260" roughness={0.96} />
      </mesh>
      {buildings.map((b, i) => (
        <group key={i} position={[b.x, 0, b.z]}>
          <RoundedBox args={[b.w, b.h, b.d]} radius={0.1} smoothness={2} position={[0, b.h / 2, 0]} castShadow>
            <meshStandardMaterial color={b.c} roughness={0.8} metalness={0.1} />
          </RoundedBox>
          <mesh position={[0, b.h + 0.08, 0]} castShadow>
            <boxGeometry args={[b.w + 0.2, 0.12, b.d + 0.2]} />
            <meshStandardMaterial color={PALETTE.greenDeep} roughness={0.8} />
          </mesh>
          {Array.from({ length: 2 }).map((_, r) =>
            Array.from({ length: 2 }).map((_, c) => (
              <mesh key={`${r}-${c}`} position={[-0.4 + c * 0.8, 0.8 + r * 0.72, b.d / 2 + 0.01]}>
                <boxGeometry args={[0.34, 0.34, 0.03]} />
                <meshStandardMaterial color="#173229" emissive="#efd196" emissiveIntensity={0.4} />
              </mesh>
            )),
          )}
          <mesh position={[0, b.h + 0.34, 0]} castShadow>
            <sphereGeometry args={[0.3, 8, 6]} />
            <meshStandardMaterial color="#3d7d55" roughness={0.9} />
          </mesh>
        </group>
      ))}
      <group position={[-10.6, 0, 3.0]}>
        <mesh position={[0, 0.9, 0]} castShadow>
          <sphereGeometry args={[1.5, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#41705a" roughness={0.5} metalness={0.2} transparent opacity={0.6} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.86, 0]}>
          <sphereGeometry args={[1.28, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#4f8a5e" roughness={0.85} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.84, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.3, 1.55, 40]} />
          <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.25} metalness={0.4} roughness={0.5} />
        </mesh>
      </group>
      {[[-13.8, 11.3, 1.3], [-11.5, 12.2, 1.6], [-15.2, 8.4, 1.2], [-7.0, 9.6, 1.4], [-6.0, 7.2, 1.1], [-15.0, 5.2, 1.15]].map(
        ([x, z, s], i) => <Cedar3D key={i} position={[x, 0, z]} scale={s} motion={motion} seed={i * 2.1 + 5} />,
      )}
      <Lamp3D position={[-8.0, 0, 4.8]} accent={PALETTE.gold} light={false} />
      <Lamp3D position={[-13.4, 0, 4.6]} accent={PALETTE.greenPale} light={active} />
      {active && <pointLight position={[-11, 2.4, 7]} intensity={8} distance={11} color={PALETTE.greenSoft} />}
    </group>
  );
}

function Bird({ x, y, z, radius, speed, phase, scale = 1, motion }: { x: number; y: number; z: number; radius: number; speed: number; phase: number; scale?: number; motion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const wingL = useRef<THREE.Mesh>(null);
  const wingR = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!group.current || !motion) return;
    const t = state.clock.elapsedTime * speed + phase;
    group.current.position.set(x + Math.cos(t) * radius, y + Math.sin(t * 1.6) * 0.35, z + Math.sin(t) * radius);
    group.current.rotation.y = -t;
    const flap = Math.sin(state.clock.elapsedTime * 7 + phase) * 0.5;
    if (wingL.current) wingL.current.rotation.z = flap;
    if (wingR.current) wingR.current.rotation.z = -flap;
  });
  return (
    <group ref={group} position={[x, y, z]} scale={scale}>
      <mesh>
        <sphereGeometry args={[0.09, 8, 6]} />
        <meshStandardMaterial color="#24352d" roughness={0.8} />
      </mesh>
      <mesh ref={wingL} position={[-0.16, 0, 0]}>
        <boxGeometry args={[0.32, 0.02, 0.1]} />
        <meshStandardMaterial color="#2f4a3c" roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={wingR} position={[0.16, 0, 0]}>
        <boxGeometry args={[0.32, 0.02, 0.1]} />
        <meshStandardMaterial color="#2f4a3c" roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function EnvironmentCamera({ zone, motion }: { zone: number; motion: boolean }) {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 1.6, 0));
  const desiredPos = useRef(new THREE.Vector3(0, 10, 24));
  const desiredTarget = useRef(new THREE.Vector3(0, 1.6, 0));

  useFrame((state, delta) => {
    const z = ZONES[zone] ?? ZONES[0];
    const [zx, zz] = z.pos;
    const drift = motion ? Math.sin(state.clock.elapsedTime * 0.11) * 0.8 : 0;
    const bob = motion ? Math.sin(state.clock.elapsedTime * 0.45) * 0.2 : 0;
    desiredPos.current.set(zx * 0.5 + drift + pointer.x * 1.3, 9.6 + bob + pointer.y * 0.6, 23.5 + zz * 0.28);
    desiredTarget.current.set(zx * 0.72, 1.7, zz * 0.62);
    const k = 1 - Math.pow(0.0015, Math.min(delta, 0.05));
    camera.position.lerp(desiredPos.current, k);
    target.current.lerp(desiredTarget.current, k);
    camera.lookAt(target.current);
  });
  return null;
}

function Ground() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[42, 72]} />
        <meshStandardMaterial color="#668758" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, -2]}>
        <circleGeometry args={[16, 64]} />
        <meshStandardMaterial color="#8aa66a" roughness={0.98} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[15.6, 16.0, 64]} />
        <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.18} side={THREE.DoubleSide} />
      </mesh>
      {ZONES.map((z, i) => (
        <mesh key={i} position={[z.pos[0] / 2, 0.026, z.pos[1] / 2]} rotation={[0, Math.atan2(z.pos[0], z.pos[1]), 0]}>
          <boxGeometry args={[1.5, 0.03, Math.hypot(z.pos[0], z.pos[1]) * 0.8]} />
          <meshStandardMaterial color="#77936e" roughness={0.95} />
        </mesh>
      ))}
      <mesh position={[0, 0.03, -2]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.6, 4.9, 48]} />
        <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.2} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export default function EnvironmentWorld({ focus, motion }: { focus: number; motion: boolean }) {
  const activeIndex = Math.max(0, Math.min(ZONES.length - 1, focus));

  const meadowTrees = useMemo(
    () => [
      [-3.4, 6.2, 1.2], [2.4, 8.0, 1.0], [5.4, 1.8, 1.15], [-5.6, 4.0, 1.0],
      [6.6, -1.6, 1.2], [-1.4, 10.5, 1.05], [3.8, 11.4, 0.95], [-6.4, 9.6, 0.9],
      [7.4, 13.8, 0.9], [-4.8, 14.2, 0.95],
    ],
    [],
  );

  return (
    <>
      <color attach="background" args={["#a9d7e7"]} />
      <fog attach="fog" args={["#c5e0e5", 34, 86]} />
      <EnvironmentCamera zone={activeIndex} motion={motion} />

      <hemisphereLight args={["#f4fbf3", "#9caf7e", 1.05]} />
      <ambientLight intensity={0.72} />
      <directionalLight
        position={[14, 18, 12]}
        intensity={3.0}
        color="#fff0d2"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-26}
        shadow-camera-right={26}
        shadow-camera-top={26}
        shadow-camera-bottom={-26}
        shadow-camera-near={1}
        shadow-camera-far={75}
        shadow-bias={-0.0006}
      />
      <directionalLight position={[-12, 8, -14]} intensity={0.85} color="#d5edff" />
      <pointLight position={[0, 8, 2]} intensity={8} distance={34} color="#ffe2a8" />

      <Ground />
      <MountainRidge />
      <DistantCity
        motion={motion}
        position={[0, 0, -44]}
        rotationY={0}
        width={86}
        sea={true}
        trees={true}
        traffic="plane"
        eco={true}
      />

      <mesh position={[-20, 11.5, -50]}>
        <circleGeometry args={[5.0, 40]} />
        <meshBasicMaterial color="#f6c584" transparent opacity={0.22} />
      </mesh>
      <mesh position={[-20, 11.5, -50]}>
        <circleGeometry args={[2.3, 40]} />
        <meshBasicMaterial color="#ffe1a8" transparent opacity={0.6} />
      </mesh>

      <ForestZone active={activeIndex === 0} motion={motion} />
      <RiverZone active={activeIndex === 1} motion={motion} />
      <FarmZone active={activeIndex === 2} />
      <CoastZone active={activeIndex === 3} motion={motion} />
      <CityZone active={activeIndex === 4} motion={motion} />

      {ZONES.map((z, i) => (
        <ZoneAura key={i} pos={z.pos} active={i === activeIndex} color={z.accent} />
      ))}

      {meadowTrees.map(([x, z, s], i) => (
        <Cedar3D key={i} position={[x, 0, z]} scale={s} motion={motion} seed={i * 1.9 + 11} />
      ))}

      <Flag3D position={[-2.4, 0, 8.6]} rotationY={0.4} />
      <Flag3D position={[5.4, 0, 4.2]} rotationY={-0.5} />

      <group>
        <Character
          position={[-9.2, 0, -4.4]}
          rotationY={0.6}
          pose="stand"
          phase={1.2}
          skin={paletteFor(61).skin}
          hair={paletteFor(61).hair}
          outfit="#38513a"
          accent={PALETTE.greenSoft}
          pants="#2c3d2c"
          motion={motion}
        />
        <Character
          position={[-12.6, 0, -5.0]}
          rotationY={-0.5}
          pose="idle"
          phase={2.4}
          skin={paletteFor(62).skin}
          hair={paletteFor(62).hair}
          outfit="#425b3e"
          accent="#d9b06a"
          pants="#2c3d2c"
          headscarf
          motion={motion}
        />
        <Character
          position={[-3.6, 0, 3.2]}
          rotationY={2.4}
          pose="idle"
          phase={3.1}
          skin={paletteFor(63).skin}
          hair={paletteFor(63).hair}
          outfit="#3f6b6e"
          accent={PALETTE.white}
          pants="#243a37"
          simple
          motion={motion}
        />
        <Character
          position={[9.2, 0, -0.8]}
          rotationY={-2.2}
          pose="idle"
          phase={4.0}
          skin={paletteFor(64).skin}
          hair={paletteFor(64).hair}
          outfit="#7c6a42"
          accent="#c8362f"
          pants="#3a3527"
          motion={motion}
        />
        <Character
          position={[12.4, 0, -1.6]}
          rotationY={2.0}
          pose="stand"
          phase={5.2}
          skin={paletteFor(65).skin}
          hair={paletteFor(65).hair}
          outfit="#6e5a3e"
          accent={PALETTE.greenSoft}
          pants="#39342a"
          headscarf
          simple
          motion={motion}
        />
        <Character
          position={[8.4, 0, 3.4]}
          rotationY={-0.7}
          pose="idle"
          phase={6.0}
          skin={paletteFor(66).skin}
          hair={paletteFor(66).hair}
          outfit="#e6dcc4"
          accent={PALETTE.red}
          pants="#3b5a4c"
          longHair
          motion={motion}
        />
        <Character
          position={[9.6, 0, 3.8]}
          rotationY={0.6}
          pose="cheer"
          phase={7.1}
          scale={0.72}
          skin={paletteFor(67).skin}
          hair={paletteFor(67).hair}
          outfit="#c8362f"
          accent={PALETTE.white}
          pants="#2f4a3c"
          motion={motion}
        />
        <Character
          position={[10.8, 0, 4.3]}
          rotationY={-0.4}
          pose="idle"
          phase={8.3}
          scale={0.7}
          skin={paletteFor(68).skin}
          hair={paletteFor(68).hair}
          outfit={PALETTE.greenSoft}
          accent={PALETTE.white}
          pants="#2f4a3c"
          longHair
          motion={motion}
        />
        <Character
          position={[-9.4, 0, 8.4]}
          rotationY={2.6}
          pose="stand"
          phase={9.1}
          skin={paletteFor(69).skin}
          hair={paletteFor(69).hair}
          outfit="#4a6b52"
          accent={PALETTE.gold}
          pants="#243a2c"
          glasses
          motion={motion}
        />
        <Character
          position={[-7.2, 0, 9.6]}
          rotationY={-2.4}
          pose="idle"
          phase={10.2}
          skin={paletteFor(70).skin}
          hair={paletteFor(70).hair}
          outfit="#e6dcc4"
          accent={PALETTE.green}
          pants="#3a4a3a"
          longHair
          motion={motion}
        />
      </group>

      <Bird x={0} y={7.5} z={-6} radius={7} speed={0.16} phase={0} scale={1.1} motion={motion} />
      <Bird x={0} y={8.2} z={-6} radius={8.5} speed={0.13} phase={1.2} scale={0.9} motion={motion} />
      <Bird x={0} y={7.1} z={-6} radius={6.2} speed={0.19} phase={2.4} scale={1.0} motion={motion} />
      <Bird x={4} y={8.8} z={-3} radius={5.4} speed={0.15} phase={3.5} scale={0.85} motion={motion} />
      <Bird x={-4} y={7.9} z={-9} radius={6.8} speed={0.14} phase={4.6} scale={0.95} motion={motion} />

      {motion && (
        <Sparkles count={85} scale={[38, 10, 34]} size={1.5} speed={0.18} color="#e9f4cf" opacity={0.4} position={[0, 3.6, 0]} />
      )}
    </>
  );
}
