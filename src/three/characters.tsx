import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

export type CharacterPose = "stand" | "walk" | "idle" | "sit" | "raise" | "cheer";
export type CharacterGesture = "none" | "vote" | "point";

const SKIN = ["#e9c09a", "#ddb088", "#c99064", "#ac7048", "#8a5535", "#f1cfa9", "#bb7f52"];
const HAIR = ["#221913", "#191411", "#3a2417", "#4c2f1d", "#5d4632", "#2b2926", "#6a5843", "#15110e"];
const OUTFIT = ["#2f7a4f", "#1f5a3d", "#7f2a26", "#a63a33", "#f4efe2", "#3c5a3a", "#246343", "#5f4030", "#4a6b52", "#8a2f2f"];
const ACCENT = ["#f4efe2", "#c8362f", "#8fca9a", "#d9b06a", "#ffffff", "#e0736a", "#2f7a4f"];

export type Palette = { skin: string; hair: string; outfit: string; accent: string; scarf?: string };

export function paletteFor(seed: number): Palette {
  const n = Math.abs(Math.round(seed));
  return {
    skin: SKIN[n % SKIN.length],
    hair: HAIR[(n * 3 + 1) % HAIR.length],
    outfit: OUTFIT[(n * 5 + 2) % OUTFIT.length],
    accent: ACCENT[(n * 7 + 3) % ACCENT.length],
    scarf: ["#c8362f", "#f4efe2", "#2f7a4f", "#a63a33", "#8fca9a", "#e6dcc4"][n % 6],
  };
}

type CharacterProps = {
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
  pose?: CharacterPose;
  gesture?: CharacterGesture;
  phase?: number;
  speed?: number;
  skin?: string;
  hair?: string;
  outfit?: string;
  accent?: string;
  pants?: string;
  backpack?: boolean;
  suit?: boolean;
  headscarf?: boolean;
  longHair?: boolean;
  glasses?: boolean;
  simple?: boolean;
  motion?: boolean;
};

