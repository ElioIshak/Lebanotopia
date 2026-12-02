import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type Vec3 = [number, number, number];

type InstanceSpec = {
  position: Vec3;
  scale: Vec3;
  rotation?: Vec3;
  color?: string;
};

type Shape = "box" | "cylinder" | "sphere" | "cone" | "ring" | "plane";
type MaterialStyle =
  | "building"
  | "roof"
  | "antenna"
  | "beacon"
  | "helipad"
  | "cedar"
  | "trunk"
  | "window"
  | "darkWindow"
  | "glint";

type Building = {
  index: number;
  x: number;
  z: number;
  width: number;
  height: number;
  depth: number;
  yaw: number;
  style: number;
};

type CityLayout = {
  bodies: InstanceSpec[];
  roofEdges: InstanceSpec[];
  roofCaps: InstanceSpec[];
  antennas: InstanceSpec[];
  beacons: InstanceSpec[];
  tanks: InstanceSpec[];
  domes: InstanceSpec[];
  helipads: InstanceSpec[];
  litWindows: InstanceSpec[];
  darkWindows: InstanceSpec[];
};

const DEFAULT_POSITION: Vec3 = [0, 0, -31];

function sample(index: number, salt = 0): number {
  const value = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453;
  return value - Math.floor(value);
}

