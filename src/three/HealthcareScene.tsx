import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { DistantCity } from "./DistantCity";
import {
  Bench3D,
  Cedar3D,
  CedarEmblem3D,
  Character,
  Flag3D,
  Gear3D,
  Lamp3D,
  paletteFor,
} from "./characters";
import { PALETTE } from "./theme";

type ServiceKind = "clinic" | "hospital" | "finance" | "pharmacy" | "rehab" | "research";
type Service = { kind: ServiceKind; pos: [number, number]; yaw: number; accent: string };

const SERVICES: Service[] = [
  { kind: "clinic", pos: [-9.5, -2.5], yaw: 0.3, accent: PALETTE.greenSoft },
  { kind: "hospital", pos: [0, -10], yaw: 0, accent: PALETTE.greenPale },
  { kind: "finance", pos: [9.5, -2.5], yaw: -0.3, accent: PALETTE.white },
  { kind: "pharmacy", pos: [10.5, 6], yaw: -1.05, accent: PALETTE.greenSoft },
  { kind: "rehab", pos: [0, 10.5], yaw: Math.PI, accent: PALETTE.greenPale },
  { kind: "research", pos: [-10.5, 6], yaw: 1.05, accent: PALETTE.greenSoft },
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
  intensity = 0.55,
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
          return (
            <mesh key={`${r}-${c}`} position={[x, yy, 0]}>
              <boxGeometry args={[(width / cols) * 0.62, (height / rows) * 0.5, 0.045]} />
              <meshStandardMaterial
                color={color}
                emissive={emissive}
                emissiveIntensity={intensity}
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

function CrossEmblem({ color, emissive, scale = 1 }: { color: string; emissive: string; scale?: number }) {
  return (
    <group scale={scale}>
      <mesh>
        <boxGeometry args={[0.82, 0.24, 0.07]} />
        <meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={0.7} roughness={0.4} />
      </mesh>
      <mesh>
        <boxGeometry args={[0.24, 0.82, 0.07]} />
        <meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={0.7} roughness={0.4} />
      </mesh>
    </group>
  );
}

function Helicopter({ motion }: { motion: boolean }) {
  const rotor = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (rotor.current && motion) rotor.current.rotation.y += delta * 9;
  });
  return (
    <group position={[0, 0.05, 0]}>
      <RoundedBox args={[1.15, 0.56, 0.66]} radius={0.2} smoothness={3} position={[0, 0.5, 0]} castShadow>
        <meshStandardMaterial color={PALETTE.white} roughness={0.45} metalness={0.2} />
      </RoundedBox>
      <mesh position={[0, 0.58, 0.3]}>
        <sphereGeometry args={[0.19, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#203a3e" emissive="#79c6d4" emissiveIntensity={0.25} roughness={0.2} metalness={0.3} />
      </mesh>
      <mesh position={[0.82, 0.6, 0]} castShadow>
        <boxGeometry args={[1.05, 0.12, 0.14]} />
        <meshStandardMaterial color={PALETTE.white} roughness={0.5} />
      </mesh>
      <group ref={rotor} position={[0, 0.88, 0]}>
        <mesh rotation={[0, 0.4, 0]}>
          <boxGeometry args={[2.1, 0.035, 0.09]} />
          <meshStandardMaterial color="#2c3a33" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh rotation={[0, 0.4 + Math.PI / 2, 0]}>
          <boxGeometry args={[2.1, 0.035, 0.09]} />
          <meshStandardMaterial color="#2c3a33" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.06, 0.08, 0.16, 8]} />
          <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.4} />
        </mesh>
      </group>
      {[-0.34, 0.34].map((x) => (
        <mesh key={x} position={[x, 0.16, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.035, 0.035, 0.72, 6]} />
          <meshStandardMaterial color="#2c3a33" metalness={0.5} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

function Ambulance({ position, rotationY = 0 }: { position: [number, number, number]; rotationY?: number }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <RoundedBox args={[2.2, 1.0, 1.0]} radius={0.2} smoothness={3} position={[0, 0.74, 0]} castShadow>
        <meshStandardMaterial color={PALETTE.white} roughness={0.5} metalness={0.12} />
      </RoundedBox>
      <mesh position={[-0.62, 0.82, 0.512]}>
        <boxGeometry args={[0.72, 0.34, 0.03]} />
        <meshStandardMaterial color="#163237" emissive="#6fbac6" emissiveIntensity={0.3} roughness={0.25} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side} position={[0, 0.8, side * 0.507]}>
          <mesh position={[0, -0.33, 0]}>
            <boxGeometry args={[2.14, 0.15, 0.02]} />
            <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.35} />
          </mesh>
          <CrossEmblem color={PALETTE.red} emissive={PALETTE.red} scale={0.42} />
        </group>
      ))}
      <mesh position={[0.05, 1.29, 0]} castShadow>
        <boxGeometry args={[0.7, 0.1, 0.36]} />
        <meshStandardMaterial color="#24322e" roughness={0.6} />
      </mesh>
      <mesh position={[-0.16, 1.37, 0]}>
        <boxGeometry args={[0.22, 0.1, 0.26]} />
        <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={1.4} />
      </mesh>
      <mesh position={[0.18, 1.37, 0]}>
        <boxGeometry args={[0.22, 0.1, 0.26]} />
        <meshStandardMaterial color="#d9ecff" emissive="#bfe0ff" emissiveIntensity={1.1} />
      </mesh>
      {[
        [-0.72, -0.5],
        [-0.72, 0.5],
        [0.72, -0.5],
        [0.72, 0.5],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.32, z]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 0.18, 14]} />
          <meshStandardMaterial color="#131a18" roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[-1.03, 0.6, 0]}>
        <sphereGeometry args={[0.12, 10, 8]} />
        <meshStandardMaterial color="#fff1c6" emissive="#ffe5a8" emissiveIntensity={1} />
      </mesh>
    </group>
  );
}

