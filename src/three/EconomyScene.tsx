import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { PALETTE } from "./theme";
import { DistantCity } from "./DistantCity";
import {
  Cedar3D,
  CedarEmblem3D,
  Character,
  Flag3D,
  Gear3D,
  Lamp3D,
  Shuttle3D,
  paletteFor,
} from "./characters";

type HubKind = "grow" | "discover" | "make" | "welcome" | "connect" | "create" | "build";

type Hub = {
  kind: HubKind;
  pos: [number, number];
  accent: string;
  label: string;
};

const HUBS: Hub[] = [
  { kind: "grow", pos: [-11.5, -4.5], accent: PALETTE.greenSoft, label: "GROW" },
  { kind: "discover", pos: [-4.4, -12], accent: PALETTE.white, label: "DISCOVER" },
  { kind: "make", pos: [4.4, -12], accent: PALETTE.gold, label: "MAKE" },
  { kind: "welcome", pos: [11.5, -4.5], accent: PALETTE.red, label: "WELCOME" },
  { kind: "connect", pos: [10.6, 6.2], accent: PALETTE.redSoft, label: "CONNECT" },
  { kind: "create", pos: [3.8, 12], accent: PALETTE.greenPale, label: "CREATE" },
  { kind: "build", pos: [-4.4, 12], accent: PALETTE.cream, label: "BUILD" },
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
  intensity = 0.6,
}: {
  cols: number;
  rows: number;
  width: number;
  height: number;
  z: number;
  y: number;
  color: string;
  emissive: string;
  intensity?: number;
}) {
  return (
    <group position={[0, y, z]}>
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => {
          const x = -width / 2 + (c + 0.5) * (width / cols);
          const yy = height / 2 - (r + 0.5) * (height / rows);
          const lit = (r + c) % 3 !== 1;
          return (
            <mesh key={`${r}-${c}`} position={[x, yy, 0]}>
              <boxGeometry args={[(width / cols) * 0.6, (height / rows) * 0.5, 0.045]} />
              <meshStandardMaterial
                color={color}
                emissive={emissive}
                emissiveIntensity={lit ? intensity : intensity * 0.25}
                roughness={0.35}
                metalness={0.15}
              />
            </mesh>
          );
        }),
      )}
    </group>
  );
}

function ActiveAura({ accent, active, radius }: { accent: string; active: boolean; radius: number }) {
  if (!active) return null;
  return (
    <group>
      <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius, radius + 0.22, 56]} />
        <meshBasicMaterial color={accent} transparent opacity={0.85} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 2.4, 0]}>
        <cylinderGeometry args={[radius * 0.94, radius * 1.02, 5.2, 40, 1, true]} />
        <meshBasicMaterial color={accent} transparent opacity={0.04} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <pointLight position={[0, 3, 0]} intensity={9} distance={11} color={accent} />
    </group>
  );
}

function GrowHub({ accent, motion }: { accent: string; motion: boolean }) {
  const rows = useMemo(
    () =>
      Array.from({ length: 5 }).map((_, tier) =>
        Array.from({ length: 9 }).map((_, i) => ({
          x: -2.3 + i * 0.56,
          z: -1.2 + tier * 0.72,
          y: 0.32 + tier * 0.16,
          tone: i % 2 === 0 ? "#3f8c5b" : "#2f7a4f",
        })),
      ),
    [],
  );
  const farmer = paletteFor(7);
  return (
    <group>
      {rows.map((tier, ti) => (
        <group key={ti}>
          <RoundedBox args={[3.5, 0.16, 0.6]} radius={0.04} position={[0.1, 0.24 + ti * 0.16, -1.2 + ti * 0.72]} receiveShadow>
            <meshStandardMaterial color="#4a3f2a" roughness={0.95} />
          </RoundedBox>
          {tier.map((crop, ci) => (
            <mesh key={ci} position={[crop.x, crop.y + 0.1, crop.z]} castShadow>
              <sphereGeometry args={[0.13, 7, 6]} />
              <meshStandardMaterial color={crop.tone} roughness={0.85} />
            </mesh>
          ))}
        </group>
      ))}
      <group position={[-1.1, 0.3, 1.5]} rotation={[0, 0.2, 0]}>
        <RoundedBox args={[2.4, 1.3, 1.5]} radius={0.08} smoothness={2} position={[0, 0.65, 0]} castShadow>
          <meshStandardMaterial color="#cfe6c8" transparent opacity={0.28} roughness={0.15} metalness={0.1} />
        </RoundedBox>
        <mesh position={[0, 1.32, 0]} rotation={[0, 0, 0]}>
          <boxGeometry args={[2.5, 0.08, 1.6]} />
          <meshStandardMaterial color="#e8f2e0" transparent opacity={0.5} />
        </mesh>
        {[-0.8, 0, 0.8].map((x) => (
          <mesh key={x} position={[x, 0.66, 0]}>
            <boxGeometry args={[0.04, 1.28, 1.5]} />
            <meshStandardMaterial color="#d5e8cf" transparent opacity={0.35} />
          </mesh>
        ))}
        {[-0.5, 0, 0.5].map((x) => (
          <mesh key={`p${x}`} position={[x, 0.34, 0.2]} castShadow>
            <coneGeometry args={[0.14, 0.5, 6]} />
            <meshStandardMaterial color="#4f9c66" roughness={0.8} />
          </mesh>
        ))}
      </group>
      <mesh position={[1.3, 0.12, 1.7]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[3.6, 0.62]} />
        <meshStandardMaterial color="#1b4a52" emissive="#2b7f8c" emissiveIntensity={0.22} roughness={0.3} metalness={0.2} />
      </mesh>
      {[-1.4, -0.7, 0, 0.7, 1.4].map((x) => (
        <mesh key={x} position={[1.3 + x, 0.14, 2.07]}>
          <boxGeometry args={[0.6, 0.05, 0.08]} />
          <meshStandardMaterial color="#7fbfc8" emissive="#7fbfc8" emissiveIntensity={0.35} transparent opacity={0.7} />
        </mesh>
      ))}
      <mesh position={[1.3, 0.14, 1.34]}>
        <boxGeometry args={[3.6, 0.06, 0.12]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.25} />
      </mesh>
      <Character
        position={[1.7, 0.06, 0.4]}
        rotationY={-0.8}
        pose={motion ? "walk" : "stand"}
        phase={1.4}
        speed={0.5}
        skin={farmer.skin}
        hair={farmer.hair}
        outfit="#2f7a4f"
        accent="#e6dcc4"
        pants="#403626"
        headscarf={false}
        motion={motion}
      />
    </group>
  );
}

