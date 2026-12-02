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
  Shuttle3D,
  paletteFor,
} from "./characters";

type BuildingKind = "schools" | "university" | "ai" | "library" | "housing" | "vocational";
type Building = { kind: BuildingKind; pos: [number, number]; yaw: number; accent: string };

const BUILDINGS: Building[] = [
  { kind: "schools", pos: [-9, -2], yaw: 0.42, accent: "#8fca9a" },
  { kind: "university", pos: [-3.5, -8], yaw: 0.12, accent: "#c8362f" },
  { kind: "ai", pos: [3.5, -8], yaw: -0.12, accent: "#f4efe2" },
  { kind: "library", pos: [9, -2], yaw: -0.42, accent: "#c8362f" },
  { kind: "housing", pos: [-11, 5], yaw: 1.05, accent: "#c8362f" },
  { kind: "vocational", pos: [11, 5], yaw: -1.05, accent: "#2f7a4f" },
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
              <meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={intensity} roughness={0.35} metalness={0.15} />
            </mesh>
          );
        }),
      )}
    </group>
  );
}

function Pediment({ width, height, depth, color }: { width: number; height: number; depth: number; color: string }) {
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-width / 2, 0);
    s.lineTo(width / 2, 0);
    s.lineTo(0, height);
    s.closePath();
    return s;
  }, [width, height]);
  return (
    <mesh castShadow>
      <extrudeGeometry args={[shape, { depth, bevelEnabled: false }]} />
      <meshStandardMaterial color={color} roughness={0.8} />
    </mesh>
  );
}

function PublicSchool({ accent, active }: { accent: string; active: boolean }) {
  return (
    <group>
      <RoundedBox args={[4.8, 0.3, 4]} radius={0.08} smoothness={2} position={[0, 0.15, 0]} receiveShadow>
        <meshStandardMaterial color="#c9bc94" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[3.7, 2.25, 2.85]} radius={0.12} smoothness={3} position={[0, 1.42, 0]} castShadow>
        <meshStandardMaterial color="#78a978" roughness={0.72} metalness={0.1} />
      </RoundedBox>
      <mesh position={[0, 2.62, 0]} castShadow>
        <boxGeometry args={[4, 0.16, 3.1]} />
        <meshStandardMaterial color="#83ad6c" roughness={0.7} />
      </mesh>
      {[-1.25, 0, 1.25].map((x, i) => (
        <mesh key={i} position={[x, 2.88, 0]} rotation={[0, 0, 0.38]} castShadow>
          <boxGeometry args={[1.36, 0.12, 2.95]} />
          <meshStandardMaterial color={i === 1 ? "#5b9b62" : "#4c8959"} roughness={0.65} metalness={0.15} />
        </mesh>
      ))}
      <WindowGrid cols={4} rows={2} width={3} height={0.95} z={1.44} y={1.72} color="#477c7a" emissive="#ffe1a8" intensity={0.55} />
      <mesh position={[0, 0.78, 1.45]}>
        <boxGeometry args={[1.15, 1.1, 0.06]} />
        <meshStandardMaterial color="#52775a" roughness={0.5} metalness={0.3} />
      </mesh>
      <group position={[0, 2.1, 1.5]}>
        <mesh>
          <cylinderGeometry args={[0.3, 0.3, 0.07, 24]} />
          <meshStandardMaterial color="#f4efe2" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.05]} rotation={[0, 0, 0.35]}>
          <boxGeometry args={[0.045, 0.22, 0.02]} />
          <meshStandardMaterial color="#123a2a" />
        </mesh>
        <mesh position={[0.07, 0.03, 0.05]} rotation={[0, 0, -1.2]}>
          <boxGeometry args={[0.045, 0.15, 0.02]} />
          <meshStandardMaterial color="#123a2a" />
        </mesh>
      </group>
      <group position={[1.55, 0, -0.5]} scale={0.42}>
        <Flag3D />
      </group>
      <group position={[0, 3.35, 0.4]} scale={0.4}>
        <CedarEmblem3D color={accent} />
      </group>
      <group position={[2.1, 0, 1.15]}>
        <mesh position={[0, 1.2, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.06, 2.4, 8]} />
          <meshStandardMaterial color="#b8a06a" metalness={0.4} roughness={0.45} />
        </mesh>
        <mesh position={[0.24, 2.2, 0]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.2, 0.03, 8, 24]} />
          <meshStandardMaterial color="#c8362f" roughness={0.6} />
        </mesh>
      </group>
      {active && <pointLight position={[0, 2, 2.6]} intensity={8} distance={9} color={accent} />}
    </group>
  );
}

