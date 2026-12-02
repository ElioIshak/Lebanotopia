import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import {
  Cedar3D,
  CedarEmblem3D,
  Character,
  paletteFor,
} from "./characters";
import { PALETTE } from "./theme";
import { DistantCity } from "./DistantCity";

type RegionKind = "north" | "mountain" | "beirut" | "bekaa" | "south";

const MAP_SCALE = 10.2;
const MAP_ORIGIN_LONGITUDE = 35.85;
const MAP_ORIGIN_LATITUDE = 33.87;
const MAP_LONGITUDE_FACTOR = Math.cos((33.9 * Math.PI) / 180);

function mapPosition(longitude: number, latitude: number) {
  return {
    x: (longitude - MAP_ORIGIN_LONGITUDE) * MAP_SCALE * MAP_LONGITUDE_FACTOR,
    z: -(latitude - MAP_ORIGIN_LATITUDE) * MAP_SCALE,
  };
}

type Region = {
  name: string;
  kind: RegionKind;
  x: number;
  z: number;
  pos: [number, number, number];
  look: [number, number, number];
};

function makeRegion(
  name: string,
  kind: RegionKind,
  longitude: number,
  latitude: number,
): Region {
  const { x, z } = mapPosition(longitude, latitude);
  return {
    name,
    kind,
    x,
    z,
    pos: [x * 0.12, 34, z + 17],
    look: [x * 0.55, 1, z * 0.45],
  };
}

const REGIONS: Region[] = [
  makeRegion("North", "north", 35.85, 34.42),
  makeRegion("Mount Lebanon", "mountain", 35.78, 34.02),
  makeRegion("Beirut", "beirut", 35.53, 33.89),
  makeRegion("Bekaa", "bekaa", 36.02, 33.85),
  makeRegion("South", "south", 35.48, 33.38),
];

