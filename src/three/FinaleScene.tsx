import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { PALETTE } from "./theme";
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

const VIGNETTES: { x: number; z: number; accent: string }[] = [
  { x: -13, z: -1.2, accent: PALETTE.greenSoft },
  { x: -6.4, z: 0.2, accent: PALETTE.gold },
  { x: 0, z: -0.6, accent: PALETTE.redSoft },
  { x: 7.2, z: 0.2, accent: PALETTE.green },
  { x: 14, z: -4.6, accent: PALETTE.gold },
];

const FINALE_SHOTS: { pos: [number, number, number]; look: [number, number, number] }[] = [
  { pos: [-10.4, 3.9, 11.4], look: [-13.4, 1.7, -2.4] },
  { pos: [-4.6, 3.6, 10.8], look: [-6.5, 1.6, -0.4] },
  { pos: [0.9, 3.5, 10.6], look: [0, 1.6, -1.8] },
  { pos: [5.2, 3.6, 10.4], look: [7.4, 1.6, -0.9] },
  { pos: [10.4, 4.1, 12.6], look: [13.8, 1.8, -8.6] },
];

function promenadeZ(x: number) {
  return -7 + 0.0125 * x * x;
}

function FinaleCamera({ focus, motion }: { focus: number; motion: boolean }) {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 1.6, -2));
  const desiredPos = useRef(new THREE.Vector3(0, 4, 13));
  const desiredTarget = useRef(new THREE.Vector3(0, 1.6, -2));

  useFrame((state, delta) => {
    const index = Math.max(0, Math.min(FINALE_SHOTS.length - 1, Math.round(focus)));
    const shot = FINALE_SHOTS[index];
    const drift = motion ? Math.sin(state.clock.elapsedTime * 0.11) * 0.45 : 0;
    const bob = motion ? Math.sin(state.clock.elapsedTime * 0.42) * 0.1 : 0;
    desiredPos.current.set(
      shot.pos[0] + drift + pointer.x * 1.1,
      shot.pos[1] + bob + pointer.y * 0.5,
      shot.pos[2],
    );
    desiredTarget.current.set(shot.look[0], shot.look[1], shot.look[2]);
    const k = 1 - Math.pow(0.0016, Math.min(delta, 0.05));
    camera.position.lerp(desiredPos.current, k);
    target.current.lerp(desiredTarget.current, k);
    camera.lookAt(target.current);
  });

  return null;
}

