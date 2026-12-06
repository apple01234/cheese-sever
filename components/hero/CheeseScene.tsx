"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/* ---------- 복셀 치즈 데이터 ---------- */

type Voxel = { x: number; y: number; z: number; shade: number };

const W = 14; // 가로 (x)
const D = 14; // 깊이 (z) — 삼각형 쐐기 모양
const H = 8; // 높이 (y)

// 치즈 구멍 (중심, 반지름)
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
// 회전 중심을 쐐기의 무게중심에 맞춤
const CENTER = VOXELS.reduce(
  (a, v) => a.set(a.x + v.x / VOXELS.length, a.y + v.y / VOXELS.length, a.z + v.z / VOXELS.length),
  new THREE.Vector3(),
);
const CHEESE = new THREE.Color("#ffc93c");
const CHEESE_TOP = new THREE.Color("#ffe07a");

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
    // 클릭하면 빙글 — 점점 감속
    spinRef.current = THREE.MathUtils.damp(spinRef.current, 0, 2.5, delta);
    g.rotation.y += delta * (0.25 + spinRef.current);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.35 - pointer.y * 0.25, 4, delta);
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, pointer.x * 0.12, 4, delta);
    g.position.y = Math.sin(clock.elapsedTime * 1.2) * 0.4;
  });

  return (
    <group ref={group} scale={0.3}>
      <instancedMesh ref={mesh} args={[undefined, undefined, voxels.length]} castShadow receiveShadow>
        <boxGeometry args={[0.96, 0.96, 0.96]} />
        <meshStandardMaterial roughness={0.55} metalness={0.05} />
      </instancedMesh>
    </group>
  );
}

/* ---------- 떠다니는 치즈 조각 ---------- */

const CRUMBS = 46;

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
          radius: 5 + r(1) * 6,
          angle: r(2) * Math.PI * 2,
          y: (r(3) - 0.5) * 9,
          speed: 0.05 + r(4) * 0.15,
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
      const y = ((s.y + t * s.speed * 3 + 4.5) % 9) - 4.5;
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
      <meshStandardMaterial color="#ffd45c" emissive="#f5a300" emissiveIntensity={0.35} roughness={0.4} />
    </instancedMesh>
  );
}

/* ---------- 캔버스 ---------- */

export default function CheeseScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const spinRef = useRef(0);
  const [visible, setVisible] = useState(true);

  // 화면 밖에 있으면 렌더 루프 정지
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
      className="h-full w-full cursor-grab active:cursor-grabbing"
      onPointerDown={() => {
        spinRef.current += 6;
      }}
      title="클릭해서 돌려보세요!"
    >
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 2]}
        shadows="percentage"
        camera={{ position: [0, 1.5, 11], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.55} />
        <hemisphereLight args={["#fff3c4", "#3a2a10", 0.6]} />
        <directionalLight position={[5, 8, 6]} intensity={2.2} castShadow />
        <pointLight position={[-6, -2, 4]} intensity={14} color="#ff9d00" />
        <VoxelCheese spinRef={spinRef} />
        <Crumbs />
      </Canvas>
    </div>
  );
}