// Lebanon's ADM0 outline, simplified from Natural Earth 1:10m admin-0 countries.
// Natural Earth is public domain; source data: https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_10m_admin_0_countries.geojson
const LEBANON_BOUNDARY: [number, number][] = [
  [35.10524, 33.08902],
  [35.1058, 33.11245],
  [35.14763, 33.14033],
  [35.16782, 33.17015],
  [35.16179, 33.17695],
  [35.17465, 33.17015],
  [35.20476, 33.2248],
  [35.20916, 33.25462],
  [35.18832, 33.28001],
  [35.22478, 33.312],
  [35.2505, 33.40973],
  [35.27508, 33.44497],
  [35.27101, 33.45751],
  [35.34913, 33.51386],
  [35.40064, 33.64313],
  [35.39438, 33.64997],
  [35.40992, 33.66128],
  [35.42164, 33.70234],
  [35.43849, 33.71137],
  [35.48129, 33.82368],
  [35.48325, 33.87246],
  [35.47047, 33.90209],
  [35.48658, 33.91299],
  [35.51734, 33.90253],
  [35.57203, 33.90998],
  [35.61354, 33.99315],
  [35.64088, 33.99942],
  [35.62696, 34.04426],
  [35.64772, 34.11913],
  [35.63038, 34.15282],
  [35.62721, 34.20112],
  [35.64772, 34.22215],
  [35.66521, 34.31135],
  [35.68873, 34.32832],
  [35.70582, 34.3166],
  [35.75074, 34.3898],
  [35.80616, 34.41498],
  [35.82358, 34.43452],
  [35.80543, 34.46491],
  [35.82399, 34.46084],
  [35.90333, 34.47797],
  [35.98316, 34.53864],
  [35.98959, 34.59968],
  [35.9699, 34.64985],
  [36.03793, 34.62843],
  [36.15586, 34.62693],
  [36.17829, 34.6353],
  [36.20123, 34.62445],
  [36.26159, 34.62724],
  [36.28071, 34.63913],
  [36.28815, 34.67556],
  [36.30893, 34.68755],
  [36.36753, 34.6292],
  [36.39119, 34.62249],
  [36.44018, 34.62936],
  [36.43626, 34.59784],
  [36.4037, 34.60383],
  [36.38892, 34.59624],
  [36.38355, 34.55381],
  [36.31988, 34.51412],
  [36.33538, 34.49348],
  [36.39233, 34.50014],
  [36.43347, 34.49433],
  [36.4498, 34.46454],
  [36.52514, 34.42294],
  [36.51863, 34.35364],
  [36.55584, 34.31108],
  [36.58198, 34.2999],
  [36.56276, 34.26295],
  [36.57403, 34.22975],
  [36.6041, 34.1991],
  [36.48845, 34.08864],
  [36.47522, 34.0535],
  [36.44514, 34.04614],
  [36.41217, 34.05363],
  [36.39109, 34.04472],
  [36.28856, 33.94651],
  [36.26717, 33.91039],
  [36.27534, 33.89721],
  [36.3111, 33.87199],
  [36.36763, 33.85755],
  [36.36959, 33.83701],
  [36.3575, 33.82378],
  [36.33828, 33.82119],
  [36.23182, 33.85253],
  [36.18656, 33.83021],
  [36.16568, 33.8298],
  [36.13829, 33.85062],
  [36.05044, 33.81644],
  [35.94843, 33.70921],
  [35.94719, 33.67309],
  [35.92538, 33.66167],
  [35.92156, 33.6403],
  [36.02967, 33.59764],
  [36.03525, 33.5678],
  [35.99928, 33.54126],
  [35.93324, 33.52782],
  [35.92187, 33.51457],
  [35.93541, 33.49426],
  [35.91949, 33.46235],
  [35.8211, 33.40672],
  [35.76942, 33.34264],
  [35.69852, 33.32267],
  [35.65214, 33.27666],
  [35.62006, 33.26954],
  [35.60385, 33.24009],
  [35.56117, 33.28213],
  [35.54949, 33.28102],
  [35.52003, 33.22219],
  [35.51228, 33.14741],
  [35.48014, 33.08739],
  [35.34516, 33.05558],
  [35.33193, 33.05716],
  [35.28366, 33.10119],
  [35.23447, 33.09093],
  [35.20718, 33.0948],
  [35.18527, 33.08398],
  [35.10524, 33.08902],
];

function OliveTree({
  position,
  scale = 1,
  citrus = false,
}: {
  position: [number, number, number];
  scale?: number;
  citrus?: boolean;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.22, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.065, 0.44, 6]} />
        <meshStandardMaterial color="#4b3a24" roughness={0.95} />
      </mesh>
      {[
        [0, 0.58, 0, 0.27],
        [-0.16, 0.5, 0.08, 0.19],
        [0.17, 0.52, -0.06, 0.2],
      ].map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <sphereGeometry args={[r, 10, 8]} />
          <meshStandardMaterial color={citrus ? (i === 0 ? "#d9a33f" : "#5f8a4b") : i % 2 ? "#5c7f50" : "#4f7447"} roughness={0.9} />
        </mesh>
      ))}
      {citrus &&
        [[-0.12, 0.55, 0.16], [0.1, 0.48, -0.18]].map(([x, y, z], i) => (
          <mesh key={`o${i}`} position={[x, y, z]}>
            <sphereGeometry args={[0.045, 8, 6]} />
            <meshStandardMaterial color="#e0a23c" emissive="#a86d1e" emissiveIntensity={0.25} roughness={0.6} />
          </mesh>
        ))}
    </group>
  );
}

