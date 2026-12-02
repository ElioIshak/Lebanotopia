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
  paletteFor,
} from "./characters";

type SystemKind = "energy" | "transit" | "water" | "health" | "waste" | "digital";

type System = {
  kind: SystemKind;
  pos: [number, number];
  accent: string;
};

const SYSTEMS: System[] = [
  { kind: "energy", pos: [-12, -6], accent: PALETTE.greenSoft },
  { kind: "transit", pos: [9.5, 0], accent: PALETTE.redSoft },
  { kind: "water", pos: [12, 6], accent: "#9fd7e0" },
  { kind: "health", pos: [3.5, 12], accent: PALETTE.white },
  { kind: "waste", pos: [-4.5, 12], accent: PALETTE.gold },
  { kind: "digital", pos: [-12, 6], accent: PALETTE.greenPale },
];

const RAIL_RADIUS = 9.5;
const BUS_RADIUS = 15.6;

function ActiveBeam({ accent, active, radius }: { accent: string; active: boolean; radius: number }) {
  if (!active) return null;
  return (
    <group>
      <mesh position={[0, 0.07, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius, radius + 0.24, 56]} />
        <meshBasicMaterial color={accent} transparent opacity={0.85} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 2.8, 0]}>
        <cylinderGeometry args={[radius * 0.9, radius * 1.0, 6, 36, 1, true]} />
        <meshBasicMaterial color={accent} transparent opacity={0.045} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh position={[0, 3.1, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 6.2, 8]} />
        <meshBasicMaterial color={accent} transparent opacity={0.6} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <pointLight position={[0, 3.4, 0]} intensity={11} distance={12} color={accent} />
    </group>
  );
}

function WindTurbine({
  position,
  scale = 1,
  motion,
  phase = 0,
}: {
  position: [number, number, number];
  scale?: number;
  motion: boolean;
  phase?: number;
}) {
  const rotor = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (rotor.current && motion) rotor.current.rotation.z += delta * (0.8 + phase * 0.2);
  });
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.55, 0.24, 12]} />
        <meshStandardMaterial color="#3c4a40" roughness={0.85} />
      </mesh>
      <mesh position={[0, 2.2, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.16, 4.2, 10]} />
        <meshStandardMaterial color="#d7ddd2" roughness={0.5} metalness={0.2} />
      </mesh>
      <mesh position={[0, 4.35, 0.05]} castShadow>
        <boxGeometry args={[0.35, 0.24, 0.62]} />
        <meshStandardMaterial color="#cfd6ca" roughness={0.5} metalness={0.25} />
      </mesh>
      <group ref={rotor} position={[0, 4.35, 0.4]}>
        <mesh>
          <sphereGeometry args={[0.13, 12, 10]} />
          <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.35} roughness={0.4} />
        </mesh>
        {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((a, i) => (
          <mesh key={i} rotation={[0, 0, a]} position={[Math.cos(a) * 0.78, Math.sin(a) * 0.78, 0]} castShadow>
            <boxGeometry args={[1.5, 0.12, 0.045]} />
            <meshStandardMaterial color="#eef2e8" roughness={0.55} metalness={0.15} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function EnergyField({ accent, motion }: { accent: string; motion: boolean }) {
  const technician = paletteFor(140);
  const panels = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, i) => ({
        x: -1.7 + (i % 4) * 1.15,
        z: 0.6 + Math.floor(i / 4) * 1.15,
        tilt: -0.55,
      })),
    [],
  );
  return (
    <group>
      <RoundedBox args={[5.6, 0.24, 4.6]} radius={0.08} smoothness={2} position={[0, 0.12, 0]} receiveShadow>
        <meshStandardMaterial color="#21362b" roughness={0.92} />
      </RoundedBox>
      <WindTurbine position={[-1.7, 0.24, -1.5]} scale={1.15} motion={motion} phase={0.2} />
      <WindTurbine position={[0.6, 0.24, -2.0]} scale={0.85} motion={motion} phase={1.1} />
      <WindTurbine position={[2.0, 0.24, -1.2]} scale={0.7} motion={motion} phase={2.0} />
      {panels.map((panel, i) => (
        <group key={i} position={[panel.x, 0.3, panel.z]} rotation={[panel.tilt, 0, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.94, 0.05, 0.72]} />
            <meshStandardMaterial color="#123b3f" emissive="#1c6b6f" emissiveIntensity={0.35} roughness={0.25} metalness={0.4} />
          </mesh>
          {[-0.3, 0, 0.3].map((x) => (
            <mesh key={x} position={[x, 0.03, 0]}>
              <boxGeometry args={[0.015, 0.01, 0.66]} />
              <meshStandardMaterial color="#8fca9a" emissive="#8fca9a" emissiveIntensity={0.35} />
            </mesh>
          ))}
          {[-0.18, 0.18].map((z) => (
            <mesh key={`h${z}`} position={[0, 0.035, z]}>
              <boxGeometry args={[0.88, 0.01, 0.012]} />
              <meshStandardMaterial color="#8fca9a" emissive="#8fca9a" emissiveIntensity={0.3} />
            </mesh>
          ))}
        </group>
      ))}
      <group position={[2.1, 0.3, 1.4]}>
        {[0, 0.55].map((y) => (
          <RoundedBox key={y} args={[1.1, 0.5, 0.9]} radius={0.06} smoothness={2} position={[0, y + 0.25, 0]} castShadow>
            <meshStandardMaterial color="#2a4a3c" roughness={0.6} metalness={0.2} />
          </RoundedBox>
        ))}
        <mesh position={[0, 0.5, 0.46]}>
          <boxGeometry args={[0.8, 0.08, 0.02]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.9} />
        </mesh>
        <mesh position={[0, 0.5, -0.46]}>
          <boxGeometry args={[0.8, 0.2, 0.02]} />
          <meshStandardMaterial color={PALETTE.green} emissive={PALETTE.green} emissiveIntensity={0.2} />
        </mesh>
      </group>
      <Character
        position={[-0.7, 0.32, 1.85]}
        rotationY={2.2}
        pose="stand"
        phase={1.3}
        skin={technician.skin}
        hair={technician.hair}
        outfit="#4a6b52"
        accent={PALETTE.gold}
        pants="#2b3330"
        simple
        motion={motion}
      />
    </group>
  );
}