function makeCityLayout(span: number, eco: boolean): CityLayout {
  const buildingCount = Math.max(12, Math.min(48, Math.round(span / 3.35)));
  const spacing = span / buildingCount;
  const rows = [-6.1, -2.25, 1.55];
  const bodyColors = eco
    ? ["#83765f", "#9b8b70", "#737c77", "#a29175", "#697775"]
    : ["#a18c76", "#b4a184", "#808a8c", "#a79079", "#6f8287"];
  const roofColors = eco ? ["#b3a081", "#9e8c73", "#76847b"] : ["#c2b395", "#a6967f", "#839096"];
  const windowColors = eco
    ? ["#f4d99e", "#d0e1df", "#f7ebce"]
    : ["#ffe1a2", "#d4e7e9", "#fff1d0"];

  const layout: CityLayout = {
    bodies: [],
    roofEdges: [],
    roofCaps: [],
    antennas: [],
    beacons: [],
    tanks: [],
    domes: [],
    helipads: [],
    litWindows: [],
    darkWindows: [],
  };

  const buildings: Building[] = [];
  for (let index = 0; index < buildingCount; index++) {
    const heightRoll = sample(index, 2);
    const landmark = index % 8 === 1 || index % 11 === 5;
    const naturalHeight = landmark ? 13.5 + heightRoll * 6.5 : 4.4 + heightRoll * 6.8;
    const height = naturalHeight * (eco ? 0.86 : 1);
    const width = Math.max(1.05, spacing * (0.53 + sample(index, 3) * 0.21));
    const depth = 1.65 + sample(index, 4) * 1.35;
    const layer = (index * 7 + Math.floor(index / 3)) % rows.length;
    const x = -span / 2 + (index + 0.5) * spacing + (sample(index, 5) - 0.5) * spacing * 0.13;
    const z = rows[layer] + (sample(index, 6) - 0.5) * 0.9;
    const yaw = (sample(index, 7) - 0.5) * 0.18;
    const style = index % 6;
    const building: Building = { index, x, z, width, height, depth, yaw, style };
    buildings.push(building);

    layout.bodies.push({
      position: [x, height / 2, z],
      scale: [width, height, depth],
      rotation: [0, yaw, 0],
      color: bodyColors[Math.floor(sample(index, 8) * bodyColors.length)],
    });
    layout.roofEdges.push({
      position: [x, height + 0.07, z],
      scale: [width + 0.14, 0.14, depth + 0.14],
      rotation: [0, yaw, 0],
      color: roofColors[index % roofColors.length],
    });

    if (style === 0 || style === 2 || style === 5) {
      const capScale = style === 0 ? 0.62 : 0.46;
      const capHeight = style === 0 ? 0.65 : 0.42;
      layout.roofCaps.push({
        position: [x, height + 0.16 + capHeight / 2, z],
        scale: [width * capScale, capHeight, depth * capScale],
        rotation: [0, yaw, 0],
        color: roofColors[(index + 1) % roofColors.length],
      });
    }

    if (style === 1 || style === 4) {
      layout.tanks.push({
        position: [x + (sample(index, 9) - 0.5) * width * 0.3, height + 0.42, z],
        scale: [0.28 + sample(index, 10) * 0.12, 0.46 + sample(index, 11) * 0.2, 0.28 + sample(index, 10) * 0.12],
        color: eco ? "#52665b" : "#778080",
      });
    }

    if (style === 2 || style === 5 || (landmark && style === 0)) {
      const mastHeight = 1.1 + sample(index, 12) * (landmark ? 2.4 : 1.3);
      layout.antennas.push({
        position: [x, height + mastHeight / 2 + 0.12, z],
        scale: [0.035, mastHeight, 0.035],
        rotation: [0, yaw, 0],
        color: eco ? "#7d9281" : "#a1a3a0",
      });
      layout.beacons.push({
        position: [x, height + mastHeight + 0.14, z],
        scale: [0.075, 0.075, 0.075],
        color: "#bd6757",
      });
    }

    if (style === 3) {
      layout.helipads.push({
        position: [x, height + 0.16, z],
        scale: [0.78, 0.78, 0.78],
        rotation: [-Math.PI / 2, yaw, 0],
        color: eco ? "#809c8d" : "#b3b4a7",
      });
    }

    if (style === 0 || style === 4) {
      layout.domes.push({
        position: [x, height + 0.34, z],
        scale: [width * 0.22, 0.42, depth * 0.22],
        color: eco ? "#617367" : "#7c8490",
      });
    }
  }

  const placeOnFacade = (building: Building, x: number, y: number, z: number): Vec3 => {
    const cos = Math.cos(building.yaw);
    const sin = Math.sin(building.yaw);
    return [building.x + x * cos + z * sin, y, building.z - x * sin + z * cos];
  };

  buildings.forEach((building) => {
    const floorCount = Math.min(15, Math.max(3, Math.floor(building.height / 0.86)));
    const frontColumns = Math.min(5, Math.max(2, Math.floor(building.width / 0.5)));
    const sideColumns = Math.min(4, Math.max(2, Math.floor(building.depth / 0.56)));
    const cellHeight = Math.min(0.28, ((building.height - 0.66) / floorCount) * 0.44);
    const addWindow = (x: number, y: number, z: number, faceYaw: number, cellWidth: number, face: number, row: number, column: number) => {
      const roll = sample(building.index * 37 + face * 701 + row * 43 + column * 17, 13);
      const transform: InstanceSpec = {
        position: placeOnFacade(building, x, y, z),
        scale: [cellWidth, cellHeight, 0.035],
        rotation: [0, building.yaw + faceYaw, 0],
      };
      if (roll < (eco ? 0.5 : 0.56)) {
        const paletteIndex = Math.floor(sample(building.index * 41 + face * 113 + row * 19 + column, 14) * windowColors.length);
        layout.litWindows.push({ ...transform, color: windowColors[paletteIndex] });
      } else {
        layout.darkWindows.push(transform);
      }
    };

    for (let row = 0; row < floorCount; row++) {
      const y = 0.36 + ((row + 0.5) * (building.height - 0.62)) / floorCount;
      for (let column = 0; column < frontColumns; column++) {
        const x = -building.width / 2 + ((column + 0.5) * building.width) / frontColumns;
        addWindow(x, y, building.depth / 2 + 0.022, 0, (building.width / frontColumns) * 0.43, 0, row, column);
      }
      for (let column = 0; column < sideColumns; column++) {
        const z = -building.depth / 2 + ((column + 0.5) * building.depth) / sideColumns;
        const cellWidth = (building.depth / sideColumns) * 0.42;
        addWindow(-building.width / 2 - 0.022, y, z, -Math.PI / 2, cellWidth, 1, row, column);
        addWindow(building.width / 2 + 0.022, y, z, Math.PI / 2, cellWidth, 2, row, column);
      }
    }
  });

  return layout;
}

