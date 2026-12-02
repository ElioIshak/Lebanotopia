import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { Bench3D, CedarEmblem3D, Character, Flag3D, paletteFor } from "./characters";
import { DistantCity } from "./DistantCity";
import { PALETTE } from "./theme";

const ARTICLE_COUNT = 10;
const TABLET_RADIUS = 6.4;
const COLUMN_RADIUS = 12.6;

type TabletPos = { x: number; z: number; yaw: number; index: number };

function ConstitutionCamera({ focus, motion }: { focus: number; motion: boolean }) {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 1.6, 0));
  const desiredPos = useRef(new THREE.Vector3(0, 5, 10.4));
  const desiredTarget = useRef(new THREE.Vector3(0, 1.6, 6.4));

  useFrame((state, delta) => {
    const idx = Math.max(0, Math.min(ARTICLE_COUNT - 1, Math.round(focus)));
    const a = -Math.PI / 2 + (idx / ARTICLE_COUNT) * Math.PI * 2;
    const camA = a + Math.PI / 16;
    const drift = motion ? Math.sin(state.clock.elapsedTime * 0.12) * 0.5 : 0;
    const bob = motion ? Math.sin(state.clock.elapsedTime * 0.42) * 0.14 : 0;
    const tx = Math.cos(a) * TABLET_RADIUS;
    const tz = Math.sin(a) * TABLET_RADIUS;

    desiredPos.current.set(
      Math.cos(camA) * 14.8 + drift + pointer.x * 1.0,
      5.4 + bob + pointer.y * 0.45,
      Math.sin(camA) * 14.8,
    );
    desiredTarget.current.set(tx * 0.6, 1.9, tz * 0.6);

    const k = 1 - Math.pow(0.0015, Math.min(delta, 0.05));
    camera.position.lerp(desiredPos.current, k);
    target.current.lerp(desiredTarget.current, k);
    camera.lookAt(target.current);
  });

  return null;
}

function Tablet({ tablet, active }: { tablet: TabletPos; active: boolean }) {
  const lines = useMemo(
    () =>
      Array.from({ length: 6 }).map((_, i) => ({
        y: 1.86 - i * 0.2,
        width: 0.36 + ((tablet.index * 7 + i * 13) % 5) * 0.11,
      })),
    [tablet.index],
  );

  return (
    <group position={[tablet.x, 0, tablet.z]} rotation={[0, tablet.yaw, 0]}>
      <RoundedBox args={[1.7, 0.34, 0.9]} radius={0.07} smoothness={2} position={[0, 0.17, 0]} receiveShadow castShadow>
        <meshStandardMaterial color={PALETTE.stone} roughness={0.88} />
      </RoundedBox>
      <RoundedBox
        args={[1.22, 1.86, 0.22]}
        radius={0.06}
        smoothness={2}
        position={[0, 1.28, 0]}
        rotation={[-0.06, 0, 0]}
        castShadow
      >
        <meshStandardMaterial
          color={active ? PALETTE.cream : PALETTE.stone}
          emissive={active ? PALETTE.greenSoft : PALETTE.greenDeep}
          emissiveIntensity={active ? 0.35 : 0.05}
          roughness={active ? 0.55 : 0.9}
        />
      </RoundedBox>

      {lines.map((line, i) => (
        <mesh key={i} position={[-0.5 + line.width / 2 + 0.03, line.y, 0.122]} rotation={[-0.06, 0, 0]}>
          <boxGeometry args={[line.width, 0.028, 0.015]} />
          <meshStandardMaterial
            color={active ? PALETTE.white : PALETTE.greenPale}
            emissive={active ? PALETTE.white : PALETTE.greenSoft}
            emissiveIntensity={active ? 1.3 : 0.22}
            roughness={0.4}
          />
        </mesh>
      ))}

      <mesh position={[0, 0.92, 0.123]} rotation={[-0.06, 0, 0]}>
        <boxGeometry args={[0.72, 0.06, 0.015]} />
        <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={active ? 0.8 : 0.25} />
      </mesh>

      {active && (
        <group position={[0.5, 1.28, 0.16]} rotation={[-0.06, 0, 0]}>
          <mesh position={[0, 0.15, 0]} castShadow>
            <boxGeometry args={[0.16, 1.35, 0.035]} />
            <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.redDeep} emissiveIntensity={0.4} roughness={0.75} />
          </mesh>
          <mesh position={[0.02, 0.62, 0.03]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.17, 0.17, 0.06, 20]} />
            <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.55} roughness={0.5} />
          </mesh>
          <mesh position={[0.02, 0.62, 0.065]}>
            <torusGeometry args={[0.11, 0.014, 6, 20]} />
            <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.6} />
          </mesh>
        </group>
      )}
    </group>
  );
}