function TransitStation({ accent, motion }: { accent: string; motion: boolean }) {
  const commuters = useMemo(
    () => [paletteFor(151), paletteFor(153), paletteFor(156)],
    [],
  );
  return (
    <group>
      <RoundedBox args={[4.2, 0.24, 4]} radius={0.08} smoothness={2} position={[0, 0.12, 0]} receiveShadow>
        <meshStandardMaterial color="#243a30" roughness={0.9} />
      </RoundedBox>
      <mesh position={[0, 1.62, 0]} castShadow>
        <boxGeometry args={[3.4, 0.16, 1.5]} />
        <meshStandardMaterial color="#48604f" roughness={0.6} metalness={0.2} />
      </mesh>
      <mesh position={[0, 1.74, 0.55]}>
        <boxGeometry args={[3.2, 0.04, 0.05]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.7} />
      </mesh>
      {[-1.45, 0, 1.45].map((x) => (
        <mesh key={x} position={[x, 0.85, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.1, 1.5, 8]} />
          <meshStandardMaterial color="#9aa99a" metalness={0.4} roughness={0.5} />
        </mesh>
      ))}
      <RoundedBox args={[3.2, 1.3, 1.55]} radius={0.1} smoothness={2} position={[0, 2.45, -0.2]} castShadow>
        <meshStandardMaterial color="#1a3531" transparent opacity={0.35} roughness={0.15} metalness={0.2} />
      </RoundedBox>
      <mesh position={[0, 3.14, -0.2]} castShadow>
        <boxGeometry args={[3.5, 0.12, 1.9]} />
        <meshStandardMaterial color="#cfd8cc" roughness={0.55} metalness={0.2} />
      </mesh>
      <mesh position={[0, 2.55, 0.58]}>
        <boxGeometry args={[2.4, 1.0, 0.03]} />
        <meshStandardMaterial color="#0c2b27" emissive={accent} emissiveIntensity={0.4} transparent opacity={0.7} />
      </mesh>
      {[-1.15, 1.15].map((x) => (
        <mesh key={x} position={[x, 3.5, -0.2]} castShadow>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.5} roughness={0.4} />
        </mesh>
      ))}
      <mesh position={[0, 3.82, -0.2]}>
        <boxGeometry args={[0.14, 0.14, 3.2]} />
        <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.7} />
      </mesh>
      {commuters.map((person, i) => (
        <Character
          key={i}
          position={[-0.8 + i * 0.8, 0.24, 1.55]}
          rotationY={Math.PI + (i - 1) * 0.3}
          pose="stand"
          phase={i * 1.3}
          skin={person.skin}
          hair={person.hair}
          outfit={person.outfit}
          accent={person.accent}
          pants={person.hair}
          backpack={i === 1}
          headscarf={i === 2}
          simple={i === 0}
          motion={motion}
        />
      ))}
    </group>
  );
}