function Hospital({ active, motion }: { active: boolean; motion: boolean }) {
  return (
    <group>
      <RoundedBox args={[7.2, 0.3, 5.2]} radius={0.08} smoothness={2} position={[0, 0.15, 0]} receiveShadow>
        <meshStandardMaterial color="#1c2c27" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[3.5, 4.6, 3.1]} radius={0.14} smoothness={3} position={[-0.7, 2.6, 0]} castShadow>
        <meshStandardMaterial color={PALETTE.cream} roughness={0.72} />
      </RoundedBox>
      <RoundedBox args={[2.6, 2.7, 2.7]} radius={0.12} smoothness={3} position={[2.35, 1.65, 0.35]} castShadow>
        <meshStandardMaterial color="#d8d3c0" roughness={0.75} />
      </RoundedBox>
      <mesh position={[-0.7, 5.0, 0]} castShadow>
        <boxGeometry args={[3.8, 0.18, 3.35]} />
        <meshStandardMaterial color="#c2bca8" roughness={0.8} />
      </mesh>
      <mesh position={[2.35, 3.08, 0.35]} castShadow>
        <boxGeometry args={[2.85, 0.16, 2.9]} />
        <meshStandardMaterial color="#c2bca8" roughness={0.8} />
      </mesh>
      <WindowGrid cols={4} rows={6} width={2.7} height={3.3} z={1.57} y={2.8} color="#12333b" emissive="#9fd7e0" intensity={0.55} />
      <WindowGrid cols={2} rows={2} width={1.6} height={1.2} z={1.72} y={1.9} color="#12333b" emissive="#9fd7e0" intensity={0.5} />
      <mesh position={[-0.7, 4.15, 1.65]}>
        <boxGeometry args={[1.1, 1.1, 0.08]} />
        <meshStandardMaterial color={PALETTE.white} roughness={0.6} />
      </mesh>
      <group position={[-0.7, 4.15, 1.7]}>
        <CrossEmblem color={PALETTE.red} emissive={PALETTE.red} scale={0.92} />
      </group>
      <mesh position={[-0.7, 1.42, 1.9]} castShadow>
        <boxGeometry args={[2.7, 0.14, 1.15]} />
        <meshStandardMaterial color="#e7e1cd" roughness={0.7} />
      </mesh>
      <mesh position={[-0.7, 0.82, 1.62]}>
        <boxGeometry args={[1.25, 1.4, 0.06]} />
        <meshStandardMaterial color="#0f2b30" emissive="#6fbac6" emissiveIntensity={0.28} roughness={0.3} />
      </mesh>
      {[-1.85, 0.45].map((x) => (
        <mesh key={x} position={[x, 0.66, 2.42]} castShadow>
          <cylinderGeometry args={[0.07, 0.08, 1.35, 8]} />
          <meshStandardMaterial color="#cfc9b6" roughness={0.7} />
        </mesh>
      ))}
      <mesh position={[2.35, 1.32, 2.15]} castShadow>
        <boxGeometry args={[2.5, 0.12, 1.1]} />
        <meshStandardMaterial color="#e7e1cd" roughness={0.7} />
      </mesh>
      <mesh position={[2.35, 1.68, 2.16]}>
        <boxGeometry args={[2.1, 0.1, 0.14]} />
        <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.5} />
      </mesh>
      <group position={[-4.2, 0.06, -1.3]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.35, 36]} />
          <meshStandardMaterial color="#20352d" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.12, 1.32, 40]} />
          <meshBasicMaterial color={PALETTE.white} transparent opacity={0.65} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[-0.34, 0.16, 0]}>
          <boxGeometry args={[0.16, 0.35, 0.05]} />
          <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[0.34, 0.16, 0]}>
          <boxGeometry args={[0.16, 0.35, 0.05]} />
          <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[0, 0.16, 0]}>
          <boxGeometry args={[0.56, 0.1, 0.05]} />
          <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.4} />
        </mesh>
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 1.22, 0.04, Math.sin(a) * 1.22]}>
              <sphereGeometry args={[0.045, 8, 6]} />
              <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={1.2} />
            </mesh>
          );
        })}
        <group position={[0, 0.35, 0]}>
          <Helicopter motion={motion} />
        </group>
      </group>
      <Ambulance position={[2.5, 0, 3.2]} rotationY={0.06} />
      {active && <pointLight position={[-0.5, 2.8, 3.2]} intensity={10} distance={11} color={PALETTE.greenSoft} />}
      {active && <pointLight position={[2.3, 1.4, 3]} intensity={6} distance={7} color={PALETTE.redSoft} />}
    </group>
  );
}

