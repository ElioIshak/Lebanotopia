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

const ZONE_ACCENTS = [PALETTE.greenSoft, PALETTE.gold, PALETTE.red, PALETTE.green] as const;

const FORUM_SHOTS: { pos: [number, number, number]; look: [number, number, number] }[] = [
  { pos: [-2.4, 4.6, 6.8], look: [-8.6, 2.7, -3.8] },
  { pos: [0, 5.6, 6.4], look: [0, 1.8, -8.2] },
  { pos: [3.4, 4.4, 5.8], look: [8.8, 2.3, -3.2] },
  { pos: [0, 5.4, -6.2], look: [0, 2.2, 7.6] },
];

function ForumCamera({ focus, motion }: { focus: number; motion: boolean }) {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 2.2, -2));
  const desiredPos = useRef(new THREE.Vector3(0, 6, 12));
  const desiredTarget = useRef(new THREE.Vector3(0, 2.2, -2));

  useFrame((state, delta) => {
    const index = Math.max(0, Math.min(FORUM_SHOTS.length - 1, Math.round(focus)));
    const shot = FORUM_SHOTS[index];
    const drift = motion ? Math.sin(state.clock.elapsedTime * 0.13) * 0.45 : 0;
    const bob = motion ? Math.sin(state.clock.elapsedTime * 0.48) * 0.12 : 0;
    desiredPos.current.set(
      shot.pos[0] + drift + pointer.x * 1.05,
      shot.pos[1] + bob + pointer.y * 0.55,
      shot.pos[2],
    );
    desiredTarget.current.set(shot.look[0], shot.look[1], shot.look[2]);
    const k = 1 - Math.pow(0.0014, Math.min(delta, 0.05));
    camera.position.lerp(desiredPos.current, k);
    target.current.lerp(desiredTarget.current, k);
    camera.lookAt(target.current);
  });

  return null;
}

function ZoneBeacon({
  position,
  accent,
  active,
}: {
  position: [number, number, number];
  accent: string;
  active: boolean;
}) {
  if (!active) return null;
  return (
    <group position={position}>
      <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.5, 2.76, 56]} />
        <meshBasicMaterial color={accent} transparent opacity={0.72} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.07, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.05, 3.12, 56]} />
        <meshBasicMaterial color={accent} transparent opacity={0.28} side={THREE.DoubleSide} />
      </mesh>
      <pointLight position={[0, 3.4, 0]} intensity={11} distance={14} color={accent} />
      <mesh position={[0, 4.6, 0]}>
        <coneGeometry args={[3.6, 9, 26, 1, true]} />
        <meshBasicMaterial color={accent} transparent opacity={0.035} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </group>
  );
}

