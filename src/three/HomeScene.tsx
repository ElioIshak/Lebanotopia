import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import {
  Bench3D,
  Cedar3D,
  Character,
  Flag3D,
  Lamp3D,
  paletteFor,
} from "./characters";
import { PALETTE } from "./theme";
import { DistantCity } from "./DistantCity";

type BlockDef = {
  x: number;
  z: number;
  yaw: number;
  w: number;
  h: number;
  d: number;
  tone: string;
  accent: string;
  lit: number;
};

const BLOCKS: BlockDef[] = [
  { x: -15.5, z: 0.6, yaw: 0.5, w: 3.6, h: 3.1, d: 3.2, tone: "#cdbf9f", accent: "#e3c078", lit: 0.62 },
  { x: -19.2, z: -4.2, yaw: 0.82, w: 3.2, h: 2.5, d: 3, tone: "#b9b39c", accent: "#e9cf95", lit: 0.5 },
  { x: -10.8, z: -3.4, yaw: 0.24, w: 3.1, h: 3.7, d: 2.9, tone: "#d8cdb1", accent: "#f0d08a", lit: 0.7 },
  { x: -22.6, z: 2.8, yaw: 1.15, w: 3.4, h: 2.2, d: 3.1, tone: "#a9b49c", accent: "#e3c078", lit: 0.44 },
  { x: 15.5, z: 0.4, yaw: -0.5, w: 3.6, h: 3.3, d: 3.2, tone: "#c8bda2", accent: "#e9cf95", lit: 0.6 },
  { x: 19.6, z: -4.6, yaw: -0.86, w: 3.2, h: 2.4, d: 3, tone: "#b4b39a", accent: "#e3c078", lit: 0.52 },
  { x: 10.7, z: -3.6, yaw: -0.22, w: 3.1, h: 3.9, d: 2.9, tone: "#d5c9ab", accent: "#f0d08a", lit: 0.72 },
  { x: 22.8, z: 3.2, yaw: -1.2, w: 3.4, h: 2.1, d: 3.1, tone: "#a6b195", accent: "#e3c078", lit: 0.42 },
];

const PALMS: [number, number, number][] = [
  [-7.2, 4.2, 1.05],
  [7.4, 4.5, 1.15],
  [-9.8, -2.2, 0.9],
  [9.9, -2.5, 0.95],
  [-4.6, 6.8, 0.8],
  [4.8, 6.6, 0.85],
];

const PATH_SHOTS = [
  { pos: [0, 8.2, 18] as [number, number, number], look: [0, 1.9, 0] as [number, number, number] },
  { pos: [11.4, 6.4, 11.2] as [number, number, number], look: [1.6, 2.2, 0.4] as [number, number, number] },
  { pos: [-11.8, 6.1, 9.6] as [number, number, number], look: [-1.8, 1.7, -0.4] as [number, number, number] },
  { pos: [3.2, 5.4, -13.4] as [number, number, number], look: [0, 2.6, -1.4] as [number, number, number] },
  { pos: [0, 12.4, 6.4] as [number, number, number], look: [0, 1.6, -2.2] as [number, number, number] },
];

function WindowGrid({
  cols,
  rows,
  width,
  height,
  z,
  y,
  color,
  emissive,
  intensity,
}: {
  cols: number;
  rows: number;
  width: number;
  height: number;
  z: number;
  y: number;
  color: string;
  emissive: string;
  intensity: number;
}) {
  return (
    <group position={[0, y, z]}>
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => {
          const x = -width / 2 + (c + 0.5) * (width / cols);
          const yy = height / 2 - (r + 0.5) * (height / rows);
          return (
            <mesh key={`${r}-${c}`} position={[x, yy, 0]}>
              <boxGeometry args={[(width / cols) * 0.6, (height / rows) * 0.52, 0.05]} />
              <meshStandardMaterial
                color={color}
                emissive={emissive}
                emissiveIntensity={intensity}
                roughness={0.35}
                metalness={0.12}
              />
            </mesh>
          );
        }),
      )}
    </group>
  );
}