function Vignette({ kind }: { kind: RegionKind }) {
  if (kind === "north") {
    return (
      <group>
        <OliveTree position={[-0.95, 0, 0.25]} scale={1.05} />
        <OliveTree position={[0.95, 0, -0.15]} scale={0.95} />
        <OliveTree position={[0.55, 0, 0.85]} scale={0.8} />
        <RoundedBox args={[0.62, 0.34, 0.46]} radius={0.04} smoothness={2} position={[0.3, 0.19, 0.75]} castShadow>
          <meshStandardMaterial color={PALETTE.cream} roughness={0.85} />
        </RoundedBox>
        <mesh position={[0.3, 0.4, 0.75]} rotation={[0, 0, 0.1]} castShadow>
          <boxGeometry args={[0.72, 0.08, 0.55]} />
          <meshStandardMaterial color={PALETTE.redDeep} roughness={0.85} />
        </mesh>
        <mesh position={[-0.1, 0.05, -0.72]} rotation={[-Math.PI / 2, 0, 0.4]}>
          <ringGeometry args={[0.3, 0.36, 20, 1, 0, Math.PI]} />
          <meshBasicMaterial color={PALETTE.white} transparent opacity={0.55} side={THREE.DoubleSide} />
        </mesh>
      </group>
    );
  }
  if (kind === "mountain") {
    return (
      <group>
        <Cedar3D position={[-0.85, 0, 0.35]} scale={0.52} motion={false} seed={1} />
        <Cedar3D position={[0.15, 0, -0.55]} scale={0.62} motion={false} seed={2} />
        <Cedar3D position={[0.95, 0, 0.3]} scale={0.48} motion={false} seed={3} />
        <Cedar3D position={[0.4, 0, 0.8]} scale={0.4} motion={false} seed={4} />
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.95, 1.02, 24]} />
          <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.2} side={THREE.DoubleSide} />
        </mesh>
      </group>
    );
  }
  if (kind === "beirut") {
    return (
      <group>
        {[
          { x: -0.05, z: 0.25, w: 0.3, h: 1.15 },
          { x: 0.35, z: -0.25, w: 0.26, h: 0.82 },
          { x: 0.85, z: 0.12, w: 0.32, h: 1.3 },
          { x: 1.25, z: -0.4, w: 0.24, h: 0.92 },
        ].map((t, i) => (
          <group key={i} position={[t.x, 0, t.z]}>
            <mesh position={[0, t.h / 2, 0]} castShadow>
              <boxGeometry args={[t.w, t.h, t.w]} />
              <meshStandardMaterial color={i % 2 ? "#b9c6c0" : "#d6d2be"} roughness={0.5} metalness={0.25} />
            </mesh>
            {[0.3, 0.62, 0.9].map((frac, k) =>
              frac < t.h ? (
                <mesh key={k} position={[0, t.h * frac, t.w / 2 + 0.01]}>
                  <boxGeometry args={[t.w * 0.66, 0.06, 0.02]} />
                  <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.85} />
                </mesh>
              ) : null,
            )}
            <mesh position={[0, t.h + 0.1, 0]}>
              <sphereGeometry args={[0.035, 8, 6]} />
              <meshStandardMaterial color={PALETTE.red} emissive={PALETTE.red} emissiveIntensity={0.9} />
            </mesh>
          </group>
        ))}
        <mesh position={[0.1, 0.36, 0.55]} castShadow>
          <sphereGeometry args={[0.28, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={PALETTE.gold} roughness={0.6} metalness={0.3} side={THREE.DoubleSide} />
        </mesh>
      </group>
    );
  }
  if (kind === "bekaa") {
    return (
      <group>
        {Array.from({ length: 5 }).map((_, i) => (
          <mesh key={i} position={[-0.7 + i * 0.36, 0.03, 0.1]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.14, 1.45]} />
            <meshStandardMaterial color={i % 2 ? "#7d9a52" : "#5c7a3f"} roughness={1} />
          </mesh>
        ))}
        <RoundedBox args={[0.85, 0.28, 0.5]} radius={0.05} smoothness={2} position={[0.15, 0.16, 0.78]} castShadow>
          <meshStandardMaterial color="#b9c6a2" roughness={0.55} metalness={0.15} transparent opacity={0.86} />
        </RoundedBox>
        <mesh position={[0.15, 0.31, 0.78]}>
          <boxGeometry args={[0.82, 0.03, 0.48]} />
          <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.5} transparent opacity={0.7} />
        </mesh>
        {[-0.7, 0.75].map((x, i) => (
          <mesh key={`s${i}`} position={[x, 0.15, -0.55]}>
            <cylinderGeometry args={[0.16, 0.19, 0.3, 12]} />
            <meshStandardMaterial color={PALETTE.cream} roughness={0.8} />
          </mesh>
        ))}
      </group>
    );
  }
  return (
    <group>
      <OliveTree position={[-0.9, 0, 0.35]} scale={0.95} />
      <OliveTree position={[0.9, 0, 0.2]} scale={0.9} citrus />
      <OliveTree position={[0.25, 0, 0.85]} scale={0.75} citrus />
      <mesh position={[0, 0.03, -0.65]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.3, 0.16]} />
        <meshStandardMaterial color={PALETTE.cream} emissive={PALETTE.gold} emissiveIntensity={0.12} roughness={0.9} />
      </mesh>
      <mesh position={[-0.5, 0.16, -0.62]} rotation={[0, 0.25, 0]} castShadow>
        <boxGeometry args={[0.34, 0.16, 0.18]} />
        <meshStandardMaterial color={PALETTE.white} roughness={0.8} />
      </mesh>
    </group>
  );
}