function ComplaintWall({ active, motion }: { active: boolean; motion: boolean }) {
  const glow = useRef<THREE.Group>(null);
  const cards = useMemo(() => {
    const colors = [PALETTE.greenSoft, PALETTE.white, PALETTE.red, PALETTE.gold];
    return Array.from({ length: 12 }).map((_, i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      return {
        x: -2.12 + col * 1.41,
        y: 3.32 - row * 1.02,
        color: colors[(i * 3 + row) % colors.length],
        tilt: ((i % 3) - 1) * 0.055,
        h: 0.7 + (i % 2) * 0.11,
        w: 1.08 + (i % 3) * 0.05,
      };
    });
  }, []);

  useFrame((state) => {
    if (!glow.current) return;
    const pulse = active && motion ? 0.85 + Math.sin(state.clock.elapsedTime * 2.1) * 0.15 : 1;
    glow.current.scale.setScalar(pulse);
  });

  return (
    <group position={[-10, 0, -4]} rotation={[0, Math.PI / 2, 0]}>
      <RoundedBox args={[6.7, 4.7, 0.34]} radius={0.09} smoothness={3} position={[0, 2.55, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={PALETTE.stone} roughness={0.86} />
      </RoundedBox>
      <mesh position={[0, 2.55, 0.19]}>
        <boxGeometry args={[6.16, 4.18, 0.06]} />
        <meshStandardMaterial color="#4f805b" roughness={0.9} />
      </mesh>
      <mesh position={[0, 4.46, 0.24]}>
        <boxGeometry args={[5.9, 0.12, 0.08]} />
        <meshStandardMaterial color={active ? PALETTE.greenSoft : PALETTE.gold} emissive={active ? PALETTE.greenSoft : PALETTE.gold} emissiveIntensity={active ? 1.1 : 0.4} />
      </mesh>
      <mesh position={[0, 4.12, 0.24]}>
        <boxGeometry args={[5.2, 0.05, 0.06]} />
        <meshStandardMaterial color={PALETTE.cream} emissive={PALETTE.cream} emissiveIntensity={0.3} />
      </mesh>

      <group ref={glow}>
        {cards.map((card, i) => (
          <group key={i} position={[card.x, card.y, 0.26]} rotation={[0, 0, card.tilt]}>
            <RoundedBox args={[card.w, card.h, 0.07]} radius={0.035} smoothness={2} castShadow>
              <meshStandardMaterial
                color={PALETTE.greenPale}
                emissive={card.color}
                emissiveIntensity={0.55}
                roughness={0.55}
              />
            </RoundedBox>
            <mesh position={[0, card.h * 0.22, 0.05]}>
              <boxGeometry args={[card.w * 0.72, 0.035, 0.012]} />
              <meshStandardMaterial color={PALETTE.ink} roughness={0.9} />
            </mesh>
            <mesh position={[0, card.h * 0.06, 0.05]}>
              <boxGeometry args={[card.w * 0.54, 0.028, 0.012]} />
              <meshStandardMaterial color={PALETTE.ink} roughness={0.9} />
            </mesh>
            <mesh position={[-card.w * 0.2, card.h * 0.34, 0.05]}>
              <circleGeometry args={[0.045, 12]} />
              <meshStandardMaterial color={card.color} emissive={card.color} emissiveIntensity={1.4} />
            </mesh>
          </group>
        ))}
      </group>

      <RoundedBox args={[2.4, 0.92, 0.74]} radius={0.06} smoothness={2} position={[0, 0.48, 1.28]} castShadow>
        <meshStandardMaterial color="#4a3a26" roughness={0.7} />
      </RoundedBox>
      <mesh position={[0, 0.98, 1.28]} rotation={[-0.12, 0, 0]} castShadow>
        <boxGeometry args={[2.16, 0.06, 0.6]} />
        <meshStandardMaterial color="#5b482f" roughness={0.65} />
      </mesh>
      <mesh position={[0.62, 1.04, 1.55]}>
        <boxGeometry args={[0.38, 0.24, 0.03]} />
        <meshStandardMaterial color={PALETTE.ink} emissive={PALETTE.greenSoft} emissiveIntensity={active ? 0.9 : 0.45} />
      </mesh>
      {[0, 1, 2].map((n) => (
        <RoundedBox key={n} args={[0.42, 0.03, 0.3]} radius={0.01} smoothness={1} position={[-0.72, 1.06 + n * 0.045, 1.4]} rotation={[0, 0, -0.05 * n]}>
          <meshStandardMaterial color={n === 1 ? PALETTE.red : PALETTE.white} roughness={0.8} />
        </RoundedBox>
      ))}

      {[
        { seed: 71, x: 0.85, z: 1.9, yaw: Math.PI - 0.25, gesture: "point" as const },
        { seed: 74, x: -0.55, z: 2.02, yaw: Math.PI + 0.2, gesture: "none" as const },
      ].map((person) => {
        const p = paletteFor(person.seed);
        return (
          <Character
            key={person.seed}
            position={[person.x, 0, person.z]}
            rotationY={person.yaw}
            pose="stand"
            gesture={person.gesture}
            phase={person.seed * 0.4}
            skin={p.skin}
            hair={p.hair}
            outfit={p.outfit}
            accent={p.accent}
            pants={p.hair}
            longHair={person.seed % 3 === 0}
            headscarf={person.seed % 4 === 0}
            glasses={person.seed % 5 === 0}
            motion={motion}
          />
        );
      })}

      {active && <pointLight position={[0, 3, 2.4]} intensity={9} distance={11} color={PALETTE.greenSoft} />}
    </group>
  );
}

function BudgetSeat({ x, seed, motion }: { x: number; seed: number; motion: boolean }) {
  const p = paletteFor(seed);
  return (
    <group position={[x, 0, -1.45]}>
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.64, 0.1, 0.56]} />
        <meshStandardMaterial color="#2f3a2e" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.66, -0.3]} castShadow>
        <boxGeometry args={[0.64, 0.42, 0.08]} />
        <meshStandardMaterial color="#273126" roughness={0.8} />
      </mesh>
      <Character
        position={[0, 0.36, 0.02]}
        pose="sit"
        gesture={seed % 4 === 0 ? "vote" : "none"}
        phase={seed * 0.8}
        skin={p.skin}
        hair={p.hair}
        outfit={seed % 2 === 0 ? "#1f3d31" : p.outfit}
        accent={p.accent}
        pants={p.hair}
        suit={seed % 2 === 0}
        longHair={seed % 3 === 0}
        headscarf={seed % 5 === 0}
        glasses={seed % 4 === 1}
        simple={seed % 3 === 1}
        motion={motion}
      />
    </group>
  );
}

