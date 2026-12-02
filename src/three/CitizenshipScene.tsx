import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import {
  Bench3D,
  CedarEmblem3D,
  Character,
  paletteFor,
} from "./characters";
import { DistantCity } from "./DistantCity";
import { PALETTE } from "./theme";

const SHOTS = [
  { pos: [0, 4.2, 5.4] as [number, number, number], look: [0, 3.2, -3.2] as [number, number, number] },
  { pos: [-1.4, 3.6, 9.4] as [number, number, number], look: [0, 1.15, 2.8] as [number, number, number] },
  { pos: [0, 5.2, 3.0] as [number, number, number], look: [0, 6.0, -8.0] as [number, number, number] },
];

const QUEUE = [
  { x: -3.5, z: 2.0, yaw: Math.PI + 0.06, seed: 4 },
  { x: -2.4, z: 1.8, yaw: Math.PI - 0.05, seed: 8 },
  { x: -1.3, z: 1.7, yaw: Math.PI + 0.04, seed: 12 },
  { x: -0.2, z: 1.7, yaw: Math.PI - 0.03, seed: 16 },
  { x: 0.9, z: 1.8, yaw: Math.PI + 0.05, seed: 20 },
  { x: 2.0, z: 2.0, yaw: Math.PI - 0.06, seed: 24 },
  { x: 3.1, z: 2.3, yaw: Math.PI + 0.04, seed: 28 },
  { x: -2.9, z: 3.9, yaw: Math.PI - 0.04, seed: 32 },
  { x: -1.6, z: 3.7, yaw: Math.PI + 0.03, seed: 36 },
  { x: -0.3, z: 3.6, yaw: Math.PI - 0.05, seed: 40 },
  { x: 1.0, z: 3.7, yaw: Math.PI + 0.05, seed: 44 },
  { x: 2.3, z: 3.9, yaw: Math.PI - 0.03, seed: 48 },
];

function RegistryWall({ motion }: { motion: boolean }) {
  const scan = useRef<THREE.Mesh>(null);
  const nodes = useMemo(
    () =>
      Array.from({ length: 34 }).map((_, i) => ({
        x: -11 + ((i * 7) % 23),
        y: 1.5 + ((i * 5) % 17) * 0.42,
        hot: i % 4 === 0,
      })),
    [],
  );
  useFrame((state) => {
    if (!scan.current) return;
    if (motion) {
      scan.current.position.y = 1.6 + ((state.clock.elapsedTime * 0.55) % 7.2);
    } else {
      scan.current.position.y = 5.2;
    }
  });
  return (
    <group>
      <RoundedBox args={[30, 11, 0.5]} radius={0.1} smoothness={2} position={[0, 5.5, -8.45]} receiveShadow>
        <meshStandardMaterial color="#b3c4ab" roughness={0.92} />
      </RoundedBox>
      <mesh position={[0, 5.2, -8.16]}>
        <boxGeometry args={[26.5, 8.8, 0.1]} />
        <meshStandardMaterial color="#688b70" roughness={0.8} metalness={0.08} />
      </mesh>

      {Array.from({ length: 11 }).map((_, i) => (
        <mesh key={`h${i}`} position={[0, 1.15 + i * 0.72, -8.08]}>
          <boxGeometry args={[24.6, 0.022, 0.02]} />
          <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={i % 3 === 0 ? 0.55 : 0.28} transparent opacity={0.75} />
        </mesh>
      ))}
      {[-9.2, -6.1, -3.0, 3.0, 6.1, 9.2].map((x) => (
        <mesh key={x} position={[x, 5.1, -8.07]}>
          <boxGeometry args={[0.022, 7.6, 0.02]} />
          <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.24} transparent opacity={0.6} />
        </mesh>
      ))}
      {nodes.map((n, i) => (
        <mesh key={`n${i}`} position={[n.x, n.y, -8.06]}>
          <boxGeometry args={[n.hot ? 0.2 : 0.1, n.hot ? 0.08 : 0.05, 0.015]} />
          <meshStandardMaterial
            color={n.hot ? PALETTE.white : PALETTE.greenSoft}
            emissive={n.hot ? PALETTE.white : PALETTE.greenSoft}
            emissiveIntensity={n.hot ? 1.1 : 0.7}
          />
        </mesh>
      ))}
      <mesh ref={scan} position={[0, 5.2, -8.02]}>
        <boxGeometry args={[24.4, 0.05, 0.015]} />
        <meshBasicMaterial color={PALETTE.white} transparent opacity={0.55} />
      </mesh>

      {[-12.6, 12.6].map((x) => (
        <group key={x} position={[x, 0, -8.2]}>
          <mesh position={[0, 5.5, 0]} castShadow>
            <cylinderGeometry args={[0.36, 0.44, 11, 12]} />
            <meshStandardMaterial color="#6d705a" roughness={0.7} metalness={0.2} />
          </mesh>
          <mesh position={[0, 10.4, 0]} castShadow>
            <boxGeometry args={[0.9, 0.3, 0.9]} />
            <meshStandardMaterial color={PALETTE.gold} metalness={0.5} roughness={0.5} />
          </mesh>
        </group>
      ))}

      <mesh position={[0, 6.05, -8.0]}>
        <torusGeometry args={[3.05, 0.075, 8, 56]} />
        <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.45} metalness={0.55} roughness={0.4} />
      </mesh>
      <CedarEmblem3D position={[0, 6.05, -7.94]} scale={2.0} color={PALETTE.greenPale} />
      <pointLight position={[0, 6, -6.4]} intensity={14} distance={18} color={PALETTE.gold} />
    </group>
  );
}