function Column({ a }: { a: number }) {
  const x = Math.cos(a) * COLUMN_RADIUS;
  const z = Math.sin(a) * COLUMN_RADIUS;
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.27, 0]} receiveShadow castShadow>
        <boxGeometry args={[1.06, 0.54, 1.06]} />
        <meshStandardMaterial color={PALETTE.stone} roughness={0.86} />
      </mesh>
      <mesh position={[0, 3.05, 0]} castShadow>
        <cylinderGeometry args={[0.37, 0.46, 5.0, 16]} />
        <meshStandardMaterial color={PALETTE.cream} roughness={0.8} />
      </mesh>
      <mesh position={[0, 5.68, 0]} castShadow>
        <boxGeometry args={[0.98, 0.42, 0.98]} />
        <meshStandardMaterial color={PALETTE.stone} roughness={0.76} />
      </mesh>
      <mesh position={[0, 5.96, 0]}>
        <boxGeometry args={[1.14, 0.2, 1.14]} />
        <meshStandardMaterial color={PALETTE.gold} metalness={0.45} roughness={0.5} emissive={PALETTE.gold} emissiveIntensity={0.08} />
      </mesh>
    </group>
  );
}

function Rotunda() {
  const columns = useMemo(() => Array.from({ length: 16 }).map((_, i) => (i / 16) * Math.PI * 2), []);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[30, 72]} />
        <meshStandardMaterial color="#7eae70" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <circleGeometry args={[13.6, 72]} />
        <meshStandardMaterial color="#b7c78c" roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <circleGeometry args={[8.4, 64]} />
        <meshStandardMaterial color="#d2c69e" roughness={0.9} />
      </mesh>
      {[8.4, 10.6, 13.5].map((r) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
          <ringGeometry args={[r, r + 0.08, 80]} />
          <meshStandardMaterial
            color={PALETTE.gold}
            emissive={PALETTE.gold}
            emissiveIntensity={0.22}
            metalness={0.4}
            roughness={0.55}
          />
        </mesh>
      ))}

      {columns.map((a) => (
        <Column key={a} a={a} />
      ))}

      <mesh position={[0, 6.08, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[COLUMN_RADIUS, 0.3, 10, 80]} />
        <meshStandardMaterial color={PALETTE.stone} roughness={0.8} />
      </mesh>
      <mesh position={[0, 6.44, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[COLUMN_RADIUS, 0.06, 8, 80]} />
        <meshStandardMaterial color={PALETTE.gold} metalness={0.5} roughness={0.4} emissive={PALETTE.gold} emissiveIntensity={0.2} />
      </mesh>

      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * COLUMN_RADIUS, 6.08, Math.sin(a) * COLUMN_RADIUS]}
            rotation={[0, -a, 0]}
          >
            <boxGeometry args={[0.5, 0.32, 1.35]} />
            <meshStandardMaterial color={PALETTE.cream} roughness={0.82} />
          </mesh>
        );
      })}
    </group>
  );
}

