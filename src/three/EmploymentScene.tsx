import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { PALETTE } from "./theme";
import { DistantCity } from "./DistantCity";
import {
  Bench3D,
  Cedar3D,
  Character,
  Flag3D,
  Gear3D,
  Lamp3D,
  paletteFor,
} from "./characters";

type CareerKind =
  | "research"
  | "health"
  | "education"
  | "food"
  | "energy"
  | "startup"
  | "engineering"
  | "public";

type CareerNode = {
  kind: CareerKind;
  pos: [number, number];
  accent: string;
};

const NODES: CareerNode[] = [
  { kind: "research", pos: [-3.3, -10.6], accent: PALETTE.greenSoft },
  { kind: "health", pos: [3.3, -10.6], accent: PALETTE.white },
  { kind: "education", pos: [10.6, -3.3], accent: PALETTE.cream },
  { kind: "food", pos: [10.6, 3.3], accent: PALETTE.green },
  { kind: "energy", pos: [3.3, 10.6], accent: PALETTE.gold },
  { kind: "startup", pos: [-3.3, 10.6], accent: PALETTE.redSoft },
  { kind: "engineering", pos: [-10.6, 3.3], accent: PALETTE.greenPale },
  { kind: "public", pos: [-10.6, -3.3], accent: PALETTE.red },
];

function Beam({ accent, active }: { accent: string; active: boolean }) {
  if (!active) return null;
  return (
    <group>
      <mesh position={[0, 2.6, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 6.2, 10, 1, true]} />
        <meshBasicMaterial color={accent} transparent opacity={0.55} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.15, 2.42, 52]} />
        <meshBasicMaterial color={accent} transparent opacity={0.85} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.1, 48]} />
        <meshBasicMaterial color={accent} transparent opacity={0.12} side={THREE.DoubleSide} />
      </mesh>
      <pointLight position={[0, 3.4, 0]} intensity={12} distance={10} color={accent} />
    </group>
  );
}