function Palm3D({
  position,
  scale = 1,
  seed = 0,
  motion,
}: {
  position: [number, number, number];
  scale?: number;
  seed?: number;
  motion: boolean;
}) {
  const crown = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!crown.current) return;
    crown.current.rotation.z = motion ? Math.sin(state.clock.elapsedTime * 0.55 + seed) * 0.03 : 0;
  });
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 2.2, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.19, 4.4, 7]} />
        <meshStandardMaterial color="#5b4428" roughness={0.95} />
      </mesh>
      <mesh position={[0, 4.38, 0]}>
        <sphereGeometry args={[0.22, 10, 8]} />
        <meshStandardMaterial color="#3a5a34" roughness={0.9} />
      </mesh>
      <group ref={crown} position={[0, 4.42, 0]}>
        {Array.from({ length: 7 }).map((_, i) => {
          const a = (i / 7) * Math.PI * 2;
          return (
            <group key={i} rotation={[0, a, 0]}>
              <mesh position={[0.84, -0.08, 0]} rotation={[0, 0, -0.48]} castShadow>
                <boxGeometry args={[1.68, 0.07, 0.27]} />
                <meshStandardMaterial color={i % 2 === 0 ? "#2f7a4f" : "#246343"} roughness={0.9} />
              </mesh>
              <mesh position={[1.54, -0.44, 0]} rotation={[0, 0, -0.92]} castShadow>
                <boxGeometry args={[1, 0.06, 0.21]} />
                <meshStandardMaterial color="#1f5a3d" roughness={0.9} />
              </mesh>
            </group>
          );
        })}
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[Math.cos(i * 2.1) * 0.2, -0.2, Math.sin(i * 2.1) * 0.2]}>
            <sphereGeometry args={[0.12, 8, 6]} />
            <meshStandardMaterial color="#6b5330" roughness={0.85} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Promenade() {
  const segments = useMemo(() => {
    const out: { x: number; z: number; rot: number; len: number; edge: [number, number] }[] = [];
    const count = 26;
    for (let i = 0; i < count; i++) {
      const a = -20 + (40 * i) / count;
      const b = -20 + (40 * (i + 1)) / count;
      const mid = (a + b) / 2;
      const za = promenadeZ(a);
      const zb = promenadeZ(b);
      const dx = b - a;
      const dz = zb - za;
      const len = Math.hypot(dx, dz);
      const nx = dz / len;
      const nz = -dx / len;
      out.push({
        x: mid,
        z: (za + zb) / 2,
        rot: -Math.atan2(dz, dx),
        len,
        edge: [mid + nx * 2.72, (za + zb) / 2 + nz * 2.72],
      });
    }
    return out;
  }, []);

  const rails = useMemo(() => {
    const posts: { x: number; z: number }[] = [];
    for (let x = -19; x <= 19.01; x += 3.8) {
      const z = promenadeZ(x);
      const nx = 0.025 * x;
      const len = Math.hypot(nx, -1);
      posts.push({ x: x + (nx / len) * 2.86, z: z + (-1 / len) * 2.86 });
    }
    return posts.map((post, i) => {
      const next = posts[i + 1];
      if (!next) return { post, rail: null };
      const dx = next.x - post.x;
      const dz = next.z - post.z;
      return {
        post,
        rail: {
          x: (post.x + next.x) / 2,
          z: (post.z + next.z) / 2,
          len: Math.hypot(dx, dz),
          rot: -Math.atan2(dz, dx),
        },
      };
    });
  }, []);

  return (
    <group>
      {segments.map((seg, i) => (
        <group key={i}>
          <RoundedBox
            args={[seg.len * 1.05, 0.16, 5.4]}
            radius={0.04}
            smoothness={1}
            position={[seg.x, 0.08, seg.z]}
            rotation={[0, seg.rot, 0]}
            receiveShadow
          >
            <meshStandardMaterial color={i % 3 === 0 ? "#b7ad94" : "#a9a087"} roughness={0.9} />
          </RoundedBox>
          <mesh position={[seg.edge[0], 0.17, seg.edge[1]]} rotation={[0, seg.rot, 0]}>
            <boxGeometry args={[seg.len * 1.05, 0.035, 0.07]} />
            <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.55} />
          </mesh>
        </group>
      ))}

      {rails.map((item, i) => (
        <group key={i}>
          <mesh position={[item.post.x, 0.6, item.post.z]} castShadow>
            <cylinderGeometry args={[0.045, 0.055, 1.15, 8]} />
            <meshStandardMaterial color="#d7cba8" roughness={0.6} metalness={0.25} />
          </mesh>
          <mesh position={[item.post.x, 1.18, item.post.z]}>
            <sphereGeometry args={[0.07, 8, 6]} />
            <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.5} metalness={0.5} roughness={0.4} />
          </mesh>
          {item.rail && (
            <mesh position={[item.rail.x, 1.02, item.rail.z]} rotation={[0, item.rail.rot, 0]}>
              <boxGeometry args={[item.rail.len, 0.055, 0.055]} />
              <meshStandardMaterial color="#d7cba8" roughness={0.55} metalness={0.3} />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}

function Sea({ motion }: { motion: boolean }) {
  const waves = useRef<THREE.Group>(null);
  const glint = useRef<THREE.Group>(null);
  const strips = useMemo(
    () =>
      Array.from({ length: 22 }).map((_, i) => ({
        x: (i % 2 === 0 ? 1 : -1) * (i % 4),
        z: -12 - i * 2.15,
        w: 14 + (i % 5) * 7,
        o: 0.05 + (i % 4) * 0.025,
      })),
    [],
  );
  const shimmer = useMemo(
    () =>
      Array.from({ length: 11 }).map((_, i) => ({
        z: -11.5 - i * 3.4,
        w: 2.4 + (i % 4) * 1.5,
        o: 0.3 - i * 0.02,
      })),
    [],
  );

  useFrame((state, delta) => {
    void delta;
    if (waves.current && motion) {
      waves.current.position.z = Math.sin(state.clock.elapsedTime * 0.17) * 0.55;
      waves.current.position.x = Math.cos(state.clock.elapsedTime * 0.11) * 0.35;
    }
    if (glint.current && motion) {
      glint.current.scale.x = 1 + Math.sin(state.clock.elapsedTime * 0.9) * 0.05;
    }
  });

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.22, -36]}>
        <planeGeometry args={[132, 64]} />
      <meshStandardMaterial color="#4e9eaa" emissive="#6aafb2" emissiveIntensity={0.16} metalness={0.12} roughness={0.3} />
      </mesh>
      <group ref={waves}>
        {strips.map((strip, i) => (
          <mesh key={i} position={[strip.x, -0.185, strip.z]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[strip.w, 0.13]} />
            <meshBasicMaterial color={PALETTE.cream} transparent opacity={strip.o} depthWrite={false} />
          </mesh>
        ))}
      </group>
      <group ref={glint}>
        {shimmer.map((line, i) => (
          <mesh key={i} position={[0, -0.17, line.z]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[line.w, 0.34]} />
            <meshBasicMaterial
              color={i % 2 === 0 ? "#ffe0a4" : "#fff2cf"}
              transparent
              opacity={Math.max(0.04, line.o)}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Sunset() {
  return (
    <group position={[0, 7.2, -52]}>
      <mesh>
        <sphereGeometry args={[2.25, 24, 16]} />
        <meshBasicMaterial color="#ffdba4" fog={false} />
      </mesh>
      <mesh position={[0, 0, -0.5]}>
        <circleGeometry args={[4.6, 48]} />
        <meshBasicMaterial color="#ffc98a" transparent opacity={0.2} depthWrite={false} fog={false} />
      </mesh>
      <mesh position={[0, 0, -0.8]}>
        <circleGeometry args={[9.5, 48]} />
        <meshBasicMaterial color="#f0a76a" transparent opacity={0.09} depthWrite={false} fog={false} />
      </mesh>
      <mesh position={[0, 0, -1.1]}>
        <circleGeometry args={[17, 48]} />
        <meshBasicMaterial color="#c87354" transparent opacity={0.04} depthWrite={false} fog={false} />
      </mesh>
      <pointLight position={[0, 0, 10]} intensity={14} distance={52} color="#ffcf94" />
    </group>
  );
}

function Skyline() {
  const buildings = useMemo(
    () =>
      Array.from({ length: 15 }).map((_, i) => {
        const x = -46 + i * 6.6;
        return {
          x,
          w: 2.4 + (i % 4) * 0.9,
          h: 2.4 + ((i * 7) % 5) * 1.1,
          color: i % 3 === 0 ? "#b7a982" : i % 3 === 1 ? "#a99d7d" : "#c0ad83",
          windows: 2 + (i % 3),
        };
      }),
    [],
  );

  return (
    <group position={[0, 0, -43]}>
      <mesh position={[0, -0.35, 0]}>
        <boxGeometry args={[132, 1.1, 16]} />
        <meshStandardMaterial color="#81936b" roughness={1} />
      </mesh>
      {buildings.map((b, i) => (
        <group key={i} position={[b.x, 0, 0]}>
          <mesh position={[0, b.h / 2, 0]}>
            <boxGeometry args={[b.w, b.h, 1.8]} />
            <meshStandardMaterial color={b.color} roughness={0.92} />
          </mesh>
          {Array.from({ length: b.windows }).map((_, w) => (
            <mesh key={w} position={[((w % 2) - 0.5) * b.w * 0.5, b.h * 0.35 + Math.floor(w / 2) * 0.65, 0.92]}>
              <boxGeometry args={[0.24, 0.3, 0.05]} />
              <meshStandardMaterial color="#f3cf8b" emissive="#f3cf8b" emissiveIntensity={0.75} />
            </mesh>
          ))}
        </group>
      ))}
      {[
        { x: -20, r: 2.1, y: 4.6 },
        { x: 25, r: 1.6, y: 4 },
      ].map((dome, i) => (
        <group key={i} position={[dome.x, 0, 0]}>
          <mesh position={[0, dome.y - dome.r, 0]}>
            <cylinderGeometry args={[dome.r * 1.1, dome.r * 1.2, 2.4, 16]} />
            <meshStandardMaterial color="#a99670" roughness={0.9} />
          </mesh>
          <mesh position={[0, dome.y, 0]}>
            <sphereGeometry args={[dome.r, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#c2ad7c" roughness={0.8} />
          </mesh>
        </group>
      ))}
      <group position={[36, 0, 0]}>
        <mesh position={[0, 3.2, 0]}>
          <cylinderGeometry args={[0.4, 0.55, 6.4, 12]} />
          <meshStandardMaterial color="#6d6048" roughness={0.85} />
        </mesh>
        <mesh position={[0, 6.55, 0]}>
          <coneGeometry args={[0.55, 1.1, 12]} />
          <meshStandardMaterial color="#7d6d4f" roughness={0.8} />
        </mesh>
        <mesh position={[0, 7.25, 0]}>
          <sphereGeometry args={[0.12, 8, 6]} />
          <meshStandardMaterial color="#f5d08c" emissive="#f5d08c" emissiveIntensity={1.2} />
        </mesh>
      </group>
    </group>
  );
}

function FocusBeacon({ index, motion }: { index: number; motion: boolean }) {
  const ring = useRef<THREE.Group>(null);
  const v = VIGNETTES[index] ?? VIGNETTES[0];
  useFrame((state) => {
    if (!ring.current) return;
    const pulse = motion ? 1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.04 : 1;
    ring.current.scale.setScalar(pulse);
  });
  return (
    <group position={[v.x, 0, v.z]}>
      <group ref={ring}>
        <mesh position={[0, 0.3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.55, 2.72, 56]} />
          <meshBasicMaterial color={v.accent} transparent opacity={0.6} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <pointLight position={[0, 2.2, 1.4]} intensity={7} distance={11} color={v.accent} />
    </group>
  );
}

function StudyVignette({ motion }: { motion: boolean }) {
  const seated = [
    { seed: 701, x: -1.94, z: 0.96 },
    { seed: 706, x: -1.2, z: 0.96 },
  ];
  return (
    <group position={[-13, 0, -1.2]}>
      <RoundedBox args={[5.1, 0.22, 3.7]} radius={0.08} smoothness={2} position={[0, 0.11, 0]} receiveShadow>
        <meshStandardMaterial color="#a9a087" roughness={0.9} />
      </RoundedBox>
      {[-1.9, 1.9].map((x) => (
        <group key={x}>
          <mesh position={[x, 1.4, -0.7]} castShadow>
            <cylinderGeometry args={[0.14, 0.18, 2.45, 12]} />
            <meshStandardMaterial color="#cfc5aa" roughness={0.75} />
          </mesh>
          <mesh position={[x, 2.6, -0.7]} castShadow>
            <boxGeometry args={[0.42, 0.16, 0.42]} />
            <meshStandardMaterial color="#c7b990" roughness={0.7} />
          </mesh>
        </group>
      ))}
      <RoundedBox args={[4.7, 0.18, 2.8]} radius={0.06} smoothness={2} position={[0, 2.74, -0.55]} castShadow>
        <meshStandardMaterial color="#547b5a" roughness={0.82} />
      </RoundedBox>
      <mesh position={[0, 2.86, -0.5]}>
        <boxGeometry args={[4.2, 0.06, 0.06]} />
        <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.4} />
      </mesh>

      <group position={[-0.55, 0.22, -1.02]}>
        {[-0.55, 0.55].map((x) => (
          <mesh key={x} position={[x, 0.72, 0]}>
            <cylinderGeometry args={[0.035, 0.045, 1.44, 6]} />
            <meshStandardMaterial color="#6f5a3a" roughness={0.8} />
          </mesh>
        ))}
        <mesh position={[0, 1.42, 0]} rotation={[-0.08, 0, 0]} castShadow>
          <boxGeometry args={[1.42, 1.08, 0.09]} />
          <meshStandardMaterial color="#0e2b23" emissive={PALETTE.greenSoft} emissiveIntensity={0.25} roughness={0.6} />
        </mesh>
        {[0.24, 0.02, -0.2].map((y, i) => (
          <mesh key={i} position={[0, 1.42 + y, 0.055]} rotation={[-0.08, 0, 0]}>
            <boxGeometry args={[0.9 - i * 0.12, 0.035, 0.012]} />
            <meshStandardMaterial color={PALETTE.cream} emissive={PALETTE.cream} emissiveIntensity={0.55} />
          </mesh>
        ))}
        <mesh position={[0.42, 1.62, 0.06]} rotation={[-0.08, 0, 0]}>
          <circleGeometry args={[0.11, 16]} />
          <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.75} />
        </mesh>
      </group>

      <Bench3D position={[-1.57, 0.22, 0.98]} rotationY={0.1} accent={PALETTE.greenSoft} />
      {seated.map((person) => {
        const p = paletteFor(person.seed);
        return (
          <Character
            key={person.seed}
            position={[person.x, 0.62, person.z]}
            rotationY={0.1}
            pose="sit"
            phase={person.seed}
            skin={p.skin}
            hair={p.hair}
            outfit={p.outfit}
            accent={p.accent}
            pants={p.hair}
            longHair={person.seed === 701}
            glasses={person.seed === 706}
            motion={motion}
          />
        );
      })}

      {(() => {
        const p = paletteFor(711);
        return (
          <Character
            position={[1.05, 0.22, 1.05]}
            rotationY={-0.35}
            pose="stand"
            gesture="point"
            phase={2.2}
            skin={p.skin}
            hair={p.hair}
            outfit="#1f4536"
            accent={PALETTE.gold}
            pants={p.hair}
            backpack
            glasses
            motion={motion}
          />
        );
      })()}
      {(() => {
        const p = paletteFor(716);
        return (
          <Character
            position={[2.05, 0.22, 0.02]}
            rotationY={-0.85}
            pose="idle"
            phase={4.1}
            skin={p.skin}
            hair={p.hair}
            outfit={p.outfit}
            accent={p.accent}
            pants={p.hair}
            backpack
            headscarf
            simple
            motion={motion}
          />
        );
      })()}

      <Lamp3D position={[2.3, 0.22, 1.5]} accent={PALETTE.gold} light />
      <group position={[0, 3.2, -0.5]}>
        {[1.1, 0.72].map((r, i) => (
          <mesh key={r} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[r, 0.022, 6, 40]} />
            <meshStandardMaterial color={i === 0 ? PALETTE.greenSoft : PALETTE.gold} emissive={i === 0 ? PALETTE.greenSoft : PALETTE.gold} emissiveIntensity={0.7} transparent opacity={0.75} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function WorkVignette({ motion }: { motion: boolean }) {
  return (
    <group position={[-6.4, 0, 0.2]}>
      <RoundedBox args={[4.9, 0.22, 3.4]} radius={0.08} smoothness={2} position={[0, 0.11, 0]} receiveShadow>
        <meshStandardMaterial color="#a9a087" roughness={0.9} />
      </RoundedBox>

      <RoundedBox args={[3.9, 2.55, 0.24]} radius={0.06} smoothness={2} position={[0, 1.5, -1.38]} castShadow>
        <meshStandardMaterial color="#547b5a" roughness={0.82} />
      </RoundedBox>
      <mesh position={[0, 2.76, -1.24]}>
        <boxGeometry args={[3.7, 0.14, 0.14]} />
        <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.35} />
      </mesh>
      <Gear3D position={[1.05, 2.1, -1.2]} color={PALETTE.gold} scale={0.48} motion={motion} />

      <RoundedBox args={[3.5, 0.94, 0.92]} radius={0.06} smoothness={2} position={[0, 0.68, -0.62]} castShadow>
        <meshStandardMaterial color="#6f5a3a" roughness={0.72} />
      </RoundedBox>
      <mesh position={[0, 1.17, -0.62]} rotation={[-0.08, 0, 0]} castShadow>
        <boxGeometry args={[3.32, 0.06, 1.02]} />
        <meshStandardMaterial color="#5b482f" roughness={0.65} />
      </mesh>
      {[-1.65, 1.65].map((x) => (
        <mesh key={x} position={[x, 1.32, -0.62]}>
          <cylinderGeometry args={[0.035, 0.045, 2.6, 6]} />
          <meshStandardMaterial color="#8f9a90" metalness={0.4} roughness={0.5} />
        </mesh>
      ))}
      <RoundedBox args={[4, 0.13, 1.5]} radius={0.04} smoothness={1} position={[0, 2.5, -0.45]} castShadow>
        <meshStandardMaterial color={PALETTE.cream} roughness={0.82} />
      </RoundedBox>
      {[
        { x: -1.5, c: PALETTE.red },
        { x: -0.5, c: PALETTE.white },
        { x: 0.5, c: PALETTE.green },
        { x: 1.5, c: PALETTE.gold },
      ].map((stripe) => (
        <mesh key={stripe.x} position={[stripe.x, 2.5, 0.31]}>
          <boxGeometry args={[0.94, 0.12, 0.04]} />
          <meshStandardMaterial color={stripe.c} emissive={stripe.c} emissiveIntensity={0.22} />
        </mesh>
      ))}
      {[[2.05, 0.62, 0.7], [2.05, 0.35, 1.05], [1.62, 0.35, 0.86]].map(([x, y, z], i) => (
        <RoundedBox key={i} args={[0.56, 0.5, 0.56]} radius={0.03} position={[x, y, z]} castShadow>
          <meshStandardMaterial color={i === 1 ? "#7a6038" : "#8a6d42"} roughness={0.9} />
        </RoundedBox>
      ))}

      {[
        { seed: 721, x: 0, z: -1.72, yaw: 0, pose: "stand" as const },
        { seed: 726, x: 0.25, z: 0.98, yaw: Math.PI + 0.15, pose: "stand" as const },
        { seed: 731, x: 1.78, z: 0.66, yaw: -0.6, pose: "idle" as const },
        { seed: 736, x: -1.66, z: 0.92, yaw: 0.7, pose: "idle" as const },
      ].map((person) => {
        const p = paletteFor(person.seed);
        return (
          <Character
            key={person.seed}
            position={[person.x, 0.22, person.z]}
            rotationY={person.yaw}
            pose={person.pose}
            gesture={person.seed === 726 ? "point" : "none"}
            phase={person.seed * 0.4}
            skin={p.skin}
            hair={p.hair}
            outfit={person.seed === 721 ? "#1f4536" : p.outfit}
            accent={p.accent}
            pants={p.hair}
            backpack={person.seed === 731}
            longHair={person.seed === 736}
            headscarf={person.seed === 736}
            glasses={person.seed === 731}
            simple={person.seed === 736}
            motion={motion}
          />
        );
      })}
    </group>
  );
}

function DisagreementVignette({ motion }: { motion: boolean }) {
  const listeners = [
    { seed: 746, x: -2.35, z: 1.35, yaw: 2.1 },
    { seed: 751, x: 2.35, z: 1.3, yaw: -2.1 },
  ];
  return (
    <group position={[0, 0, -0.6]}>
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <cylinderGeometry args={[3, 3.2, 0.2, 48]} />
        <meshStandardMaterial color="#68875f" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.215, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.6, 48, 0, Math.PI]} />
        <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.redDeep} emissiveIntensity={0.2} roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.216, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.6, 48, Math.PI, Math.PI]} />
        <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.cream} emissiveIntensity={0.12} roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.225, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.58, 2.72, 56]} />
        <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.5} />
      </mesh>

      {[
        { x: -1.6, yaw: Math.PI / 2, seed: 741, accent: PALETTE.redSoft },
        { x: 1.6, yaw: -Math.PI / 2, seed: 742, accent: PALETTE.greenSoft },
      ].map((speaker) => {
        const p = paletteFor(speaker.seed);
        return (
          <group key={speaker.seed}>
            <mesh position={[speaker.x, 0.52, 0.08]} castShadow>
              <cylinderGeometry args={[0.3, 0.38, 0.6, 14]} />
              <meshStandardMaterial color="#4a3a26" roughness={0.7} />
            </mesh>
            <mesh position={[speaker.x, 0.9, 0.08]} rotation={[-0.22, 0, 0]} castShadow>
              <boxGeometry args={[0.62, 0.44, 0.42]} />
              <meshStandardMaterial color="#5b482f" roughness={0.68} />
            </mesh>
            <Character
              position={[speaker.x, 0.22, -0.32]}
              rotationY={speaker.yaw}
              pose="raise"
              gesture={speaker.seed === 741 ? "point" : "none"}
              phase={speaker.seed}
              skin={p.skin}
              hair={p.hair}
              outfit={p.outfit}
              accent={p.accent}
              pants={p.hair}
              longHair={speaker.seed === 741}
              headscarf={speaker.seed === 742}
              simple={speaker.seed === 742}
              motion={motion}
            />
            <mesh position={[speaker.x, 2.05, -0.32]} rotation={[0, 0.4, 0]}>
              <torusGeometry args={[0.32, 0.028, 6, 26]} />
              <meshStandardMaterial color={speaker.accent} emissive={speaker.accent} emissiveIntensity={0.9} transparent opacity={0.8} />
            </mesh>
          </group>
        );
      })}

      {listeners.map((person) => {
        const p = paletteFor(person.seed);
        return (
          <Character
            key={person.seed}
            position={[person.x, 0.22, person.z]}
            rotationY={person.yaw}
            pose="stand"
            phase={person.seed}
            skin={p.skin}
            hair={p.hair}
            outfit={p.outfit}
            accent={p.accent}
            pants={p.hair}
            longHair={person.seed === 746}
            headscarf={person.seed === 751}
            glasses={person.seed === 746}
            simple={person.seed === 751}
            motion={motion}
          />
        );
      })}

      <Bench3D position={[0, 0.22, 2.05]} rotationY={Math.PI} accent={PALETTE.white} />
      {(() => {
        const p = paletteFor(756);
        return (
          <Character
            position={[0, 0.62, 2.05]}
            rotationY={Math.PI}
            pose="sit"
            phase={3.3}
            skin={p.skin}
            hair={p.hair}
            outfit={p.outfit}
            accent={p.accent}
            pants={p.hair}
            headscarf
            motion={motion}
          />
        );
      })()}
    </group>
  );
}