function RegionMarker({
  region,
  active,
  motion,
}: {
  region: (typeof REGIONS)[number];
  active: boolean;
  motion: boolean;
}) {
  const glow = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!glow.current || !motion) return;
    const s = 1 + Math.sin(state.clock.elapsedTime * 2.1 + region.z) * 0.08;
    glow.current.scale.setScalar(s);
  });
  const accent = active ? PALETTE.red : PALETTE.greenSoft;
  return (
    <group>
      <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.52, 0.62, 32]} />
        <meshBasicMaterial color={accent} transparent opacity={active ? 0.95 : 0.4} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={glow} position={[0, 0.9, 0]}>
        <sphereGeometry args={[0.17, 14, 12]} />
        <meshStandardMaterial
          color={active ? PALETTE.white : PALETTE.greenPale}
          emissive={accent}
          emissiveIntensity={active ? 1.6 : 0.7}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.018, 0.03, 0.86, 6]} />
        <meshStandardMaterial color={PALETTE.gold} metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.02, 0.32, 1.1, 16, 1, true]} />
        <meshBasicMaterial color={accent} transparent opacity={active ? 0.12 : 0.05} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      {active && (
        <>
          <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.7, 0.78, 36]} />
            <meshBasicMaterial color={PALETTE.white} transparent opacity={0.7} side={THREE.DoubleSide} />
          </mesh>
          <pointLight position={[0, 1.1, 0]} intensity={7} distance={7} color={PALETTE.redSoft} />
        </>
      )}
    </group>
  );
}

function CompassRing({ motion }: { motion: boolean }) {
  const ring = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ring.current && motion) ring.current.rotation.y += delta * 0.06;
  });
  return (
    <group ref={ring} position={[0, 0.42, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[9.7, 0.05, 8, 96]} />
        <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.35} metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[9.05, 0.02, 6, 96]} />
        <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.5} />
      </mesh>
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        const long = i % 4 === 0;
        return (
          <mesh key={i} position={[Math.cos(a) * 9.35, 0.02, Math.sin(a) * 9.35]} rotation={[0, -a, 0]}>
            <boxGeometry args={[long ? 0.5 : 0.26, 0.03, 0.05]} />
            <meshStandardMaterial color={long ? PALETTE.red : PALETTE.cream} emissive={long ? PALETTE.red : PALETTE.cream} emissiveIntensity={0.3} />
          </mesh>
        );
      })}
    </group>
  );
}