function CommunityClinic({ active }: { active: boolean }) {
  return (
    <group>
      <RoundedBox args={[4.4, 0.3, 3.6]} radius={0.08} smoothness={2} position={[0, 0.15, 0]} receiveShadow>
        <meshStandardMaterial color="#1c2c27" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[3.7, 2.5, 2.9]} radius={0.16} smoothness={3} position={[0, 1.55, 0]} castShadow>
        <meshStandardMaterial color="#ded8c4" roughness={0.78} />
      </RoundedBox>
      <mesh position={[0, 2.9, 0]} rotation={[0, 0, 0]} castShadow>
        <boxGeometry args={[4.0, 0.16, 3.2]} />
        <meshStandardMaterial color="#c9c2ac" roughness={0.8} />
      </mesh>
      <mesh position={[0, 3.12, 0]} rotation={[0, 0, 0.045]} castShadow>
        <boxGeometry args={[4.1, 0.1, 3.3]} />
        <meshStandardMaterial color={PALETTE.green} roughness={0.75} />
      </mesh>
      <WindowGrid cols={3} rows={2} width={2.5} height={1.15} z={1.47} y={1.75} color="#12333b" emissive="#c9e9d0" intensity={0.5} />
      <mesh position={[0, 1.35, 1.75]} castShadow>
        <boxGeometry args={[2.0, 0.12, 0.9]} />
        <meshStandardMaterial color="#e7e1cd" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.8, 1.48]}>
        <boxGeometry args={[1.05, 1.3, 0.06]} />
        <meshStandardMaterial color="#0f2b30" emissive="#8fd0b5" emissiveIntensity={0.22} roughness={0.3} />
      </mesh>
      <group position={[0, 2.62, 1.5]}>
        <CrossEmblem color={PALETTE.white} emissive={PALETTE.greenPale} scale={0.72} />
      </group>
      <mesh position={[0.62, 1.28, 1.68]}>
        <boxGeometry args={[0.5, 0.22, 0.03]} />
        <meshStandardMaterial color="#1c3a30" emissive={PALETTE.greenSoft} emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[-1.62, 0.42, 2.12]} rotation={[0, 0, -0.17]} castShadow>
        <boxGeometry args={[1.2, 0.08, 0.9]} />
        <meshStandardMaterial color="#8a7f68" roughness={0.85} />
      </mesh>
      {active && <pointLight position={[0, 2.2, 2.7]} intensity={8} distance={9} color={PALETTE.greenSoft} />}
    </group>
  );
}

function FinanceHub({ active, motion }: { active: boolean; motion: boolean }) {
  const ring = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (ring.current && motion) ring.current.rotation.y += delta * 0.3;
  });
  return (
    <group>
      <RoundedBox args={[4.6, 0.3, 3.8]} radius={0.08} smoothness={2} position={[0, 0.15, 0]} receiveShadow>
        <meshStandardMaterial color="#1d2b26" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[3.9, 2.3, 2.9]} radius={0.1} smoothness={2} position={[0, 1.5, 0]} castShadow>
        <meshStandardMaterial color="#cfc7b0" roughness={0.82} />
      </RoundedBox>
      {[-1.5, -0.5, 0.5, 1.5].map((x) => (
        <group key={x} position={[x, 0, 1.35]}>
          <mesh position={[0, 1.32, 0]} castShadow>
            <cylinderGeometry args={[0.16, 0.19, 2.3, 14]} />
            <meshStandardMaterial color="#e4dcc6" roughness={0.75} />
          </mesh>
          <mesh position={[0, 2.5, 0]} castShadow>
            <boxGeometry args={[0.46, 0.14, 0.46]} />
            <meshStandardMaterial color="#d3c9ae" roughness={0.75} />
          </mesh>
          <mesh position={[0, 0.14, 0]} castShadow>
            <boxGeometry args={[0.5, 0.2, 0.5]} />
            <meshStandardMaterial color="#b8ad92" roughness={0.8} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 2.75, 0]} castShadow>
        <boxGeometry args={[4.2, 0.2, 3.1]} />
        <meshStandardMaterial color="#c2b89c" roughness={0.8} />
      </mesh>
      <mesh position={[0, 3.02, 0]} rotation={[Math.PI / 4, 0, 0]} castShadow>
        <coneGeometry args={[2.75, 0.7, 4]} />
        <meshStandardMaterial color="#8a7f68" roughness={0.82} />
      </mesh>
      <mesh position={[0, 1.5, -1.46]}>
        <boxGeometry args={[2.2, 1.1, 0.05]} />
        <meshStandardMaterial color="#183029" emissive={PALETTE.greenSoft} emissiveIntensity={0.2} roughness={0.35} />
      </mesh>
      <group ref={ring} position={[0, 3.85, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.72, 0.045, 8, 32]} />
          <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.6} metalness={0.6} roughness={0.35} />
        </mesh>
        {[0, 1, 2].map((i) => {
          const a = (i / 3) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 0.72, 0.12, Math.sin(a) * 0.72]}>
              <sphereGeometry args={[0.1, 12, 10]} />
              <meshStandardMaterial color={PALETTE.greenPale} emissive={PALETTE.greenSoft} emissiveIntensity={0.8} metalness={0.3} />
            </mesh>
          );
        })}
      </group>
      {active && <pointLight position={[0, 2.4, 2.8]} intensity={8} distance={9} color={PALETTE.greenSoft} />}
    </group>
  );
}