export function Character({
  position = [0, 0, 0],
  rotationY = 0,
  scale = 1,
  pose = "stand",
  gesture = "none",
  phase = 0,
  speed = 1,
  skin = SKIN[1],
  hair = HAIR[0],
  outfit = OUTFIT[0],
  accent = ACCENT[0],
  pants = "#242f2a",
  backpack = false,
  suit = false,
  headscarf = false,
  longHair = false,
  glasses = false,
  simple = false,
  motion = true,
}: CharacterProps) {
  const body = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const armL = useRef<THREE.Group>(null);
  const armR = useRef<THREE.Group>(null);
  const legL = useRef<THREE.Group>(null);
  const legR = useRef<THREE.Group>(null);

  const seated = pose === "sit";
  const hipY = seated ? 0 : 0.46;
  const torsoY = seated ? 0.27 : 0.7;
  const headY = seated ? 0.74 : 1.16;
  const shoulderY = seated ? 0.46 : 0.88;
  const torsoH = seated ? 0.44 : 0.5;
  const torsoW = seated ? 0.4 : 0.42;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime + phase;
    const dt = Math.min(delta, 0.05);
    const k = 1 - Math.pow(0.0015, dt);

    if (body.current) {
      if (motion) {
        const bob =
          pose === "walk"
            ? Math.abs(Math.sin(t * 5 * speed)) * 0.04
            : pose === "sit"
              ? Math.sin(t * 1.1) * 0.005
              : Math.sin(t * 1.5) * 0.014;
        body.current.position.y = bob;
        body.current.rotation.z = pose === "walk" ? Math.sin(t * 5 * speed) * 0.018 : body.current.rotation.z * (1 - k);
      } else {
        body.current.position.y = 0;
        body.current.rotation.z = 0;
      }
    }

    if (head.current) {
      if (motion) {
        head.current.rotation.y = Math.sin(t * 0.62) * 0.13 + Math.sin(t * 0.29 + 1.2) * 0.05;
        head.current.rotation.x = pose === "sit" ? Math.sin(t * 0.5) * 0.02 : Math.sin(t * 1.0) * 0.018;
      } else {
        head.current.rotation.set(0, 0, 0);
      }
    }

    if (!seated && legL.current && legR.current) {
      const swing = pose === "walk" && motion ? Math.sin(t * 5 * speed) * 0.6 : 0;
      legL.current.rotation.x = swing;
      legR.current.rotation.x = -swing;
    }

    if (armL.current && armR.current) {
      let lx = 0;
      let lz = -0.13;
      let rx = 0;
      let rz = 0.13;

      if (pose === "walk") {
        const swing = motion ? Math.sin(t * 5 * speed) * 0.5 : 0;
        lx = -swing;
        rx = swing;
      } else if (pose === "idle" || pose === "stand") {
        lx = Math.sin(t * 1.2) * 0.025;
        rx = -Math.sin(t * 1.2) * 0.025;
      } else if (seated) {
        lx = -0.62;
        rx = -0.62;
        lz = -0.16;
        rz = 0.16;
      }

      if (gesture === "point") {
        rx = -1.35;
        rz = 0.16;
      }

      if (gesture === "vote" && seated) {
        const wave = motion ? Math.sin(t * 0.78 + phase * 1.7) : -1;
        const up = wave > 0.52;
        rz = up ? 2.3 : 0.16;
        rx = up ? 0 : -0.62;
      }

      if (pose === "cheer") {
        lz = -2.3;
        rz = 2.3;
        lx = 0;
        rx = 0;
      }

      if (pose === "raise") {
        rz = 2.35;
        rx = 0;
      }

      armL.current.rotation.x = THREE.MathUtils.lerp(armL.current.rotation.x, lx, k);
      armL.current.rotation.z = THREE.MathUtils.lerp(armL.current.rotation.z, lz, k);
      armR.current.rotation.x = THREE.MathUtils.lerp(armR.current.rotation.x, rx, k);
      armR.current.rotation.z = THREE.MathUtils.lerp(armR.current.rotation.z, rz, k);
    }
  });

  const eyeZ = 0.236;

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      <group ref={body}>
        {seated ? (
          <>
            {[-1, 1].map((side) => (
              <group key={side}>
                <mesh position={[side * 0.11, 0.04, 0.19]} castShadow>
                  <boxGeometry args={[0.12, 0.12, 0.36]} />
                  <meshStandardMaterial color={pants} roughness={0.85} />
                </mesh>
                <mesh position={[side * 0.11, -0.15, 0.37]} castShadow>
                  <boxGeometry args={[0.1, 0.36, 0.1]} />
                  <meshStandardMaterial color={pants} roughness={0.85} />
                </mesh>
                <mesh position={[side * 0.11, -0.33, 0.43]} castShadow>
                  <boxGeometry args={[0.14, 0.08, 0.22]} />
                  <meshStandardMaterial color="#1a1a18" roughness={1} />
                </mesh>
              </group>
            ))}
          </>
        ) : (
          <>
            {[
              { side: -1, ref: legL },
              { side: 1, ref: legR },
            ].map(({ side, ref }) => (
              <group key={side} ref={ref} position={[side * 0.11, hipY, 0]}>
                <mesh position={[0, -0.2, 0]} castShadow>
                  <capsuleGeometry args={[0.085, 0.24, 4, 8]} />
                  <meshStandardMaterial color={pants} roughness={0.85} />
                </mesh>
                <mesh position={[0, -0.39, 0.05]} castShadow>
                  <boxGeometry args={[0.14, 0.08, 0.23]} />
                  <meshStandardMaterial color="#1a1a18" roughness={1} />
                </mesh>
              </group>
            ))}
          </>
        )}

        <group position={[0, torsoY, 0]}>
          <RoundedBox args={[torsoW, torsoH, 0.26]} radius={0.09} smoothness={3} castShadow>
            <meshStandardMaterial color={outfit} roughness={0.78} />
          </RoundedBox>

          {suit && (
            <>
              <mesh position={[0, 0.02, 0.138]}>
                <boxGeometry args={[0.17, torsoH * 0.84, 0.02]} />
                <meshStandardMaterial color="#e9e3cf" roughness={0.8} />
              </mesh>
              <mesh position={[0, 0.06, 0.152]}>
                <boxGeometry args={[0.05, 0.2, 0.02]} />
                <meshStandardMaterial color={accent} roughness={0.55} metalness={0.1} />
              </mesh>
              <mesh position={[-0.1, 0.12, 0.146]} rotation={[0, 0, 0.34]}>
                <boxGeometry args={[0.07, 0.22, 0.02]} />
                <meshStandardMaterial color={outfit} roughness={0.7} />
              </mesh>
              <mesh position={[0.1, 0.12, 0.146]} rotation={[0, 0, -0.34]}>
                <boxGeometry args={[0.07, 0.22, 0.02]} />
                <meshStandardMaterial color={outfit} roughness={0.7} />
              </mesh>
              <mesh position={[-0.14, 0.11, 0.152]}>
                <sphereGeometry args={[0.018, 8, 8]} />
                <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.4} metalness={0.4} />
              </mesh>
            </>
          )}

          {backpack && (
            <RoundedBox args={[0.3, 0.36, 0.15]} radius={0.06} smoothness={2} position={[0, 0.02, -0.19]} castShadow>
              <meshStandardMaterial color={accent} roughness={0.7} />
            </RoundedBox>
          )}
        </group>

        {[
          { side: -1, ref: armL },
          { side: 1, ref: armR },
        ].map(({ side, ref }) => (
          <group key={side} ref={ref} position={[side * 0.245, shoulderY, 0]}>
            <mesh position={[0, -0.15, 0]} castShadow>
              <capsuleGeometry args={[0.068, 0.16, 4, 8]} />
              <meshStandardMaterial color={outfit} roughness={0.8} />
            </mesh>
            {!simple && (
              <mesh position={[0, -0.3, 0]} castShadow>
                <capsuleGeometry args={[0.058, 0.12, 4, 8]} />
                <meshStandardMaterial color={outfit} roughness={0.8} />
              </mesh>
            )}
            <mesh position={[0, simple ? -0.3 : -0.39, 0]} castShadow>
              <sphereGeometry args={[0.062, 10, 8]} />
              <meshStandardMaterial color={skin} roughness={0.7} />
            </mesh>
          </group>
        ))}

        <group ref={head} position={[0, headY, 0]}>
          {headscarf && (
            <>
              <mesh position={[0, -0.01, -0.05]} scale={[1.1, 1.12, 1.1]} castShadow>
                <sphereGeometry args={[0.26, 20, 16]} />
                <meshStandardMaterial color={accent} roughness={0.92} />
              </mesh>
              <RoundedBox args={[0.34, 0.34, 0.16]} radius={0.07} smoothness={2} position={[0, -0.12, -0.13]} castShadow>
                <meshStandardMaterial color={accent} roughness={0.92} />
              </RoundedBox>
            </>
          )}

          <mesh castShadow>
            <sphereGeometry args={[0.26, 24, 18]} />
            <meshStandardMaterial color={skin} roughness={0.72} />
          </mesh>

          {!headscarf && (
            <mesh position={[0, 0.028, -0.012]} scale={[1.05, 1.02, 1.05]} castShadow>
              <sphereGeometry args={[0.26, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
              <meshStandardMaterial color={hair} roughness={0.9} />
            </mesh>
          )}

          {longHair && (
            <RoundedBox args={[0.36, 0.52, 0.17]} radius={0.08} smoothness={2} position={[0, -0.06, -0.14]} castShadow>
              <meshStandardMaterial color={hair} roughness={0.92} />
            </RoundedBox>
          )}

          {[-1, 1].map((side) => (
            <group key={side}>
              <mesh position={[side * 0.092, 0.006, eyeZ]}>
                <sphereGeometry args={[0.059, 14, 12]} />
                <meshStandardMaterial color="#f7f2e7" roughness={0.35} />
              </mesh>
              <mesh position={[side * 0.092, 0.006, eyeZ + 0.045]}>
                <sphereGeometry args={[0.028, 12, 10]} />
                <meshStandardMaterial color="#221a13" roughness={0.35} />
              </mesh>
              {!simple && (
                <mesh position={[side * 0.082, 0.022, eyeZ + 0.066]}>
                  <sphereGeometry args={[0.008, 8, 6]} />
                  <meshStandardMaterial color="#fffdf4" emissive="#fffdf4" emissiveIntensity={0.5} />
                </mesh>
              )}
            </group>
          ))}

          {!simple && (
            <>
              <mesh position={[0, -0.018, 0.252]}>
                <sphereGeometry args={[0.032, 10, 8]} />
                <meshStandardMaterial color={skin} roughness={0.7} />
              </mesh>
              <mesh position={[0, -0.092, 0.244]} rotation={[0, 0, Math.PI]}>
                <torusGeometry args={[0.052, 0.009, 6, 14, Math.PI]} />
                <meshStandardMaterial color="#6e3430" roughness={0.6} />
              </mesh>
              {!headscarf && [-1, 1].map((side) => (
                <mesh key={side} position={[side * 0.258, 0, 0]}>
                  <sphereGeometry args={[0.045, 10, 8]} />
                  <meshStandardMaterial color={skin} roughness={0.72} />
                </mesh>
              ))}
            </>
          )}

          {glasses && (
            <>
              {[-1, 1].map((side) => (
                <mesh key={side} position={[side * 0.092, 0.006, eyeZ + 0.07]}>
                  <torusGeometry args={[0.072, 0.009, 6, 18]} />
                  <meshStandardMaterial color="#1b1b18" roughness={0.4} metalness={0.5} />
                </mesh>
              ))}
              <mesh position={[0, 0.006, eyeZ + 0.07]}>
                <boxGeometry args={[0.07, 0.012, 0.012]} />
                <meshStandardMaterial color="#1b1b18" roughness={0.4} metalness={0.5} />
              </mesh>
            </>
          )}
        </group>
      </group>
    </group>
  );
}