function DignityVignette({ motion }: { motion: boolean }) {
  return (
    <group position={[7.2, 0, 0.2]}>
      <RoundedBox args={[5.3, 0.22, 3.7]} radius={0.08} smoothness={2} position={[0, 0.11, 0]} receiveShadow>
        <meshStandardMaterial color="#b3a98f" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[4.8, 2.5, 0.24]} radius={0.06} smoothness={2} position={[0, 1.36, -1.55]} castShadow>
        <meshStandardMaterial color="#cfc5aa" roughness={0.85} />
      </RoundedBox>
      <RoundedBox args={[5, 0.16, 1.1]} radius={0.05} smoothness={1} position={[0, 2.56, -1.25]} castShadow>
        <meshStandardMaterial color="#bdb296" roughness={0.8} />
      </RoundedBox>
      {[-1.6, 0, 1.6].map((x, i) => (
        <group key={x} position={[x, 0, -1.36]}>
          {[-0.66, 0.66].map((px) => (
            <mesh key={px} position={[px, 1, 0]} castShadow>
              <boxGeometry args={[0.16, 1.7, 0.3]} />
              <meshStandardMaterial color="#c7b990" roughness={0.78} />
            </mesh>
          ))}
          <mesh position={[0, 1.86, 0]}>
            <torusGeometry args={[0.66, 0.06, 8, 24, Math.PI]} />
            <meshStandardMaterial color="#c7b990" roughness={0.72} />
          </mesh>
          <mesh position={[0, 1.5, 0.18]}>
            <circleGeometry args={[0.34, 20]} />
            <meshStandardMaterial
              color={[PALETTE.greenSoft, PALETTE.redSoft, PALETTE.gold][i]}
              emissive={[PALETTE.greenSoft, PALETTE.redSoft, PALETTE.gold][i]}
              emissiveIntensity={0.55}
              transparent
              opacity={0.65}
            />
          </mesh>
        </group>
      ))}

      <group position={[2.02, 1.42, -1.4]}>
        <mesh>
          <boxGeometry args={[0.46, 1.55, 0.04]} />
          <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.22} />
        </mesh>
        <mesh position={[0, 0.06, 0.04]}>
          <boxGeometry args={[0.46, 0.18, 0.02]} />
          <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.35} />
        </mesh>
      </group>

      <Bench3D position={[-1.35, 0.22, 0.72]} rotationY={0.15} accent={PALETTE.greenSoft} />
      {(() => {
        const p = paletteFor(761);
        return (
          <Character
            position={[-1.35, 0.62, 0.72]}
            rotationY={0.15}
            pose="sit"
            phase={1.6}
            skin={p.skin}
            hair={PALETTE.cream}
            outfit="#4a3d5a"
            accent={PALETTE.cream}
            pants="#2b2926"
            longHair
            glasses
            motion={motion}
          />
        );
      })()}

      {(() => {
        const p = paletteFor(766);
        return (
          <Character
            position={[1.5, 0.22, 0.55]}
            rotationY={-0.3}
            pose="idle"
            phase={2.8}
            skin={p.skin}
            hair={p.hair}
            outfit={PALETTE.white}
            accent={PALETTE.greenSoft}
            pants={PALETTE.cream}
            headscarf
            motion={motion}
          />
        );
      })()}

      {(() => {
        const p = paletteFor(771);
        return (
          <Character
            position={[0.5, 0.22, 1.18]}
            rotationY={0.1}
            pose="stand"
            phase={4.4}
            skin={p.skin}
            hair={p.hair}
            outfit="#2f7a4f"
            accent={PALETTE.red}
            pants={p.hair}
            headscarf
            motion={motion}
          />
        );
      })()}
      {(() => {
        const p = paletteFor(776);
        return (
          <Character
            position={[0.02, 0.22, 1.24]}
            rotationY={0.28}
            scale={0.6}
            pose="idle"
            phase={5.1}
            skin={p.skin}
            hair={p.hair}
            outfit={PALETTE.white}
            accent={PALETTE.red}
            pants={p.hair}
            simple
            motion={motion}
          />
        );
      })()}

      <Lamp3D position={[-2.35, 0.22, 1.4]} accent={PALETTE.gold} light />
    </group>
  );
}