function UniversityHall({ accent, active }: { accent: string; active: boolean }) {
  return (
    <group>
      <RoundedBox args={[5.2, 0.3, 4.1]} radius={0.08} smoothness={2} position={[0, 0.15, 0]} receiveShadow>
        <meshStandardMaterial color="#c9bc94" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[4.4, 2.9, 3.3]} radius={0.12} smoothness={2} position={[0, 1.75, 0]} castShadow>
        <meshStandardMaterial color="#d8d3c0" roughness={0.78} />
      </RoundedBox>
      <mesh position={[0, 3.24, 0]} castShadow>
        <boxGeometry args={[4.7, 0.18, 3.6]} />
        <meshStandardMaterial color="#c2bca8" roughness={0.8} />
      </mesh>
      <mesh position={[0, 3.7, -0.2]} castShadow>
        <sphereGeometry args={[1.25, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#73a477" roughness={0.55} metalness={0.12} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 4.55, -0.2]}>
        <sphereGeometry args={[0.1, 10, 8]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.0} />
      </mesh>
      {[-1.8, -1.08, -0.36, 0.36, 1.08, 1.8].map((x) => (
        <group key={x} position={[x, 1.6, 1.8]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.11, 0.13, 2.4, 12]} />
            <meshStandardMaterial color="#e7e1cd" roughness={0.78} />
          </mesh>
          <mesh position={[0, 1.26, 0]} castShadow>
            <boxGeometry args={[0.3, 0.12, 0.3]} />
            <meshStandardMaterial color="#cfc9b6" roughness={0.75} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 3.0, 1.8]} castShadow>
        <boxGeometry args={[4.4, 0.2, 0.42]} />
        <meshStandardMaterial color="#cfc9b6" roughness={0.75} />
      </mesh>
      <WindowGrid cols={3} rows={2} width={2.6} height={1.3} z={1.66} y={2.05} color="#12333b" emissive="#ffe1a8" intensity={0.5} />
      <group position={[0, 1.2, 1.72]}>
        <CedarEmblem3D scale={0.42} color={accent} />
      </group>
      {[-1.55, 1.55].map((x) => (
        <group key={x} position={[x, 1.85, 1.58]}>
          <mesh>
            <boxGeometry args={[0.16, 1.5, 0.03]} />
            <meshStandardMaterial color="#c8362f" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.32, 0.03]}>
            <boxGeometry args={[0.16, 0.2, 0.03]} />
            <meshStandardMaterial color="#f4efe2" roughness={0.7} />
          </mesh>
        </group>
      ))}
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, 0.12 + i * 0.1, 2.0 + i * 0.16]} receiveShadow>
          <boxGeometry args={[2.6 - i * 0.3, 0.12, 0.5]} />
          <meshStandardMaterial color="#c9b98e" roughness={0.8} />
        </mesh>
      ))}
      {active && <pointLight position={[0, 2.4, 2.8]} intensity={8} distance={9} color={accent} />}
    </group>
  );
}

