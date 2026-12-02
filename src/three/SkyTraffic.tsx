import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

const CLOUD_BASES = [
  { x: -8, y: 1.2, z: 0, scale: 0.72 },
  { x: 15, y: 2.5, z: -0.4, scale: 0.66 },
];

function CloudCluster({
  position,
  scale,
}: {
  position: [number, number, number];
  scale: number;
}) {
  const puffs = [
    { x: -1.05, y: 0, z: 0, scale: [1.3, 0.56, 0.58] as [number, number, number] },
    { x: 0, y: 0.16, z: 0.04, scale: [1.55, 0.72, 0.68] as [number, number, number] },
    { x: 1.15, y: -0.02, z: 0.02, scale: [1.15, 0.5, 0.56] as [number, number, number] },
    { x: -0.1, y: -0.17, z: -0.02, scale: [1.7, 0.36, 0.58] as [number, number, number] },
  ];

  return (
    <group position={position} scale={scale}>
      {puffs.map((puff, index) => (
        <mesh key={index} position={[puff.x, puff.y, puff.z]} scale={puff.scale}>
          <sphereGeometry args={[1, 16, 12]} />
          <meshBasicMaterial
            color={index === 1 ? "#f7f5ed" : "#e2e5df"}
            transparent
            opacity={0.76}
            depthWrite={false}
            fog={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function SkyAirplane({ group }: { group: React.RefObject<THREE.Group | null> }) {
  return (
    <group ref={group} position={[6, 1.5, 0]} scale={1.5}>
      <RoundedBox args={[2.5, 0.2, 0.35]} radius={0.085} smoothness={3}>
        <meshBasicMaterial color="#74878b" fog={false} />
      </RoundedBox>
      <RoundedBox args={[0.66, 0.11, 1.85]} radius={0.05} smoothness={2} position={[-0.12, 0.015, 0]}>
        <meshBasicMaterial color="#d6d0c1" fog={false} />
      </RoundedBox>
      <RoundedBox args={[0.48, 0.1, 0.86]} radius={0.035} smoothness={2} position={[-0.86, 0.035, 0]}>
        <meshBasicMaterial color="#d6d0c1" fog={false} />
      </RoundedBox>
      <mesh position={[0.55, 0.07, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.16, 0.46, 8]} />
        <meshBasicMaterial color="#d6d0c1" fog={false} />
      </mesh>
      <RoundedBox args={[0.72, 0.1, 0.28]} radius={0.09} smoothness={2} position={[0.08, 0.12, 0]}>
        <meshBasicMaterial color="#60838d" transparent opacity={0.88} fog={false} />
      </RoundedBox>
      <mesh position={[-0.48, -0.08, -0.91]}>
        <sphereGeometry args={[0.055, 8, 6]} />
        <meshBasicMaterial color="#bd6556" toneMapped={false} fog={false} />
      </mesh>
      <mesh position={[-0.48, -0.08, 0.91]}>
        <sphereGeometry args={[0.055, 8, 6]} />
        <meshBasicMaterial color="#76a58a" toneMapped={false} fog={false} />
      </mesh>
    </group>
  );
}

function SkyTaxi({ group }: { group: React.RefObject<THREE.Group | null> }) {
  return (
    <group ref={group} position={[-6, 0.3, -0.3]} scale={1.15}>
      <RoundedBox args={[1.65, 0.38, 0.82]} radius={0.17} smoothness={3}>
        <meshBasicMaterial color="#9ca99b" fog={false} />
      </RoundedBox>
      <RoundedBox args={[0.83, 0.24, 0.68]} radius={0.16} smoothness={3} position={[0.05, 0.25, 0]}>
        <meshBasicMaterial color="#657f87" transparent opacity={0.84} fog={false} />
      </RoundedBox>
      {[-0.52, 0.52].flatMap((x) => [-0.3, 0.3].map((z) => (
        <group key={`${x}-${z}`} position={[x, -0.2, z]}>
          <mesh>
            <cylinderGeometry args={[0.24, 0.24, 0.06, 16]} />
            <meshBasicMaterial color="#64756f" fog={false} />
          </mesh>
          <mesh position={[0, -0.12, 0]}>
            <sphereGeometry args={[0.07, 8, 6]} />
            <meshBasicMaterial color="#d4b878" toneMapped={false} fog={false} />
          </mesh>
        </group>
      )))}
      <mesh position={[-0.72, 0.02, 0]}>
        <sphereGeometry args={[0.05, 8, 6]} />
        <meshBasicMaterial color="#bc6756" toneMapped={false} fog={false} />
      </mesh>
      <mesh position={[0.72, 0.02, 0]}>
        <sphereGeometry args={[0.05, 8, 6]} />
        <meshBasicMaterial color="#79a78a" toneMapped={false} fog={false} />
      </mesh>
    </group>
  );
}

export function SkyTraffic({ motion }: { motion: boolean }) {
  const { camera } = useThree();
  const sky = useRef<THREE.Group>(null);
  const plane = useRef<THREE.Group>(null);
  const taxi = useRef<THREE.Group>(null);
  const forward = useMemo(() => new THREE.Vector3(), []);
  const up = useMemo(() => new THREE.Vector3(), []);
  const right = useMemo(() => new THREE.Vector3(), []);
  const position = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    if (!sky.current) return;
    camera.updateMatrixWorld();
    camera.getWorldDirection(forward);
    right.setFromMatrixColumn(camera.matrixWorld, 0).normalize();
    up.setFromMatrixColumn(camera.matrixWorld, 1).normalize();
    position.copy(camera.position).addScaledVector(forward, 34).addScaledVector(up, 9.5);
    sky.current.position.copy(position);
    sky.current.quaternion.copy(camera.quaternion);

    if (plane.current) {
      const t = motion ? state.clock.elapsedTime : 0;
      plane.current.position.x = -12 + ((t * 0.4 + 18) % 24);
      plane.current.position.y = 1.5 + (motion ? Math.sin(t * 0.35) * 0.35 : 0);
      plane.current.rotation.z = motion ? Math.sin(t * 0.16) * 0.015 : 0;
    }
    if (taxi.current) {
      const t = motion ? state.clock.elapsedTime : 0;
      taxi.current.position.x = 12 - ((t * 0.4 + 18) % 24);
      taxi.current.position.y = 0.3 + (motion ? Math.sin(t * 0.42 + 1.3) * 0.28 : 0);
    }
  });

  return (
    <group ref={sky}>
      {CLOUD_BASES.map((cloud, index) => (
        <CloudCluster
          key={index}
          position={[cloud.x, cloud.y, cloud.z]}
          scale={cloud.scale}
        />
      ))}
      <SkyAirplane group={plane} />
      <SkyTaxi group={taxi} />
    </group>
  );
}

export default SkyTraffic;
