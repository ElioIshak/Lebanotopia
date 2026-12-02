import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { CedarEmblem3D, Character, Flag3D, paletteFor } from "./characters";
import { DistantCity } from "./DistantCity";
import { PALETTE } from "./theme";

const RISK_COUNT = 8;
const NODE_RADIUS = 2.15;
const TABLE_RADIUS = 2.95;

function beamBetween(a: [number, number, number], b: [number, number, number]) {
  const va = new THREE.Vector3(...a);
  const vb = new THREE.Vector3(...b);
  const mid = va.clone().add(vb).multiplyScalar(0.5);
  const dir = vb.clone().sub(va);
  const len = dir.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  const e = new THREE.Euler().setFromQuaternion(q);
  return {
    pos: [mid.x, mid.y, mid.z] as [number, number, number],
    rot: [e.x, e.y, e.z] as [number, number, number],
    len,
  };
}

function ChallengesCamera({ focus, motion }: { focus: number; motion: boolean }) {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 1.4, 0));
  const desiredPos = useRef(new THREE.Vector3(0, 4.8, 10.2));
  const desiredTarget = useRef(new THREE.Vector3(0, 1.4, 2.15));

  useFrame((state, delta) => {
    const idx = Math.max(0, Math.min(RISK_COUNT - 1, Math.round(focus)));
    const a = -Math.PI / 2 + (idx / RISK_COUNT) * Math.PI * 2;
    const drift = motion ? Math.sin(state.clock.elapsedTime * 0.13) * 0.5 : 0;
    const bob = motion ? Math.sin(state.clock.elapsedTime * 0.44) * 0.14 : 0;
    const nx = Math.cos(a) * NODE_RADIUS;
    const nz = Math.sin(a) * NODE_RADIUS;

    desiredPos.current.set(
      Math.cos(a) * 9.8 + drift + pointer.x * 1.0,
      3.1 + bob + pointer.y * 0.35,
      Math.sin(a) * 9.8,
    );
    desiredTarget.current.set(nx * 0.5, 1.9, nz * 0.5);

    const k = 1 - Math.pow(0.0015, Math.min(delta, 0.05));
    camera.position.lerp(desiredPos.current, k);
    target.current.lerp(desiredTarget.current, k);
    camera.lookAt(target.current);
  });

  return null;
}

function WarningBeacon({ a, motion }: { a: number; motion: boolean }) {
  const bulb = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!bulb.current || !motion) return;
    bulb.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2.4 + a * 3) * 0.16);
  });
  const x = Math.cos(a) * 13.55;
  const z = Math.sin(a) * 13.55;
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 7.55, 0]}>
        <cylinderGeometry args={[0.05, 0.08, 0.9, 6]} />
        <meshStandardMaterial color={PALETTE.stone} metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh ref={bulb} position={[0, 8.05, 0]}>
        <sphereGeometry args={[0.18, 12, 10]} />
        <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={1.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 8.05, 0]}>
        <sphereGeometry args={[0.3, 12, 10]} />
        <meshBasicMaterial color={PALETTE.redSoft} transparent opacity={0.12} depthWrite={false} />
      </mesh>
    </group>
  );
}