function PharmacyHub({ active }: { active: boolean }) {
  const bottles = useMemo(
    () => [
      { x: -1.35, h: 0.5, r: 0.14, c: "#b8493f" },
      { x: -0.95, h: 0.68, r: 0.12, c: "#3d7d58" },
      { x: -0.55, h: 0.42, r: 0.16, c: "#e6dcc4" },
      { x: 1.1, h: 0.58, r: 0.13, c: "#4a7d8a" },
    ],
    [],
  );
  return (
    <group>
      <RoundedBox args={[4.8, 0.3, 3.8]} radius={0.08} smoothness={2} position={[0, 0.15, 0]} receiveShadow>
        <meshStandardMaterial color="#1c2c27" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[4.1, 2.4, 3.0]} radius={0.2} smoothness={3} position={[0, 1.5, 0]} castShadow>
        <meshStandardMaterial color="#d7d2bf" roughness={0.76} />
      </RoundedBox>
      <mesh position={[0, 2.84, 0]} castShadow>
        <boxGeometry args={[4.35, 0.16, 3.2]} />
        <meshStandardMaterial color="#c3bda9" roughness={0.8} />
      </mesh>
      <WindowGrid cols={3} rows={2} width={2.7} height={1.0} z={1.52} y={1.6} color="#12333b" emissive="#d4efd6" intensity={0.55} />
      <group position={[0, 3.4, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.0, 0.3, 0.18]} />
          <meshStandardMaterial color={PALETTE.green} emissive={PALETTE.greenSoft} emissiveIntensity={0.7} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.3, 1.0, 0.18]} />
          <meshStandardMaterial color={PALETTE.green} emissive={PALETTE.greenSoft} emissiveIntensity={0.7} />
        </mesh>
      </group>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[-1.5 + i * 1.5, 2.5, 1.55]}>
          <boxGeometry args={[1.15, 0.26, 0.06]} />
          <meshStandardMaterial color={i === 1 ? PALETTE.white : PALETTE.red} roughness={0.7} />
        </mesh>
      ))}
      <mesh position={[0.5, 1.72, 1.6]}>
        <boxGeometry args={[1.7, 0.06, 0.5]} />
        <meshStandardMaterial color="#b9b19b" roughness={0.7} />
      </mesh>
      {bottles.map((b, i) => (
        <group key={i} position={[b.x, 1.76, 1.6]}>
          <mesh position={[0, b.h / 2, 0]} castShadow>
            <cylinderGeometry args={[b.r, b.r, b.h, 14]} />
            <meshStandardMaterial color={b.c} roughness={0.5} metalness={0.1} />
          </mesh>
          <mesh position={[0, b.h + 0.05, 0]}>
            <cylinderGeometry args={[b.r * 0.55, b.r * 0.6, 0.1, 10]} />
            <meshStandardMaterial color={PALETTE.white} roughness={0.6} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.8, 1.52]}>
        <boxGeometry args={[1.15, 1.3, 0.06]} />
        <meshStandardMaterial color="#0f2b30" emissive="#8fd0b5" emissiveIntensity={0.25} roughness={0.3} />
      </mesh>
      {active && <pointLight position={[0, 2.6, 2.8]} intensity={8} distance={9} color={PALETTE.greenSoft} />}
    </group>
  );
}