export function Cedar3D({
  position = [0, 0, 0],
  scale = 1,
  motion = true,
  seed = 0,
}: {
  position?: [number, number, number];
  scale?: number;
  motion?: boolean;
  seed?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current && motion) {
      ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.7 + seed) * 0.022;
    }
  });
  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.09, 0.13, 0.68, 6]} />
        <meshStandardMaterial color="#2b1c12" roughness={1} />
      </mesh>
      {[0.5, 0.82, 1.12, 1.4, 1.64].map((y, i) => (
        <mesh key={i} position={[0, y, 0]} scale={[1 - i * 0.15, 1, 1 - i * 0.15]} castShadow>
          <coneGeometry args={[0.74 - i * 0.1, 0.52, 7]} />
          <meshStandardMaterial color={i % 2 === 0 ? "#1f5338" : "#19452f"} roughness={0.92} />
        </mesh>
      ))}
    </group>
  );
}

export function Bench3D({
  position = [0, 0, 0],
  rotationY = 0,
  accent = "#8fb995",
  scale = 1,
}: {
  position?: [number, number, number];
  rotationY?: number;
  accent?: string;
  scale?: number;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      <RoundedBox args={[1.5, 0.1, 0.5]} radius={0.04} position={[0, 0.44, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#6f5a3a" roughness={0.85} />
      </RoundedBox>
      <RoundedBox args={[1.5, 0.42, 0.08]} radius={0.035} position={[0, 0.66, -0.22]} castShadow>
        <meshStandardMaterial color="#6f5a3a" roughness={0.85} />
      </RoundedBox>
      {[-0.6, 0.6].map((x) => (
        <mesh key={x} position={[x, 0.21, 0]} castShadow>
          <boxGeometry args={[0.08, 0.42, 0.42]} />
          <meshStandardMaterial color="#3a3f33" roughness={0.8} metalness={0.25} />
        </mesh>
      ))}
      <mesh position={[0, 0.455, 0.06]}>
        <boxGeometry args={[1.42, 0.012, 0.08]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

export function Shuttle3D({ accent = "#7fe3d0" }: { accent?: string }) {
  return (
    <group>
      <RoundedBox args={[2.2, 0.9, 1.0]} radius={0.18} smoothness={3} position={[0, 0.78, 0]} castShadow>
        <meshStandardMaterial color="#1c3d36" roughness={0.55} metalness={0.15} />
      </RoundedBox>
      <mesh position={[0, 0.96, 0.512]}>
        <boxGeometry args={[1.82, 0.34, 0.02]} />
        <meshStandardMaterial color="#0c2421" emissive={accent} emissiveIntensity={0.45} roughness={0.2} />
      </mesh>
      <mesh position={[0, 1.26, 0]}>
        <boxGeometry args={[1.5, 0.08, 0.72]} />
        <meshStandardMaterial color="#28473e" roughness={0.5} />
      </mesh>
      {[
        [-0.72, -0.34],
        [-0.72, 0.34],
        [0.72, -0.34],
        [0.72, 0.34],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.3, z]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 0.16, 14]} />
          <meshStandardMaterial color="#121a18" roughness={0.85} />
        </mesh>
      ))}
      {[-0.62, 0.62].map((x) => (
        <mesh key={x} position={[x, 0.72, 0.512]}>
          <sphereGeometry args={[0.1, 10, 8]} />
          <meshStandardMaterial color="#fff1c6" emissive="#ffe5a8" emissiveIntensity={1.2} />
        </mesh>
      ))}
    </group>
  );
}

export function Lamp3D({
  position = [0, 0, 0],
  accent = "#f3d99a",
  light = false,
}: {
  position?: [number, number, number];
  accent?: string;
  light?: boolean;
}) {
  return (
    <group position={position}>
      <mesh position={[0, 1.5, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.06, 3, 8]} />
        <meshStandardMaterial color="#2c3a33" roughness={0.6} metalness={0.4} />
      </mesh>
      <mesh position={[0, 3.02, 0]}>
        <sphereGeometry args={[0.16, 12, 10]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.4} roughness={0.3} />
      </mesh>
      <mesh position={[0, 3.14, 0]}>
        <cylinderGeometry args={[0.2, 0.11, 0.12, 10]} />
        <meshStandardMaterial color="#2c3a33" roughness={0.5} metalness={0.5} />
      </mesh>
      {light && <pointLight position={[0, 2.9, 0]} intensity={6} distance={9} color={accent} />}
    </group>
  );
}

export function Gear3D({
  position = [0, 0, 0],
  color = "#e3c078",
  scale = 1,
  motion = true,
}: {
  position?: [number, number, number];
  color?: string;
  scale?: number;
  motion?: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (ref.current && motion) ref.current.rotation.z += delta * 0.5;
  });
  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh>
        <torusGeometry args={[0.28, 0.08, 8, 20]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} metalness={0.6} roughness={0.35} />
      </mesh>
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.36, Math.sin(a) * 0.36, 0]} rotation={[0, 0, a]}>
            <boxGeometry args={[0.13, 0.1, 0.1]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.25} metalness={0.6} roughness={0.35} />
          </mesh>
        );
      })}
      <mesh>
        <cylinderGeometry args={[0.1, 0.1, 0.12, 12]} />
        <meshStandardMaterial color="#17332c" roughness={0.5} metalness={0.4} />
      </mesh>
    </group>
  );
}