function Chamber({ motion }: { motion: boolean }) {
  const beacons = useMemo(() => Array.from({ length: 12 }).map((_, i) => (i / 12) * Math.PI * 2 + 0.13), []);

  const cracks = useMemo(
    () =>
      Array.from({ length: 13 }).map((_, i) => {
        const a = (i / 13) * Math.PI * 2 + 0.2;
        const baseY = 2.0 + (i % 4) * 0.9;
        const segments = Array.from({ length: 5 }).map((__, k) => ({
          x: Math.sin(i * 1.7 + k * 2.1) * 0.22,
          y: k * 0.32,
          rot: Math.sin(i + k * 1.3) * 0.7,
          len: 0.38 + ((i + k) % 3) * 0.16,
        }));
        return { a, baseY, segments, hot: i % 3 === 0 };
      }),
    [],
  );

  const braces = useMemo(() => Array.from({ length: 8 }).map((_, i) => (i / 8) * Math.PI * 2 + 0.4), []);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[34, 72]} />
        <meshStandardMaterial color="#779765" roughness={1} />
      </mesh>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[14, 72]} />
        <meshStandardMaterial color="#a7ad91" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[8.4, 64]} />
        <meshStandardMaterial color="#a5c77e" roughness={0.92} />
      </mesh>
      {[3.2, 5.4, 8.4, 11.2, 13.9].map((r) => (
        <mesh key={r} position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[r, r + 0.06, 80]} />
          <meshStandardMaterial
            color={PALETTE.gold}
            emissive={PALETTE.gold}
            emissiveIntensity={0.18}
            metalness={0.4}
            roughness={0.55}
          />
        </mesh>
      ))}

      <mesh position={[0, 4.3, 0]}>
        <cylinderGeometry args={[14, 14, 8.2, 64, 1, true]} />
        <meshStandardMaterial color="#d2c8a8" roughness={0.94} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 8.42, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[14, 0.22, 8, 80]} />
        <meshStandardMaterial color={PALETTE.stone} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.28, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[14, 0.16, 8, 80]} />
        <meshStandardMaterial color={PALETTE.stone} roughness={0.82} />
      </mesh>
      <mesh position={[0, 7.9, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[13.7, 0.04, 6, 80]} />
        <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.4} transparent opacity={0.7} />
      </mesh>

      {braces.map((a) => {
        const x = Math.cos(a) * 13.2;
        const z = Math.sin(a) * 13.2;
        return (
          <group key={a} position={[x, 0, z]} rotation={[0, Math.atan2(-x, -z), 0]}>
            <mesh position={[0, 3.6, 0]} castShadow>
              <boxGeometry args={[0.7, 6.6, 0.7]} />
              <meshStandardMaterial color={PALETTE.stone} roughness={0.85} />
            </mesh>
            <mesh position={[0, 6.9, 0]}>
              <boxGeometry args={[0.82, 0.18, 0.82]} />
              <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.3} />
            </mesh>
          </group>
        );
      })}

      {cracks.map((crack, i) => {
        const x = Math.cos(crack.a) * 13.88;
        const z = Math.sin(crack.a) * 13.88;
        return (
          <group key={i} position={[x, crack.baseY, z]} rotation={[0, Math.atan2(-x, -z), 0]}>
            {crack.segments.map((seg, k) => (
              <mesh key={k} position={[seg.x, seg.y, 0.035]} rotation={[0, 0, seg.rot]}>
                <boxGeometry args={[0.035, seg.len, 0.02]} />
                <meshStandardMaterial
                  color={crack.hot && k === 1 ? PALETTE.redDeep : "#62776b"}
                  emissive={crack.hot && k === 1 ? PALETTE.red : "#253c31"}
                  emissiveIntensity={crack.hot && k === 1 ? 0.7 : 0}
                  roughness={0.9}
                />
              </mesh>
            ))}
          </group>
        );
      })}

      {beacons.map((a) => (
        <WarningBeacon key={a} a={a} motion={motion} />
      ))}

      {beacons.slice(0, 6).map((a) => {
        const x = Math.cos(a) * 13.86;
        const z = Math.sin(a) * 13.86;
        return (
          <group key={`low-${a}`} position={[x, 3.4, z]} rotation={[0, Math.atan2(-x, -z), 0]}>
            <mesh position={[0, 0, 0.04]}>
              <boxGeometry args={[0.52, 0.13, 0.05]} />
              <meshStandardMaterial color={PALETTE.redDeep} emissive={PALETTE.red} emissiveIntensity={0.9} roughness={0.5} />
            </mesh>
            <mesh position={[0, 0, 0.08]}>
              <boxGeometry args={[0.3, 0.05, 0.02]} />
              <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.5} />
            </mesh>
          </group>
        );
      })}

      <group position={[0, 4.2, 13.62]} rotation={[0, Math.PI, 0]}>
        <CedarEmblem3D scale={1.35} color={PALETTE.greenPale} />
      </group>
      <CedarEmblem3D position={[0, 4.2, -13.62]} scale={1.35} color={PALETTE.greenPale} />

      <Flag3D position={[-8.9, 0, 5.6]} rotationY={0.55} />
      <Flag3D position={[8.9, 0, 5.6]} rotationY={-0.55} />
    </group>
  );
}

