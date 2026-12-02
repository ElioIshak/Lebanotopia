import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { Bench3D, Cedar3D, CedarEmblem3D, Character, Flag3D, Lamp3D, paletteFor } from "./characters";
import { DistantCity } from "./DistantCity";
import { PALETTE } from "./theme";

const TOPICS = [
  { pos: [0, 1.2] as [number, number], accent: PALETTE.greenSoft },
  { pos: [-5, -5] as [number, number], accent: PALETTE.gold },
  { pos: [7, -4] as [number, number], accent: PALETTE.white },
  { pos: [-7, 0.5] as [number, number], accent: PALETTE.greenPale },
  { pos: [4.6, 7] as [number, number], accent: PALETTE.red },
];

const TABLE_Y = 0.9;

function Dish({ x, z, food, garnish }: { x: number; z: number; food: string; garnish: string }) {
  return (
    <group position={[x, TABLE_Y, z]}>
      <mesh position={[0, 0.04, 0]} castShadow>
        <cylinderGeometry args={[0.27, 0.3, 0.05, 18]} />
        <meshStandardMaterial color={PALETTE.white} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.22, 0.24, 0.04, 18]} />
        <meshStandardMaterial color={food} roughness={0.7} />
      </mesh>
      {[
        [0.08, 0.05],
        [-0.07, 0.06],
        [0.02, -0.08],
      ].map(([dx, dz], i) => (
        <mesh key={i} position={[dx, 0.11, dz]}>
          <sphereGeometry args={[0.035, 8, 6]} />
          <meshStandardMaterial color={garnish} roughness={0.6} emissive={garnish} emissiveIntensity={0.15} />
        </mesh>
      ))}
    </group>
  );
}

function LongTable({ motion }: { motion: boolean }) {
  const dishes = useMemo(
    () => [
      { x: -3.0, z: 0.8, food: "#7f9a54", garnish: "#c8362f" },
      { x: -2.2, z: 1.55, food: "#b8864a", garnish: "#e6dcc4" },
      { x: -1.4, z: 0.78, food: "#8a9e5e", garnish: "#f4efe2" },
      { x: -0.5, z: 1.5, food: "#a8534a", garnish: "#cfe6c8" },
      { x: 0.4, z: 0.8, food: "#c8a45a", garnish: "#c8362f" },
      { x: 1.3, z: 1.52, food: "#6f8f4a", garnish: "#f4efe2" },
      { x: 2.2, z: 0.82, food: "#b3643f", garnish: "#cfe6c8" },
      { x: 3.0, z: 1.5, food: "#8a9e5e", garnish: "#e6dcc4" },
    ],
    [],
  );

  const cups = useMemo(
    () => [
      [-3.35, 1.5], [-2.55, 0.78], [-1.1, 1.48], [0.05, 0.78],
      [1.6, 1.48], [2.55, 0.8], [3.35, 1.45], [0.75, 1.52],
    ],
    [],
  );

  return (
    <group position={[0, 0, 1.2]}>
      <RoundedBox args={[7.6, 0.18, 2.5]} radius={0.06} smoothness={3} position={[0, TABLE_Y, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#7a5b38" roughness={0.72} />
      </RoundedBox>
      <mesh position={[0, TABLE_Y + 0.005, 0]}>
        <boxGeometry args={[7.2, 0.02, 2.1]} />
        <meshStandardMaterial color={PALETTE.cream} roughness={0.8} transparent opacity={0.18} />
      </mesh>
      {[-3.1, -1.05, 1.05, 3.1].map((x) =>
        [-0.9, 0.9].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.44, z]} castShadow>
            <boxGeometry args={[0.16, 0.86, 0.16]} />
            <meshStandardMaterial color="#5e452c" roughness={0.85} />
          </mesh>
        )),
      )}
      {[-3.3, 0, 3.3].map((x) => (
        <mesh key={x} position={[x, 0.42, 0]} castShadow>
          <boxGeometry args={[0.22, 0.08, 1.8]} />
          <meshStandardMaterial color="#5e452c" roughness={0.85} />
        </mesh>
      ))}
      {dishes.map((d, i) => (
        <Dish key={i} x={d.x} z={d.z} food={d.food} garnish={d.garnish} />
      ))}
      {cups.map(([x, z], i) => (
        <group key={i} position={[x, TABLE_Y, z]}>
          <mesh position={[0, 0.11, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.055, 0.15, 12]} />
            <meshStandardMaterial color={i % 3 === 0 ? PALETTE.red : PALETTE.white} roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.19, 0]}>
            <cylinderGeometry args={[0.068, 0.068, 0.01, 12]} />
            <meshStandardMaterial color="#6b4a2c" roughness={0.6} />
          </mesh>
        </group>
      ))}
      <group position={[-4.35, TABLE_Y, 0]}>
        <mesh position={[0, 0.1, 0]} castShadow>
          <cylinderGeometry args={[0.5, 0.42, 0.14, 18]} />
          <meshStandardMaterial color="#8a6f48" roughness={0.8} />
        </mesh>
        {[[-0.18, 0.06], [0.14, -0.1], [0.02, 0.18]].map(([x, z], i) => (
          <mesh key={i} position={[x, 0.22, z]} scale={[1, 0.55, 1]} castShadow>
            <sphereGeometry args={[0.2, 12, 8]} />
            <meshStandardMaterial color="#d2a768" roughness={0.8} />
          </mesh>
        ))}
      </group>
      <group position={[4.35, TABLE_Y, 0]}>
        <mesh position={[0, 0.13, 0]} castShadow>
          <cylinderGeometry args={[0.22, 0.28, 0.26, 14]} />
          <meshStandardMaterial color="#c0a878" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.32, 0]}>
          <cylinderGeometry args={[0.11, 0.15, 0.12, 10]} />
          <meshStandardMaterial color={PALETTE.gold} metalness={0.5} roughness={0.4} />
        </mesh>
      </group>
      {motion && (
        <mesh position={[0, TABLE_Y + 0.3, 0]}>
          <sphereGeometry args={[0.16, 10, 8]} />
          <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.3} transparent opacity={0.18} />
        </mesh>
      )}
    </group>
  );
}

