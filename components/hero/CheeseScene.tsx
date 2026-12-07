"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/* ---------- 복셀 치즈 데이터 ---------- */

type Voxel = { x: number; y: number; z: number; shade: number };

const W = 14;
const D = 14;
const H = 8;

const HOLES: [number, number, number, number][] = [
  [4, 4, 0, 1.9],
  [10, 2, 0, 1.4],
  [13, 5, 3, 1.3],
  [7, 6.5, 2, 1.6],
  [3, 1, 2.5, 1.2],
  [9, 7, 5, 1.3],
  [15, 3, 7, 1.1],
];

function buildCheese(): Voxel[] {
  const voxels: Voxel[] = [];
  for (let x = 0; x < W; x++) {
    const depth = Math.ceil(((x + 1) / W) * D);
    for (let z = 0; z < depth; z++) {
      for (let y = 0; y < H; y++) {
        const inHole = HOLES.some(
          ([hx, hy, hz, r]) => (x - hx) ** 2 + (y - hy) ** 2 + (z - hz) ** 2 < r * r,
        );
        if (inHole) continue;
        const top = y === H - 1;
        voxels.push({ x, y, z, shade: top ? 1 : 0.88 + ((x * 7 + y * 13 + z * 5) % 10) / 90 });
      }
    }
  }
  return voxels;
}

const VOXELS = buildCheese();
const CENTER = VOXELS.reduce(
  (a, v) => a.set(a.x + v.x / VOXELS.length, a.y + v.y / VOXELS.length, a.z + v.z / VOXELS.length),
  new THREE.Vector3(),
);
const CHEESE = new THREE.Color("#ffd02c");
const CHEESE_TOP = new THREE.Color("#fff099");

function VoxelCheese({ spinRef }: { spinRef: React.RefObject<number> }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const group = useRef<THREE.Group>(null);
  const voxels = VOXELS;

  useLayoutEffect(() => {
    const m = mesh.current;
    if (!m) return;
    const o = new THREE.Object3D();
    const c = new THREE.Color();
    voxels.forEach((v, i) => {
      o.position.set(v.x - CENTER.x, v.y - CENTER.y, v.z - CENTER.z);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      c.copy(v.shade === 1 ? CHEESE_TOP : CHEESE).multiplyScalar(v.shade === 1 ? 1 : v.shade);
      m.setColorAt(i, c);
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [voxels]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const { pointer, clock } = state;
    spinRef.current = THREE.MathUtils.damp(spinRef.current, 0, 2.4, delta);
    g.rotation.y += delta * (0.28 + spinRef.current);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.34 - pointer.y * 0.25, 4, delta);
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, pointer.x * 0.14, 4, delta);
    g.position.y = Math.sin(clock.elapsedTime * 1.3) * 0.36;
  });

  return (
    <group ref={group} scale={0.31}>
      <instancedMesh ref={mesh} args={[undefined, undefined, voxels.length]} castShadow receiveShadow>
        <boxGeometry args={[0.96, 0.96, 0.96]} />
        <meshStandardMaterial roughness={0.48} metalness={0.08} />
      </instancedMesh>
    </group>
  );
}

/* ---------- 떠다니는 치즈 조각 ---------- */

const CRUMBS = 44;

function Crumbs() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const seeds = useMemo(
    () =>
      Array.from({ length: CRUMBS }, (_, i) => {
        const r = (n: number) => {
          const s = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
          return s - Math.floor(s);
        };
        return {
          radius: 5.2 + r(1) * 5.6,
          angle: r(2) * Math.PI * 2,
          y: (r(3) - 0.5) * 8.5,
          speed: 0.05 + r(4) * 0.16,
          size: 0.12 + r(5) * 0.22,
          spin: r(6) * 2,
        };
      }),
    [],
  );
  const o = useMemo(() => new THREE.Object3D(), []);

  useFrame(({ clock }) => {
    const m = mesh.current;
    if (!m) return;
    const t = clock.elapsedTime;
    seeds.forEach((s, i) => {
      const a = s.angle + t * s.speed;
      const y = ((s.y + t * s.speed * 2.8 + 4.25) % 8.5) - 4.25;
      o.position.set(Math.cos(a) * s.radius, y, Math.sin(a) * s.radius - 2);
      o.rotation.set(t * s.spin, t * s.spin * 0.7, 0);
      o.scale.setScalar(s.size);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, CRUMBS]}>
      <boxGeometry />
      <meshStandardMaterial color="#ffd02c" emissive="#f59e0b" emissiveIntensity={0.45} roughness={0.38} />
    </instancedMesh>
  );
}

/* ---------- 캔버스 ---------- */

export default function CheeseScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const spinRef = useRef(0);
  const [visible, setVisible] = useState(true);
  const [spins, setSpins] = useState(0);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={wrap}
      className="relative h-full w-full cursor-grab active:cursor-grabbing"
      onPointerDown={() => {
        spinRef.current += 6.5;
        setSpins((c) => c + 1);
      }}
      title="클릭해서 입체 치즈를 돌려보세요!"
    >
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 2]}
        shadows="percentage"
        camera={{ position: [0, 1.4, 10.6], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.65} />
        <hemisphereLight args={["#fff8db", "#1b2645", 0.75]} />
        <directionalLight position={[5, 8, 6]} intensity={2.3} castShadow />
        {/* 서브컬처 림 라이트: 치지직 에메랄드 + 스카이 포인트 */}
        <pointLight position={[-6, -2, 4]} intensity={14} color="#00e676" />
        <pointLight position={[6, -3, -4]} intensity={10} color="#38bdf8" />
        <VoxelCheese spinRef={spinRef} />
        <Crumbs />
      </Canvas>

      <div className="pointer-events-none absolute right-4 bottom-4 flex items-center gap-2 rounded-lg border border-cheese/30 bg-ink/80 px-3 py-1.5 text-xs font-bold text-paper/85 backdrop-blur">
        <span className="h-2 w-2 rounded-full bg-grass" />
        <span>{spins > 0 ? `치즈 회전 ×${spins}` : "클릭하면 빙글 돌아가요"}</span>
      </div>
    </div>
  );
}