function CoastalBlock({ block, index, motion }: { block: BlockDef; index: number; motion: boolean }) {
  const { x, z, yaw, w, h, d, tone, accent, lit } = block;
  return (
    <group position={[x, 0, z]} rotation={[0, yaw, 0]}>
      <RoundedBox args={[w + 0.7, 0.24, d + 0.7]} radius={0.07} smoothness={2} position={[0, 0.12, 0]} receiveShadow>
        <meshStandardMaterial color="#a4a783" roughness={0.95} />
      </RoundedBox>
      <RoundedBox args={[w, h, d]} radius={0.1} smoothness={3} position={[0, 0.24 + h / 2, 0]} castShadow>
        <meshStandardMaterial color={tone} roughness={0.82} />
      </RoundedBox>
      <mesh position={[0, 0.24 + h + 0.08, 0]} castShadow>
        <boxGeometry args={[w + 0.22, 0.16, d + 0.22]} />
        <meshStandardMaterial color="#8e886d" roughness={0.8} />
      </mesh>
      <WindowGrid
        cols={Math.max(2, Math.round(w / 0.95))}
        rows={Math.max(1, Math.floor(h / 0.95))}
        width={w * 0.74}
        height={h * 0.66}
        z={d / 2 + 0.03}
        y={0.24 + h / 2}
        color="#241c12"
        emissive={accent}
        intensity={lit}
      />
      {[0.55, 1.45].map((yy, r) =>
        yy + 0.2 < h ? (
          <mesh key={r} position={[0, 0.28 + yy, d / 2 + 0.36]} castShadow>
            <boxGeometry args={[w * 0.92, 0.06, 0.42]} />
            <meshStandardMaterial color="#4a3c2a" roughness={0.9} />
          </mesh>
        ) : null,
      )}
      {[-w * 0.28, w * 0.28].map((px, k) => (
        <mesh key={k} position={[px, 0.24 + h + 0.3, 0]} castShadow>
          <sphereGeometry args={[0.26, 8, 6]} />
          <meshStandardMaterial color={index % 2 ? "#3f6f4a" : "#356043"} roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[w * 0.32, 0.24 + h + 0.55, 0]}>
        <cylinderGeometry args={[0.018, 0.026, 0.7, 6]} />
        <meshStandardMaterial color="#8b8a78" metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh position={[w * 0.32, 0.24 + h + 0.92, 0]}>
        <sphereGeometry args={[0.045, 8, 6]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={motion ? 1.1 : 0.9} />
      </mesh>
    </group>
  );
}

function Palm({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const fronds = useMemo(() => Array.from({ length: 7 }).map((_, i) => (i / 7) * Math.PI * 2), []);
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.25, 0]} rotation={[0, 0, 0.06]} castShadow>
        <cylinderGeometry args={[0.08, 0.17, 2.5, 8]} />
        <meshStandardMaterial color="#5a4830" roughness={0.95} />
      </mesh>
      <group position={[0, 2.46, 0]}>
        {fronds.map((a, i) => (
          <group key={i} rotation={[0, a, 0]}>
            <mesh position={[0.48, 0.1, 0]} rotation={[0, 0, -1.18]} castShadow>
              <coneGeometry args={[0.19, 1.2, 5]} />
              <meshStandardMaterial color={i % 2 ? "#2f7048" : "#26603c"} roughness={0.9} />
            </mesh>
          </group>
        ))}
        <mesh>
          <sphereGeometry args={[0.18, 8, 6]} />
          <meshStandardMaterial color="#2b5c3a" roughness={0.9} />
        </mesh>
      </group>
    </group>
  );
}

function SeaShimmer({ motion }: { motion: boolean }) {
  const rings = useRef<(THREE.Mesh | null)[]>([]);
  const data = useMemo(
    () => [
      { x: -10, z: -18, phase: 0 },
      { x: 6, z: -24, phase: 0.28 },
      { x: -2, z: -32, phase: 0.56 },
      { x: 14, z: -38, phase: 0.79 },
      { x: -16, z: -44, phase: 0.42 },
    ],
    [],
  );
  useFrame((state) => {
    if (!motion) return;
    rings.current.forEach((mesh, i) => {
      if (!mesh) return;
      const t = (state.clock.elapsedTime * 0.13 + data[i].phase) % 1;
      const s = 0.7 + t * 4.4;
      mesh.scale.setScalar(s);
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.3 * (1 - t);
    });
  });
  return (
    <group>
      {data.map((d, i) => (
        <mesh
          key={i}
          ref={(el) => {
            rings.current[i] = el;
          }}
          position={[d.x, 0.02, d.z]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.82, 0.88, 44]} />
          <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.26} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
      ))}
      {Array.from({ length: 9 }).map((_, i) => (
        <mesh key={`g${i}`} position={[-24 + i * 6, 0.015, -12 - (i % 4) * 8]} rotation={[-Math.PI / 2, 0, 0.2]}>
          <planeGeometry args={[2.4, 0.12]} />
          <meshBasicMaterial color={PALETTE.greenPale} transparent opacity={0.12 + (i % 3) * 0.04} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function PromWalker({
  radius,
  speed,
  offset,
  seed,
  motion,
}: {
  radius: number;
  speed: number;
  offset: number;
  seed: number;
  motion: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const palette = paletteFor(seed);
  useFrame((state) => {
    if (!group.current) return;
    const t = motion ? state.clock.elapsedTime * speed + offset : offset;
    group.current.position.set(Math.cos(t) * radius, 0, Math.sin(t) * radius * 0.72 + 1.4);
    group.current.rotation.y = -t;
  });
  return (
    <group ref={group} position={[Math.cos(offset) * radius, 0, Math.sin(offset) * radius * 0.72 + 1.4]}>
      <Character
        pose={motion ? "walk" : "stand"}
        phase={seed * 0.7}
        speed={0.9 + (seed % 4) * 0.08}
        scale={0.94 + (seed % 3) * 0.05}
        skin={palette.skin}
        hair={palette.hair}
        outfit={palette.outfit}
        accent={palette.accent}
        pants={palette.hair}
        backpack={seed % 3 === 0}
        longHair={seed % 4 === 0}
        headscarf={seed % 6 === 0}
        simple={seed % 2 === 0}
        motion={motion}
      />
    </group>
  );
}

function HomeCamera({ focus, motion }: { focus: number; motion: boolean }) {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 1.9, 0));
  const desiredPos = useRef(new THREE.Vector3(0, 8.2, 18));
  const desiredTarget = useRef(new THREE.Vector3(0, 1.9, 0));
  const a = useMemo(() => new THREE.Vector3(), []);
  const b = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const f = Number.isFinite(focus) ? Math.max(0, Math.min(4, focus)) : 0;
    const i0 = Math.floor(f);
    const i1 = Math.min(4, Math.ceil(f));
    const mix = f - i0;
    const s0 = PATH_SHOTS[i0];
    const s1 = PATH_SHOTS[i1];
    a.set(s0.pos[0], s0.pos[1], s0.pos[2]);
    b.set(s1.pos[0], s1.pos[1], s1.pos[2]);
    a.lerp(b, mix);
    const l0 = s0.look;
    const l1 = s1.look;
    const lx = l0[0] + (l1[0] - l0[0]) * mix;
    const ly = l0[1] + (l1[1] - l0[1]) * mix;
    const lz = l0[2] + (l1[2] - l0[2]) * mix;
    const drift = motion ? Math.sin(state.clock.elapsedTime * 0.11) * 0.55 : 0;
    const bob = motion ? Math.sin(state.clock.elapsedTime * 0.42) * 0.12 : 0;
    desiredPos.current.set(a.x + drift + pointer.x * 1.25, a.y + bob + pointer.y * 0.5, a.z);
    desiredTarget.current.set(lx + pointer.x * 0.25, ly, lz);
    const k = 1 - Math.pow(0.0015, Math.min(delta, 0.05));
    camera.position.lerp(desiredPos.current, k);
    target.current.lerp(desiredTarget.current, k);
    camera.lookAt(target.current);
  });
  return null;
}

export default function HomeWorld({ focus, motion }: { focus: number; motion: boolean }) {
  const benches = useMemo(
    () => [
      { position: [-3.1, 0, 4.8] as [number, number, number], yaw: 0.5, seed: 2 },
      { position: [3.2, 0, 4.5] as [number, number, number], yaw: -0.55, seed: 7 },
      { position: [-6.4, 0, 1.2] as [number, number, number], yaw: 1.05, seed: 11 },
      { position: [6.5, 0, 1.1] as [number, number, number], yaw: -1.05, seed: 15 },
    ],
    [],
  );

  const corniche = useMemo(
    () =>
      Array.from({ length: 11 }).map((_, i) => {
        const x = (i - 5) * 5.8;
        return { x, z: -6.1 + Math.cos(x / 16) * 1.15, yaw: Math.sin(x / 16) * 0.16 };
      }),
    [],
  );

  const farCity = useMemo(
    () =>
      Array.from({ length: 22 }).map((_, i) => {
        const side = i % 2 === 0 ? -1 : 1;
        const step = Math.floor(i / 2);
        return {
          x: side * (27 + step * 3.1),
          z: -5.5 + (step % 3) * 2.4,
          h: 1.6 + ((i * 7) % 5) * 0.6,
          w: 1.6 + ((i * 3) % 3) * 0.5,
        };
      }),
    [],
  );

  const lampposts = useMemo(
    () => [
      { position: [-5.6, 0, 3.4] as [number, number, number], accent: PALETTE.gold, light: false },
      { position: [5.7, 0, 3.3] as [number, number, number], accent: PALETTE.gold, light: true },
      { position: [-9.4, 0, -0.6] as [number, number, number], accent: PALETTE.white, light: false },
      { position: [9.5, 0, -0.8] as [number, number, number], accent: PALETTE.white, light: true },
      { position: [0, 0, 7.6] as [number, number, number], accent: PALETTE.gold, light: false },
    ],
    [],
  );

  const crowd = useMemo(
    () => [
      { x: -1.7, z: 7.2, yaw: 0.3, seed: 21, pose: "idle" as const },
      { x: -0.6, z: 7.6, yaw: -0.2, seed: 22, pose: "stand" as const },
      { x: 1.3, z: 7.1, yaw: 0.4, seed: 23, pose: "idle" as const },
      { x: 2.2, z: 6.4, yaw: -0.3, seed: 24, pose: "stand" as const },
      { x: -5.9, z: -3.1, yaw: 0.9, seed: 25, pose: "idle" as const },
      { x: 6.2, z: -3.4, yaw: -0.9, seed: 26, pose: "stand" as const },
    ],
    [],
  );

  return (
    <>
      <color attach="background" args={["#9bcbea"]} />
      <fog attach="fog" args={["#c6e2ed", 34, 82]} />
      <HomeCamera focus={focus} motion={motion} />

      <hemisphereLight args={["#effaff", "#7d9f6f", 1.05]} />
      <ambientLight intensity={0.62} color="#fff2dc" />
      <directionalLight
        position={[-12, 17, 9]}
        intensity={2.6}
        color="#ffe0b0"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-24}
        shadow-camera-right={24}
        shadow-camera-top={24}
        shadow-camera-bottom={-24}
        shadow-camera-near={1}
        shadow-camera-far={65}
        shadow-bias={-0.0006}
      />
      <directionalLight position={[10, 7, -14]} intensity={0.85} color="#d9f1df" />
      <pointLight position={[0, 5.2, 0]} intensity={6} distance={22} color="#ffe0a8" />
      <pointLight position={[0, 3.4, -22]} intensity={4} distance={26} color="#b8e4d1" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[58, 64]} />
        <meshStandardMaterial color="#78a96e" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 6]} receiveShadow>
        <circleGeometry args={[17, 56]} />
        <meshStandardMaterial color="#c2b58f" roughness={0.98} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -38]} receiveShadow>
        <planeGeometry args={[150, 64]} />
        <meshStandardMaterial color="#398fb1" roughness={0.3} metalness={0.12} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, -70]}>
        <planeGeometry args={[180, 8]} />
        <meshBasicMaterial color="#8fc5cf" transparent opacity={0.45} depthWrite={false} />
      </mesh>
      <SeaShimmer motion={motion} />
      <DistantCity motion={motion} position={[0, 0, -32]} rotationY={0} width={86} sea={true} trees={true} traffic="mixed" eco={true} />

      {corniche.map((seg, i) => (
        <group key={i} position={[seg.x, 0, seg.z]} rotation={[0, seg.yaw, 0]}>
          <RoundedBox args={[5.9, 0.2, 2.5]} radius={0.06} smoothness={2} position={[0, 0.1, 0]} receiveShadow>
            <meshStandardMaterial color={i % 2 ? "#b9b39c" : "#c7c1a8"} roughness={0.92} />
          </RoundedBox>
          <mesh position={[0, 0.22, 0.85]}>
            <boxGeometry args={[5.8, 0.03, 0.5]} />
            <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.16} roughness={0.8} />
          </mesh>
          {[-2.1, 2.1].map((px) => (
            <mesh key={px} position={[px, 0.58, 1.18]} castShadow>
              <cylinderGeometry args={[0.035, 0.04, 1.05, 6]} />
              <meshStandardMaterial color="#5c6656" metalness={0.4} roughness={0.5} />
            </mesh>
          ))}
        </group>
      ))}

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.035, -7.1]}>
        <ringGeometry args={[0.2, 19.5, 64]} />
        <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.05} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>

      {farCity.map((b, i) => (
        <group key={`far${i}`} position={[b.x, 0, b.z]}>
          <mesh position={[0, b.h / 2, 0]}>
            <boxGeometry args={[b.w, b.h, b.w * 0.8]} />
            <meshStandardMaterial color={i % 3 ? "#78917a" : "#849b7f"} roughness={0.95} />
          </mesh>
          <mesh position={[0, b.h * 0.58, b.w * 0.41]}>
            <boxGeometry args={[b.w * 0.5, 0.1, 0.03]} />
            <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.5} />
          </mesh>
        </group>
      ))}

      {[-40, -30, 30, 40].map((x, i) => (
        <mesh key={`mtn${i}`} position={[x, 6.5, -52]} scale={[16, 7.5, 6]}>
          <sphereGeometry args={[1, 18, 12]} />
          <meshStandardMaterial color="#789b96" roughness={1} />
        </mesh>
      ))}

      <group position={[-19, 8.4, -58]}>
        <mesh>
          <circleGeometry args={[6.4, 40]} />
          <meshBasicMaterial color="#f6c584" transparent opacity={0.16} depthWrite={false} />
        </mesh>
        <mesh position={[0, 0, 0.02]}>
          <circleGeometry args={[3.1, 40]} />
          <meshBasicMaterial color="#ffe0a4" transparent opacity={0.62} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <circleGeometry args={[2.2, 40]} />
          <meshBasicMaterial color="#fff0c8" />
        </mesh>
      </group>
      <mesh position={[20, 15, -62]}>
        <circleGeometry args={[1.7, 28]} />
          <meshBasicMaterial color="#fff9e8" transparent opacity={0.28} />
      </mesh>

      {BLOCKS.map((block, i) => (
        <CoastalBlock key={i} block={block} index={i} motion={motion} />
      ))}

      {PALMS.map(([x, z, s], i) => (
        <Palm key={i} position={[x, 0, z]} scale={s} />
      ))}
      {[
        [-13.8, 8.2, 1.7],
        [13.9, 8.4, 1.75],
        [-10.6, -8.4, 1.4],
        [10.8, -8.6, 1.45],
      ].map(([x, z, s], i) => (
        <Cedar3D key={`c${i}`} position={[x, 0, z]} scale={s} motion={motion} seed={i * 1.6} />
      ))}

      <group position={[0, 0, 1.1]}>
        <mesh position={[0, 0.12, 0]} receiveShadow>
          <cylinderGeometry args={[5.4, 5.8, 0.24, 56]} />
          <meshStandardMaterial color="#9fa983" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.3, 0]} receiveShadow>
          <cylinderGeometry args={[4.1, 4.4, 0.2, 48]} />
          <meshStandardMaterial color="#c4b98f" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.46, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[1.85, 2.15, 0.44, 32]} />
          <meshStandardMaterial color={PALETTE.stone} roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.69, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.18, 2.32, 48]} />
          <meshBasicMaterial color={PALETTE.gold} transparent opacity={0.5} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.035, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[5.15, 5.32, 64]} />
          <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.22} roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[5.42, 5.5, 64]} />
          <meshBasicMaterial color={PALETTE.red} transparent opacity={0.7} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[5.54, 5.6, 64]} />
          <meshBasicMaterial color={PALETTE.white} transparent opacity={0.55} side={THREE.DoubleSide} />
        </mesh>
        <Cedar3D position={[0, 0.68, 0]} scale={2.45} motion={motion} seed={3} />
      </group>

      <group position={[0, 4.5, 1.1]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.15, 0.035, 8, 56]} />
          <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.85} metalness={0.6} roughness={0.35} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0.9]}>
          <torusGeometry args={[2.65, 0.022, 8, 56]} />
          <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.6} transparent opacity={0.7} />
        </mesh>
        {[0, 1, 2, 3].map((i) => {
          const a = (i / 4) * Math.PI * 2 + Math.PI / 8;
          return (
            <mesh key={i} position={[Math.cos(a) * 2.15, Math.sin(a) * 0.9, Math.sin(a) * 2.15]}>
              <sphereGeometry args={[0.09, 10, 8]} />
              <meshStandardMaterial color={i % 2 ? PALETTE.white : PALETTE.red} emissive={i % 2 ? PALETTE.white : PALETTE.red} emissiveIntensity={1.2} />
            </mesh>
          );
        })}
      </group>
      <mesh position={[0, 2.9, 1.1]}>
        <coneGeometry args={[2.7, 6.4, 28, 1, true]} />
        <meshBasicMaterial color={PALETTE.gold} transparent opacity={0.025} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>

      <Flag3D position={[-6.6, 0, 4.6]} rotationY={0.35} />
      <Flag3D position={[6.7, 0, 4.5]} rotationY={-0.35} />

      {lampposts.map((lamp, i) => (
        <Lamp3D key={i} position={lamp.position} accent={lamp.accent} light={lamp.light} />
      ))}

      {benches.map((bench, i) => {
        const p = paletteFor(bench.seed);
        return (
          <group key={i}>
            <Bench3D position={bench.position} rotationY={bench.yaw} accent={PALETTE.greenSoft} />
            <Character
              position={[bench.position[0] - Math.sin(bench.yaw) * 0.05, 0.4, bench.position[2] - Math.cos(bench.yaw) * 0.05]}
              rotationY={bench.yaw}
              pose="sit"
              phase={bench.seed}
              skin={p.skin}
              hair={p.hair}
              outfit={p.outfit}
              accent={p.accent}
              pants={p.hair}
              glasses={i % 2 === 0}
              longHair={i % 3 === 1}
              headscarf={i === 2}
              simple={false}
              motion={motion}
            />
          </group>
        );
      })}

      {crowd.map((person, i) => {
        const p = paletteFor(person.seed);
        return (
          <Character
            key={i}
            position={[person.x, 0, person.z]}
            rotationY={person.yaw}
            pose={person.pose}
            phase={person.seed * 0.6}
            scale={0.95 + (i % 3) * 0.04}
            skin={p.skin}
            hair={p.hair}
            outfit={p.outfit}
            accent={p.accent}
            pants={p.hair}
            backpack={i === 1 || i === 4}
            longHair={i % 3 === 0}
            headscarf={i === 3}
            glasses={i === 2}
            suit={i === 5}
            motion={motion}
          />
        );
      })}

      {[
        { radius: 6.3, speed: 0.17, offset: 0.4, seed: 1 },
        { radius: 6.7, speed: 0.21, offset: 2.2, seed: 3 },
        { radius: 7.1, speed: 0.15, offset: 4.1, seed: 5 },
        { radius: 6.0, speed: 0.23, offset: 5.6, seed: 8 },
        { radius: 7.4, speed: 0.19, offset: 3.0, seed: 9 },
      ].map((w, i) => (
        <PromWalker key={i} {...w} motion={motion} />
      ))}

      {motion && (
        <Sparkles count={80} scale={[36, 10, 26]} size={1.7} speed={0.2} color={PALETTE.white} opacity={0.42} position={[0, 3.6, -2]} />
      )}
    </>
  );
}
