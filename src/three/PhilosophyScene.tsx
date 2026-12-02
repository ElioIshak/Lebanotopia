import { useMemo, useRef, type ReactNode } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { Bench3D, Cedar3D, Character, paletteFor } from "./characters";
import { DistantCity } from "./DistantCity";
import { PALETTE } from "./theme";

const MONUMENT_RADIUS = 7.2;
const MONUMENT_COUNT = 5;
const ACCENTS = [PALETTE.gold, "#cfd6d0", PALETTE.white, PALETTE.greenSoft, PALETTE.redSoft];

function PhilosophyCamera({ focus, motion }: { focus: number; motion: boolean }) {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 1.4, 0));
  const desiredPos = useRef(new THREE.Vector3(0, 5.6, 13.6));
  const desiredTarget = useRef(new THREE.Vector3(0, 1.4, 7.2));

  useFrame((state, delta) => {
    const idx = Math.max(0, Math.min(MONUMENT_COUNT - 1, Math.round(focus)));
    const a = -Math.PI / 2 + (idx / MONUMENT_COUNT) * Math.PI * 2;
    const drift = motion ? Math.sin(state.clock.elapsedTime * 0.11 + 1.2) * 0.6 : 0;
    const bob = motion ? Math.sin(state.clock.elapsedTime * 0.38) * 0.16 : 0;
    const mx = Math.cos(a) * MONUMENT_RADIUS;
    const mz = Math.sin(a) * MONUMENT_RADIUS;

    desiredPos.current.set(
      Math.cos(a) * 15.0 + drift + pointer.x * 1.1,
      4.2 + bob + pointer.y * 0.4,
      Math.sin(a) * 15.0,
    );
    desiredTarget.current.set(mx, 2.0, mz);

    const k = 1 - Math.pow(0.0015, Math.min(delta, 0.05));
    camera.position.lerp(desiredPos.current, k);
    target.current.lerp(desiredTarget.current, k);
    camera.lookAt(target.current);
  });

  return null;
}

function MonumentFrame({
  index,
  active,
  children,
}: {
  index: number;
  active: boolean;
  children: ReactNode;
}) {
  const a = -Math.PI / 2 + (index / MONUMENT_COUNT) * Math.PI * 2;
  const x = Math.cos(a) * MONUMENT_RADIUS;
  const z = Math.sin(a) * MONUMENT_RADIUS;
  const yaw = Math.atan2(-x, -z);
  const accent = ACCENTS[index] ?? PALETTE.greenSoft;

  return (
    <group position={[x, 0, z]} rotation={[0, yaw, 0]}>
      {children}
      {active && (
        <>
          <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.75, 1.98, 48]} />
            <meshBasicMaterial color={accent} transparent opacity={0.55} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 2.8, 0]}>
            <cylinderGeometry args={[1.35, 1.8, 5.4, 24, 1, true]} />
            <meshBasicMaterial
              color={accent}
              transparent
              opacity={0.055}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
          <pointLight position={[0, 2.3, 0.4]} intensity={9} distance={10} color={accent} />
        </>
      )}
    </group>
  );
}

function HesiodMonument({ active }: { active: boolean }) {
  const stalks = useMemo(
    () =>
      Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return { a, h: 0.5 + (i % 4) * 0.09 };
      }),
    [],
  );

  return (
    <group>
      <mesh position={[0, 0.14, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.35, 1.5, 0.28, 28]} />
        <meshStandardMaterial color={PALETTE.stone} roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.32, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.02, 1.14, 40]} />
        <meshStandardMaterial
          color={PALETTE.gold}
          emissive={PALETTE.gold}
          emissiveIntensity={active ? 0.9 : 0.3}
          metalness={0.5}
          roughness={0.45}
        />
      </mesh>
      {stalks.map((s, i) => (
        <group key={i} position={[Math.cos(s.a) * 1.05, 0.3, Math.sin(s.a) * 1.05]}>
          <mesh position={[0, s.h / 2, 0]} castShadow>
            <cylinderGeometry args={[0.018, 0.03, s.h, 5]} />
            <meshStandardMaterial color="#b99245" roughness={0.8} />
          </mesh>
          <mesh position={[0, s.h + 0.03, 0]} rotation={[0, 0, 0.2]}>
            <coneGeometry args={[0.075, 0.22, 6]} />
            <meshStandardMaterial
              color={PALETTE.gold}
              emissive={PALETTE.gold}
              emissiveIntensity={active ? 0.7 : 0.28}
              roughness={0.6}
            />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.95, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 1.4, 8]} />
        <meshStandardMaterial color="#8a6a32" roughness={0.8} />
      </mesh>
      {[-0.18, 0, 0.18].map((x) => (
        <mesh key={x} position={[x, 1.75, 0]} rotation={[0, 0, x * 1.4]}>
          <coneGeometry args={[0.13, 0.5, 6]} />
          <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.35} roughness={0.6} />
        </mesh>
      ))}
      <mesh position={[0, 0.34, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.42, 0.035, 6, 44]} />
        <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.45} metalness={0.5} roughness={0.4} />
      </mesh>
    </group>
  );
}