function WaterRings({ motion }: { motion: boolean }) {
  const rings = useRef<(THREE.Mesh | null)[]>([]);
  useFrame((state) => {
    rings.current.forEach((ring, i) => {
      if (!ring) return;
      const phase = motion ? (state.clock.elapsedTime * 0.32 + i / 3) % 1 : i / 3;
      ring.scale.setScalar(0.6 + phase * 1.9);
      ring.position.y = 1.0 + phase * 2.4;
      const mat = ring.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - phase) * 0.42;
    });
  });
  return (
    <group>
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(el) => { rings.current[i] = el; }} rotation={[Math.PI / 2, 0, 0]} position={[0, 1, 0]}>
          <torusGeometry args={[0.55, 0.035, 6, 36]} />
          <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.35} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function WaterSystem({ accent, motion }: { accent: string; motion: boolean }) {
  const technician = paletteFor(163);
  return (
    <group>
      <RoundedBox args={[5.2, 0.24, 4.4]} radius={0.08} smoothness={2} position={[0, 0.12, 0]} receiveShadow>
        <meshStandardMaterial color="#1f342c" roughness={0.9} />
      </RoundedBox>
      <group position={[-0.9, 0.24, -0.4]}>
        {[-0.62, 0.62].map((x) =>
          [-0.62, 0.62].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, 1.35, z]} castShadow>
              <cylinderGeometry args={[0.07, 0.09, 2.7, 8]} />
              <meshStandardMaterial color="#9aa99a" metalness={0.4} roughness={0.5} />
            </mesh>
          )),
        )}
        <mesh position={[0, 2.55, 0]} castShadow>
          <cylinderGeometry args={[1.15, 1.32, 1.7, 22]} />
          <meshStandardMaterial color="#c9c3ac" roughness={0.65} metalness={0.2} />
        </mesh>
        <mesh position={[0, 3.48, 0]} castShadow>
          <coneGeometry args={[1.2, 0.55, 22]} />
          <meshStandardMaterial color="#9d9a86" roughness={0.6} metalness={0.25} />
        </mesh>
        <mesh position={[0, 2.55, 0]}>
          <torusGeometry args={[1.22, 0.045, 6, 30]} />
          <meshStandardMaterial color={PALETTE.green} emissive={PALETTE.green} emissiveIntensity={0.35} metalness={0.3} />
        </mesh>
        <WaterRings motion={motion} />
        <mesh position={[0, 4.18, 0]}>
          <sphereGeometry args={[0.09, 10, 8]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.2} />
        </mesh>
      </group>
      {[0.9, 1.7].map((x, i) => (
        <group key={x} position={[x, 0.26, 1.2 - i * 0.5]}>
          <mesh position={[0, 0.18, 0]} receiveShadow>
            <boxGeometry args={[1.1, 0.36, 1.0]} />
            <meshStandardMaterial color="#244a44" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.37, 0]}>
            <boxGeometry args={[0.92, 0.03, 0.82]} />
            <meshStandardMaterial color="#2c7f88" emissive="#2c7f88" emissiveIntensity={0.3} roughness={0.15} metalness={0.3} />
          </mesh>
        </group>
      ))}
      <mesh position={[1.3, 0.42, 0.4]} rotation={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.07, 1.9, 8]} />
        <meshStandardMaterial color="#7f8f82" metalness={0.4} roughness={0.5} />
      </mesh>
      <Character
        position={[0.35, 0.06, 1.9]}
        rotationY={2.6}
        pose="idle"
        phase={2.1}
        skin={technician.skin}
        hair={technician.hair}
        outfit="#2f7a4f"
        accent={PALETTE.white}
        pants="#2b3330"
        glasses
        motion={motion}
      />
    </group>
  );
}

function ClinicBlock({ accent, motion }: { accent: string; motion: boolean }) {
  const nurse = paletteFor(171);
  return (
    <group>
      <RoundedBox args={[4.8, 0.26, 3.8]} radius={0.08} smoothness={2} position={[0, 0.13, 0]} receiveShadow>
        <meshStandardMaterial color="#23382e" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[3.6, 3.3, 2.8]} radius={0.14} smoothness={3} position={[0, 1.95, 0]} castShadow>
        <meshStandardMaterial color="#ddd7c4" roughness={0.72} />
      </RoundedBox>
      <mesh position={[0, 3.68, 0]} castShadow>
        <boxGeometry args={[3.9, 0.16, 3.05]} />
        <meshStandardMaterial color="#c4beaa" roughness={0.8} />
      </mesh>
      {Array.from({ length: 3 }).map((_, r) =>
        Array.from({ length: 3 }).map((_, c) => (
          <mesh key={`${r}-${c}`} position={[-1.05 + c * 1.05, 1.4 + r * 0.95, 1.42]}>
            <boxGeometry args={[0.6, 0.5, 0.05]} />
            <meshStandardMaterial color="#12333b" emissive="#9fd7e0" emissiveIntensity={0.5} roughness={0.3} />
          </mesh>
        )),
      )}
      <group position={[0, 2.72, 1.45]}>
        <mesh>
          <boxGeometry args={[0.7, 0.22, 0.06]} />
          <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.6} />
        </mesh>
        <mesh>
          <boxGeometry args={[0.22, 0.7, 0.06]} />
          <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.6} />
        </mesh>
      </group>
      <mesh position={[0, 1.28, 1.75]} castShadow>
        <boxGeometry args={[2.4, 0.12, 1.1]} />
        <meshStandardMaterial color="#e7e1cd" roughness={0.7} />
      </mesh>
      {[-0.95, 0.95].map((x) => (
        <mesh key={x} position={[x, 0.65, 2.2]} castShadow>
          <cylinderGeometry args={[0.075, 0.085, 1.3, 8]} />
          <meshStandardMaterial color="#cfc9b6" roughness={0.7} />
        </mesh>
      ))}
      <mesh position={[0, 0.78, 1.46]}>
        <boxGeometry args={[1.15, 1.25, 0.05]} />
        <meshStandardMaterial color="#0f2b30" emissive="#6fbac6" emissiveIntensity={0.28} roughness={0.3} />
      </mesh>
      <mesh position={[2.55, 0.2, 0.9]} castShadow>
        <boxGeometry args={[1.1, 0.34, 0.55]} />
        <meshStandardMaterial color={PALETTE.white} roughness={0.6} />
      </mesh>
      <mesh position={[2.55, 0.42, 0.9]}>
        <boxGeometry args={[0.8, 0.14, 0.46]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.35} />
      </mesh>
      <Character
        position={[-1.55, 0.06, 2.05]}
        rotationY={1.0}
        pose="idle"
        phase={1.7}
        skin={nurse.skin}
        hair={nurse.hair}
        outfit="#f4efe2"
        accent={PALETTE.green}
        pants="#2f4a42"
        headscarf={false}
        longHair
        motion={motion}
      />
    </group>
  );
}