function DiscoverHub({ accent, motion }: { accent: string; motion: boolean }) {
  const dish = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (dish.current && motion) dish.current.rotation.y += delta * 0.18;
  });
  const researcher = paletteFor(12);
  return (
    <group>
      <RoundedBox args={[3.7, 0.3, 3.4]} radius={0.08} smoothness={2} position={[0, 0.15, 0]} receiveShadow>
        <meshStandardMaterial color="#c3bb98" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[2.7, 4.6, 2.6]} radius={0.12} smoothness={3} position={[0, 2.5, 0]} castShadow>
        <meshStandardMaterial color="#5b929a" roughness={0.45} metalness={0.22} />
      </RoundedBox>
      <WindowGrid cols={4} rows={7} width={2.25} height={3.8} z={1.32} y={2.55} color="#477f86" emissive="#a1d59a" intensity={0.65} />
      <mesh position={[0, 4.9, 0]} castShadow>
        <boxGeometry args={[2.9, 0.14, 2.8]} />
        <meshStandardMaterial color="#83aaa0" roughness={0.5} metalness={0.28} />
      </mesh>
      <group ref={dish} position={[0.55, 5.9, 0]}>
        <mesh position={[0, -0.35, 0]} rotation={[0.42, 0, 0]} castShadow>
          <sphereGeometry args={[0.56, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
          <meshStandardMaterial color="#d6ddcf" roughness={0.6} metalness={0.25} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -0.05, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.35, 6]} />
          <meshStandardMaterial color="#9fb6ac" metalness={0.6} />
        </mesh>
        <mesh position={[0, 0.18, 0]}>
          <sphereGeometry args={[0.06, 10, 8]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.1} />
        </mesh>
      </group>
      {[2.2, 3.4, 4.6].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.72 + (y - 2.2) * 0.06, 0.018, 6, 44]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.6} transparent opacity={0.55} />
        </mesh>
      ))}
      <mesh position={[0, 0.9, 1.34]}>
        <boxGeometry args={[1.1, 1.4, 0.06]} />
        <meshStandardMaterial color="#0b2b2e" emissive="#6fd0c2" emissiveIntensity={0.32} roughness={0.3} />
      </mesh>
      <Character
        position={[1.35, 0.06, 1.9]}
        rotationY={2.5}
        pose="idle"
        phase={2.1}
        skin={researcher.skin}
        hair={researcher.hair}
        outfit="#e6dcc4"
        accent="#2f7a4f"
        pants="#2b3330"
        glasses
        motion={motion}
      />
    </group>
  );
}