function BudgetTable({ active, motion }: { active: boolean; motion: boolean }) {
  const tokens = useRef<THREE.Group>(null);
  const columns = useMemo(
    () => [
      { x: -2.6, h: 1.05, color: PALETTE.greenSoft },
      { x: -1.3, h: 0.72, color: PALETTE.white },
      { x: 0, h: 1.32, color: PALETTE.gold },
      { x: 1.3, h: 0.92, color: PALETTE.red },
      { x: 2.6, h: 0.6, color: PALETTE.green },
    ],
    [],
  );
  const chips = useMemo(() => {
    const colors = [PALETTE.greenSoft, PALETTE.white, PALETTE.red, PALETTE.gold, PALETTE.green];
    return Array.from({ length: 15 }).map((_, i) => {
      const a = (i / 15) * Math.PI * 2.2;
      const r = 1.5 + (i % 3) * 0.5;
      return {
        x: Math.cos(a) * r,
        y: 1.75 + (i % 5) * 0.28,
        z: Math.sin(a) * r * 0.55,
        color: colors[i % colors.length],
        spin: (i % 4) * 0.4,
      };
    });
  }, []);

  useFrame((state, delta) => {
    if (!tokens.current) return;
    if (motion) {
      tokens.current.rotation.y += delta * 0.16;
      tokens.current.position.y = Math.sin(state.clock.elapsedTime * 0.9) * 0.12;
    } else {
      tokens.current.rotation.y = 0.4;
      tokens.current.position.y = 0;
    }
  });

  return (
    <group position={[0, 0, -9]}>
      <RoundedBox args={[8.6, 0.22, 4]} radius={0.09} smoothness={2} position={[0, 0.11, 0]} receiveShadow>
        <meshStandardMaterial color="#55765e" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[7.5, 0.18, 2.35]} radius={0.06} smoothness={3} position={[0, 0.74, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#6f5a3a" roughness={0.72} />
      </RoundedBox>
      <mesh position={[0, 0.86, 0.03]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7.1, 2.05]} />
        <meshStandardMaterial color="#557e5d" emissive={PALETTE.greenSoft} emissiveIntensity={0.16} roughness={0.7} />
      </mesh>
      {[-3.2, 3.2].map((x) => (
        <mesh key={x} position={[x, 0.42, 0]} castShadow>
          <boxGeometry args={[0.18, 0.52, 1.9]} />
          <meshStandardMaterial color="#3a3f33" roughness={0.8} metalness={0.2} />
        </mesh>
      ))}

      {columns.map((col, i) => (
        <group key={i} position={[col.x, 0.82, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.27, 0.4, 28]} />
            <meshStandardMaterial color={col.color} emissive={col.color} emissiveIntensity={0.6} />
          </mesh>
          <mesh position={[0, col.h / 2, 0]}>
            <cylinderGeometry args={[0.11, 0.15, col.h, 12]} />
            <meshStandardMaterial color={col.color} emissive={col.color} emissiveIntensity={0.4} transparent opacity={0.82} roughness={0.4} />
          </mesh>
          <mesh position={[0, col.h + 0.1, 0]}>
            <sphereGeometry args={[0.15, 14, 10]} />
            <meshStandardMaterial color={col.color} emissive={col.color} emissiveIntensity={1.3} />
          </mesh>
          <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.42, 0.46, 28]} />
            <meshBasicMaterial color={col.color} transparent opacity={0.5} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}

      <group ref={tokens} position={[0, 0, 0]}>
        {chips.map((chip, i) => (
          <mesh key={i} position={[chip.x, chip.y, chip.z]} rotation={[0.2, chip.spin, 0.15]}>
            <boxGeometry args={[0.17, 0.17, 0.055]} />
            <meshStandardMaterial color={chip.color} emissive={chip.color} emissiveIntensity={0.8} metalness={0.25} roughness={0.4} />
          </mesh>
        ))}
      </group>

      {[-2.7, -0.9, 0.9, 2.7].map((x, i) => (
        <BudgetSeat key={x} x={x} seed={120 + i * 7} motion={motion} />
      ))}

      {(() => {
        const p = paletteFor(133);
        return (
          <Character
            position={[4.05, 0, 0.75]}
            rotationY={-0.4}
            pose="stand"
            gesture="point"
            phase={3.1}
            skin={p.skin}
            hair={p.hair}
            outfit="#1f4536"
            accent={PALETTE.gold}
            pants={p.hair}
            suit
            glasses
            motion={motion}
          />
        );
      })()}

      {active && <pointLight position={[0, 2.6, 2.2]} intensity={10} distance={12} color={PALETTE.gold} />}
    </group>
  );
}