function HorizonVignette({ motion }: { motion: boolean }) {
  const railY = 1.08;
  return (
    <group position={[14, 0, -4.6]}>
      <RoundedBox args={[5.8, 0.26, 4.5]} radius={0.08} smoothness={2} position={[0, 0.13, 0]} receiveShadow>
        <meshStandardMaterial color="#b3a98f" roughness={0.9} />
      </RoundedBox>
      {[-2.25, -0.75, 0.75, 2.25].map((x) => (
        <mesh key={x} position={[x, 0.64, -1.9]} castShadow>
          <cylinderGeometry args={[0.05, 0.06, 1.24, 8]} />
          <meshStandardMaterial color="#d7cba8" roughness={0.6} metalness={0.25} />
        </mesh>
      ))}
      {[-1.5, 0, 1.5].map((x) => (
        <mesh key={x} position={[x, railY, -1.9]}>
          <boxGeometry args={[1.5, 0.06, 0.06]} />
          <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.35} metalness={0.45} roughness={0.45} />
        </mesh>
      ))}

      <Flag3D position={[2.25, 0.26, -1.45]} rotationY={0.18} />

      <group position={[-2.2, 0.26, -1.5]}>
        <mesh position={[0, 0.32, 0]}>
          <cylinderGeometry args={[0.28, 0.36, 0.64, 14]} />
          <meshStandardMaterial color="#bdb296" roughness={0.8} />
        </mesh>
        <group position={[0, 1.1, 0]}>
          <CedarEmblem3D scale={0.62} color={PALETTE.greenPale} />
        </group>
      </group>

      {[
        { seed: 781, x: -0.85, z: -0.12, yaw: Math.PI + 0.14, scale: 1 },
        { seed: 786, x: 0.06, z: -0.02, yaw: Math.PI - 0.06, scale: 1 },
        { seed: 791, x: 1.02, z: 0.1, yaw: Math.PI - 0.18, scale: 1 },
        { seed: 796, x: -0.38, z: 0.08, yaw: Math.PI, scale: 0.6 },
        { seed: 801, x: 1.86, z: -0.08, yaw: Math.PI + 0.1, scale: 0.98 },
      ].map((person) => {
        const p = paletteFor(person.seed);
        return (
          <Character
            key={person.seed}
            position={[person.x, 0.26, person.z]}
            rotationY={person.yaw}
            scale={person.scale}
            pose="idle"
            phase={person.seed}
            skin={p.skin}
            hair={person.seed === 801 ? PALETTE.cream : p.hair}
            outfit={person.seed === 786 ? "#1f4536" : p.outfit}
            accent={p.accent}
            pants={p.hair}
            backpack={person.seed === 791}
            longHair={person.seed === 781}
            headscarf={person.seed === 801}
            glasses={person.seed === 796 ? false : person.seed === 786}
            simple={person.seed === 796 || person.seed === 801}
            motion={motion}
          />
        );
      })}

      <RoundedBox args={[0.52, 0.68, 0.28]} radius={0.05} smoothness={2} position={[1.38, 0.6, 0.34]} castShadow>
        <meshStandardMaterial color="#7a3a32" roughness={0.8} />
      </RoundedBox>
      <mesh position={[1.38, 1.04, 0.34]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.14, 0.022, 6, 16, Math.PI]} />
        <meshStandardMaterial color="#3a3f33" metalness={0.4} roughness={0.5} />
      </mesh>

      <mesh position={[2.02, 0.66, -0.18]}>
        <cylinderGeometry args={[0.025, 0.035, 1.16, 6]} />
        <meshStandardMaterial color="#6f5a3a" roughness={0.7} />
      </mesh>

      {motion && <Sparkles count={26} scale={[5, 2.4, 3]} size={1.2} speed={0.2} color={PALETTE.gold} opacity={0.4} position={[0, 1.6, -1.4]} />}
    </group>
  );
}