function PodTopper({ kind, accent, motion }: { kind: CareerKind; accent: string; motion: boolean }) {
  const spin = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (spin.current && motion) spin.current.rotation.y += delta * 0.4;
  });
  if (kind === "research") {
    return (
      <group position={[0, 3.4, 0]}>
        <group ref={spin}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.52, 0.04, 8, 28]} />
            <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.9} metalness={0.4} roughness={0.3} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0.7, 0]}>
            <torusGeometry args={[0.36, 0.03, 8, 24]} />
            <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.6} />
          </mesh>
        </group>
        <mesh position={[0, 0.32, 0]}>
          <sphereGeometry args={[0.13, 14, 10]} />
          <meshStandardMaterial color={PALETTE.greenPale} emissive={PALETTE.greenPale} emissiveIntensity={1.2} />
        </mesh>
      </group>
    );
  }
  if (kind === "health") {
    return (
      <group position={[0, 3.4, 0]}>
        <mesh position={[0, 0, 0.16]}>
          <boxGeometry args={[0.7, 0.22, 0.08]} />
          <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.16]}>
          <boxGeometry args={[0.22, 0.7, 0.08]} />
          <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.6} />
        </mesh>
        <mesh position={[0, -0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.5, 0.03, 6, 28]} />
          <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.5} />
        </mesh>
      </group>
    );
  }
  if (kind === "education") {
    return (
      <group position={[0, 3.2, 0]}>
        {[-0.42, 0, 0.42].map((x) => (
          <mesh key={x} position={[x, 0.18, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.08, 0.7, 8]} />
            <meshStandardMaterial color={PALETTE.cream} roughness={0.8} />
          </mesh>
        ))}
        <mesh position={[0, 0.62, 0]} castShadow>
          <boxGeometry args={[1.15, 0.12, 0.3]} />
          <meshStandardMaterial color={PALETTE.cream} roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.82, 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
          <boxGeometry args={[0.62, 0.62, 0.62]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.3} roughness={0.6} />
        </mesh>
      </group>
    );
  }
  if (kind === "food") {
    return (
      <group position={[0, 3.2, 0]}>
        <mesh position={[0, 0.35, 0]} castShadow>
          <cylinderGeometry args={[0.36, 0.42, 1.1, 16]} />
          <meshStandardMaterial color="#c9c3ac" roughness={0.7} metalness={0.15} />
        </mesh>
        <mesh position={[0, 0.98, 0]} castShadow>
          <coneGeometry args={[0.44, 0.34, 16]} />
          <meshStandardMaterial color={PALETTE.green} roughness={0.6} />
        </mesh>
        {[-0.55, 0, 0.55].map((x, i) => (
          <mesh key={x} position={[x, -0.05 + (i % 2) * 0.12, 0.3]} rotation={[-0.4, 0, 0]}>
            <coneGeometry args={[0.16, 0.5, 6]} />
            <meshStandardMaterial color={PALETTE.greenSoft} roughness={0.8} />
          </mesh>
        ))}
      </group>
    );
  }
  if (kind === "energy") {
    return (
      <group position={[0, 3.1, 0]}>
        <mesh position={[0, 0.5, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.07, 1.5, 8]} />
          <meshStandardMaterial color={PALETTE.white} roughness={0.5} metalness={0.3} />
        </mesh>
        <group ref={spin} position={[0, 1.16, 0]}>
          {[0, 2.09, 4.18].map((a, i) => (
            <mesh key={i} rotation={[0, 0, a]} position={[Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0]}>
              <boxGeometry args={[0.62, 0.08, 0.03]} />
              <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.6} />
            </mesh>
          ))}
        </group>
        <mesh position={[0, 1.16, 0]}>
          <sphereGeometry args={[0.08, 10, 8]} />
          <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={1} />
        </mesh>
      </group>
    );
  }
  if (kind === "startup") {
    return (
      <group position={[0, 3.3, 0]}>
        <mesh position={[0, -0.1, 0]} castShadow>
          <sphereGeometry args={[0.55, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={PALETTE.white} roughness={0.55} metalness={0.15} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.5, 0]} castShadow>
          <coneGeometry args={[0.2, 0.6, 12]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.4} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.84, 0]}>
          <sphereGeometry args={[0.07, 10, 8]} />
          <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={1.1} />
        </mesh>
      </group>
    );
  }
  if (kind === "engineering") {
    return <Gear3D position={[0, 3.5, 0]} color={accent} scale={0.66} motion={motion} />;
  }
  return (
    <group position={[0, 3.1, 0]}>
      {[-0.42, -0.14, 0.14, 0.42].map((x) => (
        <mesh key={x} position={[x, 0.3, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.08, 0.8, 8]} />
          <meshStandardMaterial color={PALETTE.cream} roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, 0.76, 0]} castShadow>
        <boxGeometry args={[1.18, 0.14, 0.34]} />
        <meshStandardMaterial color={PALETTE.cream} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.28, 0.24]}>
        <boxGeometry args={[0.92, 0.36, 0.03]} />
        <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.35} transparent opacity={0.85} />
      </mesh>
      <mesh position={[0, 0.28, 0.27]}>
        <boxGeometry args={[0.92, 0.1, 0.02]} />
        <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

function CareerPod({ node, active, motion }: { node: CareerNode; active: boolean; motion: boolean }) {
  const [x, z] = node.pos;
  const yaw = Math.atan2(-x, -z);
  return (
    <group position={[x, 0, z]} rotation={[0, yaw, 0]}>
      <mesh position={[0, 0.16, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.5, 1.65, 0.32, 24]} />
        <meshStandardMaterial color="#b8b18c" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.34, 0]}>
        <torusGeometry args={[1.44, 0.045, 8, 40]} />
        <meshStandardMaterial color={node.accent} emissive={node.accent} emissiveIntensity={active ? 0.95 : 0.4} metalness={0.4} roughness={0.35} />
      </mesh>
      <RoundedBox args={[1.55, 2.7, 1.05]} radius={0.16} smoothness={3} position={[0, 1.75, 0]} castShadow>
        <meshStandardMaterial color="#497e61" roughness={0.55} metalness={0.2} />
      </RoundedBox>
      <mesh position={[0, 1.7, 0.53]}>
        <boxGeometry args={[0.16, 2.15, 0.04]} />
        <meshStandardMaterial color={node.accent} emissive={node.accent} emissiveIntensity={active ? 1.3 : 0.6} />
      </mesh>
      <mesh position={[0, 0.95, 0.54]}>
        <boxGeometry args={[1.1, 0.62, 0.04]} />
        <meshStandardMaterial color="#3d6960" emissive={node.accent} emissiveIntensity={active ? 0.5 : 0.22} roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.95, 0.54]}>
        <boxGeometry args={[0.92, 0.05, 0.04]} />
        <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.5} />
      </mesh>
      <PodTopper kind={node.kind} accent={node.accent} motion={motion} />
      <Beam accent={node.accent} active={active} />
    </group>
  );
}