function Podium({ motion }: { motion: boolean }) {
  const p = paletteFor(203);
  return (
    <group position={[0, 0, 0.5]}>
      <mesh position={[0, 0.1, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.15, 1.3, 0.2, 26]} />
        <meshStandardMaterial color="#2a3a30" roughness={0.8} />
      </mesh>
      <RoundedBox args={[1.6, 0.92, 0.78]} radius={0.07} smoothness={3} position={[0, 0.64, 0.16]} castShadow>
        <meshStandardMaterial color="#4a3a26" roughness={0.7} />
      </RoundedBox>
      <mesh position={[0, 1.14, 0.16]} rotation={[-0.18, 0, 0]} castShadow>
        <boxGeometry args={[1.44, 0.06, 0.64]} />
        <meshStandardMaterial color="#5b482f" roughness={0.65} />
      </mesh>
      <mesh position={[0.38, 0.92, 0.5]}>
        <boxGeometry args={[0.4, 0.24, 0.03]} />
        <meshStandardMaterial color={PALETTE.ink} emissive={PALETTE.greenSoft} emissiveIntensity={0.6} />
      </mesh>
      {[-0.12, 0.12].map((x) => (
        <group key={x} position={[x, 1.32, 0.18]}>
          <mesh>
            <cylinderGeometry args={[0.012, 0.012, 0.34, 6]} />
            <meshStandardMaterial color="#9aa99a" metalness={0.6} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.2, 0]}>
            <sphereGeometry args={[0.045, 10, 8]} />
            <meshStandardMaterial color="#d8ddd0" metalness={0.5} roughness={0.35} />
          </mesh>
        </group>
      ))}
      <Character
        position={[0, 0.2, -0.42]}
        rotationY={0.1}
        pose="stand"
        gesture="point"
        phase={2.4}
        skin={p.skin}
        hair="#5d4632"
        outfit="#1e2c36"
        accent={PALETTE.gold}
        pants="#161d1a"
        suit
        glasses
        motion={motion}
      />
    </group>
  );
}

function Reporter({ seed, x, z, motion }: { seed: number; x: number; z: number; motion: boolean }) {
  const p = paletteFor(seed);
  return (
    <group position={[x, 0, z]}>
      <Character
        position={[0, 0, 0]}
        rotationY={Math.PI}
        pose={seed % 2 === 0 ? "stand" : "raise"}
        gesture={seed % 3 === 0 ? "point" : "none"}
        phase={seed * 0.5}
        skin={p.skin}
        hair={p.hair}
        outfit={p.outfit}
        accent={p.accent}
        pants={p.hair}
        longHair={seed % 3 === 0}
        headscarf={seed % 4 === 0}
        glasses={seed % 2 === 1}
        simple={seed % 3 === 2}
        motion={motion}
      />
      <group position={[0.2, 0, -0.52]}>
        <mesh position={[0, 0.62, 0]}>
          <cylinderGeometry args={[0.016, 0.022, 1.24, 6]} />
          <meshStandardMaterial color="#8f9a90" metalness={0.6} roughness={0.4} />
        </mesh>
        <mesh position={[0, 1.27, 0]}>
          <sphereGeometry args={[0.05, 10, 8]} />
          <meshStandardMaterial color="#d8ddd0" metalness={0.5} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.2, 0.26, 0.05, 10]} />
          <meshStandardMaterial color="#2f3a33" metalness={0.3} roughness={0.7} />
        </mesh>
      </group>
    </group>
  );
}