function OvidMonument({ active }: { active: boolean }) {
  const rings = [
    { r: 1.28, y: 1.62, color: "#e6c063", glow: 0.85 },
    { r: 1.0, y: 1.18, color: "#cfd6d0", glow: 0.6 },
    { r: 0.72, y: 0.78, color: "#b5793f", glow: 0.5 },
  ];
  return (
    <group>
      <mesh position={[0, 0.14, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.35, 1.5, 0.28, 28]} />
        <meshStandardMaterial color={PALETTE.stone} roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.32, 0]}>
        <cylinderGeometry args={[0.12, 0.16, 0.5, 8]} />
        <meshStandardMaterial color={PALETTE.gold} metalness={0.6} roughness={0.4} />
      </mesh>
      {rings.map((ring, i) => (
        <group key={i} position={[0, ring.y, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[ring.r, 0.06, 10, 56]} />
            <meshStandardMaterial
              color={ring.color}
              emissive={ring.color}
              emissiveIntensity={active ? ring.glow : ring.glow * 0.25}
              metalness={0.75}
              roughness={0.3}
            />
          </mesh>
          {Array.from({ length: 6 }).map((_, k) => {
            const a = (k / 6) * Math.PI * 2 + i * 0.5;
            return (
              <mesh key={k} position={[Math.cos(a) * ring.r, 0, Math.sin(a) * ring.r]}>
                <sphereGeometry args={[0.075, 8, 6]} />
                <meshStandardMaterial color={ring.color} emissive={ring.color} emissiveIntensity={active ? 0.9 : 0.3} metalness={0.7} roughness={0.35} />
              </mesh>
            );
          })}
        </group>
      ))}
      <mesh position={[0, 2.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.26, 0.02, 6, 30]} />
        <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.7} transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

function PlatoMonument({ active }: { active: boolean }) {
  return (
    <group>
      <RoundedBox args={[3.0, 0.3, 2.0]} radius={0.06} smoothness={2} position={[0, 0.15, 0]} receiveShadow castShadow>
        <meshStandardMaterial color={PALETTE.stone} roughness={0.87} />
      </RoundedBox>
      <RoundedBox args={[2.6, 0.18, 1.7]} radius={0.05} smoothness={2} position={[0, 0.37, 0]}>
        <meshStandardMaterial color={PALETTE.cream} roughness={0.82} />
      </RoundedBox>
      {[-1.0, -0.34, 0.34, 1.0].map((x) => (
        <group key={x} position={[x, 0.46, -0.1]}>
          <mesh position={[0, 0.9, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.12, 1.6, 12]} />
            <meshStandardMaterial color={PALETTE.cream} roughness={0.78} />
          </mesh>
          <mesh position={[0, 1.72, 0]}>
            <boxGeometry args={[0.28, 0.12, 0.28]} />
            <meshStandardMaterial color={PALETTE.stone} roughness={0.75} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 2.02, -0.1]} castShadow>
        <boxGeometry args={[2.9, 0.2, 0.72]} />
        <meshStandardMaterial color={PALETTE.stone} roughness={0.78} />
      </mesh>
      <mesh position={[0, 2.34, -0.1]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[1.85, 0.52, 4]} />
        <meshStandardMaterial color={PALETTE.cream} roughness={0.8} />
      </mesh>
      <mesh position={[0, 2.5, -0.1]}>
        <sphereGeometry args={[0.12, 12, 10]} />
        <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={1.4} />
      </mesh>
      <mesh position={[0, 3.35, -0.1]}>
        <cylinderGeometry args={[0.14, 0.55, 2.4, 20, 1, true]} />
        <meshBasicMaterial
          color={active ? PALETTE.white : PALETTE.greenPale}
          transparent
          opacity={active ? 0.11 : 0.035}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 0.05, 0.8]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.5, 0.58, 32]} />
        <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={active ? 0.8 : 0.25} />
      </mesh>
    </group>
  );
}

const LATTICE_NODES: [number, number, number][] = [
  [0, 1.1, 0],
  [0.86, 1.0, 0.16],
  [-0.86, 1.0, 0.16],
  [0.46, 1.78, -0.32],
  [-0.46, 1.78, -0.32],
  [0, 0.82, 0.78],
];

