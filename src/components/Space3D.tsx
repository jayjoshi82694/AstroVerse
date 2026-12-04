import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Line, OrbitControls, PointMaterial, Points, Stars } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { Group, Mesh } from "three";
import { planets, type PlanetData } from "../data/space";
import { getOrbitalPosition } from "../utils/ephemeris";

function makeTexture(planet: PlanetData) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createLinearGradient(0, 0, 0, 256);
  gradient.addColorStop(0, planet.accent);
  gradient.addColorStop(0.45, planet.color);
  gradient.addColorStop(1, "#111827");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 512, 256);
  const seed = planet.name.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
  for (let i = 0; i < 90; i += 1) {
    const x = (i * 73 + seed * 11) % 512;
    const y = (i * 47 + seed * 5) % 256;
    const w = 8 + ((i * 19) % 65);
    ctx.globalAlpha = 0.05 + (i % 7) * 0.018;
    ctx.fillStyle = i % 2 ? planet.accent : "#10131f";
    ctx.beginPath();
    ctx.ellipse(x, y, w, planet.name === "Jupiter" ? 3 : 8 + (i % 15), 0, 0, Math.PI * 2);
    ctx.fill();
  }
  if (planet.name === "Earth") {
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = "#6c9a52";
    [[115, 68, 43, 24], [180, 128, 35, 55], [322, 80, 70, 31], [377, 145, 36, 47]].forEach(([x, y, rx, ry]) => {
      ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0.3, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 0.6; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 5;
    for (let y = 25; y < 250; y += 42) { ctx.beginPath(); ctx.moveTo(0, y); ctx.bezierCurveTo(120, y - 20, 300, y + 24, 512, y); ctx.stroke(); }
  }
  if (planet.name === "Jupiter") {
    ctx.globalAlpha = 0.8; ctx.fillStyle = "#a73e2e"; ctx.beginPath(); ctx.ellipse(360, 158, 42, 17, -0.1, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function PlanetMesh({ planet, size = 1, onSelect, motion = true, highlighted = false }: { planet: PlanetData; size?: number; onSelect?: () => void; motion?: boolean; highlighted?: boolean }) {
  const mesh = useRef<Mesh>(null);
  const clouds = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const texture = useMemo(() => makeTexture(planet), [planet]);
  useFrame((_, delta) => {
    if (motion && mesh.current) mesh.current.rotation.y += delta * (planet.name === "Jupiter" ? 0.22 : 0.11);
    if (motion && clouds.current) clouds.current.rotation.y += delta * 0.16;
    if (mesh.current) {
      const target = hovered ? 1.08 : 1;
      mesh.current.scale.lerp(new THREE.Vector3(target, target, target), Math.min(1, delta * 6));
    }
  });
  return (
    <group rotation={[0, 0, Number.parseFloat(planet.axialTilt) * Math.PI / 180]}>
      <mesh ref={mesh} onClick={onSelect} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)} castShadow>
        <sphereGeometry args={[size, 64, 64]} />
        <meshStandardMaterial map={texture} roughness={0.72} metalness={0.03} bumpMap={texture} bumpScale={0.035} />
      </mesh>
      <mesh scale={1.045}>
        <sphereGeometry args={[size, 48, 48]} />
        <meshBasicMaterial color={planet.accent} transparent opacity={highlighted ? 0.17 : hovered ? 0.11 : 0.045} side={THREE.BackSide} />
      </mesh>
      {planet.name === "Earth" && (
        <mesh ref={clouds} scale={1.012}>
          <sphereGeometry args={[size, 48, 48]} />
          <meshPhongMaterial color="#e7f5ff" transparent opacity={0.08} depthWrite={false} />
        </mesh>
      )}
      {planet.name === "Saturn" && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[size * 1.35, size * 2.15, 96]} />
          <meshStandardMaterial color="#cbbd9a" transparent opacity={0.68} side={THREE.DoubleSide} roughness={0.8} />
        </mesh>
      )}
    </group>
  );
}