function WasteFacility({ accent, motion }: { accent: string; motion: boolean }) {
  const worker = paletteFor(181);
  const bins = useMemo(
    () => [
      { x: -1.35, c: PALETTE.green },
      { x: -0.45, c: PALETTE.white },
      { x: 0.45, c: PALETTE.red },
      { x: 1.35, c: PALETTE.gold },
    ],
    [],
  );
  const spin = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (spin.current && motion) spin.current.rotation.y += delta * 0.6;
  });
  return (
    <group>
      <RoundedBox args={[5.2, 0.24, 4.2]} radius={0.08} smoothness={2} position={[0, 0.12, 0]} receiveShadow>
        <meshStandardMaterial color="#22362b" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[4.0, 1.9, 2.8]} radius={0.1} smoothness={2} position={[0, 1.2, -0.3]} castShadow>
        <meshStandardMaterial color="#3e4a3b" roughness={0.75} metalness={0.15} />
      </RoundedBox>
      <mesh position={[0, 2.24, -0.3]} rotation={[0, 0, 0.14]} castShadow>
        <boxGeometry args={[4.3, 0.12, 3.0]} />
        <meshStandardMaterial color="#51603f" roughness={0.7} />
      </mesh>
      {[-1.2, 0, 1.2].map((x) => (
        <mesh key={x} position={[x, 1.05, 1.12]}>
          <boxGeometry args={[0.85, 1.2, 0.06]} />
          <meshStandardMaterial color="#15231d" emissive={accent} emissiveIntensity={0.22} roughness={0.5} metalness={0.2} />
        </mesh>
      ))}
      <group ref={spin} position={[0, 2.85, -0.3]}>
        {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((a, i) => (
          <mesh key={i} rotation={[Math.PI / 2, 0, a]} position={[Math.cos(a) * 0.55, 0, Math.sin(a) * 0.55]}>
            <boxGeometry args={[0.62, 0.05, 0.22]} />
            <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.8} />
          </mesh>
        ))}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.55, 0.045, 6, 24]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.6} />
        </mesh>
      </group>
      {bins.map((bin, i) => (
        <group key={i} position={[bin.x, 0.28, 1.55]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.3, 0.34, 0.72, 14]} />
            <meshStandardMaterial color={bin.c} roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.42, 0]} castShadow>
            <cylinderGeometry args={[0.33, 0.33, 0.08, 14]} />
            <meshStandardMaterial color="#2b3a2f" roughness={0.6} metalness={0.2} />
          </mesh>
          <mesh position={[0, 0.18, 0.31]}>
            <boxGeometry args={[0.2, 0.2, 0.02]} />
            <meshStandardMaterial color="#f4efe2" emissive="#f4efe2" emissiveIntensity={0.3} />
          </mesh>
        </group>
      ))}
      <Character
        position={[1.7, 0.06, 1.3]}
        rotationY={2.7}
        pose="stand"
        phase={2.4}
        skin={worker.skin}
        hair={worker.hair}
        outfit="#4a6b52"
        accent={PALETTE.gold}
        pants="#2b3330"
        simple
        motion={motion}
      />
    </group>
  );
}