function TableSeats({ motion }: { motion: boolean }) {
  const seats = useMemo(
    () => [
      { x: -2.4, z: -0.25, rot: 0, seed: 2, scarf: false, long: true, elder: false, child: false },
      { x: -0.8, z: -0.25, rot: 0, seed: 4, scarf: true, long: false, elder: false, child: false },
      { x: 0.8, z: -0.25, rot: 0, seed: 6, scarf: false, long: false, elder: true, child: false },
      { x: 2.4, z: -0.25, rot: 0, seed: 8, scarf: true, long: false, elder: false, child: false },
      { x: -1.85, z: 2.65, rot: Math.PI, seed: 10, scarf: false, long: true, elder: false, child: false },
      { x: 0.05, z: 2.65, rot: Math.PI, seed: 12, scarf: false, long: false, elder: false, child: false },
      { x: 1.9, z: 2.65, rot: Math.PI, seed: 14, scarf: true, long: false, elder: false, child: false },
      { x: -4.25, z: 1.2, rot: Math.PI / 2, seed: 16, scarf: false, long: false, elder: true, child: false },
      { x: 4.25, z: 1.2, rot: -Math.PI / 2, seed: 18, scarf: true, long: true, elder: false, child: false },
    ],
    [],
  );

  return (
    <group>
      {seats.map((s, i) => {
        const p = paletteFor(s.seed);
        return (
          <group key={i} position={[s.x, 0, s.z]} rotation={[0, s.rot, 0]}>
            <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.62, 0.1, 0.5]} />
              <meshStandardMaterial color="#4a3a28" roughness={0.82} />
            </mesh>
            <mesh position={[0, 0.22, 0]} castShadow>
              <boxGeometry args={[0.12, 0.42, 0.12]} />
              <meshStandardMaterial color="#3a2d1f" roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.47, 0]}>
              <boxGeometry args={[0.56, 0.03, 0.46]} />
              <meshStandardMaterial color={i % 3 === 0 ? PALETTE.red : i % 3 === 1 ? PALETTE.green : PALETTE.cream} roughness={0.85} />
            </mesh>
            <Character
              position={[0, 0.44, 0]}
              pose="sit"
              phase={s.seed * 0.8}
              skin={p.skin}
              hair={s.elder ? "#b9b0a2" : p.hair}
              outfit={s.elder ? "#4a4f46" : p.outfit}
              accent={p.accent}
              pants={p.hair}
              headscarf={s.scarf}
              longHair={s.long}
              glasses={s.elder || i === 5}
              simple={i % 2 === 0}
              motion={motion}
            />
          </group>
        );
      })}
    </group>
  );
}