function AILab({ accent, active, motion }: { accent: string; active: boolean; motion: boolean }) {
  const ring = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (ring.current && motion) ring.current.rotation.y += delta * 0.22;
  });
  return (
    <group>
      <RoundedBox args={[3.7, 0.3, 3.7]} radius={0.08} smoothness={2} position={[0, 0.15, 0]} receiveShadow>
        <meshStandardMaterial color="#bac5a3" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[2.9, 4.4, 2.9]} radius={0.1} smoothness={3} position={[0, 2.4, 0]} castShadow>
        <meshStandardMaterial color="#5c929b" roughness={0.4} metalness={0.22} />
      </RoundedBox>
      <WindowGrid cols={4} rows={6} width={2.45} height={3.7} z={1.46} y={2.5} color="#477f86" emissive="#9dd39d" intensity={0.65} />
      <mesh position={[0, 4.68, 0]} castShadow>
        <boxGeometry args={[3.1, 0.14, 3.1]} />
        <meshStandardMaterial color="#83aaa0" roughness={0.5} metalness={0.28} />
      </mesh>
      <mesh position={[0.7, 5.2, 0]} rotation={[0.45, 0, 0]} castShadow>
        <sphereGeometry args={[0.48, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.54]} />
        <meshStandardMaterial color="#d8ddd0" roughness={0.6} metalness={0.2} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0.7, 5.2, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.6, 6]} />
        <meshStandardMaterial color="#9fb6ac" metalness={0.6} />
      </mesh>
      <group ref={ring} position={[0, 3.6, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.1, 0.02, 6, 48]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.8} transparent opacity={0.75} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0.5, 0]}>
          <torusGeometry args={[1.75, 0.015, 6, 48]} />
          <meshStandardMaterial color="#8fca9a" emissive="#8fca9a" emissiveIntensity={0.5} transparent opacity={0.55} />
        </mesh>
      </group>
      {active && <pointLight position={[0, 3, 2.6]} intensity={9} distance={10} color={accent} />}
    </group>
  );
}

function LibraryHall({ accent, active }: { accent: string; active: boolean }) {
  return (
    <group>
      <RoundedBox args={[5, 0.3, 4.1]} radius={0.08} smoothness={2} position={[0, 0.15, 0]} receiveShadow>
        <meshStandardMaterial color="#c9bc94" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[4.4, 2.9, 3.3]} radius={0.12} smoothness={2} position={[0, 1.75, 0]} castShadow>
        <meshStandardMaterial color="#bd9c68" roughness={0.82} />
      </RoundedBox>
      <mesh position={[0, 3.24, 0]} castShadow>
        <boxGeometry args={[4.7, 0.18, 3.6]} />
        <meshStandardMaterial color="#d0b77e" roughness={0.8} />
      </mesh>
      {[-1.8, -1.08, -0.36, 0.36, 1.08, 1.8].map((x) => (
        <group key={x} position={[x, 1.62, 1.72]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.13, 0.15, 2.5, 12]} />
            <meshStandardMaterial color="#d7cba8" roughness={0.78} />
          </mesh>
          <mesh position={[0, 1.31, 0]} castShadow>
            <boxGeometry args={[0.34, 0.12, 0.34]} />
            <meshStandardMaterial color="#c7b990" roughness={0.75} />
          </mesh>
          <mesh position={[0, -1.31, 0]} castShadow>
            <boxGeometry args={[0.36, 0.12, 0.36]} />
            <meshStandardMaterial color="#c7b990" roughness={0.75} />
          </mesh>
        </group>
      ))}
      <group position={[0, 3.35, 1.66]}>
        <Pediment width={4.9} height={1.12} depth={0.4} color="#c9b98e" />
      </group>
      <mesh position={[0, 2.98, -0.35]} castShadow>
        <sphereGeometry args={[0.94, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#41705a" roughness={0.55} metalness={0.25} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 4.05, -0.35]}>
        <sphereGeometry args={[0.12, 10, 8]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.1} />
      </mesh>
      <WindowGrid cols={3} rows={1} width={2.4} height={0.7} z={1.68} y={1.62} color="#2b2213" emissive="#f3cf8b" intensity={0.7} />
      {active && <pointLight position={[0, 2.6, 3]} intensity={9} distance={10} color={accent} />}
    </group>
  );
}