function DigitalTower({ accent, motion }: { accent: string; motion: boolean }) {
  const ring = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (ring.current && motion) ring.current.rotation.y += delta * 0.28;
  });
  const citizen = paletteFor(191);
  return (
    <group>
      <RoundedBox args={[4.2, 0.24, 4.2]} radius={0.08} smoothness={2} position={[0, 0.12, 0]} receiveShadow>
        <meshStandardMaterial color="#23382e" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[2.2, 6.4, 2.2]} radius={0.12} smoothness={3} position={[0, 3.4, 0]} castShadow>
        <meshStandardMaterial color="#153a33" roughness={0.4} metalness={0.35} />
      </RoundedBox>
      {Array.from({ length: 5 }).map((_, r) =>
        Array.from({ length: 3 }).map((_, c) => (
          <mesh key={`${r}-${c}`} position={[-0.62 + c * 0.62, 1.5 + r * 1.05, 1.12]}>
            <boxGeometry args={[0.34, 0.2, 0.04]} />
            <meshStandardMaterial
              color="#0b2b2b"
              emissive={(r + c) % 3 === 0 ? PALETTE.greenSoft : accent}
              emissiveIntensity={(r + c) % 4 === 0 ? 0.9 : 0.5}
              roughness={0.3}
            />
          </mesh>
        )),
      )}
      <mesh position={[0, 6.72, 0]} castShadow>
        <boxGeometry args={[2.5, 0.14, 2.5]} />
        <meshStandardMaterial color="#1c3d3d" roughness={0.5} metalness={0.4} />
      </mesh>
      <mesh position={[0, 7.35, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.07, 1.2, 8]} />
        <meshStandardMaterial color="#9aa99a" metalness={0.6} />
      </mesh>
      <group ref={ring} position={[0, 5.0, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.75, 0.02, 6, 44]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.8} transparent opacity={0.6} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0.5, 0]}>
          <torusGeometry args={[1.45, 0.015, 6, 44]} />
          <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.6} transparent opacity={0.5} />
        </mesh>
      </group>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[Math.cos(i * 2.1) * 1.45, 2.2 + i * 1.4, Math.sin(i * 2.1) * 1.45]}>
          <sphereGeometry args={[0.08, 10, 8]} />
          <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={1.1} />
        </mesh>
      ))}
      <Character
        position={[1.5, 0.06, 1.5]}
        rotationY={2.6}
        pose="idle"
        phase={1.1}
        skin={citizen.skin}
        hair={citizen.hair}
        outfit="#246343"
        accent={PALETTE.white}
        pants="#2a2f2a"
        backpack
        motion={motion}
      />
    </group>
  );
}

function SystemBuilding({ system, active, motion }: { system: System; active: boolean; motion: boolean }) {
  const [x, z] = system.pos;
  const yaw = Math.atan2(-x, -z);
  return (
    <group position={[x, 0, z]} rotation={[0, yaw, 0]}>
      {system.kind === "energy" && <EnergyField accent={system.accent} motion={motion} />}
      {system.kind === "transit" && <TransitStation accent={system.accent} motion={motion} />}
      {system.kind === "water" && <WaterSystem accent={system.accent} motion={motion} />}
      {system.kind === "health" && <ClinicBlock accent={system.accent} motion={motion} />}
      {system.kind === "waste" && <WasteFacility accent={system.accent} motion={motion} />}
      {system.kind === "digital" && <DigitalTower accent={system.accent} motion={motion} />}
      <ActiveBeam accent={system.accent} active={active} radius={3.6} />
    </group>
  );
}

function RailLoop({ motion }: { motion: boolean }) {
  const train = useRef<THREE.Group>(null);
  const t = 0.7;
  const fixed = { x: Math.cos(t) * RAIL_RADIUS, z: Math.sin(t) * RAIL_RADIUS };
  useFrame((state) => {
    if (!train.current) return;
    const angle = motion ? state.clock.elapsedTime * 0.18 + t : t;
    train.current.position.set(Math.cos(angle) * RAIL_RADIUS, 1.72, Math.sin(angle) * RAIL_RADIUS);
    train.current.rotation.y = -angle;
  });
  const posts = useMemo(
    () => Array.from({ length: 12 }).map((_, i) => (i / 12) * Math.PI * 2),
    [],
  );
  return (
    <group>
      <mesh position={[0, 1.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[RAIL_RADIUS, 0.16, 8, 96]} />
        <meshStandardMaterial color="#3a4a40" roughness={0.7} metalness={0.25} />
      </mesh>
      <mesh position={[0, 1.63, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[RAIL_RADIUS, 0.045, 6, 96]} />
        <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[0, 1.42, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[RAIL_RADIUS, 0.02, 6, 96]} />
        <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.45} transparent opacity={0.7} />
      </mesh>
      {posts.map((a, i) => (
        <group key={i} position={[Math.cos(a) * RAIL_RADIUS, 0, Math.sin(a) * RAIL_RADIUS]}>
          <mesh position={[0, 0.75, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.13, 1.5, 8]} />
            <meshStandardMaterial color="#87907f" roughness={0.6} metalness={0.25} />
          </mesh>
          <mesh position={[0, 1.42, 0]} castShadow>
            <boxGeometry args={[0.5, 0.14, 0.34]} />
            <meshStandardMaterial color="#5c6a57" roughness={0.7} />
          </mesh>
        </group>
      ))}
      <group ref={train} position={[fixed.x, 1.72, fixed.z]}>
        {[-1.55, 0, 1.55].map((z, i) => (
          <group key={i} position={[0, 0, z]}>
            <RoundedBox args={[1.0, 0.95, 1.32]} radius={0.18} smoothness={3} position={[0, 0.62, 0]} castShadow>
              <meshStandardMaterial color="#d7ddd2" roughness={0.45} metalness={0.2} />
            </RoundedBox>
            <mesh position={[0, 0.7, 0.67]}>
              <boxGeometry args={[0.7, 0.34, 0.03]} />
              <meshStandardMaterial color="#0b2b2b" emissive={i === 1 ? PALETTE.greenSoft : PALETTE.redSoft} emissiveIntensity={0.6} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.22, 0]}>
              <boxGeometry args={[0.98, 0.08, 1.3]} />
              <meshStandardMaterial color="#2c463c" roughness={0.7} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 1.13, -1.7]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.4, 6]} />
          <meshStandardMaterial color="#9aa99a" metalness={0.6} />
        </mesh>
        <mesh position={[0, 0.96, 1.85]}>
          <sphereGeometry args={[0.1, 10, 8]} />
          <meshStandardMaterial color="#fff1c6" emissive="#ffe5a8" emissiveIntensity={1.2} />
        </mesh>
      </group>
    </group>
  );
}