function Banner({ position, rotationY = 0 }: { position: [number, number, number]; rotationY?: number }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 2.6, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.045, 5.6, 8]} />
        <meshStandardMaterial color={PALETTE.gold} metalness={0.55} roughness={0.45} />
      </mesh>
      <mesh position={[0.78, 4.5, 0]} castShadow>
        <boxGeometry args={[1.55, 1.1, 0.04]} />
        <meshStandardMaterial color={PALETTE.white} roughness={0.85} />
      </mesh>
      <mesh position={[0.78, 4.96, 0.025]}>
        <boxGeometry args={[1.55, 0.2, 0.02]} />
        <meshStandardMaterial color={PALETTE.red} roughness={0.8} />
      </mesh>
      <mesh position={[0.78, 4.05, 0.025]}>
        <boxGeometry args={[1.55, 0.2, 0.02]} />
        <meshStandardMaterial color={PALETTE.red} roughness={0.8} />
      </mesh>
      <mesh position={[0.78, 3.7, 0]} castShadow>
        <boxGeometry args={[1.5, 0.5, 0.03]} />
        <meshStandardMaterial color={PALETTE.green} roughness={0.85} />
      </mesh>
      <group position={[0.78, 4.5, 0.05]} scale={0.42}>
        <CedarEmblem3D color={PALETTE.green} />
      </group>
      <mesh position={[0.78, 2.3, 0]}>
        <boxGeometry args={[1.1, 0.5, 0.03]} />
        <meshStandardMaterial color={PALETTE.redDeep} roughness={0.9} transparent opacity={0.85} />
      </mesh>
    </group>
  );
}