function makeCedarLayout(span: number, eco: boolean) {
  const lower: InstanceSpec[] = [];
  const middle: InstanceSpec[] = [];
  const upper: InstanceSpec[] = [];
  const trunks: InstanceSpec[] = [];
  const treeCount = Math.max(8, Math.min(40, Math.round(span / 3.7)));
  const colors = eco ? ["#2a4a3b", "#315442", "#29483b", "#385844"] : ["#143c2d", "#1d4934", "#17432f", "#24543a"];

  for (let index = 0; index < treeCount; index++) {
    const x = -span / 2 + ((index + 0.5) * span) / treeCount + (sample(index, 31) - 0.5) * 0.65;
    const height = 2.6 + sample(index, 32) * 1.6;
    const z = 1.35 + sample(index, 33) * 1.7;
    const color = colors[Math.floor(sample(index, 34) * colors.length)];
    const yaw = sample(index, 35) * Math.PI * 2;
    const tier = (y: number, radius: number, tierHeight: number): InstanceSpec => ({
      position: [x, height * y, z],
      scale: [height * radius, height * tierHeight, height * radius],
      rotation: [0, yaw, 0],
      color,
    });
    lower.push(tier(0.3, 0.6, 0.62));
    middle.push(tier(0.55, 0.45, 0.53));
    upper.push(tier(0.77, 0.3, 0.46));
    trunks.push({
      position: [x, height * 0.065, z],
      scale: [0.1, height * 0.13, 0.1],
      color: eco ? "#514c3b" : "#594937",
    });
  }

  return { lower, middle, upper, trunks };
}

function makeWaterGlints(span: number): InstanceSpec[] {
  return Array.from({ length: Math.max(24, Math.min(52, Math.round(span * 0.42))) }, (_, index) => {
    const x = (sample(index, 51) - 0.5) * span * 1.28;
    const z = -17.8 + sample(index, 52) * 8.2;
    return {
      position: [x, -0.035, z],
      scale: [0.35 + sample(index, 53) * 1.25, 0.025 + sample(index, 54) * 0.045, 1],
      rotation: [-Math.PI / 2, 0, (sample(index, 55) - 0.5) * 0.13],
    color: index % 3 === 0 ? "#c4d3cf" : "#92b7bf",
    };
  });
}

function makeHorizonGlints(span: number) {
  return Array.from({ length: 22 }, (_, index) => ({
    x: (sample(index, 61) - 0.5) * span * 1.15,
    y: -1.4 + sample(index, 62) * 3.4,
    width: 0.5 + sample(index, 63) * 2.8,
    opacity: 0.07 + sample(index, 64) * 0.13,
  }));
}

function DuskHorizon({ span, sea, eco }: { span: number; sea: boolean; eco: boolean }) {
  const uniforms = useMemo(
    () => ({
      uTopColor: { value: new THREE.Color(sea ? "#738a98" : "#84949a") },
      uHorizonColor: { value: new THREE.Color(sea ? "#a9a18f" : eco ? "#b7a486" : "#c2a17d") },
      uOpacity: { value: sea ? 0.48 : 0.38 },
    }),
    [sea, eco],
  );

  return (
    <mesh position={[0, 14, -19.2]}>
      <planeGeometry args={[span * 1.42, 38]} />
      <shaderMaterial
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
        vertexShader={/* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={/* glsl */ `
          varying vec2 vUv;
          uniform vec3 uTopColor;
          uniform vec3 uHorizonColor;
          uniform float uOpacity;
          void main() {
            float blend = smoothstep(0.02, 0.98, vUv.y);
            float fadeIn = smoothstep(0.0, 0.18, vUv.y);
            float fadeOut = 1.0 - smoothstep(0.82, 1.0, vUv.y);
            vec3 color = mix(uHorizonColor, uTopColor, blend);
            gl_FragColor = vec4(color, uOpacity * fadeIn * fadeOut);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `}
      />
    </mesh>
  );
}

function geometryFor(shape: Shape): THREE.BufferGeometry {
  switch (shape) {
    case "cylinder":
      return new THREE.CylinderGeometry(1, 1, 1, 8);
    case "sphere":
      return new THREE.SphereGeometry(1, 10, 8);
    case "cone":
      return new THREE.ConeGeometry(1, 1, 7);
    case "ring":
      return new THREE.RingGeometry(0.3, 0.39, 20);
    case "plane":
      return new THREE.PlaneGeometry(1, 1);
    default:
      return new THREE.BoxGeometry(1, 1, 1);
  }
}