function latticeLinks() {
  const pairs = [
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
    [0, 5],
    [1, 3],
    [2, 4],
    [3, 5],
    [4, 5],
  ];
  const up = new THREE.Vector3(0, 1, 0);
  return pairs.map(([i, j]) => {
    const a = new THREE.Vector3(...LATTICE_NODES[i]);
    const b = new THREE.Vector3(...LATTICE_NODES[j]);
    const mid = a.clone().add(b).multiplyScalar(0.5);
    const dir = b.clone().sub(a);
    const len = dir.length();
    const q = new THREE.Quaternion().setFromUnitVectors(up, dir.clone().normalize());
    const e = new THREE.Euler().setFromQuaternion(q);
    return { pos: [mid.x, mid.y, mid.z] as [number, number, number], rot: [e.x, e.y, e.z] as [number, number, number], len };
  });
}

function AlFarabiMonument({ active }: { active: boolean }) {
  const links = useMemo(() => latticeLinks(), []);
  return (
    <group>
      <mesh position={[0, 0.14, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.35, 1.5, 0.28, 28]} />
        <meshStandardMaterial color={PALETTE.stone} roughness={0.88} />
      </mesh>
      {links.map((link, i) => (
        <mesh key={i} position={link.pos} rotation={link.rot}>
          <cylinderGeometry args={[0.028, 0.028, link.len, 6]} />
          <meshStandardMaterial
            color={PALETTE.greenPale}
            emissive={PALETTE.greenSoft}
            emissiveIntensity={active ? 0.8 : 0.28}
            metalness={0.35}
            roughness={0.5}
          />
        </mesh>
      ))}
      {LATTICE_NODES.map((node, i) => (
        <group key={i} position={node}>
          <mesh castShadow>
            <sphereGeometry args={[i === 0 ? 0.22 : 0.14, 16, 12]} />
            <meshStandardMaterial
              color={i === 0 ? PALETTE.white : PALETTE.greenSoft}
              emissive={i === 0 ? PALETTE.white : PALETTE.greenSoft}
              emissiveIntensity={active ? 1.2 : 0.45}
              metalness={0.3}
              roughness={0.42}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[i === 0 ? 0.32 : 0.21, 12, 10]} />
            <meshBasicMaterial color={PALETTE.greenPale} transparent opacity={active ? 0.14 : 0.05} depthWrite={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function AtlantisMonument({ active }: { active: boolean }) {
  return (
    <group>
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <cylinderGeometry args={[1.5, 1.62, 0.2, 32]} />
        <meshStandardMaterial color="#64887a" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.48, 0]} rotation={[1.05, 0.35, 0]} castShadow>
        <torusGeometry args={[1.22, 0.19, 8, 40, Math.PI * 1.4]} />
        <meshStandardMaterial color={PALETTE.stone} roughness={0.9} />
      </mesh>
      {[1.5, 1.82, 2.12].map((r, i) => (
        <mesh key={r} position={[0, 0.24 + i * 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[r, 0.025, 6, 48]} />
          <meshStandardMaterial
            color={i === 0 ? PALETTE.greenPale : "#6fbac6"}
            emissive={i === 0 ? PALETTE.greenPale : "#6fbac6"}
            emissiveIntensity={active ? 0.55 : 0.2}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}
      <mesh position={[0.42, 0.36, 0]} rotation={[0, 0, 0.38]} castShadow>
        <boxGeometry args={[0.92, 0.16, 0.36]} />
        <meshStandardMaterial color="#5b5546" roughness={0.92} />
      </mesh>
      <mesh position={[0.5, 0.78, 0]} rotation={[0, 0, 0.18]}>
        <cylinderGeometry args={[0.03, 0.04, 0.9, 6]} />
        <meshStandardMaterial color="#3a3a30" roughness={0.8} />
      </mesh>
      <mesh position={[0.5, 1.26, 0]}>
        <coneGeometry args={[0.14, 0.3, 4]} />
        <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={active ? 1.2 : 0.4} />
      </mesh>
      <mesh position={[-0.35, 0.3, 0.5]} rotation={[0.55, 0.4, 0.2]} castShadow>
        <boxGeometry args={[0.28, 1.1, 0.28]} />
        <meshStandardMaterial color={PALETTE.stone} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.34, 0]}>
        <sphereGeometry args={[0.34, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#658a62" roughness={0.9} />
      </mesh>
    </group>
  );
}

function IdeaOrb({ motion }: { motion: boolean }) {
  const orbit = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (orbit.current && motion) orbit.current.rotation.y += delta * 0.26;
  });

  return (
    <group>
      <mesh position={[0, 0.16, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[2.15, 2.4, 0.32, 36]} />
        <meshStandardMaterial color={PALETTE.stone} roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.34, 0]} receiveShadow>
        <cylinderGeometry args={[1.9, 2.05, 0.16, 32]} />
        <meshStandardMaterial color="#4f805c" roughness={0.9} />
      </mesh>
      <Cedar3D position={[0, 0.42, 0]} scale={2.2} motion={motion} seed={5} />

      <group position={[0, 4.15, 0]}>
        <mesh>
          <sphereGeometry args={[0.75, 24, 18]} />
          <meshStandardMaterial
            color={PALETTE.greenPale}
            emissive={PALETTE.greenSoft}
            emissiveIntensity={1.5}
            roughness={0.3}
            metalness={0.2}
            transparent
            opacity={0.92}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[1.08, 20, 14]} />
          <meshBasicMaterial color={PALETTE.greenPale} transparent opacity={0.08} depthWrite={false} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.7, 0.018, 6, 40]} />
          <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.8} transparent opacity={0.75} />
        </mesh>
        <group ref={orbit}>
          <mesh rotation={[Math.PI / 2.6, 0.3, 0]}>
            <torusGeometry args={[1.45, 0.022, 6, 56]} />
            <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.6} transparent opacity={0.6} />
          </mesh>
          <mesh rotation={[Math.PI / 1.8, -0.4, 0]}>
            <torusGeometry args={[1.7, 0.016, 6, 56]} />
            <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.5} transparent opacity={0.5} />
          </mesh>
        </group>
      </group>

      <pointLight position={[0, 4.15, 0]} intensity={18} distance={22} color={PALETTE.greenSoft} />
      <mesh position={[0, 5.4, 0]}>
        <coneGeometry args={[0.75, 3.2, 20, 1, true]} />
        <meshBasicMaterial color={PALETTE.greenPale} transparent opacity={0.04} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </group>
  );
}