function PromenadeWalker({
  base,
  amp,
  speed,
  offset,
  seed,
  motion,
}: {
  base: number;
  amp: number;
  speed: number;
  offset: number;
  seed: number;
  motion: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const p = paletteFor(seed);
  useFrame((state) => {
    if (!group.current) return;
    const t = motion ? state.clock.elapsedTime * speed + offset : offset;
    const x = base + Math.sin(t) * amp;
    const z = promenadeZ(x) + 1.3;
    group.current.position.set(x, 0.16, z);
    const vx = Math.cos(t);
    const vz = 0.025 * x * Math.cos(t);
    group.current.rotation.y = Math.atan2(vx, vz);
  });
  return (
    <group ref={group} position={[base + Math.sin(offset) * amp, 0.16, promenadeZ(base + Math.sin(offset) * amp) + 1.3]}>
      <Character
        pose={motion ? "walk" : "stand"}
        phase={seed * 0.6}
        speed={0.85 + (seed % 4) * 0.07}
        scale={0.94 + (seed % 3) * 0.04}
        skin={p.skin}
        hair={p.hair}
        outfit={p.outfit}
        accent={p.accent}
        pants={p.hair}
        backpack={seed % 2 === 0}
        longHair={seed % 3 === 0}
        headscarf={seed % 4 === 1}
        glasses={seed % 5 === 0}
        simple={seed % 3 === 2}
        motion={motion}
      />
    </group>
  );
}

function Landscape({ motion }: { motion: boolean }) {
  const palms = useMemo<{ x: number; scale: number }[]>(
    () => [
      { x: -17.4, scale: 1.05 },
      { x: -10.6, scale: 0.92 },
      { x: -3.2, scale: 1.14 },
      { x: 3.6, scale: 0.96 },
      { x: 10.4, scale: 1.08 },
      { x: 17.2, scale: 0.9 },
    ],
    [],
  );
  const cedars = useMemo<{ x: number; z: number; s: number }[]>(
    () => [
      { x: -18.5, z: 4.8, s: 1.7 },
      { x: -9.6, z: 5.8, s: 1.35 },
      { x: 8.8, z: 5.4, s: 1.5 },
      { x: 18.4, z: 4.4, s: 1.75 },
      { x: -1.2, z: 6.6, s: 1.2 },
    ],
    [],
  );
  const lamps = useMemo<{ x: number; light: boolean }[]>(
    () => [
      { x: -18.2, light: false },
      { x: -10.2, light: true },
      { x: -2.2, light: false },
      { x: 6.2, light: true },
      { x: 16.6, light: false },
    ],
    [],
  );

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 12]} receiveShadow>
        <planeGeometry args={[130, 36]} />
        <meshStandardMaterial color="#84a15c" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 5.6]}>
        <planeGeometry args={[52, 4.4]} />
        <meshStandardMaterial color="#719354" roughness={0.95} />
      </mesh>

      {palms.map((palm, i) => (
        <Palm3D key={i} position={[palm.x, 0.01, promenadeZ(palm.x) + 2.45]} scale={palm.scale} seed={i * 1.3} motion={motion} />
      ))}
      {cedars.map((tree, i) => (
        <Cedar3D key={i} position={[tree.x, 0, tree.z]} scale={tree.s} motion={motion} seed={i * 1.6} />
      ))}
      {lamps.map((lamp, i) => (
        <Lamp3D key={i} position={[lamp.x, 0.16, promenadeZ(lamp.x) + 2.2]} accent={i % 2 === 0 ? PALETTE.gold : PALETTE.cream} light={lamp.light} />
      ))}

      {[
        { x: -37, z: -24, sx: 12, sy: 5, sz: 9 },
        { x: 39, z: -27, sx: 13, sy: 4.4, sz: 10 },
      ].map((hill, i) => (
        <mesh key={i} position={[hill.x, hill.sy * 0.2 - 1.2, hill.z]} scale={[hill.sx, hill.sy, hill.sz]}>
          <sphereGeometry args={[1, 18, 12]} />
          <meshStandardMaterial color="#a0af7d" roughness={1} />
        </mesh>
      ))}

      <Bench3D position={[-9.4, 0.16, promenadeZ(-9.4) + 1.5]} rotationY={Math.PI - 0.28} accent={PALETTE.greenSoft} />
      {(() => {
        const p = paletteFor(811);
        const x = -9.4;
        const z = promenadeZ(x) + 1.5;
        return (
          <Character
            position={[x, 0.56, z]}
            rotationY={Math.PI - 0.28}
            pose="sit"
            phase={2.7}
            skin={p.skin}
            hair={p.hair}
            outfit={p.outfit}
            accent={p.accent}
            pants={p.hair}
            headscarf
            longHair
            motion={motion}
          />
        );
      })()}
      <Bench3D position={[3.4, 0.16, promenadeZ(3.4) + 1.35]} rotationY={Math.PI + 0.2} accent={PALETTE.white} />
    </group>
  );
}