function Bus({ motion }: { motion: boolean }) {
  const bus = useRef<THREE.Group>(null);
  const t = 2.3;
  useFrame((state) => {
    if (!bus.current) return;
    const angle = motion ? state.clock.elapsedTime * 0.11 + t : t;
    bus.current.position.set(Math.cos(angle) * BUS_RADIUS, 0.02, Math.sin(angle) * BUS_RADIUS);
    bus.current.rotation.y = -angle;
  });
  return (
    <group ref={bus} position={[Math.cos(t) * BUS_RADIUS, 0.02, Math.sin(t) * BUS_RADIUS]}>
      <RoundedBox args={[1.1, 1.1, 3.0]} radius={0.2} smoothness={3} position={[0, 0.85, 0]} castShadow>
        <meshStandardMaterial color="#2f7a4f" roughness={0.55} metalness={0.15} />
      </RoundedBox>
      <mesh position={[0, 0.98, 0]}>
        <boxGeometry args={[1.14, 0.36, 2.4]} />
        <meshStandardMaterial color="#0c2b27" emissive={PALETTE.greenSoft} emissiveIntensity={0.45} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <boxGeometry args={[1.12, 0.16, 3.04]} />
        <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[0, 1.4, 0]} castShadow>
        <boxGeometry args={[0.9, 0.06, 2.6]} />
        <meshStandardMaterial color="#cfe6c8" roughness={0.5} />
      </mesh>
      {[
        [-0.5, -0.95],
        [-0.5, 0.95],
        [0.5, -0.95],
        [0.5, 0.95],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.34, z]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.16, 12]} />
          <meshStandardMaterial color="#121a18" roughness={0.85} />
        </mesh>
      ))}
      {[-1.35, 1.35].map((z) => (
        <mesh key={z} position={[0, 0.78, z]}>
          <sphereGeometry args={[0.09, 10, 8]} />
          <meshStandardMaterial color="#fff1c6" emissive="#ffe5a8" emissiveIntensity={1.1} />
        </mesh>
      ))}
    </group>
  );
}

function NetworkLink({
  a,
  b,
  color,
  y = 0.08,
}: {
  a: [number, number];
  b: [number, number];
  color: string;
  y?: number;
}) {
  const { x, z, len, rot } = useMemo(() => {
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    return {
      x: (a[0] + b[0]) / 2,
      z: (a[1] + b[1]) / 2,
      len: Math.hypot(dx, dz),
      rot: Math.atan2(dx, dz),
    };
  }, [a, b]);
  return (
    <group position={[x, y, z]} rotation={[0, rot, 0]}>
      <mesh>
        <boxGeometry args={[0.12, 0.03, len]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} transparent opacity={0.7} />
      </mesh>
      <mesh position={[0, 0.01, 0]}>
        <boxGeometry args={[0.34, 0.015, len]} />
        <meshBasicMaterial color={color} transparent opacity={0.14} depthWrite={false} />
      </mesh>
    </group>
  );
}

function Cyclist({ motion }: { motion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const p = paletteFor(201);
  const t = 4.1;
  useFrame((state) => {
    if (!group.current) return;
    const angle = motion ? state.clock.elapsedTime * 0.16 + t : t;
    group.current.position.set(Math.cos(angle) * 14.3, 0, Math.sin(angle) * 14.3);
    group.current.rotation.y = -angle;
  });
  return (
    <group ref={group} position={[Math.cos(t) * 14.3, 0, Math.sin(t) * 14.3]}>
      {[-0.48, 0.48].map((z) => (
        <mesh key={z} position={[0, 0.32, z]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.3, 0.035, 6, 24]} />
          <meshStandardMaterial color="#1a2420" roughness={0.6} metalness={0.35} />
        </mesh>
      ))}
      <mesh position={[0, 0.56, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.05, 0.05, 0.86]} />
        <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.4} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0.38, -0.22]} rotation={[0.6, 0, 0]}>
        <boxGeometry args={[0.04, 0.04, 0.42]} />
        <meshStandardMaterial color={PALETTE.green} emissive={PALETTE.green} emissiveIntensity={0.35} metalness={0.4} />
      </mesh>
      <Character
        position={[0, 0.42, 0]}
        rotationY={0}
        pose="sit"
        phase={1.5}
        scale={0.82}
        skin={p.skin}
        hair={p.hair}
        outfit="#246343"
        accent={PALETTE.white}
        pants="#2a2f2a"
        simple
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