function Dust({ count = 700 }: { count?: number }) {
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 1) values[i] = (Math.random() - 0.5) * 28;
    return values;
  }, [count]);
  return <Points positions={positions} stride={3}><PointMaterial transparent color="#7edbff" size={0.018} opacity={0.42} sizeAttenuation depthWrite={false} /></Points>;
}

function HeroWorld() {
  const group = useRef<Group>(null);
  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.025;
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.08;
    }
  });
  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight position={[-4, 3, 5]} color="#8edcff" intensity={3.2} />
      <pointLight position={[5, -3, 2]} color="#334cfa" intensity={40} />
      <group ref={group} position={[1.1, 0, 0]} rotation={[0.15, -0.4, -0.12]}>
        <PlanetMesh planet={planets[2]} size={2.15} />
      </group>
      <group position={[-2.4, 1.5, -4]}><PlanetMesh planet={planets[0]} size={0.42} /></group>
      <Stars radius={40} depth={20} count={2600} factor={2.8} saturation={0.3} fade speed={0.25} />
      <Dust />
    </>
  );
}

export function HeroScene() {
  return (
    <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0, 7], fov: 42 }} gl={{ antialias: true, alpha: true }}>
      <Suspense fallback={null}><HeroWorld /></Suspense>
    </Canvas>
  );
}

function CameraRig({ target, bodies, controls }: { target: PlanetData | null; bodies: React.MutableRefObject<(Group | null)[]>; controls: React.MutableRefObject<any> }) {
  const { camera } = useThree();
  useFrame((_, delta) => {
    const targetIndex = target ? planets.indexOf(target) : -1;
    const worldTarget = new THREE.Vector3();
    if (targetIndex >= 0 && bodies.current[targetIndex]) {
      bodies.current[targetIndex]!.getWorldPosition(worldTarget);
      const offset = new THREE.Vector3(Math.max(2.8, target!.size * 5), Math.max(1.5, target!.size * 2.2), Math.max(3.2, target!.size * 5));
      camera.position.lerp(worldTarget.clone().add(offset), Math.min(1, delta * 1.65));
    } else {
      camera.position.lerp(new THREE.Vector3(0, 14, 22), Math.min(1, delta * 1.2));
    }
    controls.current?.target.lerp(worldTarget, Math.min(1, delta * 2));
    controls.current?.update();
  });
  return null;
}

function OrbitPath({ planet }: { planet: PlanetData }) {
  const points = useMemo(() => Array.from({ length: 129 }, (_, index) => {
    const phase = (index / 128) * Math.PI * 2;
    const inclination = planet.inclination * Math.PI / 180;
    const node = planet.ascendingNode * Math.PI / 180;
    const orbitalX = Math.cos(phase) * planet.distance;
    const orbitalZ = Math.sin(phase) * planet.distance;
    return new THREE.Vector3(
      orbitalX * Math.cos(node) - orbitalZ * Math.cos(inclination) * Math.sin(node),
      orbitalZ * Math.sin(inclination),
      orbitalX * Math.sin(node) + orbitalZ * Math.cos(inclination) * Math.cos(node),
    );
  }), [planet]);
  return <Line points={points} color="#5e84a6" transparent opacity={0.26} lineWidth={0.55} />;
}

function AsteroidBelt() {
  const positions = useMemo(() => {
    const count = 520;
    const array = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      const angle = (index / count) * Math.PI * 2 + (index % 17) * 0.03;
      const radius = 8.25 + ((index * 37) % 80) / 100;
      array[index * 3] = Math.cos(angle) * radius;
      array[index * 3 + 1] = ((index * 19) % 40) / 100 - 0.2;
      array[index * 3 + 2] = Math.sin(angle) * radius;
    }
    return array;
  }, []);
  return <Points positions={positions} stride={3}><PointMaterial color="#a69b8b" size={0.035} transparent opacity={0.72} sizeAttenuation depthWrite={false} /></Points>;
}