function PressRoom({ active, motion }: { active: boolean; motion: boolean }) {
  return (
    <group position={[9.5, 0, -4]} rotation={[0, -Math.PI / 2, 0]}>
      <RoundedBox args={[7.4, 0.22, 5.8]} radius={0.09} smoothness={2} position={[0, 0.11, 0.4]} receiveShadow>
        <meshStandardMaterial color="#617b63" roughness={0.9} />
      </RoundedBox>

      <RoundedBox args={[7.1, 4.8, 0.34]} radius={0.09} smoothness={3} position={[0, 2.55, -1.55]} castShadow receiveShadow>
        <meshStandardMaterial color={PALETTE.stone} roughness={0.82} />
      </RoundedBox>
      <mesh position={[0, 2.55, -1.36]}>
        <boxGeometry args={[6.55, 4.3, 0.06]} />
        <meshStandardMaterial color="#527f5c" roughness={0.86} />
      </mesh>
      {[-2.1, -0.7, 0.7, 2.1].map((x) => (
        <mesh key={x} position={[x, 2.35, -1.3]}>
          <boxGeometry args={[1.06, 3.5, 0.05]} />
          <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={active ? 0.45 : 0.22} roughness={0.6} />
        </mesh>
      ))}
      {[1.2, 3.7].map((y) => (
        <mesh key={y} position={[0, y, -1.25]}>
          <boxGeometry args={[6.3, 0.16, 0.05]} />
          <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={active ? 0.5 : 0.22} />
        </mesh>
      ))}
      <CedarEmblem3D position={[0, 3.15, -1.18]} scale={0.72} color={PALETTE.greenPale} />
      <pointLight position={[0, 2.7, -0.6]} intensity={active ? 10 : 5} distance={9} color={PALETTE.redSoft} />

      <Podium motion={motion} />

      {[
        { seed: 211, x: -2.7, z: 1.75 },
        { seed: 216, x: -1.05, z: 2.15 },
        { seed: 221, x: 1.1, z: 2.05 },
        { seed: 227, x: 2.75, z: 1.7 },
      ].map((r) => (
        <Reporter key={r.seed} {...r} motion={motion} />
      ))}

      <Flag3D position={[-3.15, 0, -0.7]} rotationY={0.22} />
      <Flag3D position={[3.15, 0, -0.7]} rotationY={-0.22} />

      {active && <pointLight position={[0, 2.5, 2.1]} intensity={9} distance={11} color={PALETTE.redSoft} />}
    </group>
  );
}

const REFORM_ACCENTS = [
  PALETTE.greenSoft,
  PALETTE.white,
  PALETTE.red,
  PALETTE.gold,
  PALETTE.green,
  PALETTE.cream,
] as const;

function ReformHall({ active, motion }: { active: boolean; motion: boolean }) {
  return (
    <group position={[0, 0, 8]}>
      <RoundedBox args={[12.4, 0.24, 3.4]} radius={0.09} smoothness={2} position={[0, 0.12, 0]} receiveShadow>
        <meshStandardMaterial color="#617b63" roughness={0.9} />
      </RoundedBox>

      {REFORM_ACCENTS.map((color, i) => {
        const x = -5 + i * 2;
        return (
          <group key={i} position={[x, 0, 0]}>
            {[-0.78, 0.78].map((px) => (
              <group key={px} position={[px, 0, 0]}>
                <mesh position={[0, 1.5, 0]} castShadow>
                  <boxGeometry args={[0.28, 3, 0.38]} />
                  <meshStandardMaterial color={PALETTE.stone} roughness={0.8} />
                </mesh>
                <mesh position={[0, 0.16, 0]} castShadow>
                  <boxGeometry args={[0.42, 0.32, 0.5]} />
                  <meshStandardMaterial color="#c7b990" roughness={0.75} />
                </mesh>
              </group>
            ))}
            <mesh position={[0, 3.02, 0]} rotation={[0, 0, 0]}>
              <torusGeometry args={[0.78, 0.075, 8, 26, Math.PI]} />
              <meshStandardMaterial color={PALETTE.stone} roughness={0.72} metalness={0.1} />
            </mesh>
            <RoundedBox args={[1.16, 1.34, 0.12]} radius={0.05} smoothness={2} position={[0, 1.9, 0]} castShadow>
              <meshStandardMaterial color="#5b865e" emissive={color} emissiveIntensity={active ? 0.42 : 0.18} roughness={0.6} />
            </RoundedBox>
            <mesh position={[0, 1.98, -0.08]}>
              <boxGeometry args={[0.82, 0.08, 0.03]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1} />
            </mesh>
            <mesh position={[0, 1.74, -0.08]}>
              <boxGeometry args={[0.56, 0.05, 0.03]} />
              <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.55} />
            </mesh>
            <mesh position={[0, 1.48, -0.08]}>
              <ringGeometry args={[0.13, 0.19, 18]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} side={THREE.DoubleSide} />
            </mesh>
            <Gear3D position={[0, 3.15, 0]} color={color} scale={0.3} motion={motion} />
          </group>
        );
      })}

      {[
        { seed: 301, x: -1.5, z: -1.7, yaw: 2.5 },
        { seed: 306, x: 0.9, z: -1.5, yaw: -0.2 },
        { seed: 311, x: 3.2, z: -1.8, yaw: 0.1 },
      ].map((person) => {
        const p = paletteFor(person.seed);
        return (
          <Character
            key={person.seed}
            position={[person.x, 0, person.z]}
            rotationY={person.yaw}
            pose={person.seed === 306 ? "raise" : "stand"}
            gesture={person.seed === 306 ? "point" : "none"}
            phase={person.seed * 0.4}
            skin={p.skin}
            hair={p.hair}
            outfit={person.seed === 306 ? "#1f4536" : p.outfit}
            accent={p.accent}
            pants={p.hair}
            backpack={person.seed === 311}
            longHair={person.seed === 301}
            headscarf={person.seed === 311}
            motion={motion}
          />
        );
      })}

      {active && <pointLight position={[0, 2.6, 2.2]} intensity={10} distance={13} color={PALETTE.greenSoft} />}
    </group>
  );
}