function InfrastructureCamera({ focus, motion }: { focus: number; motion: boolean }) {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 1.6, 0));
  const desiredPos = useRef(new THREE.Vector3(0, 11, 22));
  const desiredTarget = useRef(new THREE.Vector3(0, 1.6, 0));

  useFrame((state, delta) => {
    const system = SYSTEMS[Math.max(0, Math.min(SYSTEMS.length - 1, focus))] ?? SYSTEMS[0];
    const [sx, sz] = system.pos;
    const drift = motion ? Math.sin(state.clock.elapsedTime * 0.12) * 0.6 : 0;
    const bob = motion ? Math.sin(state.clock.elapsedTime * 0.46) * 0.14 : 0;
    desiredPos.current.set(
      sx * 0.4 + drift + pointer.x * 1.1,
      10.4 + bob + pointer.y * 0.5,
      21.6 + sz * 0.12,
    );
    desiredTarget.current.set(sx * 0.7, 1.8, sz * 0.7);
    const k = 1 - Math.pow(0.0016, Math.min(delta, 0.05));
    camera.position.lerp(desiredPos.current, k);
    target.current.lerp(desiredTarget.current, k);
    camera.lookAt(target.current);
  });
  return null;
}

function Ground() {
  const paths = useMemo(
    () =>
      SYSTEMS.map((system) => {
        const [x, z] = system.pos;
        return { x, z, yaw: Math.atan2(x, z), length: Math.hypot(x, z) };
      }),
    [],
  );
  const links = useMemo(() => {
    const out: { a: [number, number]; b: [number, number]; color: string }[] = [];
    SYSTEMS.forEach((system, i) => {
      out.push({ a: [0, 0], b: system.pos, color: i % 2 === 0 ? PALETTE.greenSoft : PALETTE.white });
      const next = SYSTEMS[(i + 1) % SYSTEMS.length];
      out.push({ a: system.pos, b: next.pos, color: i % 3 === 0 ? PALETTE.redSoft : PALETTE.green });
    });
    return out;
  }, []);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[40, 72]} />
        <meshStandardMaterial color="#80b474" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]} receiveShadow>
        <circleGeometry args={[21, 64]} />
        <meshStandardMaterial color="#bdc98e" roughness={0.95} />
      </mesh>
      {paths.map((path, i) => (
        <mesh key={i} position={[path.x / 2, 0.03, path.z / 2]} rotation={[0, path.yaw, 0]} receiveShadow>
          <boxGeometry args={[1.3, 0.03, path.length * 0.86]} />
          <meshStandardMaterial color="#c3bc91" roughness={0.95} />
        </mesh>
      ))}
      {links.map((link, i) => (
        <NetworkLink key={i} a={link.a} b={link.b} color={link.color} y={0.07 + (i % 3) * 0.008} />
      ))}
      {[3.0, 4.2, 5.4, 7.0, 8.4, 9.5].map((r) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
          <ringGeometry args={[r, r + 0.05, 80]} />
          <meshBasicMaterial
            color={r > 8 ? PALETTE.greenSoft : PALETTE.greenPale}
            transparent
            opacity={r > 8 ? 0.2 : 0.12}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

function NetworkCore({ motion }: { motion: boolean }) {
  const ring = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (ring.current && motion) ring.current.rotation.y += delta * 0.16;
  });
  return (
    <group>
      <mesh position={[0, 0.18, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[2.3, 2.5, 0.36, 30]} />
        <meshStandardMaterial color="#2a463b" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.38, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.02, 2.24, 56]} />
        <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.55} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 1.5, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.34, 2.6, 12]} />
        <meshStandardMaterial color="#47604f" roughness={0.55} metalness={0.25} />
      </mesh>
      <CedarEmblem3D position={[0, 3.1, 0]} scale={1.05} color={PALETTE.greenPale} />
      <Cedar3D position={[0, 0.4, 0]} scale={1.45} motion={motion} seed={2} />
      <group ref={ring} position={[0, 1.7, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.0, 0.025, 6, 56]} />
          <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.7} transparent opacity={0.6} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0.6, 0]}>
          <torusGeometry args={[1.7, 0.02, 6, 56]} />
          <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.6} transparent opacity={0.5} />
        </mesh>
      </group>
      <Flag3D position={[2.6, 0.35, -1.2]} rotationY={0.4} />
      <Flag3D position={[-2.6, 0.35, -1.2]} rotationY={-0.4} />
    </group>
  );
}