function ExploreCamera({ focus, motion }: { focus: number; motion: boolean }) {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 0.9, 0));
  const desiredPos = useRef(new THREE.Vector3(0, 14.5, 16.5));
  const desiredTarget = useRef(new THREE.Vector3(0, 0.9, 0));

  useFrame((state, delta) => {
    const idx = Math.max(0, Math.min(4, Math.round(focus)));
    const region = REGIONS[idx];
    const drift = motion ? Math.sin(state.clock.elapsedTime * 0.1) * 0.45 : 0;
    const bob = motion ? Math.sin(state.clock.elapsedTime * 0.38) * 0.1 : 0;
    desiredPos.current.set(region.pos[0] + drift + pointer.x * 0.9, region.pos[1] + bob + pointer.y * 0.4, region.pos[2]);
    desiredTarget.current.set(region.look[0], region.look[1], region.look[2]);
    const k = 1 - Math.pow(0.0015, Math.min(delta, 0.05));
    camera.position.lerp(desiredPos.current, k);
    target.current.lerp(desiredTarget.current, k);
    camera.lookAt(target.current);
  });
  return null;
}

export default function ExploreWorld({ focus, motion }: { focus: number; motion: boolean }) {
  const activeIndex = Math.max(0, Math.min(4, Math.round(focus)));

  const landGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    LEBANON_BOUNDARY.forEach(([longitude, latitude], i) => {
      const { x, z } = mapPosition(longitude, latitude);
      if (i === 0) shape.moveTo(x, -z);
      else shape.lineTo(x, -z);
    });
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.55,
      bevelEnabled: true,
      bevelThickness: 0.07,
      bevelSize: 0.09,
      bevelSegments: 2,
    });
  }, []);

  const boundaryLineGeometry = useMemo(() => {
    const points = LEBANON_BOUNDARY.slice(0, -1).map(([longitude, latitude]) => {
      const { x, z } = mapPosition(longitude, latitude);
      return new THREE.Vector3(x, 0, z);
    });
    return new THREE.BufferGeometry().setFromPoints(points);
  }, []);

  const ridge = useMemo(
    () =>
      Array.from({ length: 9 }).map((_, i) => {
        const z = -5.4 + i * 1.34;
        return {
          x: -0.45 - z * 0.095 + Math.sin(i * 1.7) * 0.28,
          z,
          h: 1.7 + Math.sin(i * 0.9 + 0.6) * 0.55 + (i === 4 ? 0.4 : 0),
          r: 0.82 - Math.abs(i - 4) * 0.035,
        };
      }),
    [],
  );

  const eastRidge = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, i) => {
        const z = -5.1 + i * 1.45;
        return {
          x: 2.05 - z * 0.105 + Math.sin(i * 1.9) * 0.24,
          z,
          h: 1.15 + Math.sin(i + 0.4) * 0.35,
          r: 0.66,
        };
      }),
    [],
  );

  const cityClusters = useMemo(
    () => [
      { x: -1.65, z: -0.15, n: 7, spread: 0.85, seed: 2 },
      { x: -0.15, z: -4.15, n: 4, spread: 0.6, seed: 23 },
      { x: 1.05, z: -1.0, n: 5, spread: 0.65, seed: 34 },
      { x: -3.55, z: 4.3, n: 4, spread: 0.6, seed: 41 },
    ],
    [],
  );

  const citizens = useMemo(
    () => [
      { x: -10.6, z: 1.8, yaw: 1.9, seed: 2 },
      { x: -8.6, z: -5.4, yaw: 2.4, seed: 6 },
      { x: 8.9, z: -4.2, yaw: -2.3, seed: 10 },
      { x: 10.4, z: 2.6, yaw: -1.9, seed: 14 },
      { x: 3.2, z: 10.2, yaw: -2.8, seed: 18 },
    ],
    [],
  );

  return (
    <>
      <color attach="background" args={["#a8d6e5"]} />
      <fog attach="fog" args={["#b8dbe3", 48, 112]} />
      <ExploreCamera focus={focus} motion={motion} />

      <hemisphereLight args={["#f2fbff", "#799865", 1.05]} />
      <ambientLight intensity={0.58} color="#fff4df" />
      <directionalLight
        position={[-9, 18, 11]}
        intensity={2.8}
        color="#fff0d2"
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
      <directionalLight position={[12, 8, -10]} intensity={0.78} color="#d7edff" />
      <pointLight position={[0, 8, 2]} intensity={10} distance={28} color="#ffe5ad" />
      <pointLight position={[-6, 4, 4]} intensity={5} distance={18} color="#a7debd" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[40, 64]} />
        <meshStandardMaterial color="#317b91" roughness={0.42} metalness={0.18} emissive="#153c4c" emissiveIntensity={0.12} />
      </mesh>
      {[12.5, 15, 18].map((r) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
          <ringGeometry args={[r, r + 0.04, 80]} />
          <meshBasicMaterial color={PALETTE.greenSoft} transparent opacity={0.1} side={THREE.DoubleSide} />
        </mesh>
      ))}

      <group>
        <mesh position={[0, 0.18, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[9.7, 10.1, 0.36, 64]} />
          <meshStandardMaterial color="#748b72" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.4, 0]} receiveShadow>
          <cylinderGeometry args={[9.1, 9.4, 0.2, 64]} />
          <meshStandardMaterial color={PALETTE.stone} roughness={0.86} />
        </mesh>
        <mesh position={[0, 0.515, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[8.75, 9.1, 72]} />
          <meshStandardMaterial color={PALETTE.greenSoft} emissive={PALETTE.greenSoft} emissiveIntensity={0.2} roughness={0.7} />
        </mesh>

        <mesh position={[0, 0.525, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[8.7, 64]} />
          <meshStandardMaterial color="#33889a" emissive="#164a5a" emissiveIntensity={0.12} roughness={0.3} metalness={0.2} />
        </mesh>

        <mesh geometry={landGeometry} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.6, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#377c4b" roughness={0.9} />
        </mesh>
        <mesh geometry={landGeometry} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.64, 0]} scale={[0.985, 0.985, 1.02]}>
          <meshStandardMaterial color="#5b9b58" roughness={0.92} />
        </mesh>

        <lineLoop geometry={boundaryLineGeometry} position={[0, 1.3, 0]}>
          <lineBasicMaterial color="#70d7c6" transparent opacity={0.76} />
        </lineLoop>
        <lineLoop geometry={boundaryLineGeometry} position={[0, 1.32, 0]}>
          <lineBasicMaterial color="#e6cf8d" transparent opacity={0.92} />
        </lineLoop>

        {ridge.map((m, i) => (
          <mesh key={`r${i}`} position={[m.x, 1.15 + m.h / 2, m.z]} castShadow>
            <coneGeometry args={[m.r, m.h, 6]} />
            <meshStandardMaterial color={i % 2 ? "#2c6344" : "#3a7551"} roughness={0.96} />
          </mesh>
        ))}
        {eastRidge.map((m, i) => (
          <mesh key={`e${i}`} position={[m.x, 1.15 + m.h / 2, m.z]} castShadow>
            <coneGeometry args={[m.r, m.h, 6]} />
            <meshStandardMaterial color={i % 2 ? "#285640" : "#326349"} roughness={0.96} />
          </mesh>
        ))}

        <mesh position={[0.7, 1.22, 0.15]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[1.8, 6.8]} />
          <meshStandardMaterial color="#3d5c37" roughness={0.98} />
        </mesh>
        {Array.from({ length: 7 }).map((_, i) => (
          <mesh key={`field${i}`} position={[0.25 + (i % 3) * 0.48, 1.235, -2.8 + i * 0.9]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.56, 0.68]} />
            <meshStandardMaterial color={i % 3 === 0 ? "#8a9a52" : i % 3 === 1 ? "#6f8a46" : "#597a3c"} roughness={1} />
          </mesh>
        ))}

        {[
          { x: 0.45, z: -1.35, len: 2.0, yaw: -0.18 },
          { x: 0.75, z: 1.2, len: 1.65, yaw: 0.12 },
        ].map((r, i) => (
          <mesh key={`river${i}`} position={[r.x, 1.27, r.z]} rotation={[0, r.yaw, 0]}>
            <boxGeometry args={[0.06, 0.03, r.len]} />
            <meshStandardMaterial color="#9fd8c8" emissive="#63b7a4" emissiveIntensity={0.6} roughness={0.3} />
          </mesh>
        ))}

        {cityClusters.map((cluster, ci) =>
          Array.from({ length: cluster.n }).map((_, i) => {
            const a = (i / cluster.n) * Math.PI * 2 + cluster.seed;
            const rr = (0.16 + (i % 3) * 0.13) * cluster.spread;
            const h = 0.16 + ((i * 7 + ci * 3) % 5) * 0.07;
            return (
              <group key={`${ci}-${i}`} position={[cluster.x + Math.cos(a) * rr, 1.2, cluster.z + Math.sin(a) * rr]}>
                <mesh position={[0, h / 2, 0]} castShadow>
                  <boxGeometry args={[0.14, h, 0.14]} />
                  <meshStandardMaterial color={i % 2 ? "#cfc7ad" : "#bdb8a0"} roughness={0.7} />
                </mesh>
                <mesh position={[0, h * 0.72, 0.075]}>
                  <boxGeometry args={[0.07, 0.035, 0.01]} />
                  <meshStandardMaterial color={PALETTE.gold} emissive={PALETTE.gold} emissiveIntensity={0.9} />
                </mesh>
              </group>
            );
          }),
        )}

        {[
          [-0.85, -1.4],
          [-0.65, -2.55],
          [-1.25, -0.2],
          [-0.8, 2.65],
          [-1.6, 3.65],
          [-0.8, 4.8],
          [0.35, -4.55],
          [1.15, 3.25],
        ].map(([x, z], i) => (
          <Cedar3D key={`mcedar${i}`} position={[x, 1.16, z]} scale={0.3 + (i % 3) * 0.06} motion={motion} seed={i * 1.4} />
        ))}

        {REGIONS.map((region, i) => (
          <group key={region.name} position={[region.x, 1.24, region.z]}>
            <Vignette kind={region.kind} />
            <RegionMarker region={region} active={i === activeIndex} motion={motion} />
          </group>
        ))}

        <CompassRing motion={motion} />

        <group position={[0, 2.5, -8.35]}>
          <mesh position={[0, -1.1, 0]} castShadow>
            <cylinderGeometry args={[0.9, 1.15, 2.2, 8]} />
            <meshStandardMaterial color="#2a3d31" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[1.02, 1.02, 0.16, 24]} />
            <meshStandardMaterial color={PALETTE.gold} metalness={0.5} roughness={0.5} />
          </mesh>
          <CedarEmblem3D position={[0, 1.25, 0]} scale={1.55} color={PALETTE.greenPale} />
        </group>
      </group>

      <DistantCity motion={motion} position={[0, 0, -29]} rotationY={0} width={86} sea={true} trees={true} traffic="plane" eco={true} />

      {citizens.map((c, i) => {
        const p = paletteFor(c.seed);
        return (
          <Character
            key={i}
            position={[c.x, 0, c.z]}
            rotationY={c.yaw}
            scale={0.6 + (i % 2) * 0.04}
            pose={i % 3 === 0 ? "idle" : "stand"}
            phase={c.seed * 0.8}
            skin={p.skin}
            hair={p.hair}
            outfit={p.outfit}
            accent={p.accent}
            pants={p.hair}
            backpack={i === 2}
            longHair={i % 2 === 0}
            headscarf={i === 1}
            simple={i % 2 === 1}
            motion={motion}
          />
        );
      })}

      {motion && (
        <Sparkles count={65} scale={[26, 12, 26]} size={1.5} speed={0.18} color={PALETTE.greenPale} opacity={0.4} position={[0, 4, 0]} />
      )}
    </>
  );
}