function RiskNode({
  index,
  x,
  z,
  active,
  motion,
}: {
  index: number;
  x: number;
  z: number;
  active: boolean;
  motion: boolean;
}) {
  const pulse = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!pulse.current || !motion || !active) return;
    const s = 1 + Math.sin(state.clock.elapsedTime * 2.8 + index) * 0.16;
    pulse.current.scale.setScalar(s);
  });

  return (
    <group position={[x, 0.95, z]}>
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.2, 0.24, 0.12, 16]} />
        <meshStandardMaterial color={PALETTE.stone} metalness={0.4} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.28, 0]} rotation={[0, index * 0.4, 0]}>
        <octahedronGeometry args={[0.22, 0]} />
        <meshStandardMaterial
          color={active ? PALETTE.redSoft : PALETTE.redDeep}
          emissive={PALETTE.red}
          emissiveIntensity={active ? 1.7 : 0.35}
          roughness={0.35}
          metalness={0.3}
        />
      </mesh>
      <mesh position={[0, 0.28, 0]}>
        <sphereGeometry args={[0.36, 14, 12]} />
        <meshBasicMaterial color={PALETTE.redSoft} transparent opacity={active ? 0.12 : 0.03} depthWrite={false} />
      </mesh>
      <group ref={pulse} position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh>
          <torusGeometry args={[0.42, 0.022, 6, 36]} />
          <meshStandardMaterial
            color={active ? PALETTE.red : PALETTE.redDeep}
            emissive={PALETTE.red}
            emissiveIntensity={active ? 1.4 : 0.3}
            transparent
            opacity={active ? 0.9 : 0.35}
          />
        </mesh>
      </group>
      {active && (
        <group position={[0, 0.28, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.44, 0.5, 36]} />
            <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.7} side={THREE.DoubleSide} />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.46, 16, 12]} />
            <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.07} depthWrite={false} />
          </mesh>
        </group>
      )}
    </group>
  );
}

function ControlTable({ nodes, active, motion }: { nodes: { x: number; z: number; i: number }[]; active: number; motion: boolean }) {
  const scan = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!scan.current || !motion) return;
    scan.current.rotation.y = state.clock.elapsedTime * 0.32;
  });

  return (
    <group>
      <mesh position={[0, 0.36, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[TABLE_RADIUS, TABLE_RADIUS + 0.16, 0.72, 40]} />
        <meshStandardMaterial color="#55785f" roughness={0.8} metalness={0.12} />
      </mesh>
      <mesh position={[0, 0.76, 0]} receiveShadow>
        <cylinderGeometry args={[TABLE_RADIUS + 0.06, TABLE_RADIUS + 0.06, 0.1, 40]} />
        <meshStandardMaterial color="#83a17a" roughness={0.6} metalness={0.12} />
      </mesh>
      <mesh position={[0, 0.82, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[TABLE_RADIUS - 0.05, TABLE_RADIUS + 0.08, 56]} />
        <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.4} metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.83, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.85, 40]} />
        <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.18} side={THREE.DoubleSide} />
      </mesh>
      {[0.88, 1.16, 1.46].map((r) => (
        <mesh key={r} position={[0, 0.84, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[r, r + 0.02, 48]} />
          <meshStandardMaterial color={PALETTE.greenPale} emissive={PALETTE.greenSoft} emissiveIntensity={0.35} transparent opacity={0.55} />
        </mesh>
      ))}
      {nodes.map((node) => (
        <mesh
          key={`spoke-${node.i}`}
          position={[node.x / 2, 0.845, node.z / 2]}
          rotation={[0, Math.atan2(node.x, node.z), 0]}
        >
          <boxGeometry args={[0.025, 0.01, NODE_RADIUS]} />
          <meshStandardMaterial
            color={node.i === active ? PALETTE.greenSoft : PALETTE.redDeep}
            emissive={node.i === active ? PALETTE.greenSoft : PALETTE.red}
            emissiveIntensity={node.i === active ? 0.9 : 0.25}
          />
        </mesh>
      ))}

      <mesh position={[0, 2.05, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.1, 2.4, 8]} />
        <meshStandardMaterial color={PALETTE.stone} metalness={0.5} roughness={0.45} />
      </mesh>
      <mesh position={[0, 3.35, 0]}>
        <sphereGeometry args={[0.22, 16, 12]} />
        <meshStandardMaterial color={PALETTE.greenPale} emissive={PALETTE.greenSoft} emissiveIntensity={1.6} roughness={0.3} />
      </mesh>
      <group ref={scan} position={[0, 3.35, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.55, 0.012, 6, 40]} />
          <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.8} transparent opacity={0.7} />
        </mesh>
        <mesh rotation={[Math.PI / 2.4, 0.4, 0]}>
          <torusGeometry args={[0.72, 0.01, 6, 40]} />
          <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.5} transparent opacity={0.45} />
        </mesh>
      </group>
    </group>
  );
}