function Oud({ position, rotation }: { position: [number, number, number]; rotation?: [number, number, number] }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh scale={[1, 1, 0.45]} castShadow>
        <sphereGeometry args={[0.3, 16, 12]} />
        <meshStandardMaterial color="#8a5a30" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.34, 0]} rotation={[0, 0, 0.08]} castShadow>
        <boxGeometry args={[0.09, 0.66, 0.05]} />
        <meshStandardMaterial color="#5c3a1e" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.7, -0.02]} rotation={[0, 0, 0.16]} castShadow>
        <boxGeometry args={[0.12, 0.2, 0.05]} />
        <meshStandardMaterial color="#3f2814" roughness={0.65} />
      </mesh>
      {[-0.035, 0, 0.035].map((x) => (
        <mesh key={x} position={[x, 0.28, 0.06]}>
          <boxGeometry args={[0.006, 0.7, 0.006]} />
          <meshStandardMaterial color="#e6dcc4" roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

function Stage({ active, motion }: { active: boolean; motion: boolean }) {
  return (
    <group position={[-5, 0, -5]}>
      <RoundedBox args={[6.4, 0.5, 3.4]} radius={0.1} smoothness={2} position={[0, 0.25, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#4f3a26" roughness={0.78} />
      </RoundedBox>
      <mesh position={[0, 0.52, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6.0, 3.0]} />
        <meshStandardMaterial color={PALETTE.redDeep} roughness={0.85} transparent opacity={0.4} />
      </mesh>
      <mesh position={[0, 2.2, -1.55]} castShadow>
        <boxGeometry args={[6.2, 2.8, 0.18]} />
        <meshStandardMaterial color="#58735a" roughness={0.85} />
      </mesh>
      {[-2.5, 2.5].map((x) => (
        <mesh key={x} position={[x, 2.1, -1.4]} castShadow>
          <cylinderGeometry args={[0.16, 0.2, 3.7, 12]} />
          <meshStandardMaterial color="#c8bfa6" roughness={0.75} />
        </mesh>
      ))}
      <mesh position={[0, 3.95, -1.55]} castShadow>
        <boxGeometry args={[5.6, 0.22, 0.5]} />
        <meshStandardMaterial color="#c8bfa6" roughness={0.75} />
      </mesh>
      <mesh position={[0, 2.6, -1.44]}>
        <torusGeometry args={[0.92, 0.08, 8, 30]} />
        <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.4} metalness={0.5} roughness={0.4} />
      </mesh>
      <CedarEmblem3D position={[0, 2.6, -1.4]} scale={0.72} color={PALETTE.greenPale} />

      <group position={[-1.0, 0.5, 0.1]}>
        <Character
          position={[0, 0, 0]}
          rotationY={0.18}
          pose="sit"
          phase={2.1}
          skin={paletteFor(31).skin}
          hair="#3a2417"
          outfit="#7f2a26"
          accent={PALETTE.gold}
          pants="#2b2118"
          longHair
          motion={motion}
        />
        <Oud position={[0.28, 0.5, 0.34]} rotation={[0.2, -0.5, -0.5]} />
      </group>
      <group position={[0.4, 0.5, 0.25]}>
        <Character
          position={[0, 0, 0]}
          rotationY={-0.2}
          pose="sit"
          phase={3.3}
          skin={paletteFor(32).skin}
          hair="#221913"
          outfit="#2f6b4e"
          accent={PALETTE.white}
          pants="#242f2a"
          headscarf
          motion={motion}
        />
        <group position={[0.42, 0.14, 0.34]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.15, 0.14, 0.26, 14]} />
            <meshStandardMaterial color="#b8864a" roughness={0.6} />
          </mesh>
          <mesh position={[0.24, 0.02, 0]} castShadow>
            <cylinderGeometry args={[0.11, 0.1, 0.18, 12]} />
            <meshStandardMaterial color="#8a5a30" roughness={0.6} />
          </mesh>
        </group>
      </group>
      <group position={[1.85, 0.5, 0.1]}>
        <Character
          position={[0, 0, 0]}
          rotationY={-0.28}
          pose="stand"
          phase={4.4}
          skin={paletteFor(33).skin}
          hair="#4c2f1d"
          outfit="#e6dcc4"
          accent={PALETTE.red}
          pants="#2c3a33"
          glasses
          simple
          motion={motion}
        />
        <mesh position={[0.25, 0.9, 0.3]} rotation={[0.3, 0, -0.85]} castShadow>
          <cylinderGeometry args={[0.028, 0.032, 1.15, 8]} />
          <meshStandardMaterial color="#c8b07a" roughness={0.55} />
        </mesh>
      </group>
      {active && <pointLight position={[0, 1.8, 1.0]} intensity={8} distance={9} color={PALETTE.gold} />}
      {active && <pointLight position={[-2, 1.4, 1.4]} intensity={5} distance={6} color={PALETTE.redSoft} />}
    </group>
  );
}

function BookStand({ motion }: { motion: boolean }) {
  return (
    <group position={[-1.2, 0, -5.4]} rotation={[0, 0.3, 0]}>
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[0.5, 1.0, 0.5]} />
        <meshStandardMaterial color="#5e452c" roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.05, 0]} rotation={[-0.5, 0, 0]} castShadow>
        <boxGeometry args={[1.1, 0.08, 0.72]} />
        <meshStandardMaterial color="#6f5233" roughness={0.75} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side} position={[0, 1.1, side * 0.16]} rotation={[side * 0.12, 0, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.82, 0.04, 0.34]} />
            <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.12} roughness={0.8} />
          </mesh>
          {[0, 1, 2].map((l) => (
            <mesh key={l} position={[0, 0.025, -0.1 + l * 0.1]}>
              <boxGeometry args={[0.66, 0.004, 0.012]} />
              <meshStandardMaterial color="#8a8578" roughness={0.6} />
            </mesh>
          ))}
        </group>
      ))}
      <mesh position={[0.36, 1.18, 0.2]} rotation={[0.2, 0, 0.5]}>
        <boxGeometry args={[0.03, 0.28, 0.02]} />
        <meshStandardMaterial color={PALETTE.red} roughness={0.6} />
      </mesh>
      {motion && (
        <mesh position={[0, 1.55, 0]}>
          <sphereGeometry args={[0.07, 8, 6]} />
          <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.8} transparent opacity={0.5} />
        </mesh>
      )}
    </group>
  );
}