function ForumSeat({
  position,
  yaw,
  seed,
  motion,
}: {
  position: [number, number, number];
  yaw: number;
  seed: number;
  motion: boolean;
}) {
  const p = paletteFor(seed);
  return (
    <group>
      <Bench3D position={position} rotationY={yaw} accent={PALETTE.greenSoft} />
      <Character
        position={[position[0] - Math.sin(yaw) * 0.06, 0.4, position[2] - Math.cos(yaw) * 0.06]}
        rotationY={yaw}
        pose="sit"
        phase={seed * 0.7}
        skin={p.skin}
        hair={p.hair}
        outfit={p.outfit}
        accent={p.accent}
        pants={p.hair}
        longHair={seed % 3 === 0}
        headscarf={seed % 4 === 0}
        glasses={seed % 5 === 0}
        simple={seed % 3 === 2}
        motion={motion}
      />
    </group>
  );
}

function ForumWalker({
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
  const p = paletteFor(seed);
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
        phase={seed * 0.6}
        speed={0.85 + (seed % 4) * 0.07}
        scale={0.92 + (seed % 3) * 0.04}
        skin={p.skin}
        hair={p.hair}
        outfit={p.outfit}
        accent={p.accent}
        pants={p.hair}
        backpack={seed % 2 === 0}
        longHair={seed % 3 === 0}
        headscarf={seed % 5 === 0}
        glasses={seed % 4 === 1}
        simple={seed % 3 === 1}
        motion={motion}
      />
    </group>
  );
}