function RecruitmentKiosk({ motion }: { motion: boolean }) {
  const ring = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (ring.current && motion) ring.current.rotation.y += delta * 0.3;
  });
  return (
    <group>
      <mesh position={[0, 0.18, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.7, 1.95, 0.36, 28]} />
        <meshStandardMaterial color="#26443a" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.38, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.4, 1.62, 48]} />
        <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.6} side={THREE.DoubleSide} />
      </mesh>
      <RoundedBox args={[2.1, 3.5, 1.5]} radius={0.12} smoothness={3} position={[0, 2.1, 0]} castShadow>
        <meshStandardMaterial color="#cfe6c8" transparent opacity={0.16} roughness={0.1} metalness={0.15} depthWrite={false} />
      </RoundedBox>
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[2.3, 3.9, 0.03]} />
        <meshStandardMaterial color="#b7dcbc" transparent opacity={0.07} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      {[
        { x: 0, y: 2.35, w: 1.3, h: 1.5, c: PALETTE.greenSoft },
        { x: 0, y: 1.2, w: 1.1, h: 0.5, c: PALETTE.white },
        { x: 0, y: 3.35, w: 1.4, h: 0.18, c: PALETTE.red },
      ].map((panel, i) => (
        <mesh key={i} position={[panel.x, panel.y, 0]}>
          <boxGeometry args={[panel.w, panel.h, 0.03]} />
          <meshStandardMaterial color={panel.c} emissive={panel.c} emissiveIntensity={0.5} transparent opacity={0.72} roughness={0.3} />
        </mesh>
      ))}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh key={i} position={[0, 2.8 - i * 0.22, 0.03]}>
          <boxGeometry args={[0.86 - (i % 2) * 0.24, 0.06, 0.03]} />
          <meshStandardMaterial color={PALETTE.greenPale} emissive={PALETTE.greenPale} emissiveIntensity={0.6} />
        </mesh>
      ))}
      <group ref={ring} position={[0, 2.3, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.55, 0.03, 6, 48]} />
          <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.7} transparent opacity={0.6} />
        </mesh>
      </group>
      <mesh position={[0, 4.1, 0]} castShadow>
        <coneGeometry args={[1.15, 0.55, 24]} />
        <meshStandardMaterial color="#2f5548" roughness={0.6} metalness={0.25} />
      </mesh>
      <mesh position={[0, 4.38, 0]}>
        <sphereGeometry args={[0.09, 10, 8]} />
        <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
}