function VillageHouse({ active }: { active: boolean }) {
  return (
    <group position={[7, 0, -4]} rotation={[0, -0.3, 0]}>
      <RoundedBox args={[5.2, 0.24, 4.2]} radius={0.06} smoothness={2} position={[0, 0.12, 0]} receiveShadow>
        <meshStandardMaterial color="#ad9b79" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[4.6, 3.2, 3.6]} radius={0.1} smoothness={2} position={[0, 1.8, 0]} castShadow>
        <meshStandardMaterial color="#cdc3a8" roughness={0.86} />
      </RoundedBox>
      {[
        [-1.15, 3.62],
        [1.15, 3.62],
      ].map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0]} rotation={[0, 0, i === 0 ? 0.38 : -0.38]} castShadow>
          <boxGeometry args={[2.75, 0.16, 4.2]} />
          <meshStandardMaterial color={i === 0 ? "#a3473c" : "#943f36"} roughness={0.84} />
        </mesh>
      ))}
      <mesh position={[0, 4.02, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 4.2, 10]} />
        <meshStandardMaterial color="#7f342d" roughness={0.8} />
      </mesh>

      {[
        [-1.2, 0.95, 1.83, 0.4, 0.6],
        [1.25, 2.35, 1.83, 0.36, 0.52],
      ].map(([x, y, z, w, h], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh position={[0, 0, 0.01]}>
            <boxGeometry args={[w * 2, h * 2, 0.05]} />
            <meshStandardMaterial color="#17302a" emissive="#f0cf8e" emissiveIntensity={0.55} />
          </mesh>
          <mesh position={[0, h, 0]}>
            <torusGeometry args={[w, 0.05, 6, 20, Math.PI]} />
            <meshStandardMaterial color="#b7ac90" roughness={0.8} />
          </mesh>
        </group>
      ))}

      <group position={[0, 1.25, 1.85]}>
        <mesh position={[0, 0, -0.06]}>
          <boxGeometry args={[1.35, 2.3, 0.08]} />
          <meshStandardMaterial color="#4a3a28" roughness={0.85} />
        </mesh>
        <mesh position={[0, 1.15, 0.02]}>
          <torusGeometry args={[0.68, 0.08, 8, 24, Math.PI]} />
          <meshStandardMaterial color="#b7ac90" roughness={0.8} />
        </mesh>
        {[-0.68, 0.68].map((x) => (
          <mesh key={x} position={[x, 0.55, 0.02]}>
            <boxGeometry args={[0.16, 1.1, 0.14]} />
            <meshStandardMaterial color="#b7ac90" roughness={0.8} />
          </mesh>
        ))}
      </group>

      <group position={[0, 2.5, 2.0]}>
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[3.6, 0.16, 1.4]} />
          <meshStandardMaterial color="#b0a58a" roughness={0.82} />
        </mesh>
        <mesh position={[0, 0.55, 0.66]}>
          <boxGeometry args={[3.6, 0.08, 0.08]} />
          <meshStandardMaterial color="#7a6f57" roughness={0.8} />
        </mesh>
        {[-1.5, -0.9, -0.3, 0.3, 0.9, 1.5].map((x) => (
          <mesh key={x} position={[x, 0.3, 0.66]}>
            <boxGeometry args={[0.055, 0.56, 0.055]} />
            <meshStandardMaterial color="#7a6f57" roughness={0.8} />
          </mesh>
        ))}
        <mesh position={[0, 0.95, 0.66]}>
          <torusGeometry args={[0.5, 0.05, 6, 18, Math.PI]} />
          <meshStandardMaterial color="#7a6f57" roughness={0.8} />
        </mesh>
        {[-1.4, 1.4].map((x) => (
          <mesh key={x} position={[x, 0.85, 0]} castShadow>
            <cylinderGeometry args={[0.09, 0.11, 0.7, 8]} />
            <meshStandardMaterial color="#a89d82" roughness={0.85} />
          </mesh>
        ))}
      </group>

      <group position={[1.9, 0.9, 1.3]}>
        <mesh position={[0, 0.35, 0]} castShadow>
          <cylinderGeometry args={[0.3, 0.34, 0.7, 12]} />
          <meshStandardMaterial color="#8a6f48" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.75, 0]} castShadow>
          <sphereGeometry args={[0.42, 12, 10]} />
          <meshStandardMaterial color={PALETTE.green} roughness={0.9} />
        </mesh>
      </group>
      {[
        [-2.0, 0.1, 1.7],
        [2.2, 0.1, -1.2],
        [-2.1, 0.1, -1.4],
      ].map(([x, , z], i) => (
        <mesh key={i} position={[x, 0.22, z]}>
          <sphereGeometry args={[0.22 + i * 0.05, 8, 6]} />
          <meshStandardMaterial color={i % 2 ? PALETTE.redSoft : PALETTE.greenSoft} roughness={0.9} />
        </mesh>
      ))}
      {active && <pointLight position={[0, 2.2, 2.2]} intensity={7} distance={9} color={PALETTE.white} />}
    </group>
  );
}