function HousingBlock({ accent, active }: { accent: string; active: boolean }) {
  return (
    <group>
      <RoundedBox args={[4.8, 0.3, 3.2]} radius={0.08} smoothness={2} position={[0, 0.15, 0]} receiveShadow>
        <meshStandardMaterial color="#c9bc94" roughness={0.9} />
      </RoundedBox>
      {[
        { x: -1.45, h: 3.1, c: "#c6ab78" },
        { x: 0, h: 3.8, c: "#d0b783" },
        { x: 1.45, h: 2.8, c: "#bfa271" },
      ].map((block, i) => (
        <group key={i} position={[block.x, 0.3, 0]}>
          <RoundedBox args={[1.28, block.h, 2.5]} radius={0.08} smoothness={2} position={[0, block.h / 2, 0]} castShadow>
            <meshStandardMaterial color={block.c} roughness={0.82} />
          </RoundedBox>
          {Array.from({ length: Math.floor(block.h / 0.7) }).map((_, r) => (
            <group key={r}>
              <mesh position={[0, 0.55 + r * 0.7, 1.27]}>
                <boxGeometry args={[0.78, 0.28, 0.05]} />
                <meshStandardMaterial color="#5e7864" emissive="#e3c078" emissiveIntensity={0.35} roughness={0.4} />
              </mesh>
              {r % 2 === 0 && (
                <mesh position={[0, 0.52 + r * 0.7, 1.5]} castShadow>
                  <boxGeometry args={[0.95, 0.06, 0.4]} />
                  <meshStandardMaterial color="#987d56" roughness={0.9} />
                </mesh>
              )}
            </group>
          ))}
          <mesh position={[0, block.h + 0.16, 0]} castShadow>
            <boxGeometry args={[1.38, 0.1, 2.6]} />
            <meshStandardMaterial color="#81936e" roughness={0.85} />
          </mesh>
          {[[-0.3, 0.3], [0.32, -0.4]].map(([x, z], k) => (
            <mesh key={k} position={[x, block.h + 0.34, z]} castShadow>
              <sphereGeometry args={[0.22, 8, 6]} />
              <meshStandardMaterial color="#3d6b45" roughness={0.9} />
            </mesh>
          ))}
        </group>
      ))}
      {active && <pointLight position={[0, 2.6, 2.4]} intensity={7} distance={8} color={accent} />}
    </group>
  );
}

function VocationalWorkshop({ accent, active, motion }: { accent: string; active: boolean; motion: boolean }) {
  return (
    <group>
      <RoundedBox args={[5.4, 0.3, 3.6]} radius={0.08} smoothness={2} position={[0, 0.15, 0]} receiveShadow>
        <meshStandardMaterial color="#1d2b26" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[4.8, 1.9, 2.8]} radius={0.1} smoothness={2} position={[0, 1.25, 0]} castShadow>
        <meshStandardMaterial color="#3d4a3b" roughness={0.78} metalness={0.15} />
      </RoundedBox>
      {[-1.6, 0, 1.6].map((x, i) => (
        <mesh key={i} position={[x, 2.38, 0]} rotation={[0, 0, 0.34]} castShadow>
          <boxGeometry args={[1.65, 0.12, 3]} />
          <meshStandardMaterial color={i === 1 ? "#54663a" : "#465737"} roughness={0.7} />
        </mesh>
      ))}
      {[-1.2, 0, 1.2].map((x, i) => (
        <mesh key={x} position={[x, 0.92, 1.42]}>
          <boxGeometry args={[0.92, 1.24, 0.06]} />
          <meshStandardMaterial color={i === 1 ? "#26302c" : "#2d3a33"} roughness={0.6} metalness={0.3} />
        </mesh>
      ))}
      <Gear3D position={[2.05, 1.9, 1.5]} color={accent} scale={0.38} motion={motion} />
      <mesh position={[0, 3.1, 0]} castShadow>
        <boxGeometry args={[5.1, 0.12, 3]} />
        <meshStandardMaterial color="#2b3a2f" roughness={0.8} />
      </mesh>
      {active && <pointLight position={[0, 1.9, 2.4]} intensity={7} distance={8} color={accent} />}
    </group>
  );
}