function MakeHub({ accent, motion }: { accent: string; motion: boolean }) {
  const worker = paletteFor(19);
  return (
    <group>
      <RoundedBox args={[5.2, 0.3, 3.6]} radius={0.08} smoothness={2} position={[0, 0.15, 0]} receiveShadow>
        <meshStandardMaterial color="#c3bb98" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[4.4, 2.15, 2.8]} radius={0.1} smoothness={2} position={[0, 1.35, 0]} castShadow>
        <meshStandardMaterial color="#3b4a3b" roughness={0.78} metalness={0.15} />
      </RoundedBox>
      {[-1.45, 0, 1.45].map((x, i) => (
        <mesh key={x} position={[x, 2.55, 0]} rotation={[0, 0, 0.36]} castShadow>
          <boxGeometry args={[1.5, 0.12, 2.95]} />
          <meshStandardMaterial color={i === 1 ? "#54663a" : "#465737"} roughness={0.7} />
        </mesh>
      ))}
      <WindowGrid cols={4} rows={1} width={3.4} height={0.8} z={1.42} y={1.6} color="#2a2413" emissive="#f3cf8b" intensity={0.7} />
      <Gear3D position={[1.65, 1.95, 1.46]} color={accent} scale={0.42} motion={motion} />
      {[-1.9, -1.35].map((x, i) => (
        <group key={x} position={[x, 0.3, -2.1]}>
          <mesh position={[0, 1.65, 0]} castShadow>
            <cylinderGeometry args={[0.52, 0.58, 3.3, 18]} />
            <meshStandardMaterial color="#c9c3ac" roughness={0.65} metalness={0.2} />
          </mesh>
          <mesh position={[0, 3.34, 0]} castShadow>
            <coneGeometry args={[0.6, 0.45, 18]} />
            <meshStandardMaterial color="#9d9a86" roughness={0.6} metalness={0.25} />
          </mesh>
          <mesh position={[0, 2.3, 0]}>
            <torusGeometry args={[0.56, 0.03, 6, 24]} />
            <meshStandardMaterial color={i === 0 ? PALETTE.green : PALETTE.red} emissive={i === 0 ? PALETTE.green : PALETTE.red} emissiveIntensity={0.35} />
          </mesh>
        </group>
      ))}
      <group position={[2.2, 0.34, -1.6]}>
        {[0, 0.5, 1].map((y) => (
          <mesh key={y} position={[0, y, 0]} castShadow>
            <boxGeometry args={[1.05, 0.42, 0.82]} />
            <meshStandardMaterial color={y === 0 ? PALETTE.red : y === 0.5 ? PALETTE.white : PALETTE.green} roughness={0.7} />
          </mesh>
        ))}
      </group>
      <Character
        position={[-1.1, 0.06, 1.9]}
        rotationY={2.3}
        pose="stand"
        phase={3.3}
        skin={worker.skin}
        hair={worker.hair}
        outfit="#3c5a3a"
        accent="#d9b06a"
        pants="#2a2f2a"
        simple
        motion={motion}
      />
    </group>
  );
}

function WelcomeHub({ accent, motion }: { accent: string; motion: boolean }) {
  const vendor = paletteFor(24);
  return (
    <group>
      <RoundedBox args={[4.4, 0.26, 3.6]} radius={0.08} smoothness={2} position={[0, 0.13, 0]} receiveShadow>
        <meshStandardMaterial color="#2b3a30" roughness={0.9} />
      </RoundedBox>
      {[-1.4, 1.4].map((x) => (
        <group key={x}>
          <mesh position={[x, 1.5, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.12, 2.8, 10]} />
            <meshStandardMaterial color="#c8bea2" roughness={0.75} />
          </mesh>
          <mesh position={[x, 2.86, 0]} castShadow>
            <boxGeometry args={[0.5, 0.18, 0.5]} />
            <meshStandardMaterial color="#b6ac90" roughness={0.7} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 2.8, 0]} castShadow>
        <boxGeometry args={[3.3, 0.14, 2.7]} />
        <meshStandardMaterial color="#c9b98e" roughness={0.8} />
      </mesh>
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} position={[-1.35 + i * 0.54, 2.68, 1.36]} rotation={[0, 0, 0.1]}>
          <boxGeometry args={[0.28, 0.42, 0.06]} />
          <meshStandardMaterial color={i % 2 === 0 ? PALETTE.red : PALETTE.white} roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, 2.66, 1.36]}>
        <boxGeometry args={[3.3, 0.28, 0.05]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.3} transparent opacity={0.85} />
      </mesh>
      {[-1.5, 0, 1.5].map((x, i) => (
        <group key={x} position={[x, 0.3, 1.3]}>
          <mesh position={[0, 0.42, 0]} castShadow>
            <boxGeometry args={[0.82, 0.12, 0.62]} />
            <meshStandardMaterial color="#6b5537" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.22, 0]}>
            <boxGeometry args={[0.76, 0.42, 0.56]} />
            <meshStandardMaterial color="#4a3b28" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.62, 0]}>
            <sphereGeometry args={[0.16, 10, 8]} />
            <meshStandardMaterial color={[PALETTE.red, PALETTE.green, PALETTE.gold][i]} emissive={[PALETTE.red, PALETTE.green, PALETTE.gold][i]} emissiveIntensity={0.2} roughness={0.7} />
          </mesh>
          <mesh position={[0, 1.15, 0]}>
            <sphereGeometry args={[0.11, 10, 8]} />
            <meshStandardMaterial color="#ffdca0" emissive="#ffdca0" emissiveIntensity={1.2} />
          </mesh>
        </group>
      ))}
      <Character
        position={[0.9, 0.06, -1.5]}
        rotationY={-0.4}
        pose="raise"
        phase={1.1}
        skin={vendor.skin}
        hair={vendor.hair}
        outfit="#8a2f2f"
        accent="#f4efe2"
        pants="#3a2f26"
        headscarf
        motion={motion}
      />
    </group>
  );
}