function Obelisk({ motion }: { motion: boolean }) {
  const spin = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (spin.current && motion) spin.current.rotation.y += delta * 0.16;
  });

  return (
    <group position={[0, 0, 0]}>
      <mesh position={[0, 0.32, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.32, 1.56, 0.64, 8]} />
        <meshStandardMaterial color={PALETTE.stone} roughness={0.86} />
      </mesh>
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[1.02, 1.14, 0.16, 8]} />
        <meshStandardMaterial color={PALETTE.cream} roughness={0.7} />
      </mesh>
      <CedarEmblem3D position={[0, 1.62, 1.02]} scale={0.74} color={PALETTE.greenSoft} />

      <group ref={spin} position={[0, 2.75, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.32, 0.56, 3.5, 4]} />
          <meshStandardMaterial color={PALETTE.cream} roughness={0.68} metalness={0.06} />
        </mesh>
        <mesh position={[0, 2.03, 0]} castShadow>
          <coneGeometry args={[0.46, 0.58, 4]} />
          <meshStandardMaterial
            color={PALETTE.gold}
            emissive={PALETTE.gold}
            emissiveIntensity={0.28}
            metalness={0.55}
            roughness={0.4}
          />
        </mesh>
        {[0, 1, 2, 3].map((side) => {
          const a = (side / 4) * Math.PI * 2 + Math.PI / 4;
          return (
            <mesh key={side} position={[Math.cos(a) * 0.4, 0.1, Math.sin(a) * 0.4]} rotation={[0, -a, 0]}>
              <boxGeometry args={[0.085, 2.6, 0.05]} />
              <meshStandardMaterial
                color={PALETTE.greenSoft}
                emissive={PALETTE.greenSoft}
                emissiveIntensity={1.05}
              />
            </mesh>
          );
        })}
      </group>

      <mesh position={[0, 1.32, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.95, 0.032, 6, 56]} />
        <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.7} transparent opacity={0.8} />
      </mesh>
      <mesh position={[0, 4.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.42, 0.024, 6, 48]} />
        <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.6} transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