function RehabGarden({ active, motion }: { active: boolean; motion: boolean }) {
  const lantern = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (lantern.current && motion) lantern.current.position.y = 2.35 + Math.sin(state.clock.elapsedTime * 0.8) * 0.05;
  });
  return (
    <group>
      <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[3.2, 40]} />
        <meshStandardMaterial color="#1b3529" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.09, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.75, 3.05, 48]} />
        <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.2} roughness={0.7} />
      </mesh>
      {[
        [-2.0, -1.6],
        [2.0, -1.6],
        [-2.0, 1.6],
        [2.0, 1.6],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 1.5, 0]} castShadow>
            <cylinderGeometry args={[0.11, 0.14, 3, 10]} />
            <meshStandardMaterial color="#c8bfa6" roughness={0.75} />
          </mesh>
          <mesh position={[0, 3.0, 0]}>
            <sphereGeometry args={[0.1, 8, 6]} />
            <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.8} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 3.12, 0]} castShadow>
        <cylinderGeometry args={[2.85, 3.0, 0.18, 32]} />
        <meshStandardMaterial color="#2c4a3b" roughness={0.82} />
      </mesh>
      <mesh position={[0, 3.28, 0]}>
        <cylinderGeometry args={[0.9, 2.5, 0.5, 32, 1, true]} />
        <meshStandardMaterial color={PALETTE.green} roughness={0.8} side={THREE.DoubleSide} transparent opacity={0.5} />
      </mesh>
      {[
        [0.9, 0, 0],
        [-0.9, 0, 0],
        [0, 0, 0.9],
        [0, 0, -0.9],
      ].map(([x, , z], i) => (
        <group key={i} position={[x, 2.05, z]} rotation={[0, i >= 2 ? Math.PI / 2 : 0, 0]}>
          <mesh>
            <torusGeometry args={[0.8, 0.05, 8, 24, Math.PI]} />
            <meshStandardMaterial color="#d8cfb6" roughness={0.7} />
          </mesh>
        </group>
      ))}
      <group position={[0, 0.09, 0.1]}>
        <mesh position={[0, 0.22, 0]} castShadow>
          <cylinderGeometry args={[0.72, 0.85, 0.44, 24]} />
          <meshStandardMaterial color="#8f8873" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.66, 28]} />
          <meshStandardMaterial color="#2e6170" roughness={0.2} metalness={0.35} emissive="#3f7c86" emissiveIntensity={0.18} />
        </mesh>
        <mesh position={[0, 0.62, 0]}>
          <cylinderGeometry args={[0.035, 0.045, 0.55, 8]} />
          <meshStandardMaterial color="#9fb6ac" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.92, 0]}>
          <sphereGeometry args={[0.07, 10, 8]} />
          <meshStandardMaterial color={PALETTE.greenPale} emissive={PALETTE.greenPale} emissiveIntensity={0.9} />
        </mesh>
      </group>
      <group ref={lantern} position={[1.7, 2.35, -0.9]}>
        <mesh>
          <sphereGeometry args={[0.22, 12, 10]} />
          <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={1.2} transparent opacity={0.85} />
        </mesh>
        <mesh position={[0, 0.28, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.35, 6]} />
          <meshStandardMaterial color="#2c3a33" metalness={0.4} roughness={0.5} />
        </mesh>
      </group>
      <Bench3D position={[-1.9, 0, 0.2]} rotationY={1.4} accent={PALETTE.greenPale} scale={0.9} />
      <Bench3D position={[1.9, 0, 0.2]} rotationY={-1.4} accent={PALETTE.greenPale} scale={0.9} />
      {[
        [-2.4, -0.7, 0.5],
        [2.4, -0.7, 0.45],
        [-1.4, 2.2, 0.4],
        [1.5, 2.2, 0.5],
        [2.5, 0.9, 0.35],
      ].map(([x, z, s], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 0.18 * s, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.09, 0.36 * s, 6]} />
            <meshStandardMaterial color="#40301f" roughness={0.95} />
          </mesh>
          <mesh position={[0, 0.42 * s, 0]} castShadow>
            <sphereGeometry args={[0.3 * s, 10, 8]} />
            <meshStandardMaterial color={i % 2 ? "#2f7a4f" : "#3d8a5c"} roughness={0.9} />
          </mesh>
          {i % 3 === 0 && (
            <mesh position={[0.12, 0.62 * s, 0.16]}>
              <sphereGeometry args={[0.055, 8, 6]} />
              <meshStandardMaterial color={PALETTE.redSoft} emissive={PALETTE.redSoft} emissiveIntensity={0.5} />
            </mesh>
          )}
        </group>
      ))}
      {active && <pointLight position={[0, 1.6, 0.6]} intensity={7} distance={9} color={PALETTE.greenPale} />}
      {active && <pointLight position={[1.7, 2.3, -0.9]} intensity={4} distance={5} color={PALETTE.gold} />}
    </group>
  );
}

function ResearchLab({ active, motion }: { active: boolean; motion: boolean }) {
  const ring = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (ring.current && motion) ring.current.rotation.y += delta * 0.2;
  });
  return (
    <group>
      <RoundedBox args={[3.9, 0.3, 3.7]} radius={0.08} smoothness={2} position={[0, 0.15, 0]} receiveShadow>
        <meshStandardMaterial color="#bac5a3" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[2.9, 4.2, 2.9]} radius={0.12} smoothness={3} position={[0, 2.35, 0]} castShadow>
        <meshStandardMaterial color="#5c929b" roughness={0.4} metalness={0.22} />
      </RoundedBox>
      <WindowGrid cols={4} rows={6} width={2.45} height={3.5} z={1.46} y={2.45} color="#477f86" emissive={PALETTE.greenSoft} intensity={0.62} />
      <mesh position={[0, 4.56, 0]} castShadow>
        <boxGeometry args={[3.1, 0.14, 3.1]} />
        <meshStandardMaterial color="#83aaa0" roughness={0.5} metalness={0.28} />
      </mesh>
      <mesh position={[0.66, 5.08, 0]} rotation={[0.45, 0, 0]} castShadow>
        <sphereGeometry args={[0.46, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.54]} />
        <meshStandardMaterial color="#d8ddd0" roughness={0.6} metalness={0.2} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0.66, 5.08, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.6, 6]} />
        <meshStandardMaterial color="#9fb6ac" metalness={0.6} />
      </mesh>
      <group ref={ring} position={[0, 3.4, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.0, 0.022, 6, 48]} />
          <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.8} transparent opacity={0.75} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0.5, 0]}>
          <torusGeometry args={[1.65, 0.016, 6, 48]} />
          <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.5} transparent opacity={0.5} />
        </mesh>
      </group>
      <Gear3D position={[0, 1.55, 1.58]} color={PALETTE.greenSoft} scale={0.42} motion={motion} />
      <mesh position={[0, 0.78, 1.55]}>
        <boxGeometry args={[1.25, 1.15, 0.06]} />
        <meshStandardMaterial color="#0f2b2e" emissive={PALETTE.greenSoft} emissiveIntensity={0.22} roughness={0.3} />
      </mesh>
      {active && <pointLight position={[0, 2.9, 2.6]} intensity={9} distance={10} color={PALETTE.greenSoft} />}
    </group>
  );
}