function ConnectHub({ accent, motion }: { accent: string; motion: boolean }) {
  const dockworker = paletteFor(31);
  const containers = useMemo(
    () =>
      [
        { x: -1.3, z: 1.3, y: 0.55, c: PALETTE.red },
        { x: -0.45, z: 1.3, y: 0.55, c: PALETTE.white },
        { x: -1.3, z: 1.3, y: 1.42, c: PALETTE.green },
        { x: 1.5, z: -1.4, y: 0.55, c: PALETTE.redSoft },
        { x: 0.65, z: -1.4, y: 0.55, c: PALETTE.green },
      ] as const,
    [],
  );
  return (
    <group>
      <RoundedBox args={[4.8, 0.24, 4.2]} radius={0.08} smoothness={2} position={[0, 0.12, 0]} receiveShadow>
        <meshStandardMaterial color="#3a3f34" roughness={0.9} />
      </RoundedBox>
      <mesh position={[0.2, 0.1, 1.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.8, 2.6]} />
        <meshStandardMaterial color="#153c46" emissive="#1d5a63" emissiveIntensity={0.2} roughness={0.25} metalness={0.35} />
      </mesh>
      {[0.4, 1.0, 1.6].map((y, i) => (
        <mesh key={y} position={[0.2, 0.11 + i * 0.005, 1.4]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[y, y + 0.04, 40]} />
          <meshBasicMaterial color={accent} transparent opacity={0.14 - i * 0.03} side={THREE.DoubleSide} />
        </mesh>
      ))}
      {[-1.75, -1.2].map((x) => (
        <group key={x} position={[x, 0.24, -0.9]}>
          <mesh position={[0, 1.7, 0]} castShadow>
            <boxGeometry args={[0.16, 3.4, 0.16]} />
            <meshStandardMaterial color="#8a805f" metalness={0.4} roughness={0.5} />
          </mesh>
          <mesh position={[0.75, 3.3, 0]} castShadow>
            <boxGeometry args={[1.7, 0.14, 0.14]} />
            <meshStandardMaterial color="#9d936d" metalness={0.4} roughness={0.5} />
          </mesh>
          <mesh position={[1.5, 2.9, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.8, 6]} />
            <meshStandardMaterial color="#c9c3ac" metalness={0.6} />
          </mesh>
          <mesh position={[1.5, 2.45, 0]} castShadow>
            <boxGeometry args={[0.28, 0.16, 0.28]} />
            <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.3} />
          </mesh>
        </group>
      ))}
      {containers.map((c, i) => (
        <group key={i} position={[c.x, c.y, c.z]}>
          <RoundedBox args={[0.8, 0.7, 0.55]} radius={0.03} castShadow>
            <meshStandardMaterial color={c.c} roughness={0.72} />
          </RoundedBox>
          {[-0.22, 0, 0.22].map((x) => (
            <mesh key={x} position={[x, 0, 0.29]}>
              <boxGeometry args={[0.03, 0.6, 0.02]} />
              <meshStandardMaterial color="#25302a" roughness={0.8} />
            </mesh>
          ))}
        </group>
      ))}
      <Character
        position={[-0.7, 0.06, 2.1]}
        rotationY={0.5}
        pose="walk"
        phase={2.8}
        speed={0.4}
        skin={dockworker.skin}
        hair={dockworker.hair}
        outfit="#4a6b52"
        accent="#c8362f"
        pants="#2b3330"
        motion={motion}
      />
    </group>
  );
}