function BeliefAlcove({ active, motion }: { active: boolean; motion: boolean }) {
  return (
    <group position={[-7, 0, 0.5]} rotation={[0, 0.55, 0]}>
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[2.2, 32]} />
        <meshStandardMaterial color="#9cad82" roughness={0.94} />
      </mesh>
      <mesh position={[0, 1.9, -1.0]} castShadow>
        <boxGeometry args={[3.1, 3.8, 0.4]} />
        <meshStandardMaterial color="#b8ae93" roughness={0.86} />
      </mesh>
      {[-1.3, 1.3].map((x) => (
        <mesh key={x} position={[x, 1.5, -0.55]} castShadow>
          <cylinderGeometry args={[0.18, 0.22, 2.6, 12]} />
          <meshStandardMaterial color="#c8bfa6" roughness={0.78} />
        </mesh>
      ))}
      <mesh position={[0, 2.55, -0.55]}>
        <torusGeometry args={[1.3, 0.12, 8, 26, Math.PI]} />
        <meshStandardMaterial color="#c8bfa6" roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.16, -0.55]} castShadow receiveShadow>
        <cylinderGeometry args={[1.1, 1.2, 0.3, 20]} />
        <meshStandardMaterial color="#8f8873" roughness={0.86} />
      </mesh>
      <mesh position={[0, 0.55, -0.55]} castShadow>
        <boxGeometry args={[1.1, 0.42, 0.5]} />
        <meshStandardMaterial color="#5e452c" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.58, -0.55]}>
        <boxGeometry args={[1.0, 0.06, 0.44]} />
        <meshStandardMaterial color={PALETTE.redDeep} roughness={0.8} />
      </mesh>
      <group position={[0, 1.7, -0.5]}>
        <mesh position={[0, 0.55, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.8, 6]} />
          <meshStandardMaterial color="#6f6550" metalness={0.4} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.1, 0]}>
          <sphereGeometry args={[0.24, 12, 10]} />
          <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={1.1} transparent opacity={0.85} />
        </mesh>
        {[-1, 1].map((side) => (
          <mesh key={side} position={[side * 0.27, 0.1, 0]}>
            <torusGeometry args={[0.24, 0.022, 6, 16]} />
            <meshStandardMaterial color="#8a7548" metalness={0.5} roughness={0.45} />
          </mesh>
        ))}
        {motion && <pointLight position={[0, 0.1, 0.2]} intensity={3} distance={3.4} color={PALETTE.gold} />}
      </group>
      <mesh position={[1.35, 0.45, 0.2]} castShadow>
        <sphereGeometry args={[0.3, 10, 8]} />
        <meshStandardMaterial color="#3d7d55" roughness={0.92} />
      </mesh>
      <mesh position={[1.35, 0.2, 0.2]}>
        <cylinderGeometry args={[0.05, 0.07, 0.4, 6]} />
        <meshStandardMaterial color="#4a3520" roughness={0.9} />
      </mesh>
      <Bench3D position={[-1.35, 0, 0.5]} rotationY={0.9} accent={PALETTE.greenPale} scale={0.85} />
      {active && <pointLight position={[0, 1.6, 1.2]} intensity={6} distance={8} color={PALETTE.greenPale} />}
    </group>
  );
}