function Moon() {
  const moon = useRef<Group>(null);
  useFrame((state) => {
    if (!moon.current) return;
    const angle = state.clock.elapsedTime * 0.42;
    moon.current.position.set(Math.cos(angle) * 0.82, 0.08, Math.sin(angle) * 0.82);
  });
  return (
    <group ref={moon} position={[0.82, 0.08, 0]}>
      <mesh><sphereGeometry args={[0.11, 24, 24]} /><meshStandardMaterial color="#aaa8a3" roughness={0.95} /></mesh>
    </group>
  );
}

function SolarWorld({ paused, selected, onSelect, date }: { paused: boolean; selected: PlanetData | null; onSelect: (planet: PlanetData) => void; date: Date }) {
  const refs = useRef<(Group | null)[]>([]);
  const controls = useRef<any>(null);
  const animationDays = useRef(0);
  useEffect(() => { animationDays.current = 0; }, [date]);
  useFrame((state, delta) => {
    if (!paused) animationDays.current += delta * 24;
    refs.current.forEach((group, index) => {
      if (!group) return;
      const planet = planets[index];
      const position = getOrbitalPosition(planet, date, animationDays.current * planet.speed);
      group.position.set(position.x, position.y, position.z);
    });
  });
  return (
    <>
      <ambientLight intensity={0.28} />
      <pointLight position={[0, 0, 0]} intensity={950} color="#ffd28a" distance={32} />
      <mesh>
        <sphereGeometry args={[1.45, 64, 64]} />
        <meshBasicMaterial color="#ffb32c" />
      </mesh>
      <pointLight position={[0, 0, 0]} intensity={18} color="#ff8a29" />
      <AsteroidBelt />
      {planets.map((planet, index) => (
        <group key={planet.name}>
          <OrbitPath planet={planet} />
          <group ref={(node) => { refs.current[index] = node; }} position={[getOrbitalPosition(planet, date).x, getOrbitalPosition(planet, date).y, getOrbitalPosition(planet, date).z]}>
            <PlanetMesh planet={planet} size={planet.size} onSelect={() => onSelect(planet)} motion={!paused} highlighted={selected?.name === planet.name} />
            {planet.name === "Earth" && <Moon />}
            <Html center position={[0, planet.size + 0.42, 0]} distanceFactor={12} style={{ pointerEvents: "none" }}>
              <div className={selected?.name === planet.name ? "planet-label active" : "planet-label"}>{planet.name}</div>
            </Html>
          </group>
        </group>
      ))}
      <Stars radius={70} depth={36} count={3600} factor={3} fade speed={paused ? 0 : 0.2} />
      <Dust count={1100} />
      <CameraRig target={selected} bodies={refs} controls={controls} />
      <OrbitControls ref={controls} enablePan minDistance={2.5} maxDistance={38} makeDefault />
    </>
  );
}

export function SolarSystemScene({ paused, selected, onSelect, date }: { paused: boolean; selected: PlanetData | null; onSelect: (planet: PlanetData) => void; date: Date }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 14, 22], fov: 50 }} gl={{ antialias: true }}>
      <color attach="background" args={["#02040a"]} />
      <Suspense fallback={null}><SolarWorld paused={paused} selected={selected} onSelect={onSelect} date={date} /></Suspense>
    </Canvas>
  );
}

export function PlanetStage({ planet }: { planet: PlanetData }) {
  return (
    <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0, 3.5], fov: 42 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.22} />
      <directionalLight position={[-3, 2, 4]} intensity={3.4} color="#d9f4ff" />
      <pointLight position={[3, -2, 1]} intensity={18} color={planet.accent} />
      <PlanetMesh planet={planet} size={1.1} />
      <Stars radius={20} depth={10} count={700} factor={2} fade speed={0.15} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.3} />
    </Canvas>
  );
}