function JobBoardTower({ position, rotationY, accent }: { position: [number, number, number]; rotationY: number; accent: string }) {
  const bars = useMemo(
    () =>
      Array.from({ length: 9 }).map((_, i) => ({
        y: 1.55 + (i % 3) * 0.42,
        x: -0.34 + Math.floor(i / 3) * 0.34,
        w: 0.22 + (i % 2) * 0.06,
      })),
    [],
  );
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <cylinderGeometry args={[0.5, 0.6, 0.2, 16]} />
        <meshStandardMaterial color="#22382e" roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.6, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.12, 3, 10]} />
        <meshStandardMaterial color="#3c5246" metalness={0.35} roughness={0.5} />
      </mesh>
      <RoundedBox args={[1.15, 2.1, 0.22]} radius={0.08} smoothness={2} position={[0, 2.9, 0]} castShadow>
        <meshStandardMaterial color="#466d57" emissive="#668a67" emissiveIntensity={0.28} roughness={0.35} metalness={0.2} />
      </RoundedBox>
      {bars.map((bar, i) => (
        <mesh key={i} position={[bar.x, bar.y + 1.0, 0.12]}>
          <boxGeometry args={[bar.w, 0.13, 0.02]} />
          <meshStandardMaterial
            color={i % 5 === 0 ? PALETTE.red : i % 3 === 0 ? PALETTE.white : accent}
            emissive={i % 5 === 0 ? PALETTE.red : i % 3 === 0 ? PALETTE.white : accent}
            emissiveIntensity={0.7}
          />
        </mesh>
      ))}
      <mesh position={[0, 4.05, 0]}>
        <sphereGeometry args={[0.09, 10, 8]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
}

function MentorshipCircle({ motion }: { motion: boolean }) {
  const people = useMemo(
    () =>
      Array.from({ length: 5 }).map((_, i) => {
        const a = (i / 5) * Math.PI * 2;
        return {
          x: Math.cos(a) * 1.35,
          z: Math.sin(a) * 1.35,
          yaw: Math.atan2(-Math.cos(a), -Math.sin(a)),
          p: paletteFor(80 + i * 3),
        };
      }),
    [],
  );
  return (
    <group position={[-6.4, 0, 5.3]}>
      <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[2.05, 40]} />
        <meshStandardMaterial color="#91ac74" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.18, 1.28, 40]} />
        <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.5} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.35, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.36, 0.7, 14]} />
        <meshStandardMaterial color="#3f5b4a" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.82, 0]}>
        <sphereGeometry args={[0.2, 14, 10]} />
        <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={1.1} />
      </mesh>
      {people.map((person, i) => (
        <group key={i} position={[person.x, 0, person.z]} rotation={[0, person.yaw, 0]}>
          <mesh position={[0, 0.26, 0]} castShadow>
            <cylinderGeometry args={[0.22, 0.26, 0.5, 12]} />
            <meshStandardMaterial color="#2b453a" roughness={0.8} />
          </mesh>
          <Character
            position={[0, 0.34, 0]}
            pose="sit"
            phase={i * 1.2}
            skin={person.p.skin}
            hair={person.p.hair}
            outfit={person.p.outfit}
            accent={person.p.accent}
            pants={person.p.hair}
            glasses={i % 2 === 0}
            headscarf={i === 3}
            longHair={i === 1}
            motion={motion}
          />
        </group>
      ))}
    </group>
  );
}

function InternshipWorkshop({ motion }: { motion: boolean }) {
  const p1 = paletteFor(91);
  const p2 = paletteFor(94);
  return (
    <group position={[6.3, 0, 5.2]} rotation={[0, -0.4, 0]}>
      <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[2.1, 40]} />
        <meshStandardMaterial color="#91ac74" roughness={0.9} />
      </mesh>
      <RoundedBox args={[2.5, 0.14, 1.1]} radius={0.06} position={[0, 0.86, 0]} castShadow>
        <meshStandardMaterial color="#6a5a3e" roughness={0.7} />
      </RoundedBox>
      {[-1.0, 1.0].map((x) => (
        <mesh key={x} position={[x, 0.45, 0]} castShadow>
          <boxGeometry args={[0.12, 0.78, 0.9]} />
          <meshStandardMaterial color="#3a4a3c" roughness={0.8} metalness={0.15} />
        </mesh>
      ))}
      <mesh position={[0, 1.02, 0.15]} castShadow>
        <boxGeometry args={[0.62, 0.04, 0.42]} />
        <meshStandardMaterial color="#0d2420" emissive={PALETTE.greenSoft} emissiveIntensity={0.45} roughness={0.3} />
      </mesh>
      <Gear3D position={[0.78, 1.12, -0.2]} color={PALETTE.gold} scale={0.24} motion={motion} />
      <mesh position={[-0.78, 1.16, -0.1]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.3, 8]} />
        <meshStandardMaterial color="#9aa99a" metalness={0.6} roughness={0.4} />
      </mesh>
      <Bench3D position={[0, 0, -1.1]} rotationY={0} accent={PALETTE.greenSoft} scale={0.85} />
      <Character
        position={[0.75, 0.06, 0.9]}
        rotationY={Math.PI + 0.2}
        pose="sit"
        phase={1.3}
        skin={p1.skin}
        hair={p1.hair}
        outfit="#2f7a4f"
        accent={PALETTE.white}
        pants="#26302a"
        glasses
        motion={motion}
      />
      <Character
        position={[-1.35, 0.06, 0.5]}
        rotationY={1.2}
        pose="stand"
        gesture="point"
        phase={2.7}
        skin={p2.skin}
        hair={p2.hair}
        outfit="#e6dcc4"
        accent={PALETTE.red}
        pants="#2b3330"
        headscarf
        motion={motion}
      />
    </group>
  );
}