function materialFor(style: MaterialStyle, eco: boolean): THREE.Material {
  switch (style) {
    case "building":
      return new THREE.MeshStandardMaterial({
        color: "#ffffff",
        roughness: 0.84,
        metalness: 0.18,
        emissive: "#ffffff",
        emissiveIntensity: 0.08,
        fog: false,
      });
    case "roof":
      return new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.9, metalness: 0.14, fog: false });
    case "antenna":
      return new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.5, metalness: 0.48, fog: false });
    case "beacon":
      return new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false, fog: false });
    case "helipad":
      return new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.66, depthWrite: false, toneMapped: false, fog: false });
    case "cedar":
      return new THREE.MeshStandardMaterial({
        color: "#ffffff",
        roughness: 0.96,
        emissive: "#07180f",
        emissiveIntensity: eco ? 0.08 : 0.13,
        fog: false,
      });
    case "trunk":
      return new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 1, fog: false });
    case "window":
      return new THREE.MeshBasicMaterial({ color: "#fff5dd", toneMapped: false, fog: false });
    case "darkWindow":
      return new THREE.MeshBasicMaterial({ color: eco ? "#4b4b45" : "#424e53", toneMapped: false, fog: false });
    case "glint":
      return new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.36, depthWrite: false, toneMapped: false, fog: false });
  }
}

function InstanceBatch({
  instances,
  shape,
  materialStyle,
  eco = false,
}: {
  instances: InstanceSpec[];
  shape: Shape;
  materialStyle: MaterialStyle;
  eco?: boolean;
}) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const geometry = useMemo(() => geometryFor(shape), [shape]);
  const material = useMemo(() => materialFor(materialStyle, eco), [materialStyle, eco]);

  useLayoutEffect(() => {
    const instanced = mesh.current;
    if (!instanced) return;
    const color = new THREE.Color();
    instances.forEach((instance, index) => {
      dummy.position.set(instance.position[0], instance.position[1], instance.position[2]);
      dummy.rotation.set(...(instance.rotation ?? [0, 0, 0]));
      dummy.scale.set(instance.scale[0], instance.scale[1], instance.scale[2]);
      dummy.updateMatrix();
      instanced.setMatrixAt(index, dummy.matrix);
      if (instance.color) instanced.setColorAt(index, color.set(instance.color));
    });
    instanced.instanceMatrix.needsUpdate = true;
    if (instanced.instanceColor) instanced.instanceColor.needsUpdate = true;
    instanced.computeBoundingSphere();
  }, [dummy, instances]);

  if (instances.length === 0) return null;
  return <instancedMesh ref={mesh} args={[geometry, material, instances.length]} frustumCulled={false} />;
}

function CedarLine({ span, eco }: { span: number; eco: boolean }) {
  const trees = useMemo(() => makeCedarLayout(span, eco), [span, eco]);
  return (
    <>
      <InstanceBatch instances={trees.trunks} shape="cylinder" materialStyle="trunk" eco={eco} />
      <InstanceBatch instances={trees.lower} shape="cone" materialStyle="cedar" eco={eco} />
      <InstanceBatch instances={trees.middle} shape="cone" materialStyle="cedar" eco={eco} />
      <InstanceBatch instances={trees.upper} shape="cone" materialStyle="cedar" eco={eco} />
    </>
  );
}