export default function InfrastructureWorld({ focus, motion }: { focus: number; motion: boolean }) {
  const activeIndex = Math.max(0, Math.min(SYSTEMS.length - 1, focus));

  const trees = useMemo(
    () =>
      [
        [-17.5, 9.5, 1.7],
        [17.5, 9.5, 1.65],
        [-17.5, -10, 1.5],
        [17.5, -10, 1.55],
        [-8.5, 16.5, 1.4],
        [8.5, 16.5, 1.35],
        [0, -17, 1.3],
        [-15, 0.5, 1.25],
        [15, -3.5, 1.3],
      ] as [number, number, number][],
    [],
  );

  const lamps = useMemo(
    () =>
      [
        [-5.4, 0, 5.4],
        [5.4, 0, 5.4],
        [-5.4, 0, -5.4],
        [5.4, 0, -5.4],
        [-9.4, 0, 2.2],
        [9.4, 0, 2.2],
      ] as [number, number, number][],
    [],
  );

  return (
    <>
      <color attach="background" args={["#a4d1eb"]} />
      <fog attach="fog" args={["#d6eaf3", 34, 78]} />
      <InfrastructureCamera focus={focus} motion={motion} />

      <hemisphereLight args={["#f2fbff", "#83a875", 1.02]} />
      <ambientLight intensity={0.62} color="#fff2df" />
      <directionalLight
        position={[12, 17, 10]}
        intensity={2.8}
        color="#ffe4bb"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-25}
        shadow-camera-right={25}
        shadow-camera-top={25}
        shadow-camera-bottom={-25}
        shadow-camera-near={1}
        shadow-camera-far={66}
        shadow-bias={-0.0006}
      />
      <directionalLight position={[-11, 8, -9]} intensity={0.9} color="#dcf1df" />
      <pointLight position={[0, 7, 0]} intensity={6} distance={24} color="#ffe0a8" />
      <pointLight position={[SYSTEMS[activeIndex].pos[0], 4, SYSTEMS[activeIndex].pos[1]]} intensity={9} distance={13} color={SYSTEMS[activeIndex].accent} />

      <Ground />

      <mesh position={[-21, 10.5, -44]}>
        <circleGeometry args={[4.8, 40]} />
        <meshBasicMaterial color="#f6c584" transparent opacity={0.22} />
      </mesh>
      <mesh position={[-21, 10.5, -44]}>
        <circleGeometry args={[2.2, 40]} />
        <meshBasicMaterial color="#ffe1a8" transparent opacity={0.6} />
      </mesh>
      {[
        [-29, -37, 9, 4],
        [-13, -42, 12, 5],
        [8, -41, 10, 4.4],
        [29, -36, 11, 4.8],
        [-39, -31, 8, 3.6],
        [39, -31, 8, 3.4],
      ].map(([x, z, sx, sy], i) => (
        <mesh key={i} position={[x, sy * 0.2, z]} scale={[sx, sy, 5]}>
          <sphereGeometry args={[1, 16, 10]} />
          <meshStandardMaterial color="#91b68e" roughness={1} />
        </mesh>
      ))}

      <DistantCity motion={motion} position={[0, 0, -33]} rotationY={0} width={86} sea={true} trees={true} traffic="mixed" eco={true} />

      <NetworkCore motion={motion} />
      <RailLoop motion={motion} />
      <Bus motion={motion} />

      {SYSTEMS.map((system, i) => (
        <SystemBuilding key={system.kind} system={system} active={i === activeIndex} motion={motion} />
      ))}

      <Cyclist motion={motion} />

      <Gear3D position={[0, 5.2, 0]} color={PALETTE.greenSoft} scale={0.3} motion={motion} />

      {trees.map(([x, z, s], i) => (
        <Cedar3D key={i} position={[x, 0, z]} scale={s} motion={motion} seed={i * 1.6} />
      ))}

      {lamps.map((position, i) => (
        <Lamp3D key={i} position={position} accent={i % 2 === 0 ? "#f0d08a" : "#a7d8ff"} light={i % 3 === 0} />
      ))}

      {[
        { radius: 10.8, speed: 0.17, offset: 0.4, seed: 211 },
        { radius: 11.4, speed: 0.21, offset: 2.3, seed: 212 },
        { radius: 12.0, speed: 0.15, offset: 4.2, seed: 213 },
        { radius: 12.8, speed: 0.23, offset: 5.6, seed: 214 },
        { radius: 11.0, speed: 0.2, offset: 3.1, seed: 215 },
        { radius: 13.4, speed: 0.18, offset: 1.2, seed: 216 },
        { radius: 12.4, speed: 0.22, offset: 4.9, seed: 217 },
      ].map((w, i) => (
        <Walker key={i} {...w} motion={motion} scale={0.9 + (i % 3) * 0.06} />
      ))}

      {motion && (
        <Sparkles count={85} scale={[40, 11, 32]} size={1.6} speed={0.22} color={PALETTE.white} opacity={0.4} position={[0, 3.8, -2]} />
      )}
    </>
  );
}