function HospitalityCircle({ active, motion }: { active: boolean; motion: boolean }) {
  const seats = useMemo(
    () => [
      { angle: 0, seed: 71 },
      { angle: Math.PI / 2, seed: 72 },
      { angle: Math.PI, seed: 73 },
      { angle: (Math.PI * 3) / 2, seed: 74 },
    ],
    [],
  );
  return (
    <group position={[4.6, 0, 7]}>
      <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[2.6, 36]} />
        <meshStandardMaterial color="#b98668" roughness={0.95} />
      </mesh>
      {[1.5, 2.1].map((r) => (
        <mesh key={r} position={[0, 0.055, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[r, r + 0.1, 40]} />
          <meshStandardMaterial color={r > 1.8 ? PALETTE.white : PALETTE.gold} roughness={0.8} emissive={PALETTE.gold} emissiveIntensity={0.1} />
        </mesh>
      ))}
      <mesh position={[0, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.62, 0.7, 0.42, 20]} />
        <meshStandardMaterial color="#8a6f48" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.53, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.6, 24]} />
        <meshStandardMaterial color="#a89372" roughness={0.6} />
      </mesh>
      <group position={[0.1, 0.55, 0]}>
        <mesh position={[0, 0.16, 0]} castShadow>
          <cylinderGeometry args={[0.15, 0.2, 0.4, 14]} />
          <meshStandardMaterial color={PALETTE.gold} metalness={0.55} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.4, 0]}>
          <coneGeometry args={[0.16, 0.2, 12]} />
          <meshStandardMaterial color={PALETTE.gold} metalness={0.55} roughness={0.35} />
        </mesh>
        <mesh position={[0.24, 0.2, 0]} rotation={[0, 0, -0.7]}>
          <boxGeometry args={[0.26, 0.04, 0.04]} />
          <meshStandardMaterial color={PALETTE.gold} metalness={0.55} roughness={0.35} />
        </mesh>
      </group>
      {[[-0.3, 0.22], [0.28, 0.16], [0.06, -0.28]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.58, z]} castShadow>
          <cylinderGeometry args={[0.06, 0.05, 0.1, 10]} />
          <meshStandardMaterial color={PALETTE.white} roughness={0.5} />
        </mesh>
      ))}
      {seats.map((s, i) => {
        const p = paletteFor(s.seed);
        const x = Math.cos(s.angle) * 1.55;
        const z = Math.sin(s.angle) * 1.55;
        return (
          <group key={i}>
            <mesh position={[x, 0.26, z]} castShadow>
              <boxGeometry args={[0.82, 0.34, 0.82]} />
              <meshStandardMaterial color={i % 2 ? PALETTE.greenDeep : PALETTE.redDeep} roughness={0.88} />
            </mesh>
            <mesh position={[x, 0.44, z]}>
              <boxGeometry args={[0.76, 0.06, 0.76]} />
              <meshStandardMaterial color={i % 2 ? PALETTE.green : PALETTE.red} roughness={0.85} />
            </mesh>
            <Character
              position={[x, 0.4, z]}
              rotationY={Math.atan2(-x, -z)}
              pose="sit"
              phase={s.seed * 0.7}
              scale={0.94}
              skin={p.skin}
              hair={p.hair}
              outfit={p.outfit}
              accent={p.accent}
              pants={p.hair}
              headscarf={i % 2 === 0}
              longHair={i % 3 === 0}
              simple={i % 2 === 1}
              motion={motion}
            />
          </group>
        );
      })}
      {active && <pointLight position={[0, 1.4, 0]} intensity={7} distance={8} color={PALETTE.gold} />}
    </group>
  );
}