function CreateHub({ accent, motion }: { accent: string; motion: boolean }) {
  const ring = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (ring.current && motion) ring.current.rotation.y += delta * 0.25;
  });
  const artist = paletteFor(38);
  return (
    <group>
      <RoundedBox args={[4.4, 0.26, 4]} radius={0.1} smoothness={2} position={[0, 0.13, 0]} receiveShadow>
        <meshStandardMaterial color="#22352c" roughness={0.88} />
      </RoundedBox>
      <mesh position={[0, 0.3, 0.4]} castShadow>
        <cylinderGeometry args={[1.5, 1.65, 0.32, 28]} />
        <meshStandardMaterial color="#5c5138" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.5, 0.4]}>
        <torusGeometry args={[1.35, 0.05, 8, 40]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.55} metalness={0.4} roughness={0.4} />
      </mesh>
      {Array.from({ length: 5 }).map((_, i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 1.55, 1.4 + (i % 2) * 0.5, Math.sin(a) * 1.55 + 0.4]} rotation={[0, -a, 0.1]} castShadow>
            <boxGeometry args={[0.6, 1.5 + (i % 2) * 0.5, 0.08]} />
            <meshStandardMaterial
              color={[PALETTE.green, PALETTE.red, PALETTE.white, PALETTE.greenSoft, PALETTE.gold][i]}
              emissive={[PALETTE.green, PALETTE.red, PALETTE.white, PALETTE.greenSoft, PALETTE.gold][i]}
              emissiveIntensity={0.22}
              roughness={0.5}
              transparent
              opacity={0.9}
            />
          </mesh>
        );
      })}
      <group ref={ring} position={[0, 2.5, 0.4]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.35, 0.022, 6, 44]} />
          <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.8} transparent opacity={0.7} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0.6, 0]}>
          <torusGeometry args={[1.05, 0.018, 6, 44]} />
          <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.7} transparent opacity={0.6} />
        </mesh>
      </group>
      {[-1.6, 1.6].map((x) => (
        <mesh key={x} position={[x, 1.2, -1.25]}>
          <sphereGeometry args={[0.1, 10, 8]} />
          <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.9} />
        </mesh>
      ))}
      <Character
        position={[0.6, 0.5, 0.4]}
        rotationY={-0.6}
        pose="cheer"
        phase={0.8}
        skin={artist.skin}
        hair={artist.hair}
        outfit="#2f7a4f"
        accent="#c8362f"
        pants="#2a2f2a"
        longHair
        motion={motion}
      />
    </group>
  );
}

function BuildHub({ accent, motion }: { accent: string; motion: boolean }) {
  const shopkeeper = paletteFor(45);
  const shops = useMemo(
    () => [
      { x: -1.35, h: 1.9, c: "#6b5a3d", a: PALETTE.red },
      { x: 0, h: 2.6, c: "#7a6647", a: PALETTE.green },
      { x: 1.35, h: 2.1, c: "#63533a", a: PALETTE.white },
    ],
    [],
  );
  return (
    <group>
      <RoundedBox args={[4.6, 0.26, 3.4]} radius={0.08} smoothness={2} position={[0, 0.13, 0]} receiveShadow>
        <meshStandardMaterial color="#22332a" roughness={0.9} />
      </RoundedBox>
      {shops.map((shop, i) => (
        <group key={i} position={[shop.x, 0.26, 0]}>
          <RoundedBox args={[1.18, shop.h, 2.1]} radius={0.07} smoothness={2} position={[0, shop.h / 2, 0]} castShadow>
            <meshStandardMaterial color={shop.c} roughness={0.82} />
          </RoundedBox>
          <mesh position={[0, shop.h + 0.1, 0]} castShadow>
            <boxGeometry args={[1.28, 0.12, 2.2]} />
            <meshStandardMaterial color="#2e3a30" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.72, 1.08]}>
            <boxGeometry args={[0.82, 0.9, 0.05]} />
            <meshStandardMaterial color="#0d2821" emissive={shop.a} emissiveIntensity={0.35} roughness={0.3} />
          </mesh>
          <mesh position={[0, 1.42, 1.18]} rotation={[0.18, 0, 0]} castShadow>
            <boxGeometry args={[1.02, 0.04, 0.5]} />
            <meshStandardMaterial color={shop.a} roughness={0.8} />
          </mesh>
          {Array.from({ length: Math.max(1, Math.floor(shop.h / 0.72)) }).map((_, r) => (
            <mesh key={r} position={[0, 1.86 + r * 0.55, 1.06]}>
              <boxGeometry args={[0.66, 0.22, 0.05]} />
              <meshStandardMaterial color="#2b2214" emissive="#f0d08a" emissiveIntensity={0.45} />
            </mesh>
          ))}
        </group>
      ))}
      <mesh position={[0, 0.27, 1.75]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.42, 0.6, 28]} />
        <meshBasicMaterial color={accent} transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
      <Character
        position={[-0.35, 0.06, 1.95]}
        rotationY={Math.PI}
        pose="idle"
        phase={3.7}
        skin={shopkeeper.skin}
        hair={shopkeeper.hair}
        outfit="#7f2a26"
        accent="#f4efe2"
        pants="#2f332c"
        motion={motion}
      />
    </group>
  );
}