function ForumGround() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[30, 72]} />
        <meshStandardMaterial color="#6d8e5b" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <circleGeometry args={[13.4, 64]} />
        <meshStandardMaterial color="#829f70" roughness={0.92} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <circleGeometry args={[3.7, 48]} />
        <meshStandardMaterial color="#a6ba80" roughness={0.85} />
      </mesh>
      {[13.1, 9.4, 6.7, 4.2].map((r) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.035, 0]}>
          <ringGeometry args={[r, r + 0.04, 72]} />
          <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.2} transparent opacity={0.55} />
        </mesh>
      ))}
      {[
        [0, -6.5, 0],
        [0, 6.5, 0],
        [-6.5, 0, Math.PI / 2],
        [6.5, 0, Math.PI / 2],
      ].map(([x, z, rot], i) => (
        <mesh key={i} position={[x, 0.04, z]} rotation={[-Math.PI / 2, 0, rot]}>
          <planeGeometry args={[1.1, 8]} />
          <meshStandardMaterial color="#819b70" roughness={0.9} />
        </mesh>
      ))}
      <CedarEmblem3D position={[0, 0.07, 0]} scale={1.7} color={PALETTE.greenSoft} />
      <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.5, 3.62, 56]} />
        <meshBasicMaterial color={PALETTE.gold} transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function ForumStructure({ motion }: { motion: boolean }) {
  const columns = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        return { a, x: Math.cos(a) * 14, z: Math.sin(a) * 14 };
      }),
    [],
  );

  return (
    <group>
      {columns.map((col, i) => (
        <group key={i} position={[col.x, 0, col.z]}>
          <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.2, 0.5, 1.2]} />
          <meshStandardMaterial color="#8b9b7b" roughness={0.8} />
          </mesh>
          <mesh position={[0, 3.8, 0]} castShadow>
            <cylinderGeometry args={[0.34, 0.42, 6.9, 16]} />
            <meshStandardMaterial color="#65705c" roughness={0.7} metalness={0.12} />
          </mesh>
          <mesh position={[0, 7.34, 0]} castShadow>
            <boxGeometry args={[1.04, 0.32, 1.04]} />
            <meshStandardMaterial color="#8a7c56" roughness={0.6} metalness={0.25} />
          </mesh>
          <mesh position={[0, 7.6, 0]} castShadow>
            <boxGeometry args={[0.74, 0.2, 0.74]} />
            <meshStandardMaterial color="#a08f5f" roughness={0.6} metalness={0.3} />
          </mesh>
          <mesh position={[col.x / 2, 7.95, col.z / 2]} rotation={[0, Math.PI / 2 - col.a, 0]}>
            <boxGeometry args={[0.17, 0.14, 14]} />
            <meshStandardMaterial color="#a9b99a" roughness={0.8} />
          </mesh>
        </group>
      ))}

      <mesh position={[0, 7.95, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[14, 0.15, 8, 72]} />
        <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.3} metalness={0.55} roughness={0.4} />
      </mesh>

      <group position={[0, 9.6, 0]}>
        <group rotation={[Math.PI / 2, 0, 0]}>
          <CedarEmblem3D scale={2.15} color={PALETTE.greenPale} />
        </group>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[3.15, 0.1, 8, 56]} />
          <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.7} metalness={0.6} roughness={0.35} />
        </mesh>
        {[
          [-0.4, -0.3],
          [0.4, -0.3],
          [0, 0.55],
        ].map(([x, z], i) => (
          <mesh key={i} position={[x * 6, 2.2, z * 6]}>
            <cylinderGeometry args={[0.02, 0.02, 4.4, 6]} />
            <meshStandardMaterial color="#8a7c56" metalness={0.5} roughness={0.5} />
          </mesh>
        ))}
        <pointLight position={[0, -0.6, 0]} intensity={8} distance={12} color={PALETTE.gold} />
      </group>

      {[1, 2, 3, 4, 5, 6, 7].map((i) => {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        return (
          <mesh key={i} position={[Math.cos(a) * 8.4, 9.6, Math.sin(a) * 8.4]} rotation={[Math.PI / 2, 0, 0]}>
            <sphereGeometry args={[0.08, 8, 6]} />
            <meshStandardMaterial color="#f3d79a" emissive="#f3d79a" emissiveIntensity={1.4} />
          </mesh>
        );
      })}

      {motion && <Sparkles count={40} scale={[26, 9, 22]} size={1.5} speed={0.16} color={PALETTE.cream} opacity={0.35} position={[0, 5, 0]} />}
    </group>
  );
}