function StringLights({ z, motion }: { z: number; motion: boolean }) {
  const bulbs = useMemo(() => {
    const out: { x: number; y: number; c: string }[] = [];
    for (let i = 0; i <= 14; i++) {
      const x = -8 + (i / 14) * 16;
      const y = 3.9 - Math.pow(x / 8, 2) * 0.65;
      out.push({ x, y, c: i % 3 === 0 ? PALETTE.white : i % 3 === 1 ? PALETTE.gold : PALETTE.redSoft });
    }
    return out;
  }, []);
  return (
    <group position={[0, 0, z]}>
      {[-8, 8].map((x) => (
        <mesh key={x} position={[x, 1.9, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.09, 3.8, 8]} />
          <meshStandardMaterial color="#3b3226" roughness={0.7} metalness={0.3} />
        </mesh>
      ))}
      {bulbs.map((b, i) => (
        <mesh key={i} position={[b.x, b.y, 0]}>
          <sphereGeometry args={[0.075, 8, 6]} />
          <meshStandardMaterial color={b.c} emissive={b.c} emissiveIntensity={motion ? 1.4 : 1.0} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

function TopicAura({ pos, active, color }: { pos: [number, number]; active: boolean; color: string }) {
  return (
    <group position={[pos[0], 0.05, pos[1]]}>
      {active && (
        <>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[2.5, 2.75, 48]} />
            <meshBasicMaterial color={color} transparent opacity={0.8} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 1.6, 0]}>
            <cylinderGeometry args={[2.4, 2.6, 3.2, 40, 1, true]} />
            <meshBasicMaterial color={color} transparent opacity={0.03} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
        </>
      )}
    </group>
  );
}

function IdentityCamera({ focus, motion }: { focus: number; motion: boolean }) {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 1.4, 1));
  const desiredPos = useRef(new THREE.Vector3(0, 7, 17));
  const desiredTarget = useRef(new THREE.Vector3(0, 1.4, 1));

  useFrame((state, delta) => {
    const shots = [
      { pos: [0, 5.0, 10.5] as [number, number, number], look: [0, 1.1, 1.2] as [number, number, number] },
      { pos: [-2.2, 5.4, 11.2] as [number, number, number], look: [-4.6, 1.5, -4.6] as [number, number, number] },
      { pos: [2.4, 5.6, 11.0] as [number, number, number], look: [6.0, 2.0, -3.2] as [number, number, number] },
      { pos: [-2.4, 5.5, 11.2] as [number, number, number], look: [-6.2, 1.5, 1.2] as [number, number, number] },
      { pos: [1.6, 6.0, 12.6] as [number, number, number], look: [4.2, 1.0, 6.8] as [number, number, number] },
    ];
    const shot = shots[Math.max(0, Math.min(4, focus))];
    const drift = motion ? Math.sin(state.clock.elapsedTime * 0.11) * 0.6 : 0;
    const bob = motion ? Math.sin(state.clock.elapsedTime * 0.45) * 0.16 : 0;
    desiredPos.current.set(shot.pos[0] + drift + pointer.x * 1.0, shot.pos[1] + bob + pointer.y * 0.5, shot.pos[2]);
    desiredTarget.current.set(shot.look[0], shot.look[1], shot.look[2]);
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
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[34, 64]} />
        <meshStandardMaterial color="#6d8e5a" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[14, 64]} />
        <meshStandardMaterial color="#829b67" roughness={0.94} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 1]} scale={[1, 0.62, 1]}>
        <circleGeometry args={[10, 64]} />
        <meshStandardMaterial color="#a1b57c" roughness={0.92} />
      </mesh>
      {[8.5, 10.5, 13.5].map((r) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.035, 0]}>
          <ringGeometry args={[r, r + 0.08, 64]} />
          <meshStandardMaterial color={r === 10.5 ? PALETTE.gold : PALETTE.greenSoft} emissive={r === 10.5 ? PALETTE.gold : PALETTE.greenSoft} emissiveIntensity={0.18} roughness={0.8} />
        </mesh>
      ))}
      {TOPICS.map((t, i) => (
        <mesh key={i} position={[t.pos[0] / 2, 0.026, t.pos[1] / 2]} rotation={[0, Math.atan2(t.pos[0], t.pos[1]), 0]}>
          <boxGeometry args={[1.2, 0.03, Math.hypot(t.pos[0], t.pos[1]) * 0.78]} />
          <meshStandardMaterial color="#3a4634" roughness={0.94} />
        </mesh>
      ))}
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 12.6, 0.04, Math.sin(a) * 12.6]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.3, 6]} />
            <meshStandardMaterial color={i % 2 ? "#28352a" : "#303b2d"} roughness={0.95} />
          </mesh>
        );
      })}
    </group>
  );
}