function HubBuilding({ hub, active, motion }: { hub: Hub; active: boolean; motion: boolean }) {
  const [x, z] = hub.pos;
  const yaw = Math.atan2(-x, -z);
  return (
    <group position={[x, 0, z]} rotation={[0, yaw, 0]}>
      {hub.kind === "grow" && <GrowHub accent={hub.accent} motion={motion} />}
      {hub.kind === "discover" && <DiscoverHub accent={hub.accent} motion={motion} />}
      {hub.kind === "make" && <MakeHub accent={hub.accent} motion={motion} />}
      {hub.kind === "welcome" && <WelcomeHub accent={hub.accent} motion={motion} />}
      {hub.kind === "connect" && <ConnectHub accent={hub.accent} motion={motion} />}
      {hub.kind === "create" && <CreateHub accent={hub.accent} motion={motion} />}
      {hub.kind === "build" && <BuildHub accent={hub.accent} motion={motion} />}
      <ActiveAura accent={hub.accent} active={active} radius={3.5} />
    </group>
  );
}

function Walker({
  radius,
  speed,
  offset,
  seed,
  motion,
  scale = 1,
}: {
  radius: number;
  speed: number;
  offset: number;
  seed: number;
  motion: boolean;
  scale?: number;
}) {
  const group = useRef<THREE.Group>(null);
  const palette = paletteFor(seed);
  useFrame((state) => {
    if (!group.current) return;
    const t = motion ? state.clock.elapsedTime * speed + offset : offset;
    group.current.position.set(Math.cos(t) * radius, 0, Math.sin(t) * radius);
    group.current.rotation.y = -t - Math.PI / 2;
  });
  return (
    <group ref={group} position={[Math.cos(offset) * radius, 0, Math.sin(offset) * radius]}>
      <Character
        pose={motion ? "walk" : "stand"}
        phase={seed * 0.7}
        speed={0.9 + (seed % 4) * 0.08}
        scale={scale}
        skin={palette.skin}
        hair={palette.hair}
        outfit={palette.outfit}
        accent={palette.accent}
        pants={palette.hair}
        backpack={seed % 2 === 0}
        longHair={seed % 3 === 0}
        headscarf={seed % 5 === 0}
        simple={seed % 2 === 0}
        motion={motion}
      />
    </group>
  );
}

function Truck({ motion }: { motion: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    const t = motion ? state.clock.elapsedTime * 0.13 + 1.1 : 1.1;
    const r = 15.6;
    group.current.position.set(Math.cos(t) * r, 0.02, Math.sin(t) * r);
    group.current.rotation.y = -t;
  });
  return (
    <group ref={group} position={[Math.cos(1.1) * 15.6, 0.02, Math.sin(1.1) * 15.6]}>
      <RoundedBox args={[1.7, 1.05, 0.92]} radius={0.14} smoothness={3} position={[0, 0.78, 0]} castShadow>
        <meshStandardMaterial color="#26463c" roughness={0.6} metalness={0.15} />
      </RoundedBox>
      <mesh position={[0.55, 0.92, 0.47]}>
        <boxGeometry args={[0.5, 0.36, 0.03]} />
        <meshStandardMaterial color="#0c2421" emissive="#8fca9a" emissiveIntensity={0.5} roughness={0.2} />
      </mesh>
      <mesh position={[-0.35, 1.38, 0]} castShadow>
        <boxGeometry args={[0.9, 0.06, 0.78]} />
        <meshStandardMaterial color="#2f5548" roughness={0.6} />
      </mesh>
      {[
        [-0.52, -0.3],
        [-0.52, 0.3],
        [0.52, -0.3],
        [0.52, 0.3],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.3, z]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.26, 0.18, 12]} />
          <meshStandardMaterial color="#121a18" roughness={0.85} />
        </mesh>
      ))}
    </group>
  );
}

function ShuttleLoop({ motion }: { motion: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    const t = motion ? state.clock.elapsedTime * 0.2 + 3.5 : 3.5;
    group.current.position.set(Math.cos(t) * 8.4, 0.02, Math.sin(t) * 8.4);
    group.current.rotation.y = -t;
  });
  return (
    <group ref={group} position={[Math.cos(3.5) * 8.4, 0.02, Math.sin(3.5) * 8.4]}>
      <Shuttle3D accent="#8fca9a" />
    </group>
  );
}

function EconomyCamera({ focus, motion }: { focus: number; motion: boolean }) {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 1.4, 0));
  const desiredPos = useRef(new THREE.Vector3(0, 11, 22));
  const desiredTarget = useRef(new THREE.Vector3(0, 1.4, 0));

  useFrame((state, delta) => {
    const hub = HUBS[Math.max(0, Math.min(HUBS.length - 1, focus))] ?? HUBS[0];
    const [hx, hz] = hub.pos;
    const drift = motion ? Math.sin(state.clock.elapsedTime * 0.12) * 0.6 : 0;
    const bob = motion ? Math.sin(state.clock.elapsedTime * 0.48) * 0.14 : 0;
    desiredPos.current.set(
      hx * 0.42 + drift + pointer.x * 1.1,
      10.2 + bob + pointer.y * 0.5,
      21.5 + hz * 0.16,
    );
    desiredTarget.current.set(hx * 0.68, 1.6, hz * 0.68);
    const k = 1 - Math.pow(0.0016, Math.min(delta, 0.05));
    camera.position.lerp(desiredPos.current, k);
    target.current.lerp(desiredTarget.current, k);
    camera.lookAt(target.current);
  });
  return null;
}