export default function ParticipationWorld({ focus, motion }: { focus: number; motion: boolean }) {
  const active = Math.max(0, Math.min(3, Math.round(focus)));
  const accent = ZONE_ACCENTS[active];

  const trees = useMemo<{ x: number; z: number; s: number }[]>(
    () => [
      { x: -16.5, z: 6.5, s: 1.7 },
      { x: 16.5, z: 6.5, s: 1.7 },
      { x: -17.5, z: -9, s: 1.45 },
      { x: 17.5, z: -9, s: 1.45 },
      { x: -3.2, z: 13.5, s: 1.25 },
      { x: 3.6, z: 13.5, s: 1.25 },
      { x: -13, z: 13, s: 1.1 },
      { x: 13, z: 13, s: 1.1 },
    ],
    [],
  );

  const lamps = useMemo<{ position: [number, number, number]; light: boolean }[]>(
    () => [
      { position: [-5.6, 0, 5.4], light: true },
      { position: [5.6, 0, 5.4], light: false },
      { position: [-11.2, 0, 3.2], light: false },
      { position: [11.2, 0, 3.2], light: true },
      { position: [-6.4, 0, -8.4], light: false },
      { position: [6.4, 0, -8.4], light: true },
    ],
    [],
  );

  const benches = useMemo<{ position: [number, number, number]; yaw: number; seed: number }[]>(
    () => [
      { position: [-6.6, 0, 3.2], yaw: Math.atan2(6.6, -3.2), seed: 401 },
      { position: [6.6, 0, 3.2], yaw: Math.atan2(-6.6, -3.2), seed: 407 },
      { position: [-6.9, 0, -2.6], yaw: Math.atan2(6.9, 2.6), seed: 413 },
      { position: [6.9, 0, -2.6], yaw: Math.atan2(-6.9, 2.6), seed: 419 },
    ],
    [],
  );

  return (
    <>
      <color attach="background" args={["#a8d7e8"]} />
      <fog attach="fog" args={["#c8e2e7", 30, 72]} />
      <ForumCamera focus={active} motion={motion} />

      <hemisphereLight args={["#f6fbf2", "#9fb48a", 1.0]} />
      <ambientLight intensity={0.72} />
      <directionalLight
        position={[11, 17, 9]}
        intensity={2.9}
        color="#fff0d2"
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
      <directionalLight position={[-10, 8, -8]} intensity={0.8} color="#d5edff" />
      <pointLight position={[0, 8, 1]} intensity={10} distance={30} color="#ffe3b0" />
      <pointLight position={[-8, 5, 5]} intensity={5} distance={18} color={PALETTE.cream} />
      <pointLight position={[8, 5, 5]} intensity={5} distance={18} color={PALETTE.cream} />
      <pointLight position={[0, 3.5, -2]} intensity={7} distance={16} color={accent} />

      <ForumGround />
      <ForumStructure motion={motion} />
      <DistantCity
        motion={motion}
        position={[0, 0, -40]}
        rotationY={0}
        width={86}
        sea={true}
        trees={true}
        traffic="aircar"
        eco={false}
      />
      <DistantCity
        motion={motion}
        position={[0, 0, 40]}
        rotationY={Math.PI}
        width={86}
        sea={true}
        trees={true}
        traffic="aircar"
        eco={false}
      />

      <ComplaintWall active={active === 0} motion={motion} />
      <BudgetTable active={active === 1} motion={motion} />
      <PressRoom active={active === 2} motion={motion} />
      <ReformHall active={active === 3} motion={motion} />

      {[
        { position: [-10, 0, -4] as [number, number, number], accent: ZONE_ACCENTS[0] },
        { position: [0, 0, -9] as [number, number, number], accent: ZONE_ACCENTS[1] },
        { position: [9.5, 0, -4] as [number, number, number], accent: ZONE_ACCENTS[2] },
        { position: [0, 0, 8] as [number, number, number], accent: ZONE_ACCENTS[3] },
      ].map((zone, i) => (
        <ZoneBeacon key={i} position={zone.position} accent={zone.accent} active={i === active} />
      ))}

      {trees.map((tree, i) => (
        <Cedar3D key={i} position={[tree.x, 0, tree.z]} scale={tree.s} motion={motion} seed={i * 1.4} />
      ))}

      {lamps.map((lamp, i) => (
        <Lamp3D key={i} position={lamp.position} accent={i % 2 === 0 ? PALETTE.gold : PALETTE.cream} light={lamp.light} />
      ))}

      {benches.map((bench) => (
        <ForumSeat key={bench.seed} position={bench.position} yaw={bench.yaw} seed={bench.seed} motion={motion} />
      ))}

      {[
        { radius: 5.1, speed: 0.18, offset: 0.5, seed: 501 },
        { radius: 5.5, speed: 0.22, offset: 2.2, seed: 506 },
        { radius: 4.7, speed: 0.16, offset: 4.1, seed: 511 },
        { radius: 5.9, speed: 0.2, offset: 5.7, seed: 517 },
      ].map((w) => (
        <ForumWalker key={w.seed} {...w} motion={motion} />
      ))}

      <group position={[-2.6, 0, 4.6]}>
        {[
          { seed: 601, x: -0.7, z: 0.2, yaw: 1.4 },
          { seed: 606, x: 0.7, z: 0.1, yaw: -1.4 },
        ].map((person) => {
          const p = paletteFor(person.seed);
          return (
            <Character
              key={person.seed}
              position={[person.x, 0, person.z]}
              rotationY={person.yaw}
              pose="idle"
              phase={person.seed}
              skin={p.skin}
              hair={p.hair}
              outfit={p.outfit}
              accent={p.accent}
              pants={p.hair}
              longHair={person.seed === 601}
              motion={motion}
            />
          );
        })}
      </group>

      <Flag3D position={[-4.8, 0, 11.4]} rotationY={0.35} />
      <Flag3D position={[4.8, 0, 11.4]} rotationY={-0.35} />
    </>
  );
}