function Safeguard({
  chosen,
  motion,
}: {
  chosen: { x: number; z: number };
  motion: boolean;
}) {
  const shieldRing = useRef<THREE.Group>(null);
  const beamMat = useRef<THREE.MeshBasicMaterial>(null);
  const dome = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!motion) return;
    if (shieldRing.current) shieldRing.current.rotation.z = state.clock.elapsedTime * 0.6;
    if (beamMat.current) beamMat.current.opacity = 0.16 + Math.sin(state.clock.elapsedTime * 2.2) * 0.05;
    if (dome.current) {
      const m = dome.current.material as THREE.MeshBasicMaterial;
      m.opacity = 0.03 + Math.sin(state.clock.elapsedTime * 1.3) * 0.008;
    }
  });

  const beam = useMemo(() => beamBetween([0, 3.35, 0], [chosen.x, 1.25, chosen.z]), [chosen.x, chosen.z]);

  return (
    <group>
      <mesh ref={dome} position={[0, 0.86, 0]}>
        <sphereGeometry args={[3.35, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshBasicMaterial
          color={PALETTE.greenSoft}
          transparent
          opacity={0.035}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      <mesh position={beam.pos} rotation={beam.rot}>
        <cylinderGeometry args={[0.05, 0.09, beam.len, 10, 1, true]} />
        <meshBasicMaterial
          ref={beamMat}
          color={PALETTE.greenSoft}
          transparent
          opacity={0.18}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      <group position={[chosen.x, 1.25, chosen.z]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.55, 0.64, 40]} />
          <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.75} side={THREE.DoubleSide} />
        </mesh>
        <group ref={shieldRing}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.58, 0.02, 6, 40]} />
            <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={1.2} transparent opacity={0.85} />
          </mesh>
          {Array.from({ length: 3 }).map((_, k) => {
            const a = (k / 3) * Math.PI * 2;
            return (
              <mesh key={k} position={[Math.cos(a) * 0.58, 0, Math.sin(a) * 0.58]}>
                <sphereGeometry args={[0.045, 8, 6]} />
                <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={1.3} />
              </mesh>
            );
          })}
        </group>
        <mesh>
          <sphereGeometry args={[0.62, 18, 14]} />
          <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.06} depthWrite={false} />
        </mesh>
      </group>
    </group>
  );
}