function InterviewTable({ motion }: { motion: boolean }) {
  const interviewer = paletteFor(101);
  const candidate = paletteFor(108);
  return (
    <group position={[0, 0, 6.7]}>
      <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[1.75, 36]} />
        <meshStandardMaterial color="#91ac74" roughness={0.9} />
      </mesh>
      <RoundedBox args={[1.9, 0.06, 0.95]} radius={0.03} position={[0, 0.82, 0]}>
        <meshStandardMaterial color="#cfefe0" transparent opacity={0.35} roughness={0.08} metalness={0.2} />
      </RoundedBox>
      {[-0.8, 0.8].map((x) => (
        <mesh key={x} position={[x, 0.42, 0]}>
          <boxGeometry args={[0.08, 0.8, 0.08]} />
          <meshStandardMaterial color="#cfe6c8" transparent opacity={0.4} metalness={0.3} />
        </mesh>
      ))}
      <mesh position={[0, 0.9, 0]}>
        <boxGeometry args={[0.42, 0.04, 0.28]} />
        <meshStandardMaterial color="#0b2620" emissive={PALETTE.greenSoft} emissiveIntensity={0.55} roughness={0.3} />
      </mesh>
      <Character
        position={[0, 0.06, -1.05]}
        rotationY={0}
        pose="sit"
        phase={0.9}
        skin={interviewer.skin}
        hair={interviewer.hair}
        outfit="#1f3a30"
        accent={PALETTE.gold}
        pants="#1a2420"
        suit
        glasses
        motion={motion}
      />
      <Character
        position={[0, 0.06, 1.05]}
        rotationY={Math.PI}
        pose="sit"
        phase={2.4}
        skin={candidate.skin}
        hair={candidate.hair}
        outfit="#e6dcc4"
        accent={PALETTE.green}
        pants="#2b3330"
        headscarf
        motion={motion}
      />
    </group>
  );
}

function NoWastaMark() {
  return (
    <group position={[-3.7, 0, 3.1]} rotation={[0, 0.5, 0]}>
      <mesh position={[0, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <cylinderGeometry args={[0.85, 0.95, 0.2, 20]} />
        <meshStandardMaterial color="#2b3b31" roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.05, 0]} castShadow>
        <boxGeometry args={[1.35, 1.05, 0.12]} />
        <meshStandardMaterial color="#132b23" roughness={0.5} metalness={0.2} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 0.28, 1.12, 0.1]} rotation={[0, 0, side * 0.25]}>
          <boxGeometry args={[0.5, 0.14, 0.1]} />
          <meshStandardMaterial color={PALETTE.cream} roughness={0.7} />
        </mesh>
      ))}
      <mesh position={[0, 1.12, 0.16]} rotation={[0, 0, 0.72]}>
        <boxGeometry args={[1.6, 0.14, 0.05]} />
        <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.9} />
      </mesh>
      <mesh position={[0, 1.05, 0.2]}>
        <torusGeometry args={[0.74, 0.035, 8, 32]} />
        <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.95} />
      </mesh>
      <mesh position={[0, 1.78, 0]}>
        <sphereGeometry args={[0.08, 10, 8]} />
        <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={1.3} />
      </mesh>
      <pointLight position={[0, 1.4, 0.6]} intensity={4} distance={5} color={PALETTE.red} />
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