export default function FinaleWorld({ focus, motion }: { focus: number; motion: boolean }) {
  const active = Math.max(0, Math.min(4, Math.round(focus)));

  return (
    <>
      <color attach="background" args={["#acd9e8"]} />
      <fog attach="fog" args={["#f0d8b5", 36, 100]} />
      <FinaleCamera focus={active} motion={motion} />

      <hemisphereLight args={["#f7f3df", "#a3b286", 1.0]} />
      <ambientLight intensity={0.72} />
      <directionalLight
        position={[-10, 15, -14]}
        intensity={2.8}
        color="#fff0d2"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-26}
        shadow-camera-right={26}
        shadow-camera-top={26}
        shadow-camera-bottom={-26}
        shadow-camera-near={1}
        shadow-camera-far={70}
        shadow-bias={-0.0006}
      />
      <directionalLight position={[8, 7, 8]} intensity={0.8} color="#d8edff" />
      <pointLight position={[0, 4.4, 1]} intensity={8} distance={28} color="#ffe2b3" />
      <pointLight position={[-11, 3.2, 3]} intensity={5} distance={18} color={PALETTE.gold} />
      <pointLight position={[11, 3.2, 3]} intensity={5} distance={18} color={PALETTE.gold} />

      <Landscape motion={motion} />
      <Promenade />
      <Sea motion={motion} />
      <Sunset />
      <Skyline />
      <DistantCity motion={motion} position={[0, 0, -58]} rotationY={0} width={100} sea={false} trees={true} traffic="mixed" eco={true} />

      <StudyVignette motion={motion} />
      <WorkVignette motion={motion} />
      <DisagreementVignette motion={motion} />
      <DignityVignette motion={motion} />
      <HorizonVignette motion={motion} />

      <FocusBeacon index={active} motion={motion} />

      {[
        { base: -8.2, amp: 2.1, speed: 0.12, offset: 0.6, seed: 821 },
        { base: -3.6, amp: 1.8, speed: 0.15, offset: 2.4, seed: 826 },
        { base: 2.4, amp: 2.2, speed: 0.11, offset: 4.2, seed: 831 },
        { base: 7.4, amp: 1.7, speed: 0.14, offset: 5.6, seed: 836 },
      ].map((walker) => (
        <PromenadeWalker key={walker.seed} {...walker} motion={motion} />
      ))}

      <Flag3D position={[-3.4, 0.16, promenadeZ(-3.4) + 1.8]} rotationY={0.2} />

      {motion && <Sparkles count={70} scale={[46, 11, 28]} size={1.5} speed={0.17} color={PALETTE.gold} opacity={0.36} position={[0, 4, -8]} />}
    </>
  );
}