function FloatingPage({
  position,
  phase,
  motion,
}: {
  position: [number, number, number];
  phase: number;
  motion: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    if (motion) {
      const t = state.clock.elapsedTime * 0.5 + phase;
      ref.current.position.y = position[1] + Math.sin(t) * 0.22;
      ref.current.rotation.y = phase + Math.sin(t * 0.7) * 0.5;
      ref.current.rotation.z = Math.sin(t * 0.9) * 0.25;
    } else {
      ref.current.position.y = position[1];
      ref.current.rotation.set(0, phase, 0);
    }
  });
  return (
    <mesh ref={ref} position={position} rotation={[0, phase, 0]}>
      <boxGeometry args={[0.42, 0.56, 0.012]} />
      <meshStandardMaterial
        color={PALETTE.cream}
        emissive={PALETTE.white}
        emissiveIntensity={0.32}
        roughness={0.7}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function ScholarWalker({ motion }: { motion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const palette = paletteFor(27);
  useFrame((state) => {
    if (!group.current) return;
    const t = motion ? state.clock.elapsedTime * 0.16 + 1.4 : 1.4;
    const r = 4.6;
    group.current.position.set(Math.cos(t) * r, 0, Math.sin(t) * r);
    group.current.rotation.y = -t;
  });
  return (
    <group ref={group} position={[Math.cos(1.4) * 4.6, 0, Math.sin(1.4) * 4.6]}>
      <Character
        pose={motion ? "walk" : "stand"}
        phase={1.8}
        speed={0.85}
        scale={0.98}
        skin={palette.skin}
        hair={palette.hair}
        outfit="#3c5a3a"
        accent={PALETTE.gold}
        pants={palette.hair}
        backpack
        glasses
        motion={motion}
      />
    </group>
  );
}

export default function PhilosophyWorld({ focus, motion }: { focus: number; motion: boolean }) {
  const active = Math.max(0, Math.min(MONUMENT_COUNT - 1, Math.round(focus)));

  const stars = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const count = 220;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = (i * 2.399963) % (Math.PI * 2);
      const y = 0.02 + ((i * 0.618033) % 1) * 0.72;
      const r = 58;
      const ry = Math.sqrt(1 - y * y);
      arr[i * 3] = Math.cos(a) * r * ry;
      arr[i * 3 + 1] = y * r;
      arr[i * 3 + 2] = Math.sin(a) * r * ry;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return geo;
  }, []);

  const readers = useMemo(
    () => [
      { a: 0.5, seed: 6 },
      { a: 2.5, seed: 12 },
      { a: 4.5, seed: 18 },
    ],
    [],
  );

  const pages = useMemo(
    () =>
      Array.from({ length: 7 }).map((_, i) => {
        const a = (i / 7) * Math.PI * 2 + 0.4;
        const r = 2.5 + (i % 3) * 1.3;
        return {
          position: [Math.cos(a) * r, 2.0 + (i % 4) * 0.55, Math.sin(a) * r] as [number, number, number],
          phase: i * 0.9,
        };
      }),
    [],
  );

  return (
    <>
      <color attach="background" args={["#afd8e7"]} />
      <fog attach="fog" args={["#cee5e8", 34, 86]} />
      <PhilosophyCamera focus={focus} motion={motion} />

      <hemisphereLight args={["#f6fbf4", "#9db58b", 1.0]} />
      <ambientLight intensity={0.72} />
      <directionalLight
        position={[-8, 18, 10]}
        intensity={2.5}
        color="#fff0d4"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={22}
        shadow-camera-bottom={-22}
        shadow-camera-near={1}
        shadow-camera-far={60}
        shadow-bias={-0.0006}
      />
      <pointLight position={[0, 9, 0]} intensity={7} distance={34} color="#ffe4ae" />

      <DistantCity
        motion={motion}
        position={[0, 0, 31]}
        rotationY={Math.PI}
        width={86}
        trees={true}
        traffic="plane"
        eco={true}
      />

      <points geometry={stars}>
        <pointsMaterial
          size={0.16}
          color={PALETTE.gold}
          transparent
          opacity={0.7}
          sizeAttenuation
          depthWrite={false}
          fog={false}
        />
      </points>

      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[34, 72]} />
        <meshStandardMaterial color="#6d8e5d" roughness={1} />
      </mesh>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[16, 72]} />
        <meshStandardMaterial color="#8ca875" roughness={0.94} />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[9.4, 64]} />
        <meshStandardMaterial color="#a0b781" roughness={0.9} />
      </mesh>
      {[9.4, 12.6, 15.8].map((r) => (
        <mesh key={r} position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[r, r + 0.06, 80]} />
          <meshStandardMaterial
            color={PALETTE.gold}
            emissive={PALETTE.gold}
            emissiveIntensity={0.2}
            metalness={0.4}
            roughness={0.55}
          />
        </mesh>
      ))}

      <IdeaOrb motion={motion} />

      <MonumentFrame index={0} active={active === 0}>
        <HesiodMonument active={active === 0} />
      </MonumentFrame>
      <MonumentFrame index={1} active={active === 1}>
        <OvidMonument active={active === 1} />
      </MonumentFrame>
      <MonumentFrame index={2} active={active === 2}>
        <PlatoMonument active={active === 2} />
      </MonumentFrame>
      <MonumentFrame index={3} active={active === 3}>
        <AlFarabiMonument active={active === 3} />
      </MonumentFrame>
      <MonumentFrame index={4} active={active === 4}>
        <AtlantisMonument active={active === 4} />
      </MonumentFrame>

      {readers.map((reader, i) => {
        const x = Math.cos(reader.a) * 4.9;
        const z = Math.sin(reader.a) * 4.9;
        const p = paletteFor(reader.seed);
        const yaw = Math.atan2(-x, -z);
        return (
          <group key={i} position={[x, 0, z]} rotation={[0, yaw, 0]}>
            <Bench3D position={[0, 0, 0]} rotationY={0} accent={PALETTE.gold} scale={0.92} />
            <Character
              position={[0, 0.4, 0.04]}
              rotationY={Math.PI}
              pose="sit"
              phase={reader.seed * 0.7}
              skin={p.skin}
              hair={p.hair}
              outfit={p.outfit}
              accent={PALETTE.gold}
              pants={p.hair}
              glasses
              longHair={i === 2}
              motion={motion}
            />
          </group>
        );
      })}

      <ScholarWalker motion={motion} />

      <group position={[-2.0, 0, 2.6]} rotation={[0, 1.1, 0]}>
        <Character
          position={[0, 0, 0]}
          pose="idle"
          phase={3.4}
          skin={paletteFor(33).skin}
          hair={paletteFor(33).hair}
          outfit="#2f5a44"
          accent={PALETTE.white}
          pants="#1c2a23"
          glasses
          motion={motion}
        />
      </group>

      {pages.map((page, i) => (
        <FloatingPage key={i} position={page.position} phase={page.phase} motion={motion} />
      ))}

      {motion && (
        <Sparkles
          count={90}
          scale={[22, 10, 22]}
          size={1.3}
          speed={0.16}
          color={PALETTE.greenPale}
          opacity={0.4}
          position={[0, 4.2, 0]}
        />
      )}
    </>
  );
}