function CitizenCard({ motion }: { motion: boolean }) {
  const card = useRef<THREE.Group>(null);
  const halo = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!card.current || !halo.current) return;
    if (motion) {
      const t = state.clock.elapsedTime;
      card.current.position.y = 3.35 + Math.sin(t * 1.05) * 0.12;
      card.current.rotation.y = Math.sin(t * 0.45) * 0.16;
      halo.current.rotation.z += 0.006;
      halo.current.rotation.x = Math.sin(t * 0.4) * 0.14;
    }
  });
  return (
    <group>
      <mesh position={[0, 1.9, -3.2]}>
        <coneGeometry args={[1.5, 2.7, 28, 1, true]} />
        <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.05} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <group ref={card} position={[0, 3.35, -3.2]}>
        <RoundedBox args={[2.75, 1.72, 0.09]} radius={0.09} smoothness={3} castShadow>
          <meshStandardMaterial
            color="#477c63"
            emissive={PALETTE.green}
            emissiveIntensity={0.28}
            roughness={0.34}
            metalness={0.12}
            transparent
            opacity={0.94}
          />
        </RoundedBox>
        {[
          { p: [0, 0.8, 0.06] as [number, number, number], s: [2.5, 0.05, 0.02] as [number, number, number] },
          { p: [0, -0.8, 0.06] as [number, number, number], s: [2.5, 0.05, 0.02] as [number, number, number] },
          { p: [-1.3, 0, 0.06] as [number, number, number], s: [0.05, 1.55, 0.02] as [number, number, number] },
          { p: [1.3, 0, 0.06] as [number, number, number], s: [0.05, 1.55, 0.02] as [number, number, number] },
        ].map((b, i) => (
          <mesh key={i} position={b.p}>
            <boxGeometry args={b.s} />
            <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.8} />
          </mesh>
        ))}
        <group position={[-0.82, 0.12, 0.08]} scale={0.52}>
          <CedarEmblem3D color={PALETTE.greenPale} />
        </group>
        <mesh position={[-0.82, -0.56, 0.08]}>
          <boxGeometry args={[0.62, 0.2, 0.02]} />
          <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.4} metalness={0.5} />
        </mesh>
        {[
          { x: 0.3, y: 0.48, w: 1.15 },
          { x: 0.15, y: 0.22, w: 0.85 },
          { x: 0.34, y: -0.04, w: 1.0 },
          { x: 0.2, y: -0.3, w: 0.72 },
        ].map((l, i) => (
          <mesh key={`l${i}`} position={[l.x, l.y, 0.07]}>
            <boxGeometry args={[l.w, 0.06, 0.02]} />
            <meshStandardMaterial color={PALETTE.cream} emissive={PALETTE.greenPale} emissiveIntensity={0.25} roughness={0.5} />
          </mesh>
        ))}
        <mesh position={[0.15, -0.58, 0.07]}>
          <boxGeometry args={[1.5, 0.09, 0.02]} />
          <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.55} />
        </mesh>
        <mesh position={[0.92, -0.58, 0.075]}>
          <boxGeometry args={[0.42, 0.09, 0.02]} />
          <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.35} />
        </mesh>
        <mesh position={[-0.82, 0.55, 0.08]}>
          <sphereGeometry args={[0.07, 10, 8]} />
          <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={1.2} />
        </mesh>
      </group>
      <group ref={halo} position={[0, 3.35, -3.2]}>
        <mesh rotation={[0, 0, 0]}>
          <torusGeometry args={[1.85, 0.018, 6, 56]} />
          <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.6} />
        </mesh>
        <mesh rotation={[0.6, 0.4, 0]}>
          <torusGeometry args={[2.05, 0.012, 6, 56]} />
          <meshBasicMaterial color={PALETTE.white} transparent opacity={0.4} />
        </mesh>
      </group>
      <pointLight position={[0, 3.4, -2.6]} intensity={9} distance={10} color={PALETTE.greenSoft} />
    </group>
  );
}

function IssuingPodium({ motion }: { motion: boolean }) {
  const official = paletteFor(71);
  return (
    <group>
      <group position={[0, 0, -3.2]}>
        <mesh position={[0, 0.12, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[1.25, 1.45, 0.24, 32]} />
          <meshStandardMaterial color="#253b30" roughness={0.82} />
        </mesh>
        <mesh position={[0, 0.5, 0]} castShadow>
          <cylinderGeometry args={[0.42, 0.58, 0.72, 20]} />
          <meshStandardMaterial color={PALETTE.cream} roughness={0.72} />
        </mesh>
        <mesh position={[0, 0.95, 0]} castShadow>
          <cylinderGeometry args={[0.78, 0.6, 0.16, 24]} />
          <meshStandardMaterial color={PALETTE.gold} metalness={0.5} roughness={0.45} />
        </mesh>
        <mesh position={[0, 1.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.72, 0.88, 40]} />
          <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.55} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 1.62, 0]}>
          <cylinderGeometry args={[0.09, 0.32, 1.2, 20, 1, true]} />
          <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.09} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
      </group>

      <group position={[-2.35, 0, -2.95]} rotation={[0, 0.7, 0]}>
        <Character
          pose="stand"
          gesture="point"
          phase={2.4}
          skin={official.skin}
          hair="#4a3424"
          outfit="#1d2f38"
          accent={PALETTE.gold}
          pants="#141c19"
          suit
          glasses
          motion={motion}
        />
        <mesh position={[-0.5, 1.28, 0.42]}>
          <RoundedBox args={[0.46, 0.3, 0.04]} radius={0.03} smoothness={2}>
            <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.greenSoft} emissiveIntensity={0.4} roughness={0.4} />
          </RoundedBox>
        </mesh>
      </group>

      <group position={[-2.0, 0, -1.95]} rotation={[0, 0.7, 0]}>
        <RoundedBox args={[1.9, 0.86, 0.72]} radius={0.07} smoothness={3} position={[0, 0.62, 0]} castShadow>
          <meshStandardMaterial color="#4a3a26" roughness={0.72} metalness={0.1} />
        </RoundedBox>
        <mesh position={[0, 1.08, 0]} rotation={[-0.2, 0, 0]} castShadow>
          <boxGeometry args={[1.75, 0.05, 0.62]} />
          <meshStandardMaterial color="#5c482f" roughness={0.68} />
        </mesh>
        <mesh position={[0.35, 0.82, 0.37]}>
          <boxGeometry args={[0.44, 0.28, 0.03]} />
          <meshStandardMaterial color="#0b1b17" emissive={PALETTE.greenSoft} emissiveIntensity={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[-0.42, 1.13, 0.1]} rotation={[0, 0.12, 0]}>
          <boxGeometry args={[0.5, 0.03, 0.34]} />
          <meshStandardMaterial color={PALETTE.white} roughness={0.7} />
        </mesh>
      </group>
    </group>
  );
}