function CampusBuilding({ building, active, motion }: { building: Building; active: boolean; motion: boolean }) {
  const [x, z] = building.pos;
  return (
    <group position={[x, 0, z]} rotation={[0, building.yaw, 0]}>
      {building.kind === "schools" && <PublicSchool accent={building.accent} active={active} />}
      {building.kind === "university" && <UniversityHall accent={building.accent} active={active} />}
      {building.kind === "ai" && <AILab accent={building.accent} active={active} motion={motion} />}
      {building.kind === "library" && <LibraryHall accent={building.accent} active={active} />}
      {building.kind === "housing" && <HousingBlock accent={building.accent} active={active} />}
      {building.kind === "vocational" && <VocationalWorkshop accent={building.accent} active={active} motion={motion} />}

      {active && (
        <>
          <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[3.2, 3.45, 48]} />
            <meshBasicMaterial color={building.accent} transparent opacity={0.8} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 2.2, 0]}>
            <cylinderGeometry args={[3.05, 3.25, 4.4, 40, 1, true]} />
            <meshBasicMaterial color={building.accent} transparent opacity={0.035} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
        </>
      )}
    </group>
  );
}

function Walker({
  radius,
  speed,
  offset,
  seed,
  motion,
  backpack = true,
  scale = 1,
}: {
  radius: number;
  speed: number;
  offset: number;
  seed: number;
  motion: boolean;
  backpack?: boolean;
  scale?: number;
}) {
  const group = useRef<THREE.Group>(null);
  const palette = paletteFor(seed);
  useFrame((state) => {
    if (!group.current) return;
    const t = motion ? state.clock.elapsedTime * speed + offset : offset;
    group.current.position.set(Math.cos(t) * radius, 0, Math.sin(t) * radius);
    group.current.rotation.y = -t;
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
        backpack={backpack}
        longHair={seed % 3 === 0}
        headscarf={seed % 5 === 0}
        simple={seed % 2 === 0}
        motion={motion}
      />
    </group>
  );
}

function ShuttleLoop({ motion }: { motion: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    const t = motion ? state.clock.elapsedTime * 0.14 + 2.4 : 2.4;
    group.current.position.set(Math.cos(t) * 8.2, 0.02, Math.sin(t) * 8.2);
    group.current.rotation.y = -t;
  });
  return (
    <group ref={group} position={[Math.cos(2.4) * 8.2, 0.02, Math.sin(2.4) * 8.2]}>
      <Shuttle3D accent="#8fca9a" />
    </group>
  );
}