function EmploymentCamera({ focus, motion }: { focus: number; motion: boolean }) {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 1.5, 0));
  const desiredPos = useRef(new THREE.Vector3(0, 10, 21));
  const desiredTarget = useRef(new THREE.Vector3(0, 1.5, 0));

  useFrame((state, delta) => {
    const node = NODES[Math.max(0, Math.min(NODES.length - 1, focus))] ?? NODES[0];
    const [nx, nz] = node.pos;
    const drift = motion ? Math.sin(state.clock.elapsedTime * 0.13) * 0.6 : 0;
    const bob = motion ? Math.sin(state.clock.elapsedTime * 0.5) * 0.14 : 0;
    desiredPos.current.set(
      nx * 0.44 + drift + pointer.x * 1.1,
      9.6 + bob + pointer.y * 0.5,
      20.4 + nz * 0.18,
    );
    desiredTarget.current.set(nx * 0.68, 1.7, nz * 0.68);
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
      NODES.map((node) => {
        const [x, z] = node.pos;
        return { x, z, yaw: Math.atan2(x, z), length: Math.hypot(x, z) };
      }),
    [],
  );
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[38, 72]} />
        <meshStandardMaterial color="#82b675" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <circleGeometry args={[12.4, 64]} />
        <meshStandardMaterial color="#bdc98f" roughness={0.95} />
      </mesh>
      {paths.map((path, i) => (
        <mesh key={i} position={[path.x / 2, 0.03, path.z / 2]} rotation={[0, path.yaw, 0]} receiveShadow>
          <boxGeometry args={[1.1, 0.035, path.length * 0.9]} />
          <meshStandardMaterial color="#c4bc91" roughness={0.95} />
        </mesh>
      ))}
      {[2.4, 3.6, 4.8, 6.2, 8.4].map((r) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
          <ringGeometry args={[r, r + 0.045, 72]} />
          <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={r < 5 ? 0.28 : 0.13} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

function InterviewCandidateGuide({ motion }: { motion: boolean }) {
  const p = paletteFor(117);
  return (
    <group position={[2.7, 0, 4.4]} rotation={[0, -1.2, 0]}>
      <Character
        position={[0, 0.06, 0]}
        pose="walk"
        phase={1.8}
        speed={0.4}
        skin={p.skin}
        hair={p.hair}
        outfit="#246343"
        accent={PALETTE.white}
        pants="#2a2f2a"
        backpack
        motion={motion}
      />
    </group>
  );
}

export default function EmploymentWorld({ focus, motion }: { focus: number; motion: boolean }) {
  const activeIndex = Math.max(0, Math.min(NODES.length - 1, focus));

  const trees = useMemo(
    () =>
      [
        [-15.5, 8.5, 1.7],
        [15.5, 8.5, 1.65],
        [-15.5, -8.5, 1.5],
        [15.5, -8.5, 1.55],
        [-9.5, 14.5, 1.35],
        [9.5, 14.5, 1.4],
        [0, -15.8, 1.3],
      ] as [number, number, number][],
    [],
  );

  const lamps = useMemo(
    () =>
      [
        [-4.2, 0, 5.6],
        [4.2, 0, 5.6],
        [-4.2, 0, -5.6],
        [4.2, 0, -5.6],
        [-8.6, 0, 1.6],
        [8.6, 0, 1.6],
      ] as [number, number, number][],
    [],
  );

  return (
    <>
      <color attach="background" args={["#a5d1eb"]} />
      <fog attach="fog" args={["#d6eaf3", 33, 75]} />
      <EmploymentCamera focus={focus} motion={motion} />

      <hemisphereLight args={["#f2fbff", "#83a875", 1.02]} />
      <ambientLight intensity={0.62} color="#fff2df" />
      <directionalLight
        position={[11, 17, 10]}
        intensity={2.8}
        color="#ffe4bb"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-23}
        shadow-camera-right={23}
        shadow-camera-top={23}
        shadow-camera-bottom={-23}
        shadow-camera-near={1}
        shadow-camera-far={62}
        shadow-bias={-0.0006}
      />
      <directionalLight position={[-10, 8, -8]} intensity={0.9} color="#dcf1df" />
      <pointLight position={[0, 7, 0]} intensity={6} distance={22} color="#ffe0a8" />
      <pointLight position={[0, 3, 5]} intensity={4} distance={12} color="#a9dba9" />

      <Ground />

      <mesh position={[-20, 10.5, -42]}>
        <circleGeometry args={[4.6, 40]} />
        <meshBasicMaterial color="#f6c584" transparent opacity={0.22} />
      </mesh>
      <mesh position={[-20, 10.5, -42]}>
        <circleGeometry args={[2.1, 40]} />
        <meshBasicMaterial color="#ffe1a8" transparent opacity={0.6} />
      </mesh>
      {[
        [-28, -35, 9, 4],
        [-13, -40, 12, 5],
        [8, -39, 10, 4.4],
        [28, -34, 11, 4.8],
        [-38, -30, 8, 3.6],
        [38, -30, 8, 3.4],
      ].map(([x, z, sx, sy], i) => (
        <mesh key={i} position={[x, sy * 0.2, z]} scale={[sx, sy, 5]}>
          <sphereGeometry args={[1, 16, 10]} />
          <meshStandardMaterial color="#91b68e" roughness={1} />
        </mesh>
      ))}

      <DistantCity motion={motion} position={[6, 0, -30]} rotationY={0} width={86} sea={false} trees={true} traffic="aircar" eco={false} />

      <RecruitmentKiosk motion={motion} />

      {NODES.map((node, i) => (
        <CareerPod key={node.kind} node={node} active={i === activeIndex} motion={motion} />
      ))}

      <MentorshipCircle motion={motion} />
      <InternshipWorkshop motion={motion} />
      <InterviewTable motion={motion} />
      <InterviewCandidateGuide motion={motion} />
      <NoWastaMark />

      <JobBoardTower position={[-6.9, 0, -5.6]} rotationY={0.5} accent={PALETTE.greenSoft} />
      <JobBoardTower position={[6.9, 0, -5.6]} rotationY={-0.5} accent={PALETTE.green} />
      <JobBoardTower position={[0, 0, -7.6]} rotationY={0} accent={PALETTE.greenPale} />

      <Cedar3D position={[0, 0.4, 0]} scale={2.1} motion={motion} seed={5} />
      <Flag3D position={[-2.4, 0, -2.6]} rotationY={0.4} />
      <Flag3D position={[2.4, 0, -2.6]} rotationY={-0.4} />

      {trees.map(([x, z, s], i) => (
        <Cedar3D key={i} position={[x, 0, z]} scale={s} motion={motion} seed={i * 1.6} />
      ))}

      {lamps.map((position, i) => (
        <Lamp3D key={i} position={position} accent={i % 2 === 0 ? "#f0d08a" : "#a7d8ff"} light={i % 3 === 0} />
      ))}

      {[
        { radius: 7.1, speed: 0.2, offset: 0.4, seed: 121 },
        { radius: 7.5, speed: 0.24, offset: 2.1, seed: 122 },
        { radius: 7.9, speed: 0.17, offset: 4.0, seed: 123 },
        { radius: 8.3, speed: 0.26, offset: 5.5, seed: 124 },
        { radius: 6.8, speed: 0.22, offset: 3.0, seed: 125 },
        { radius: 8.6, speed: 0.18, offset: 1.2, seed: 126 },
        { radius: 7.3, speed: 0.25, offset: 4.7, seed: 127 },
        { radius: 8.0, speed: 0.16, offset: 0.9, seed: 128 },
      ].map((w, i) => (
        <Walker key={i} {...w} motion={motion} scale={0.9 + (i % 3) * 0.06} />
      ))}

      {motion && (
        <Sparkles count={80} scale={[36, 11, 30]} size={1.6} speed={0.22} color={PALETTE.white} opacity={0.4} position={[0, 3.6, -2]} />
      )}
    </>
  );
}
