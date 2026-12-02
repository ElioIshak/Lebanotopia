import { lazy, Suspense, useEffect, useState, type ComponentType, type LazyExoticComponent } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { SkyTraffic } from "./SkyTraffic";

type WorldProps = { focus: number; motion: boolean };
type WorldComponent = ComponentType<WorldProps>;

const worlds: Record<string, LazyExoticComponent<WorldComponent>> = {
  "/": lazy(() => import("./HomeScene").then((module) => ({ default: module.default }))),
  "/explore-lebanon": lazy(() => import("./ExploreScene").then((module) => ({ default: module.default }))),
  "/constitution": lazy(() => import("./ConstitutionScene").then((module) => ({ default: module.default }))),
  "/government": lazy(() => import("./GovernmentScene").then((module) => ({ default: module.default }))),
  "/education": lazy(() => import("./EducationScene").then((module) => ({ default: module.default }))),
  "/economy": lazy(() => import("./EconomyScene").then((module) => ({ default: module.default }))),
  "/employment": lazy(() => import("./EmploymentScene").then((module) => ({ default: module.default }))),
  "/infrastructure": lazy(() => import("./InfrastructureScene").then((module) => ({ default: module.default }))),
  "/healthcare": lazy(() => import("./HealthcareScene").then((module) => ({ default: module.default }))),
  "/environment": lazy(() => import("./EnvironmentScene").then((module) => ({ default: module.default }))),
  "/identity": lazy(() => import("./IdentityScene").then((module) => ({ default: module.default }))),
  "/philosophy": lazy(() => import("./PhilosophyScene").then((module) => ({ default: module.default }))),
  "/challenges": lazy(() => import("./ChallengesScene").then((module) => ({ default: module.default }))),
  "/citizenship": lazy(() => import("./CitizenshipScene").then((module) => ({ default: module.default }))),
  "/participation": lazy(() => import("./ParticipationScene").then((module) => ({ default: module.default }))),
  "/finale": lazy(() => import("./FinaleScene").then((module) => ({ default: module.default }))),
};

type Scene3DProps = {
  path: string;
  focus: number;
};

export function Scene3D({ path, focus }: Scene3DProps) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const World = worlds[path] ?? worlds["/"];
  const isGovernment = path === "/government";
  const hasOpenSky = path !== "/government";
  const safeFocus = Number.isFinite(focus) ? focus : 0;

  return (
    <div className="scene-3d-layer">
      <Canvas
        shadows="percentage"
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        camera={{
          position: isGovernment ? [0, 7, -12] : [0, 8, 18],
          fov: isGovernment ? 44 : 42,
          near: 0.1,
          far: 140,
        }}
        frameloop="always"
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.24;
        }}
      >
        <Suspense fallback={null}>
          <World focus={safeFocus} motion={!reduced} />
          {hasOpenSky && <SkyTraffic motion={!reduced} />}
        </Suspense>
      </Canvas>
    </div>
  );
}

export default Scene3D;