function EducationCamera({ area, motion }: { area: number; motion: boolean }) {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 1.4, 0));
  const desiredPos = useRef(new THREE.Vector3(0, 8, 18));
  const desiredTarget = useRef(new THREE.Vector3(0, 1.4, 0));

  useFrame((state, delta) => {
    const building = BUILDINGS[area] ?? BUILDINGS[0];
    const [bx, bz] = building.pos;
    const drift = motion ? Math.sin(state.clock.elapsedTime * 0.12) * 0.7 : 0;
    const bob = motion ? Math.sin(state.clock.elapsedTime * 0.5) * 0.16 : 0;
    desiredPos.current.set(bx * 0.32 + drift + pointer.x * 1.1, 7.4 + bob + pointer.y * 0.5, 16.8 + bz * 0.12);
    desiredTarget.current.set(bx * 0.55, 1.5, bz * 0.55);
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
        <circleGeometry args={[36, 64]} />
        <meshStandardMaterial color="#81b474" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <circleGeometry args={[9, 48]} />
        <meshStandardMaterial color="#bdc98d" roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <ringGeometry args={[8.6, 9, 64]} />
        <meshStandardMaterial color="#719a65" emissive="#719a65" emissiveIntensity={0.08} roughness={0.8} />
      </mesh>
      {BUILDINGS.map((b, i) => {
        const yaw = Math.atan2(b.pos[0], b.pos[1]);
        return (
          <mesh key={i} position={[b.pos[0] / 2, 0.025, b.pos[1] / 2]} rotation={[0, yaw, 0]} receiveShadow>
            <boxGeometry args={[1.4, 0.03, Math.hypot(b.pos[0], b.pos[1]) * 0.8]} />
            <meshStandardMaterial color="#c1b58f" roughness={0.95} />
          </mesh>
        );
      })}
      {[3, 4.2, 5.4].map((r) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.035, 0]}>
          <ringGeometry args={[r, r + 0.03, 64]} />
          <meshBasicMaterial color="#8fca9a" transparent opacity={0.16} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

export function EducationWorld({ area, motion }: { area: number; motion: boolean }) {
  const active = BUILDINGS[area] ?? BUILDINGS[0];
  const lamps = useMemo(
    () => [
      { position: [-5.5, 0, 4.2] as [number, number, number], light: false },
      { position: [5.5, 0, 4.2] as [number, number, number], light: true },
      { position: [-8.2, 0, 0.5] as [number, number, number], light: false },
      { position: [8.2, 0, 0.5] as [number, number, number], light: true },
      { position: [0, 0, 7.2] as [number, number, number], light: false },
    ],
    [],
  );

  const trees = useMemo(
    () => [
      [-13.5, 6.5, 1.9],
      [-12.6, -8.6, 1.6],
      [-6.5, 10.5, 1.4],
      [0, 11.6, 1.7],
      [6.8, 10.4, 1.35],
      [12.6, -8.4, 1.6],
      [13.6, 6.2, 1.85],
      [-14.4, -1.5, 1.5],
      [14.2, -1.2, 1.45],
      [-2.4, -12.5, 1.3],
      [2.6, -12.3, 1.35],
      [-10.8, 11, 1.2],
      [11, 11, 1.2],
    ],
    [],
  );

  const benches = useMemo(
    () => [
      { position: [-2.4, 0, 4.6] as [number, number, number], yaw: 0.55, seed: 2 },
      { position: [2.6, 0, 4.3] as [number, number, number], yaw: -0.5, seed: 7 },
      { position: [-4.9, 0, 1.4] as [number, number, number], yaw: 1.0, seed: 11 },
      { position: [4.9, 0, 1.2] as [number, number, number], yaw: -1.0, seed: 15 },
    ],
    [],
  );

  return (
    <>
      <color attach="background" args={["#a8d2ec"]} />
      <fog attach="fog" args={["#d5eaf4", 32, 72]} />
      <EducationCamera area={area} motion={motion} />

      <hemisphereLight args={["#f1fbff", "#86a878", 1.0]} />
      <ambientLight intensity={0.6} color="#fff2df" />
      <directionalLight
        position={[10, 16, 9]}
        intensity={2.8}
        color="#ffe3b8"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
        shadow-camera-near={1}
        shadow-camera-far={60}
        shadow-bias={-0.0006}
      />
      <directionalLight position={[-9, 8, -8]} intensity={0.9} color="#dff2df" />
      <pointLight position={[0, 6, 3]} intensity={5.5} distance={24} color="#ffe0a8" />

      <Ground />

      <mesh position={[-17, 9.5, -40]}>
        <circleGeometry args={[4.6, 40]} />
        <meshBasicMaterial color="#f6c584" transparent opacity={0.22} />
      </mesh>
      <mesh position={[-17, 9.5, -40]}>
        <circleGeometry args={[2.1, 40]} />
        <meshBasicMaterial color="#ffe1a8" transparent opacity={0.6} />
      </mesh>
      {[
        [-24, -34, 9, 4],
        [-10, -38, 12, 5],
        [8, -36, 10, 4.4],
        [24, -33, 11, 4.8],
        [-34, -30, 8, 3.6],
        [34, -30, 8, 3.4],
      ].map(([x, z, sx, sy], i) => (
        <mesh key={i} position={[x, sy * 0.2, z]} scale={[sx, sy, 5]}>
          <sphereGeometry args={[1, 16, 10]} />
          <meshStandardMaterial color="#8ea995" roughness={1} />
        </mesh>
      ))}

      <DistantCity motion={motion} position={[8, 0, -30]} rotationY={0} width={86} sea={true} trees={true} traffic="aircar" eco={true} />

      <group position={[0, 0, 0]}>
        <mesh position={[0, 0.2, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[1.9, 2.1, 0.4, 24]} />
          <meshStandardMaterial color="#2c453a" roughness={0.85} />
        </mesh>
        <Cedar3D position={[0, 0.4, 0]} scale={2.5} motion={motion} seed={3} />
        <mesh position={[0, 0.42, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.35, 2.5, 48]} />
          <meshBasicMaterial color="#f0d08a" transparent opacity={0.45} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {BUILDINGS.map((building, i) => (
        <CampusBuilding key={building.kind} building={building} active={i === area} motion={motion} />
      ))}

      {trees.map(([x, z, s], i) => (
        <Cedar3D key={i} position={[x, 0, z]} scale={s} motion={motion} seed={i * 1.7} />
      ))}

      {lamps.map((lamp, i) => (
        <Lamp3D key={i} position={lamp.position} accent={i === 1 ? "#f0d08a" : "#a7d8ff"} light={lamp.light} />
      ))}

      {benches.map((bench, i) => {
        const p = paletteFor(bench.seed);
        return (
          <group key={i}>
            <Bench3D position={bench.position} rotationY={bench.yaw} accent="#9dcf9d" />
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
              simple={false}
              motion={motion}
            />
          </group>
        );
      })}

      <group position={[-1.4, 0, 6.6]}>
        {[
          { p: paletteFor(21), pose: "idle" as const, x: -0.7, z: 0 },
          { p: paletteFor(22), pose: "idle" as const, x: 0.7, z: 0.2 },
          { p: paletteFor(23), pose: "stand" as const, x: 0, z: -0.7 },
        ].map((student, i) => (
          <Character
            key={i}
            position={[student.x, 0, student.z]}
            rotationY={i * 2.1}
            pose={student.pose}
            phase={i * 1.3}
            skin={student.p.skin}
            hair={student.p.hair}
            outfit={student.p.outfit}
            accent={student.p.accent}
            pants={student.p.hair}
            backpack={i !== 1}
            motion={motion}
          />
        ))}
      </group>

      <group position={[8.5, 0, 3.2]} rotation={[0, -0.9, 0]}>
        <Character
          position={[0, 0, 0]}
          pose="idle"
          phase={4}
          skin={paletteFor(31).skin}
          hair="#5d4632"
          outfit="#4a5b7a"
          accent="#e3c078"
          pants="#2b3230"
          suit
          glasses
          motion={motion}
        />
      </group>

      {[
        { radius: 6.1, speed: 0.19, offset: 0.4, seed: 1 },
        { radius: 6.4, speed: 0.23, offset: 2.1, seed: 2 },
        { radius: 6.8, speed: 0.17, offset: 4.2, seed: 3 },
        { radius: 7.1, speed: 0.26, offset: 5.6, seed: 4 },
        { radius: 5.8, speed: 0.21, offset: 3.1, seed: 5 },
        { radius: 6.6, speed: 0.15, offset: 1.2, seed: 6 },
        { radius: 7.3, speed: 0.2, offset: 4.9, seed: 8 },
        { radius: 6.0, speed: 0.24, offset: 0.9, seed: 9 },
      ].map((w, i) => (
        <Walker key={i} {...w} motion={motion} scale={0.92 + (i % 3) * 0.06} />
      ))}

      <ShuttleLoop motion={motion} />

      {motion && (
        <Sparkles count={70} scale={[30, 9, 24]} size={1.6} speed={0.22} color="#f4efe2" opacity={0.45} position={[0, 3.2, -2]} />
      )}
    </>
  );
}

export default function EducationScene({ focus, motion }: { focus: number; motion: boolean }) {
  return <EducationWorld area={focus} motion={motion} />;
}