function Scales({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.12, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[0.62, 0.72, 0.24, 20]} />
        <meshStandardMaterial color={PALETTE.stone} roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.05, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.09, 1.7, 8]} />
        <meshStandardMaterial color={PALETTE.gold} metalness={0.65} roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.88, 0]} rotation={[0, 0, 0]} castShadow>
        <boxGeometry args={[2.0, 0.06, 0.08]} />
        <meshStandardMaterial color={PALETTE.gold} metalness={0.7} roughness={0.38} emissive={PALETTE.gold} emissiveIntensity={0.18} />
      </mesh>
      <mesh position={[0, 2.02, 0]}>
        <sphereGeometry args={[0.09, 12, 10]} />
        <meshStandardMaterial color={PALETTE.white} emissive={PALETTE.white} emissiveIntensity={0.9} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.9, 0, 0]}>
          <mesh position={[0, 1.55, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.66, 5]} />
            <meshStandardMaterial color={PALETTE.stone} metalness={0.5} />
          </mesh>
          <mesh position={[0, 1.2, 0]} castShadow>
            <cylinderGeometry args={[0.36, 0.26, 0.05, 18]} />
            <meshStandardMaterial color={side > 0 ? PALETTE.white : PALETTE.greenSoft} emissive={side > 0 ? PALETTE.white : PALETTE.greenSoft} emissiveIntensity={0.35} metalness={0.4} roughness={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function ConstitutionWorld({ focus, motion }: { focus: number; motion: boolean }) {
  const active = Math.max(0, Math.min(ARTICLE_COUNT - 1, Math.round(focus)));

  const tablets = useMemo<TabletPos[]>(
    () =>
      Array.from({ length: ARTICLE_COUNT }).map((_, i) => {
        const a = -Math.PI / 2 + (i / ARTICLE_COUNT) * Math.PI * 2;
        const x = Math.cos(a) * TABLET_RADIUS;
        const z = Math.sin(a) * TABLET_RADIUS;
        return { x, z, yaw: Math.atan2(x, z), index: i };
      }),
    [],
  );

  const chosen = tablets[active] ?? tablets[0];

  const archivists = useMemo(
    () => [
      { p: paletteFor(3), position: [-1.9, 0, 2.2] as [number, number, number], yaw: 2.3, pose: "idle" as const, glasses: true },
      { p: paletteFor(8), position: [2.1, 0, 2.8] as [number, number, number], yaw: -2.2, pose: "stand" as const, glasses: false },
      { p: paletteFor(14), position: [0.4, 0, -3.1] as [number, number, number], yaw: 0.4, pose: "idle" as const, glasses: true },
    ],
    [],
  );

  return (
    <>
      <color attach="background" args={["#a8d1e9"]} />
      <fog attach="fog" args={["#d8e8eb", 36, 84]} />
      <ConstitutionCamera focus={focus} motion={motion} />

      <hemisphereLight args={["#f3fbff", "#849a70", 1.02]} />
      <ambientLight intensity={0.64} color="#fff2df" />
      <directionalLight
        position={[9, 17, 8]}
        intensity={2.8}
        color="#ffe4b9"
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
      <pointLight position={[0, 6.5, 0]} intensity={8} distance={28} color="#ffe1a8" />
      <pointLight
        position={[chosen.x * 1.22, 1.9, chosen.z * 1.22]}
        intensity={9}
        distance={10}
        color={PALETTE.greenSoft}
      />
      <pointLight position={[0, 2.4, 3.2]} intensity={5} distance={10} color={PALETTE.redSoft} />

      <DistantCity
        motion={motion}
        position={[0, 0, 31]}
        rotationY={Math.PI}
        width={86}
        trees={true}
        traffic="plane"
        eco={true}
      />

      <Rotunda />
      <Obelisk motion={motion} />

      {tablets.map((tablet) => (
        <Tablet key={tablet.index} tablet={tablet} active={tablet.index === active} />
      ))}

      <Scales position={[3.4, 0, -3.0]} />

      <mesh position={[0, 6.0, 0]}>
        <coneGeometry args={[2.8, 10.5, 28, 1, true]} />
        <meshBasicMaterial
          color={PALETTE.gold}
          transparent
          opacity={0.032}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[-2.6, 6.2, 1.4]} rotation={[0, 0, 0.12]}>
        <coneGeometry args={[1.4, 11, 22, 1, true]} />
        <meshBasicMaterial
          color={PALETTE.white}
          transparent
          opacity={0.022}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      <Flag3D position={[-9.3, 0, 5.6]} rotationY={0.5} />
      <Flag3D position={[9.3, 0, 5.6]} rotationY={-0.5} />
      <CedarEmblem3D position={[0, 7.05, -11.95]} scale={1.35} color={PALETTE.greenPale} />

      <group position={[3.9, 0, -1.3]} rotation={[0, -1.15, 0]}>
        <Bench3D position={[0, 0, 0]} rotationY={0} accent={PALETTE.greenSoft} />
        <Character
          position={[0, 0.4, 0.05]}
          pose="sit"
          phase={2.4}
          skin={paletteFor(19).skin}
          hair={paletteFor(19).hair}
          outfit={paletteFor(19).outfit}
          accent={paletteFor(19).accent}
          pants={paletteFor(19).hair}
          glasses
          motion={motion}
        />
      </group>

      {archivists.map((person, i) => (
        <Character
          key={i}
          position={person.position}
          rotationY={person.yaw}
          pose={person.pose}
          phase={i * 1.4 + 0.5}
          skin={person.p.skin}
          hair={person.p.hair}
          outfit={person.p.outfit}
          accent={person.p.accent}
          pants={person.p.hair}
          glasses={person.glasses}
          longHair={i === 1}
          headscarf={i === 2}
          suit={i === 1}
          motion={motion}
        />
      ))}

      {motion && (
        <Sparkles
          count={80}
          scale={[26, 10, 26]}
          size={1.5}
          speed={0.2}
          color={PALETTE.white}
          opacity={0.42}
          position={[0, 3.4, 0]}
        />
      )}
    </>
  );
}