function ServiceBuilding({ service, active, motion }: { service: Service; active: boolean; motion: boolean }) {
  const [x, z] = service.pos;
  return (
    <group position={[x, 0, z]} rotation={[0, service.yaw, 0]}>
      {service.kind === "clinic" && <CommunityClinic active={active} />}
      {service.kind === "hospital" && <Hospital active={active} motion={motion} />}
      {service.kind === "finance" && <FinanceHub active={active} motion={motion} />}
      {service.kind === "pharmacy" && <PharmacyHub active={active} />}
      {service.kind === "rehab" && <RehabGarden active={active} motion={motion} />}
      {service.kind === "research" && <ResearchLab active={active} motion={motion} />}
      {active && (
        <>
          <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[3.1, 3.36, 48]} />
            <meshBasicMaterial color={service.accent} transparent opacity={0.85} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 2.1, 0]}>
            <cylinderGeometry args={[3.0, 3.2, 4.2, 40, 1, true]} />
            <meshBasicMaterial color={service.accent} transparent opacity={0.035} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
        </>
      )}
    </group>
  );
}

function WheelchairUser({
  position,
  rotationY = 0,
  seed,
  motion,
}: {
  position: [number, number, number];
  rotationY?: number;
  seed: number;
  motion: boolean;
}) {
  const palette = paletteFor(seed);
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {[-0.29, 0.29].map((x) => (
        <mesh key={x} position={[x, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.27, 0.035, 8, 20]} />
          <meshStandardMaterial color="#1d2522" roughness={0.7} metalness={0.3} />
        </mesh>
      ))}
      <mesh position={[0, 0.46, -0.02]} castShadow>
        <boxGeometry args={[0.46, 0.08, 0.46]} />
        <meshStandardMaterial color="#24463a" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.72, -0.24]} castShadow>
        <boxGeometry args={[0.46, 0.48, 0.07]} />
        <meshStandardMaterial color="#24463a" roughness={0.7} />
      </mesh>
      {[-0.24, 0.24].map((x) => (
        <mesh key={x} position={[x, 0.27, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.28, 6]} />
          <meshStandardMaterial color="#9fb6ac" metalness={0.5} roughness={0.4} />
        </mesh>
      ))}
      <mesh position={[0, 0.14, 0.3]}>
        <boxGeometry args={[0.34, 0.04, 0.2]} />
        <meshStandardMaterial color="#1d2522" roughness={0.8} />
      </mesh>
      <Character
        position={[0, 0.44, 0.02]}
        pose="sit"
        phase={seed * 0.6}
        scale={0.94}
        skin={palette.skin}
        hair={palette.hair}
        outfit={palette.outfit}
        accent={palette.accent}
        pants={palette.hair}
        headscarf={seed % 2 === 0}
        longHair={seed % 3 === 0}
        motion={motion}
      />
    </group>
  );
}

function Walker({
  radius,
  speed,
  offset,
  seed,
  motion,
  role = "patient",
}: {
  radius: number;
  speed: number;
  offset: number;
  seed: number;
  motion: boolean;
  role?: "patient" | "nurse" | "doctor";
}) {
  const group = useRef<THREE.Group>(null);
  const palette = paletteFor(seed);
  useFrame((state) => {
    if (!group.current) return;
    const t = motion ? state.clock.elapsedTime * speed + offset : offset;
    group.current.position.set(Math.cos(t) * radius, 0, Math.sin(t) * radius);
    group.current.rotation.y = -t;
  });
  const uniform = role !== "patient";
  return (
    <group ref={group} position={[Math.cos(offset) * radius, 0, Math.sin(offset) * radius]}>
      <Character
        pose={motion ? "walk" : "stand"}
        phase={seed * 0.7}
        speed={0.9 + (seed % 4) * 0.08}
        scale={0.95}
        skin={palette.skin}
        hair={palette.hair}
        outfit={uniform ? (role === "nurse" ? PALETTE.white : "#e8e2cf") : palette.outfit}
        accent={uniform ? PALETTE.green : palette.accent}
        pants={uniform ? "#cfe0d8" : palette.hair}
        headscarf={role === "nurse" || (!uniform && seed % 4 === 0)}
        longHair={!uniform && seed % 3 === 0}
        simple={seed % 2 === 0}
        motion={motion}
      />
    </group>
  );
}

function HealthcareCamera({ focus, motion }: { focus: number; motion: boolean }) {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 1.5, 0));
  const desiredPos = useRef(new THREE.Vector3(0, 8, 18));
  const desiredTarget = useRef(new THREE.Vector3(0, 1.5, 0));

  useFrame((state, delta) => {
    const service = SERVICES[focus] ?? SERVICES[0];
    const [sx, sz] = service.pos;
    const drift = motion ? Math.sin(state.clock.elapsedTime * 0.12) * 0.7 : 0;
    const bob = motion ? Math.sin(state.clock.elapsedTime * 0.5) * 0.16 : 0;
    desiredPos.current.set(sx * 0.42 + drift + pointer.x * 1.1, 8.0 + bob + pointer.y * 0.5, 17.2 + sz * 0.16);
    desiredTarget.current.set(sx * 0.62, 1.6, sz * 0.62);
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
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[38, 64]} />
        <meshStandardMaterial color="#85b875" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <circleGeometry args={[9.5, 48]} />
        <meshStandardMaterial color="#bdc98f" roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <ringGeometry args={[9.1, 9.5, 64]} />
        <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.18} roughness={0.75} />
      </mesh>
      {SERVICES.map((s, i) => {
        const yaw = Math.atan2(s.pos[0], s.pos[1]);
        return (
          <group key={i}>
            <mesh position={[s.pos[0] / 2, 0.025, s.pos[1] / 2]} rotation={[0, yaw, 0]} receiveShadow>
              <boxGeometry args={[1.35, 0.03, Math.hypot(s.pos[0], s.pos[1]) * 0.82]} />
        <meshStandardMaterial color="#c3bc91" roughness={0.95} />
            </mesh>
            <mesh position={[s.pos[0] * 0.42, 0.045, s.pos[1] * 0.42]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.16, 16]} />
              <meshStandardMaterial color={s.accent} emissive={s.accent} emissiveIntensity={0.8} />
            </mesh>
          </group>
        );
      })}
      {[3.1, 4.4, 5.7].map((r) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.035, 0]}>
          <ringGeometry args={[r, r + 0.035, 64]} />
          <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.2} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