export function Flag3D({ position = [0, 0, 0], rotationY = 0 }: { position?: [number, number, number]; rotationY?: number }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 2.2, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.055, 4.4, 8]} />
        <meshStandardMaterial color="#b8a06a" metalness={0.5} roughness={0.45} />
      </mesh>
      <mesh position={[0.72, 3.72, 0]} castShadow>
        <boxGeometry args={[1.44, 0.92, 0.035]} />
        <meshStandardMaterial color="#e8e2cf" roughness={0.85} />
      </mesh>
      {[1, -1].map((side) => (
        <group key={side} position={[0, 0, side * 0.026]}>
          {[4.08, 3.36].map((y) => (
            <mesh key={y} position={[0.72, y, 0]}>
              <boxGeometry args={[1.44, 0.19, 0.018]} />
              <meshStandardMaterial color="#c8362f" roughness={0.8} />
            </mesh>
          ))}
          <group position={[0.72, 3.72, side * 0.012]} scale={[0.7, 0.7, 0.18]}>
            <mesh position={[0, -0.16, 0]}>
              <cylinderGeometry args={[0.05, 0.07, 0.3, 6]} />
              <meshStandardMaterial color="#5a4326" />
            </mesh>
            {[0.02, 0.16, 0.28].map((y, i) => (
              <mesh key={i} position={[0, y, 0]} scale={[1 - i * 0.2, 1, 1 - i * 0.2]}>
                <coneGeometry args={[0.2 - i * 0.04, 0.2, 6]} />
                <meshStandardMaterial color="#2f7a4f" roughness={0.8} />
              </mesh>
            ))}
          </group>
        </group>
      ))}
    </group>
  );
}

export function CedarEmblem3D({
  position = [0, 0, 0],
  scale = 1,
  color = "#cfe6b8",
}: {
  position?: [number, number, number];
  scale?: number;
  color?: string;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh>
        <torusGeometry args={[1.18, 0.06, 8, 40]} />
        <meshStandardMaterial color="#d9c488" emissive="#d9c488" emissiveIntensity={0.45} metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, -0.62, 0]}>
        <cylinderGeometry args={[0.07, 0.1, 0.5, 6]} />
        <meshStandardMaterial color="#b99a5e" emissive="#7a5c2c" emissiveIntensity={0.2} />
      </mesh>
      {[-0.32, -0.08, 0.18, 0.42].map((y, i) => (
        <mesh key={i} position={[0, y, 0]} scale={[1 - i * 0.17, 1, 0.35]}>
          <coneGeometry args={[0.5 - i * 0.07, 0.4, 7]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}