function ConsoleStation({
  a,
  seed,
  motion,
}: {
  a: number;
  seed: number;
  motion: boolean;
}) {
  const x = Math.cos(a) * 8.1;
  const z = Math.sin(a) * 8.1;
  const yaw = Math.atan2(-x, -z);
  const blink = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!blink.current || !motion) return;
    const s = 0.8 + Math.sin(state.clock.elapsedTime * 3 + seed) * 0.2;
    blink.current.scale.setScalar(s);
  });

  return (
    <group position={[x, 0, z]} rotation={[0, yaw, 0]}>
      <RoundedBox args={[1.7, 0.7, 0.72]} radius={0.06} smoothness={2} position={[0, 0.56, 0]} castShadow>
        <meshStandardMaterial color="#839184" roughness={0.7} metalness={0.12} />
      </RoundedBox>
      <mesh position={[0, 0.94, -0.14]} rotation={[-0.24, 0, 0]}>
        <boxGeometry args={[1.15, 0.52, 0.05]} />
        <meshStandardMaterial color="#31594a" emissive={PALETTE.greenSoft} emissiveIntensity={0.35} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.9, -0.11]} rotation={[-0.24, 0, 0]}>
        <boxGeometry args={[0.7, 0.05, 0.02]} />
        <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.9} />
      </mesh>
      <mesh position={[0.55, 0.7, 0.28]}>
        <boxGeometry args={[0.28, 0.1, 0.2]} />
        <meshStandardMaterial color="#1a2a22" roughness={0.7} />
      </mesh>
      <mesh ref={blink} position={[0.55, 0.78, 0.28]}>
        <sphereGeometry args={[0.035, 8, 6]} />
        <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={1.4} />
      </mesh>
    </group>
  );
}