function TrafficCraft({
  kind,
  motion,
  width,
  height,
  z,
  speed,
  phase,
  direction,
  eco,
}: {
  kind: "aircar" | "plane";
  motion: boolean;
  width: number;
  height: number;
  z: number;
  speed: number;
  phase: number;
  direction: 1 | -1;
  eco: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const hull = useMemo(
    () => new THREE.MeshStandardMaterial({ color: eco ? "#b8b5a8" : "#c8c9c4", roughness: 0.42, metalness: 0.32, fog: false }),
    [eco],
  );
  const wing = useMemo(
    () => new THREE.MeshStandardMaterial({ color: eco ? "#718478" : "#77858b", roughness: 0.5, metalness: 0.3, fog: false }),
    [eco],
  );
  const initialProgress = ((phase % 1) + 1) % 1;
  const initialX = direction === 1 ? -width / 2 + initialProgress * width : width / 2 - initialProgress * width;
  const initialBob = Math.sin(phase * Math.PI * 2) * 0.24;

  useFrame((state) => {
    if (!motion || !group.current) return;
    const progress = ((phase + state.clock.elapsedTime * speed) % 1 + 1) % 1;
    const bob = Math.sin((phase + state.clock.elapsedTime * speed) * Math.PI * 2) * 0.24;
    const sway = Math.sin((phase + state.clock.elapsedTime * speed) * Math.PI * 2) * 0.58;
    const x = direction === 1 ? -width / 2 + progress * width : width / 2 - progress * width;
    group.current.position.set(x, height + bob, z + sway);
    group.current.rotation.y = direction === 1 ? 0 : Math.PI;
  });

  return (
    <group
      ref={group}
      position={[initialX, height + initialBob, z + Math.sin(phase * Math.PI * 2) * 0.58]}
      rotation={[0, direction === 1 ? 0 : Math.PI, 0]}
      scale={kind === "plane" ? 1.1 : 0.84}
    >
      <mesh material={hull} scale={kind === "plane" ? [0.95, 0.13, 0.14] : [0.72, 0.17, 0.26]}>
        <sphereGeometry args={[1, 12, 8]} />
      </mesh>
      <mesh position={[0.66, 0.015, 0]} rotation={[0, 0, -Math.PI / 2]} material={hull}>
        <coneGeometry args={[0.14, 0.38, 8]} />
      </mesh>
      <mesh position={[0.12, 0.12, 0]} scale={[0.31, 0.11, 0.18]}>
        <sphereGeometry args={[1, 10, 7]} />
        <meshStandardMaterial color="#8aa9ad" emissive="#304b50" emissiveIntensity={0.18} transparent opacity={0.82} roughness={0.22} metalness={0.25} />
      </mesh>
      <mesh position={[-0.12, -0.015, 0]} material={wing}>
        <boxGeometry args={kind === "plane" ? [0.38, 0.035, 1.75] : [0.42, 0.035, 1.18]} />
      </mesh>
      <mesh position={[-0.63, 0.015, 0]} material={wing}>
        <boxGeometry args={[0.23, 0.03, kind === "plane" ? 0.66 : 0.48]} />
      </mesh>
      {kind === "aircar" && (
        <>
          {[-0.43, 0.4].flatMap((x) => [-0.35, 0.35].map((side) => (
            <mesh key={`${x}-${side}`} position={[x, -0.02, side]} material={wing}>
              <sphereGeometry args={[0.13, 8, 6]} />
            </mesh>
          )))}
          <mesh position={[0, 0.22, 0]}>
            <sphereGeometry args={[0.055, 8, 6]} />
            <meshBasicMaterial color="#d36456" toneMapped={false} />
          </mesh>
        </>
      )}
      <mesh position={[-0.08, 0.025, -0.72]}>
        <sphereGeometry args={[0.06, 8, 6]} />
        <meshBasicMaterial color="#db625b" toneMapped={false} />
      </mesh>
      <mesh position={[-0.08, 0.025, 0.72]}>
        <sphereGeometry args={[0.06, 8, 6]} />
        <meshBasicMaterial color="#74c987" toneMapped={false} />
      </mesh>
      <mesh position={[0.8, 0.01, 0]}>
        <sphereGeometry args={[0.045, 8, 6]} />
        <meshBasicMaterial color="#e3d4aa" toneMapped={false} />
      </mesh>
    </group>
  );
}

export type DistantCityProps = {
  motion: boolean;
  position?: [number, number, number];
  rotationY?: number;
  width?: number;
  sea?: boolean;
  trees?: boolean;
  traffic?: "none" | "aircar" | "plane" | "mixed";
  eco?: boolean;
};

export function DistantCity({
  motion,
  position = DEFAULT_POSITION,
  rotationY = 0,
  width = 86,
  sea = false,
  trees = true,
  traffic = "none",
  eco = false,
}: DistantCityProps) {
  const span = Math.max(18, width);
  const city = useMemo(() => makeCityLayout(span, eco), [span, eco]);
  const glints = useMemo(() => (sea ? makeWaterGlints(span) : []), [span, sea]);
  const horizonGlints = useMemo(() => (sea ? makeHorizonGlints(span) : []), [span, sea]);

  const trafficSpecs = useMemo(() => {
    if (traffic === "none") return [];
    const kinds: ("aircar" | "plane")[] =
      traffic === "aircar" ? ["aircar", "aircar", "aircar"] :
      traffic === "plane" ? ["plane", "plane"] :
      ["aircar", "plane", "aircar", "plane"];
    return kinds.map((kind, index) => ({
      kind,
      phase: (index * 0.267 + 0.13) % 1,
      speed: kind === "plane" ? 0.022 + index * 0.001 : 0.016 + index * 0.001,
      direction: (index % 2 === 0 ? 1 : -1) as 1 | -1,
      height: 14.2 + (index % 3) * 1.55,
      z: 4.8 + (index % 3) * 1.2,
    }));
  }, [traffic]);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, -0.12, -1.1]}>
        <boxGeometry args={[span * 1.08, 0.24, 8.6]} />
        <meshStandardMaterial color={eco ? "#1c3028" : "#202d37"} roughness={0.96} metalness={0.05} />
      </mesh>

      <InstanceBatch instances={city.bodies} shape="box" materialStyle="building" eco={eco} />
      <InstanceBatch instances={city.roofEdges} shape="box" materialStyle="roof" eco={eco} />
      <InstanceBatch instances={city.roofCaps} shape="box" materialStyle="roof" eco={eco} />
      <InstanceBatch instances={city.antennas} shape="cylinder" materialStyle="antenna" eco={eco} />
      <InstanceBatch instances={city.beacons} shape="sphere" materialStyle="beacon" eco={eco} />
      <InstanceBatch instances={city.tanks} shape="cylinder" materialStyle="roof" eco={eco} />
      <InstanceBatch instances={city.domes} shape="sphere" materialStyle="roof" eco={eco} />
      <InstanceBatch instances={city.helipads} shape="ring" materialStyle="helipad" eco={eco} />
      <InstanceBatch instances={city.darkWindows} shape="box" materialStyle="darkWindow" eco={eco} />
      <InstanceBatch instances={city.litWindows} shape="box" materialStyle="window" eco={eco} />

      {trees && <CedarLine span={span} eco={eco} />}

      <DuskHorizon span={span} sea={sea} eco={eco} />
      {sea && (
        <group>
          {horizonGlints.map((glint, index) => (
            <mesh key={`horizon-${index}`} position={[glint.x, glint.y, -19.15]}>
              <planeGeometry args={[glint.width, 0.035]} />
              <meshBasicMaterial
                color={index % 3 === 0 ? "#d5d2c7" : "#b7c9c8"}
                transparent
                opacity={glint.opacity}
                depthWrite={false}
                fog={false}
              />
            </mesh>
          ))}
          <mesh position={[0, -0.035, -13.7]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[span * 1.36, 12.4]} />
            <meshStandardMaterial
              color={eco ? "#1b4d5a" : "#205667"}
              emissive={eco ? "#12323a" : "#153746"}
              emissiveIntensity={0.06}
              metalness={0.38}
              roughness={0.28}
              fog={false}
            />
          </mesh>
          <mesh position={[0, -0.035, -7.35]}>
            <boxGeometry args={[span * 1.32, 0.12, 0.34]} />
            <meshStandardMaterial color={eco ? "#97886d" : "#aa9b80"} roughness={0.92} fog={false} />
          </mesh>
          <InstanceBatch instances={glints} shape="plane" materialStyle="glint" eco={eco} />
        </group>
      )}

      {trafficSpecs.map((craft, index) => (
        <TrafficCraft key={`${craft.kind}-${index}`} {...craft} motion={motion} width={span} eco={eco} />
      ))}
    </group>
  );
}

export default DistantCity;