function CitizenshipCamera({ focus, motion }: { focus: number; motion: boolean }) {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 3.2, -3.2));
  const desiredPos = useRef(new THREE.Vector3(0, 3.9, 3.4));
  const desiredTarget = useRef(new THREE.Vector3(0, 3.2, -3.2));

  useFrame((state, delta) => {
    const idx = Math.max(0, Math.min(2, Math.round(focus)));
    const shot = SHOTS[idx];
    const drift = motion ? Math.sin(state.clock.elapsedTime * 0.12) * 0.35 : 0;
    const bob = motion ? Math.sin(state.clock.elapsedTime * 0.46) * 0.08 : 0;
    desiredPos.current.set(shot.pos[0] + drift + pointer.x * 0.55, shot.pos[1] + bob + pointer.y * 0.25, shot.pos[2]);
    desiredTarget.current.set(shot.look[0] + pointer.x * 0.2, shot.look[1], shot.look[2]);
    const k = 1 - Math.pow(0.0015, Math.min(delta, 0.05));
    camera.position.lerp(desiredPos.current, k);
    target.current.lerp(desiredTarget.current, k);
    camera.lookAt(target.current);
  });
  return null;
}

export default function CitizenshipWorld({ focus, motion }: { focus: number; motion: boolean }) {
  const benches = useMemo(
    () => [
      { position: [-6.2, 0, 4.3] as [number, number, number], yaw: 0.55, seed: 3 },
      { position: [6.3, 0, 4.2] as [number, number, number], yaw: -0.55, seed: 9 },
    ],
    [],
  );

  const greeters = useMemo(
    () => [
      { x: -5.4, z: 6.2, yaw: 2.5, seed: 5 },
      { x: 5.5, z: 6.1, yaw: -2.5, seed: 13 },
    ],
    [],
  );

  return (
    <>
      <color attach="background" args={["#a9d7e6"]} />
      <fog attach="fog" args={["#c9e2e5", 26, 68]} />
      <CitizenshipCamera focus={focus} motion={motion} />

      <hemisphereLight args={["#f7fbf3", "#a0b58d", 1.0]} />
      <ambientLight intensity={0.72} />
      <directionalLight
        position={[4, 16, 7]}
        intensity={2.8}
        color="#fff0d3"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-camera-near={1}
        shadow-camera-far={48}
        shadow-bias={-0.0006}
      />
      <directionalLight position={[-9, 7, -4]} intensity={0.75} color="#d7edff" />
      <pointLight position={[0, 7.5, 1]} intensity={10} distance={26} color="#ffe6b8" />
      <pointLight position={[-7.5, 4.2, -4]} intensity={4} distance={14} color={PALETTE.redSoft} />
      <pointLight position={[7.5, 4.2, -4]} intensity={4} distance={14} color={PALETTE.white} />
      <pointLight position={[0, 2.2, 2]} intensity={5} distance={14} color={PALETTE.greenSoft} />

      <DistantCity
        motion={motion}
        position={[0, 0, -31]}
        width={86}
        trees={true}
        traffic="aircar"
        eco={true}
      />

      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[19, 64]} />
        <meshStandardMaterial color="#6d8e5a" roughness={0.94} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]} receiveShadow>
        <circleGeometry args={[8.4, 64]} />
        <meshStandardMaterial color="#91a96e" roughness={0.92} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
        <circleGeometry args={[4.9, 56]} />
        <meshStandardMaterial color="#b2c487" roughness={0.9} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.035, 0]}>
        <ringGeometry args={[4.95, 5.16, 64]} />
        <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.3} roughness={0.7} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.035, 0]}>
        <ringGeometry args={[5.22, 5.34, 64]} />
        <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.2} roughness={0.7} />
      </mesh>
      {[2.4, 8.5].map((r) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
          <ringGeometry args={[r, r + 0.06, 72]} />
          <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.22} metalness={0.4} roughness={0.55} />
        </mesh>
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 3.2]}>
        <planeGeometry args={[2.8, 6.4]} />
        <meshStandardMaterial color="#2a4a3a" roughness={0.9} />
      </mesh>

      <RegistryWall motion={motion} />
      <CitizenCard motion={motion} />
      <IssuingPodium motion={motion} />

      <Banner position={[-10.6, 0, -7.2]} rotationY={0.16} />
      <Banner position={[10.6, 0, -7.2]} rotationY={-0.16} />
      <Banner position={[-8.4, 0, 5.6]} rotationY={0.7} />
      <Banner position={[8.4, 0, 5.6]} rotationY={-0.7} />

      {QUEUE.map((person, i) => {
        const p = paletteFor(person.seed);
        return (
          <group key={i}>
            <mesh position={[person.x, 0.02, person.z]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.34, 0.4, 24]} />
              <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.22} side={THREE.DoubleSide} />
            </mesh>
            <Character
              position={[person.x, 0, person.z]}
              rotationY={person.yaw}
              pose="stand"
              phase={person.seed * 0.6}
              scale={i === 8 ? 0.88 : 0.94 + (i % 3) * 0.035}
              skin={p.skin}
              hair={i === 8 ? "#8d8a80" : p.hair}
              outfit={i % 5 === 0 ? PALETTE.green : i % 5 === 1 ? "#2b3a4a" : p.outfit}
              accent={p.accent}
              pants={i % 4 === 0 ? "#20281f" : p.hair}
              backpack={i % 5 === 2}
              suit={i % 4 === 1}
              headscarf={i % 3 === 0}
              longHair={i % 2 === 0 && i % 3 !== 0}
              glasses={i % 4 === 2}
              simple={i % 3 === 1}
              motion={motion}
            />
          </group>
        );
      })}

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
              longHair={i === 0}
              glasses={i === 1}
              motion={motion}
            />
          </group>
        );
      })}

      {greeters.map((g, i) => {
        const p = paletteFor(g.seed);
        return (
          <Character
            key={i}
            position={[g.x, 0, g.z]}
            rotationY={g.yaw}
            pose={i === 0 ? "idle" : "stand"}
            phase={g.seed}
            skin={p.skin}
            hair={p.hair}
            outfit={p.outfit}
            accent={p.accent}
            pants={p.hair}
            headscarf={i === 0}
            longHair={i === 1}
            motion={motion}
          />
        );
      })}

      <group position={[0, 3.1, 3.4]}>
        {[1.1, 1.45, 1.8].map((r, i) => (
          <mesh key={r} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[r, 0.018, 6, 48]} />
            <meshBasicMaterial color={i === 1 ? PALETTE.red : PALETTE.greenSoft} transparent opacity={0.28} />
          </mesh>
        ))}
      </group>

      <mesh position={[0, 5.4, -1]}>
        <coneGeometry args={[7, 13, 32, 1, true]} />
        <meshBasicMaterial color="#ffe0a8" transparent opacity={0.026} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>

      {motion && (
        <Sparkles count={60} scale={[24, 10, 18]} size={1.5} speed={0.16} color={PALETTE.gold} opacity={0.36} position={[0, 4.6, -1]} />
      )}
    </>
  );
}