export default function IdentityWorld({ focus, motion }: { focus: number; motion: boolean }) {
  const activeIndex = Math.max(0, Math.min(TOPICS.length - 1, focus));

  const trees = useMemo(
    () => [
      [-11.5, 5.5, 1.6], [-10.4, -5.4, 1.4], [11.2, 4.0, 1.5], [10.6, -7.5, 1.3],
      [2.5, -9.8, 1.25], [-4.0, 9.6, 1.15], [8.0, 9.5, 1.2], [-12.0, -1.0, 1.3],
    ],
    [],
  );

  return (
    <>
      <color attach="background" args={["#a8d6e5"]} />
      <fog attach="fog" args={["#c8e2e6", 28, 68]} />
      <IdentityCamera focus={activeIndex} motion={motion} />

      <hemisphereLight args={["#f8faf1", "#9eae83", 1.0]} />
      <ambientLight intensity={0.72} />
      <directionalLight
        position={[9, 16, 11]}
        intensity={2.8}
        color="#fff0d5"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
        shadow-camera-near={1}
        shadow-camera-far={55}
        shadow-bias={-0.0006}
      />
      <directionalLight position={[-8, 7, -8]} intensity={0.8} color="#d5ecff" />
      <pointLight position={[0, 6, 4]} intensity={9} distance={26} color="#ffe0ad" />

      <Ground />

      <mesh position={[-16, 8.5, -34]}>
        <circleGeometry args={[4.2, 40]} />
        <meshBasicMaterial color="#f6c584" transparent opacity={0.22} />
      </mesh>
      <mesh position={[-16, 8.5, -34]}>
        <circleGeometry args={[1.9, 40]} />
        <meshBasicMaterial color="#ffe1a8" transparent opacity={0.6} />
      </mesh>
      {[
        [-22, -30, 9, 3.8],
        [-8, -34, 11, 4.6],
        [8, -32, 9, 4],
        [22, -29, 10, 4.2],
      ].map(([x, z, sx, sy], i) => (
        <mesh key={i} position={[x, sy * 0.2, z]} scale={[sx, sy, 5]}>
          <sphereGeometry args={[1, 16, 10]} />
          <meshStandardMaterial color="#718b69" roughness={1} />
        </mesh>
      ))}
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

      {trees.map(([x, z, s], i) => (
        <Cedar3D key={i} position={[x, 0, z]} scale={s} motion={motion} seed={i * 1.8 + 4} />
      ))}

      <LongTable motion={motion} />
      <TableSeats motion={motion} />

      <Stage active={activeIndex === 1} motion={motion} />
      <BookStand motion={motion} />
      <VillageHouse active={activeIndex === 2} />
      <BeliefAlcove active={activeIndex === 3} motion={motion} />
      <HospitalityCircle active={activeIndex === 4} motion={motion} />

      {TOPICS.map((t, i) => (
        <TopicAura key={i} pos={t.pos} active={i === activeIndex} color={t.accent} />
      ))}

      <StringLights z={-1.5} motion={motion} />
      <StringLights z={-7.5} motion={motion} />

      <Flag3D position={[-9.0, 0, 6.6]} rotationY={0.42} />
      <Flag3D position={[8.8, 0, 6.6]} rotationY={-0.42} />

      <Lamp3D position={[-3.6, 0, 5.2]} accent={PALETTE.gold} light={false} />
      <Lamp3D position={[3.4, 0, 5.2]} accent={PALETTE.greenPale} light={true} />
      <Lamp3D position={[-8.6, 0, -3.0]} accent={PALETTE.gold} light={false} />

      <group>
        <Character
          position={[5.8, 0, -0.8]}
          rotationY={-2.0}
          pose="stand"
          phase={1.1}
          skin={paletteFor(81).skin}
          hair="#b9b0a2"
          outfit="#4a4f46"
          accent={PALETTE.gold}
          pants="#2c3a33"
          glasses
          motion={motion}
        />
        <Character
          position={[-5.6, 0, 2.2]}
          rotationY={1.1}
          pose="idle"
          phase={2.2}
          skin={paletteFor(82).skin}
          hair={paletteFor(82).hair}
          outfit="#e6dcc4"
          accent={PALETTE.greenPale}
          pants="#3a4a3a"
          headscarf
          motion={motion}
        />
        <Character
          position={[-3.0, 0, -2.9]}
          rotationY={-0.4}
          pose="idle"
          phase={3.3}
          scale={0.74}
          skin={paletteFor(83).skin}
          hair={paletteFor(83).hair}
          outfit={PALETTE.red}
          accent={PALETTE.white}
          pants="#2f4a3c"
          motion={motion}
        />
        <Character
          position={[-2.1, 0, -2.5]}
          rotationY={0.4}
          pose="idle"
          phase={4.5}
          scale={0.7}
          skin={paletteFor(84).skin}
          hair={paletteFor(84).hair}
          outfit={PALETTE.greenSoft}
          accent={PALETTE.red}
          pants="#3b4a3a"
          longHair
          motion={motion}
        />
        <Character
          position={[6.5, 0, 2.4]}
          rotationY={-0.6}
          pose="idle"
          phase={5.2}
          skin={paletteFor(85).skin}
          hair={paletteFor(85).hair}
          outfit="#7f2a26"
          accent={PALETTE.gold}
          pants="#2b2118"
          longHair
          headscarf={false}
          motion={motion}
        />
        <Character
          position={[2.7, 0, 3.6]}
          rotationY={-2.8}
          pose="stand"
          phase={6.4}
          skin={paletteFor(86).skin}
          hair={paletteFor(86).hair}
          outfit="#2f6b4e"
          accent={PALETTE.white}
          pants="#24332b"
          headscarf
          simple
          motion={motion}
        />
      </group>

      <Bench3D position={[-8.8, 0, 4.0]} rotationY={0.7} accent={PALETTE.greenSoft} />
      <Bench3D position={[8.6, 0, 2.2]} rotationY={-0.8} accent={PALETTE.redSoft} />

      {motion && (
        <Sparkles count={60} scale={[26, 8, 22]} size={1.4} speed={0.2} color="#f4e7c4" opacity={0.4} position={[0, 3.4, 0]} />
      )}
    </>
  );
}