function InspectorWalker({ motion }: { motion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const p = paletteFor(44);
  useFrame((state) => {
    if (!group.current) return;
    const t = motion ? state.clock.elapsedTime * 0.15 + 2.2 : 2.2;
    const r = 6.6;
    group.current.position.set(Math.cos(t) * r, 0, Math.sin(t) * r);
    group.current.rotation.y = -t;
  });
  return (
    <group ref={group} position={[Math.cos(2.2) * 6.6, 0, Math.sin(2.2) * 6.6]}>
      <Character
        pose={motion ? "walk" : "stand"}
        phase={2.6}
        speed={0.85}
        skin={p.skin}
        hair={p.hair}
        outfit="#29424f"
        accent={PALETTE.greenSoft}
        pants="#161f1b"
        glasses
        motion={motion}
      />
    </group>
  );
}

export default function ChallengesWorld({ focus, motion }: { focus: number; motion: boolean }) {
  const active = Math.max(0, Math.min(RISK_COUNT - 1, Math.round(focus)));

  const nodes = useMemo(
    () =>
      Array.from({ length: RISK_COUNT }).map((_, i) => {
        const a = -Math.PI / 2 + (i / RISK_COUNT) * Math.PI * 2;
        return { x: Math.cos(a) * NODE_RADIUS, z: Math.sin(a) * NODE_RADIUS, i };
      }),
    [],
  );

  const chosen = nodes[active] ?? nodes[0];

  const clouds = useMemo(
    () => [
      { p: [-20, 11, -18] as [number, number, number], s: [10, 4.4, 7] as [number, number, number] },
      { p: [18, 12.5, -16] as [number, number, number], s: [12, 5, 8] as [number, number, number] },
      { p: [-14, 13, 20] as [number, number, number], s: [9, 4, 6.5] as [number, number, number] },
      { p: [20, 10.5, 16] as [number, number, number], s: [11, 4.6, 7] as [number, number, number] },
      { p: [0, 14, -24] as [number, number, number], s: [16, 5.2, 9] as [number, number, number] },
      { p: [0, 12.5, 25] as [number, number, number], s: [14, 4.6, 8] as [number, number, number] },
    ],
    [],
  );

  const people = useMemo(() => {
    const specs = [
      { a: 0.55, r: 5.4, seed: 51, suit: false, glasses: false, scarf: false, pose: "idle" as const },
      { a: 2.15, r: 5.9, seed: 57, suit: true, glasses: true, scarf: false, pose: "stand" as const },
      { a: 3.25, r: 5.1, seed: 63, suit: false, glasses: true, scarf: true, pose: "idle" as const },
      { a: 4.5, r: 5.7, seed: 69, suit: true, glasses: false, scarf: false, pose: "stand" as const },
      { a: 5.6, r: 5.2, seed: 75, suit: false, glasses: false, scarf: false, pose: "idle" as const },
    ];
    return specs.map((s) => {
      const x = Math.cos(s.a) * s.r;
      const z = Math.sin(s.a) * s.r;
      return { ...s, x, z, yaw: Math.atan2(-x, -z), p: paletteFor(s.seed) };
    });
  }, []);

  return (
    <>
      <color attach="background" args={["#b2dce8"]} />
      <fog attach="fog" args={["#d3e7e8", 24, 68]} />
      <ChallengesCamera focus={focus} motion={motion} />

      <hemisphereLight args={["#f5fbf5", "#a8b68e", 1.0]} />
      <ambientLight intensity={0.72} />
      <directionalLight
        position={[10, 18, 8]}
        intensity={2.7}
        color="#fff0d4"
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
      <pointLight position={[0, 6.2, 0]} intensity={10} distance={28} color="#ffe2ad" />
      <pointLight position={[0, 8.4, -11]} intensity={6} distance={24} color={PALETTE.redSoft} />
      <pointLight position={[chosen.x, 1.8, chosen.z]} intensity={8} distance={11} color={PALETTE.greenSoft} />

      <DistantCity
        motion={motion}
        position={[0, 0, 31]}
        rotationY={Math.PI}
        width={86}
        trees={true}
        traffic="aircar"
        eco={true}
      />

      <Chamber motion={motion} />
      <ControlTable nodes={nodes} active={active} motion={motion} />

      {nodes.map((node) => (
        <RiskNode
          key={node.i}
          index={node.i}
          x={node.x}
          z={node.z}
          active={node.i === active}
          motion={motion}
        />
      ))}

      <Safeguard chosen={chosen} motion={motion} />

      {[0.8, 2.4, 4.0, 5.6].map((a, i) => (
        <ConsoleStation key={a} a={a} seed={i * 3} motion={motion} />
      ))}

      {people.map((person, i) => (
        <Character
          key={i}
          position={[person.x, 0, person.z]}
          rotationY={person.yaw}
          pose={person.pose}
          phase={i * 1.3 + 0.4}
          skin={person.p.skin}
          hair={person.p.hair}
          outfit={person.suit ? "#22303a" : person.p.outfit}
          accent={person.p.accent}
          pants={person.p.hair}
          suit={person.suit}
          glasses={person.glasses}
          headscarf={person.scarf}
          longHair={i === 4}
          simple={i % 2 === 0}
          motion={motion}
        />
      ))}

      <InspectorWalker motion={motion} />

      {clouds.map((cloud, i) => (
        <mesh key={i} position={cloud.p} scale={cloud.s}>
          <sphereGeometry args={[1, 18, 12]} />
          <meshStandardMaterial color="#f5f3e9" roughness={1} />
        </mesh>
      ))}

      <mesh position={[0, 8.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[13.85, 14.05, 80]} />
        <meshBasicMaterial color={PALETTE.redSoft} transparent opacity={0.16} side={THREE.DoubleSide} />
      </mesh>

      {motion && (
        <>
          <Sparkles
            count={60}
            scale={[28, 6, 28]}
            size={1.6}
            speed={0.35}
            color="#e0736a"
            opacity={0.4}
            position={[0, 3.2, 0]}
          />
          <Sparkles
            count={60}
            scale={[22, 5, 22]}
            size={1.2}
            speed={0.16}
            color={PALETTE.greenPale}
            opacity={0.35}
            position={[0, 2.4, 0]}
          />
        </>
      )}
    </>
  );
}