export default function HealthcareWorld({ focus, motion }: { focus: number; motion: boolean }) {
  const activeIndex = Math.max(0, Math.min(SERVICES.length - 1, focus));

  const lamps = useMemo(
    () => [
      { position: [-5.6, 0, 4.3] as [number, number, number], light: false },
      { position: [5.6, 0, 4.3] as [number, number, number], light: true },
      { position: [-8.4, 0, 0.6] as [number, number, number], light: false },
      { position: [8.4, 0, 0.6] as [number, number, number], light: true },
      { position: [0, 0, 7.4] as [number, number, number], light: false },
    ],
    [],
  );

  const trees = useMemo(
    () => [
      [-14, 7, 1.8],
      [-12.8, -9.2, 1.5],
      [-6.6, 11, 1.35],
      [0.4, 12.4, 1.6],
      [7.2, 10.8, 1.3],
      [13.2, -8.8, 1.5],
      [14.4, 6.6, 1.75],
      [-15, -1.6, 1.45],
      [15.2, -1.4, 1.35],
      [-2.6, -13.4, 1.25],
      [2.8, -13.2, 1.3],
      [-11, 11.6, 1.1],
      [11.4, 11.4, 1.15],
    ],
    [],
  );

  const benches = useMemo(
    () => [
      { position: [-2.6, 0, 4.7] as [number, number, number], yaw: 0.55, seed: 2 },
      { position: [2.8, 0, 4.4] as [number, number, number], yaw: -0.5, seed: 7 },
      { position: [-5.0, 0, 1.5] as [number, number, number], yaw: 1.0, seed: 11 },
      { position: [5.0, 0, 1.3] as [number, number, number], yaw: -1.0, seed: 15 },
    ],
    [],
  );

  return (
    <>
      <color attach="background" args={["#a8d3ed"]} />
      <fog attach="fog" args={["#d6eaf3", 34, 76]} />
      <HealthcareCamera focus={activeIndex} motion={motion} />

      <hemisphereLight args={["#f3fbff", "#86a878", 1.05]} />
      <ambientLight intensity={0.62} color="#fff2df" />
      <directionalLight
        position={[11, 17, 10]}
        intensity={2.8}
        color="#ffe3b8"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={22}
        shadow-camera-bottom={-22}
        shadow-camera-near={1}
        shadow-camera-far={65}
        shadow-bias={-0.0006}
      />
      <directionalLight position={[-10, 8, -9]} intensity={0.9} color="#dcf1df" />
      <pointLight position={[0, 6.5, 3]} intensity={5.5} distance={26} color="#ffe0a8" />

      <Ground />

      <mesh position={[-19, 9.5, -42]}>
        <circleGeometry args={[4.6, 40]} />
        <meshBasicMaterial color="#f6c584" transparent opacity={0.22} />
      </mesh>
      <mesh position={[-19, 9.5, -42]}>
        <circleGeometry args={[2.1, 40]} />
        <meshBasicMaterial color="#ffe1a8" transparent opacity={0.6} />
      </mesh>
      {[
        [-26, -36, 9, 4],
        [-11, -40, 12, 5],
        [8, -38, 10, 4.4],
        [26, -35, 11, 4.8],
        [-36, -32, 8, 3.6],
        [36, -32, 8, 3.4],
      ].map(([x, z, sx, sy], i) => (
        <mesh key={i} position={[x, sy * 0.2, z]} scale={[sx, sy, 5]}>
          <sphereGeometry args={[1, 16, 10]} />
          <meshStandardMaterial color="#91b68e" roughness={1} />
        </mesh>
      ))}

      <DistantCity motion={motion} position={[8, 0, -31]} rotationY={0} width={86} sea={true} trees={true} traffic="aircar" eco={true} />

      <group position={[0, 0, 0]}>
        <mesh position={[0, 0.2, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[1.9, 2.1, 0.4, 24]} />
          <meshStandardMaterial color="#2c453a" roughness={0.85} />
        </mesh>
        <Cedar3D position={[0, 0.4, 0]} scale={2.4} motion={motion} seed={3} />
        <mesh position={[0, 0.42, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.35, 2.5, 48]} />
          <meshBasicMaterial color={PALETTE.gold} transparent opacity={0.4} side={THREE.DoubleSide} />
        </mesh>
        <group position={[0, 1.35, 0.18]} scale={0.5}>
          <CedarEmblem3D position={[0, 0, 0]} scale={1} color={PALETTE.greenPale} />
        </group>
      </group>

      {SERVICES.map((service, i) => (
        <ServiceBuilding key={service.kind} service={service} active={i === activeIndex} motion={motion} />
      ))}

      {trees.map(([x, z, s], i) => (
        <Cedar3D key={i} position={[x, 0, z]} scale={s} motion={motion} seed={i * 1.7} />
      ))}

      {lamps.map((lamp, i) => (
        <Lamp3D key={i} position={lamp.position} accent={i === 1 ? PALETTE.gold : PALETTE.greenPale} light={lamp.light} />
      ))}

      {benches.map((bench, i) => {
        const p = paletteFor(bench.seed);
        return (
          <group key={i}>
            <Bench3D position={bench.position} rotationY={bench.yaw} accent={PALETTE.greenSoft} />
            {i < 2 && (
              <Character
                position={[
                  bench.position[0] - Math.sin(bench.yaw) * 0.05,
                  0.4,
                  bench.position[2] - Math.cos(bench.yaw) * 0.05,
                ]}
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
                simple={false}
                motion={motion}
              />
            )}
          </group>
        );
      })}

      <Flag3D position={[-3.2, 0, 6.8]} rotationY={0.35} />
      <Flag3D position={[3.2, 0, 6.8]} rotationY={-0.35} />

      <group position={[0, 0, 0]}>
        <Character
          position={[-1.2, 0, -7.5]}
          rotationY={-0.2}
          pose="stand"
          phase={1.4}
          skin={paletteFor(41).skin}
          hair={paletteFor(41).hair}
          outfit={PALETTE.white}
          accent={PALETTE.green}
          pants="#cfe0d8"
          suit
          motion={motion}
        />
        <Character
          position={[1.1, 0, -7.2]}
          rotationY={0.3}
          pose="idle"
          phase={2.3}
          skin={paletteFor(42).skin}
          hair={paletteFor(42).hair}
          outfit="#e8e2cf"
          accent={PALETTE.red}
          pants="#cfe0d8"
          headscarf
          motion={motion}
        />
        <Character
          position={[2.9, 0, -7.7]}
          rotationY={0.6}
          pose="idle"
          phase={3.1}
          skin={paletteFor(43).skin}
          hair={paletteFor(43).hair}
          outfit={PALETTE.white}
          accent={PALETTE.greenSoft}
          pants="#cfe0d8"
          simple
          motion={motion}
        />
        <Character
          position={[-8.2, 0, -0.9]}
          rotationY={0.9}
          pose="stand"
          phase={4.2}
          skin={paletteFor(44).skin}
          hair={paletteFor(44).hair}
          outfit={paletteFor(44).outfit}
          accent={paletteFor(44).accent}
          pants={paletteFor(44).hair}
          motion={motion}
        />
        <Character
          position={[-7.4, 0, 0.6]}
          rotationY={1.3}
          pose="idle"
          phase={5.4}
          skin={paletteFor(45).skin}
          hair={paletteFor(45).hair}
          outfit={paletteFor(45).outfit}
          accent={paletteFor(45).accent}
          pants={paletteFor(45).hair}
          longHair
          motion={motion}
        />
        <Character
          position={[9.0, 0, 4.9]}
          rotationY={-2.2}
          pose="idle"
          phase={6.1}
          skin={paletteFor(46).skin}
          hair={paletteFor(46).hair}
          outfit={PALETTE.white}
          accent={PALETTE.green}
          pants="#d9e4dc"
          headscarf
          motion={motion}
        />
        <Character
          position={[-9.1, 0, 4.8]}
          rotationY={2.2}
          pose="stand"
          phase={7.3}
          skin={paletteFor(47).skin}
          hair={paletteFor(47).hair}
          outfit="#2c4550"
          accent={PALETTE.greenSoft}
          pants="#20302c"
          glasses
          simple
          motion={motion}
        />
        <WheelchairUser position={[2.0, 0, 8.6]} rotationY={-2.7} seed={51} motion={motion} />
        <Character
          position={[3.1, 0, 9.4]}
          rotationY={-2.4}
          pose="idle"
          phase={8.2}
          skin={paletteFor(52).skin}
          hair={paletteFor(52).hair}
          outfit={PALETTE.white}
          accent={PALETTE.greenSoft}
          pants="#cfe0d8"
          headscarf
          motion={motion}
        />
      </group>

      {[
        { radius: 6.2, speed: 0.18, offset: 0.4, seed: 1, role: "patient" as const },
        { radius: 6.6, speed: 0.22, offset: 2.1, seed: 2, role: "nurse" as const },
        { radius: 7.0, speed: 0.16, offset: 4.2, seed: 3, role: "doctor" as const },
        { radius: 7.3, speed: 0.24, offset: 5.6, seed: 4, role: "patient" as const },
        { radius: 5.9, speed: 0.2, offset: 3.1, seed: 5, role: "nurse" as const },
        { radius: 6.8, speed: 0.14, offset: 1.2, seed: 6, role: "patient" as const },
      ].map((w, i) => (
        <Walker key={i} {...w} motion={motion} />
      ))}

      {motion && (
        <Sparkles count={70} scale={[32, 9, 26]} size={1.5} speed={0.2} color={PALETTE.white} opacity={0.42} position={[0, 3.2, -2]} />
      )}
    </>
  );
}