function Ground() {
  const plots = useMemo(
    () =>
      HUBS.map((hub) => {
        const [x, z] = hub.pos;
        return { x, z, yaw: Math.atan2(x, z), length: Math.hypot(x, z) };
      }),
    [],
  );
  const crops = useMemo(
    () =>
      Array.from({ length: 46 }).map((_, i) => {
        const a = (i / 46) * Math.PI * 2;
        const r = 17 + (i % 5) * 1.4;
        return {
          x: Math.cos(a) * r,
          z: Math.sin(a) * r,
          s: 0.7 + (i % 4) * 0.25,
        };
      }),
    [],
  );
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[38, 72]} />
        <meshStandardMaterial color="#82b574" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <circleGeometry args={[19, 64]} />
        <meshStandardMaterial color="#bdc98d" roughness={0.95} />
      </mesh>
      {plots.map((plot, i) => (
        <mesh key={i} position={[plot.x / 2, 0.03, plot.z / 2]} rotation={[0, plot.yaw, 0]} receiveShadow>
          <boxGeometry args={[1.6, 0.035, plot.length * 0.82]} />
          <meshStandardMaterial color="#c3bc91" roughness={0.95} />
        </mesh>
      ))}
      {[3.2, 4.4, 5.6, 7.2].map((r) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.035, 0]}>
          <ringGeometry args={[r, r + 0.05, 72]} />
          <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.16} side={THREE.DoubleSide} />
        </mesh>
      ))}
      {crops.map((crop, i) => (
        <group key={i} position={[crop.x, 0.03, crop.z]} scale={crop.s}>
          <mesh position={[0, 0.18, 0]}>
            <cylinderGeometry args={[0.03, 0.04, 0.36, 5]} />
            <meshStandardMaterial color="#3b2c1a" roughness={1} />
          </mesh>
          <mesh position={[0, 0.46, 0]} castShadow>
            <coneGeometry args={[0.22, 0.62, 6]} />
            <meshStandardMaterial color={i % 3 === 0 ? "#1f5338" : "#2f7a4f"} roughness={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function EconomyWorld({ focus, motion }: { focus: number; motion: boolean }) {
  const activeIndex = Math.max(0, Math.min(HUBS.length - 1, focus));
  const activeHub = HUBS[activeIndex];

  const lamps = useMemo(
    () => [
      [-6.2, 0, 5.4],
      [6.2, 0, 5.4],
      [-6.2, 0, -5.4],
      [6.2, 0, -5.4],
      [0, 0, -8.2],
      [0, 0, 8.2],
    ] as [number, number, number][],
    [],
  );

  const trees = useMemo(
    () =>
      [
        [-16, 8, 1.8],
        [16, 8, 1.7],
        [-16.5, -9, 1.5],
        [16.5, -9, 1.6],
        [-8.5, 15.5, 1.4],
        [8.5, 15.5, 1.5],
        [-15.5, 0.5, 1.35],
        [15.5, 0.5, 1.4],
        [-2, -16.5, 1.3],
        [2.2, -16.5, 1.35],
      ] as [number, number, number][],
    [],
  );

  const containers = useMemo(
    () => [
      { x: 8.3, z: 8.6, c: PALETTE.red },
      { x: 9.1, z: 8.6, c: PALETTE.white },
      { x: 8.3, z: 8.6, c: PALETTE.green },
      { x: 13.4, z: 4.2, c: PALETTE.redSoft },
    ],
    [],
  );

  return (
    <>
      <color attach="background" args={["#a5d2ec"]} />
      <fog attach="fog" args={["#d6ebf3", 33, 76]} />
      <EconomyCamera focus={focus} motion={motion} />

      <hemisphereLight args={["#f2fbff", "#83a875", 1.0]} />
      <ambientLight intensity={0.62} color="#fff2df" />
      <directionalLight
        position={[12, 17, 10]}
        intensity={2.9}
        color="#ffe3b7"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-24}
        shadow-camera-right={24}
        shadow-camera-top={24}
        shadow-camera-bottom={-24}
        shadow-camera-near={1}
        shadow-camera-far={64}
        shadow-bias={-0.0006}
      />
      <directionalLight position={[-11, 8, -9]} intensity={0.9} color="#dcf1df" />
      <pointLight position={[0, 7, 0]} intensity={6} distance={24} color="#ffe0a8" />
      <pointLight position={[activeHub.pos[0], 4, activeHub.pos[1]]} intensity={9} distance={13} color={activeHub.accent} />

      <Ground />

      <mesh position={[-19, 10.5, -43]}>
        <circleGeometry args={[4.8, 40]} />
        <meshBasicMaterial color="#f6c584" transparent opacity={0.22} />
      </mesh>
      <mesh position={[-19, 10.5, -43]}>
        <circleGeometry args={[2.2, 40]} />
        <meshBasicMaterial color="#ffe1a8" transparent opacity={0.6} />
      </mesh>
      {[
        [-27, -36, 9, 4],
        [-12, -40, 12, 5],
        [8, -39, 10, 4.4],
        [27, -35, 11, 4.8],
        [-37, -31, 8, 3.6],
        [37, -31, 8, 3.4],
      ].map(([x, z, sx, sy], i) => (
        <mesh key={i} position={[x, sy * 0.2, z]} scale={[sx, sy, 5]}>
          <sphereGeometry args={[1, 16, 10]} />
          <meshStandardMaterial color="#91b68e" roughness={1} />
        </mesh>
      ))}

      <DistantCity motion={motion} position={[6, 0, -31]} rotationY={0} width={86} sea={false} trees={true} traffic="aircar" eco={true} />

      <group>
        <mesh position={[0, 0.2, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[2.05, 2.3, 0.4, 28]} />
          <meshStandardMaterial color="#2c453a" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.42, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.55, 2.72, 56]} />
          <meshBasicMaterial color={PALETTE.gold} transparent opacity={0.5} side={THREE.DoubleSide} />
        </mesh>
        <CedarEmblem3D position={[0, 3.1, 0]} scale={1.5} color={PALETTE.greenPale} />
        <Cedar3D position={[0, 0.4, 0]} scale={2.4} motion={motion} seed={3} />
        <Flag3D position={[2.9, 0.35, -1.4]} rotationY={0.5} />
        <Flag3D position={[-2.9, 0.35, -1.4]} rotationY={-0.5} />
        {[
          { p: paletteFor(51), x: 1.4, z: 1.9, yaw: 2.4 },
          { p: paletteFor(52), x: -1.5, z: 1.8, yaw: 3.6 },
          { p: paletteFor(53), x: 0.1, z: 2.6, yaw: 3.14 },
        ].map((person, i) => (
          <Character
            key={i}
            position={[person.x, 0.06, person.z]}
            rotationY={person.yaw}
            pose="idle"
            phase={i * 1.6}
            skin={person.p.skin}
            hair={person.p.hair}
            outfit={person.p.outfit}
            accent={person.p.accent}
            pants={person.p.hair}
            simple={i === 1}
            longHair={i === 0}
            motion={motion}
          />
        ))}
      </group>

      {HUBS.map((hub, i) => (
        <HubBuilding key={hub.kind} hub={hub} active={i === activeIndex} motion={motion} />
      ))}

      {containers.map((c, i) => (
        <mesh key={i} position={[c.x, 0.55 + (i === 2 ? 0.72 : 0), c.z]} castShadow>
          <boxGeometry args={[0.86, 0.7, 0.56]} />
          <meshStandardMaterial color={c.c} roughness={0.72} />
        </mesh>
      ))}

      {trees.map(([x, z, s], i) => (
        <Cedar3D key={i} position={[x, 0, z]} scale={s} motion={motion} seed={i * 1.7} />
      ))}

      {lamps.map((position, i) => (
        <Lamp3D key={i} position={position} accent={i % 2 === 0 ? "#f0d08a" : "#a7d8ff"} light={i % 3 === 0} />
      ))}

      {[
        { radius: 8.6, speed: 0.18, offset: 0.3, seed: 61 },
        { radius: 9.0, speed: 0.22, offset: 2.2, seed: 62 },
        { radius: 9.4, speed: 0.16, offset: 4.1, seed: 63 },
        { radius: 8.2, speed: 0.24, offset: 5.3, seed: 64 },
        { radius: 9.8, speed: 0.19, offset: 1.4, seed: 65 },
        { radius: 8.9, speed: 0.21, offset: 3.2, seed: 66 },
        { radius: 9.6, speed: 0.15, offset: 5.9, seed: 67 },
      ].map((w, i) => (
        <Walker key={i} {...w} motion={motion} scale={0.9 + (i % 3) * 0.06} />
      ))}

      <Truck motion={motion} />
      <ShuttleLoop motion={motion} />

      {motion && (
        <Sparkles count={80} scale={[38, 11, 30]} size={1.7} speed={0.22} color="#f4efe2" opacity={0.45} position={[0, 3.6, -2]} />
      )}
    </>
  );
}
