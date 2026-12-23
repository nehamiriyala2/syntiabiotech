'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { Bloom, DepthOfField, EffectComposer, Vignette } from '@react-three/postprocessing';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { seg, type Store } from './timeline';

const BG = '#16090B';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);

/** Seeded random, so the film looks the same on every visit. */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function fibonacci(i: number, n: number) {
  const y = 1 - (2 * (i + 0.5)) / n;
  const r = Math.sqrt(1 - y * y);
  const a = i * 2.399963;
  return V(Math.cos(a) * r, y, Math.sin(a) * r);
}

// ---------- geometry ----------

/** Molecule in logo proportions: head radius 1 at the origin, two wavy tails down -y. */
function tailGeometry(segments: number) {
  const tails = [-1, 1].map((side) => {
    const pts = Array.from({ length: 29 }, (_, i) => {
      const t = i / 28;
      return V(side * 0.38 + 0.18 * Math.sin(t * Math.PI * 7), -0.82 - t * 4.3, 0);
    });
    pts.push(V(side * 0.6, -5.3), V(side * 1.2, -4.95));
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.2), segments, 0.12, 6);
  });
  return mergeGeometries(tails);
}

/** Irregular flattened pool of oil. */
function stainGeometry(detail: number) {
  const g = new THREE.SphereGeometry(1, detail, detail / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const a = Math.atan2(z, x);
    const k = 1 + 0.17 * Math.sin(3 * a + 1) + 0.09 * Math.sin(5 * a) + 0.05 * Math.sin(9 * a + 2);
    const ripple = 0.015 * Math.sin(x * 9) * Math.sin(z * 8);
    p.setXYZ(i, x * k, Math.pow(Math.max(y, 0), 0.6) * 0.3 + (y > 0 ? ripple : 0), z * k);
  }
  g.computeVertexNormals();
  return g;
}

/** Rod with a slightly uneven cell wall. */
function rodGeometry(detail: number) {
  const g = new THREE.CapsuleGeometry(0.19, 0.7, detail, detail * 2, detail * 2);
  const p = g.attributes.position;
  const v = V();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = 1 + 0.045 * Math.sin(v.x * 31 + v.y * 17) * Math.sin(v.z * 29 - v.y * 23);
    const waist = 1 - 0.14 * Math.exp(-v.y * v.y * 260);
    p.setXYZ(i, v.x * n * waist + 0.22 * v.y * v.y, v.y, v.z * n * waist);
  }
  g.computeVertexNormals();
  return g;
}

/** Fine grain used as bump on the surface, generated in the browser. */
function grainTexture(u: number, v: number) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(256, 256);
  const r = rng(7);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 90 + r() * 120;
    img.data.set([v, v, v, 255], i);
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(u, v);
  return t;
}

// ---------- camera ----------

const KEYS: [number, THREE.Vector3, THREE.Vector3][] = [
  [0, V(0, 8.5, 10.5), V(0, 0, 0)],
  [0.2, V(1.6, 4.3, 7.8), V(0, 0.2, 0)],
  [0.4, V(-2.2, 3.4, 6.6), V(0, 0.6, 0)],
  [0.58, V(0.6, 3.6, 6), V(0, 0.8, 0)],
  [0.76, V(0, 5, 10), V(0, 1.6, 0)],
  [0.9, V(0, 3, 7), V(0, 3, 0)],
];
const CAM_END = 7;
const FOV = 35;

function cameraAt(p: number, pos: THREE.Vector3, target: THREE.Vector3) {
  let i = 0;
  while (i < KEYS.length - 2 && p > KEYS[i + 1][0]) i++;
  const [a, pa, ta] = KEYS[i];
  const [b, pb, tb] = KEYS[i + 1];
  const t = seg(p, a, b);
  pos.lerpVectors(pa, pb, t);
  target.lerpVectors(ta, tb, t);
}

// ---------- the film ----------

function Film({ store, lite }: { store: Store; lite: boolean }) {
  const N_DROPS = lite ? 6 : 9;
  const PER_DROP = lite ? 18 : 30;
  const N_HERO = lite ? 30 : 40; // the first 12 become the logo
  const N_BUGS = lite ? 8 : 14;
  const TOTAL = N_HERO + (N_DROPS - 1) * PER_DROP;

  const get = useThree((s) => s.get);
  const invalidate = useThree((s) => s.invalidate);

  const data = useMemo(() => {
    const r = rng(11);
    const bugs = Array.from({ length: N_BUGS }, (_, i) => {
      const a = (i / N_BUGS) * Math.PI * 2 + r() * 0.4;
      const near = 2.9 + r() * 1.1;
      return {
        from: V(Math.cos(a) * 13, 1 + r() * 4, Math.min(Math.sin(a) * 13, 3)),
        exit: V(Math.cos(a) * 15, 2 + r() * 4, -5 - r() * 7),
        to: V(Math.cos(a) * near, 0.35 + r() * 0.9, Math.sin(a) * near * 0.8),
        rot: new THREE.Euler(Math.PI / 2 + (r() - 0.5) * 0.7, 0, -a + Math.PI / 2 + (r() - 0.5)),
        delay: r() * 0.05,
        flagella: Array.from({ length: lite ? 3 : 5 }, () => {
          const start = V((r() - 0.5) * 0.3, (r() - 0.5) * 0.8, (r() - 0.5) * 0.3);
          const dir = V(r() - 0.5, -0.4 - r(), r() - 0.5).normalize();
          const side = V(r() - 0.5, r() - 0.5, r() - 0.5).cross(dir).normalize();
          const pts = Array.from({ length: 14 }, (_, k) =>
            start.clone().addScaledVector(dir, k * 0.075).addScaledVector(side, Math.sin(k * 0.9) * 0.07));
          return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 28, 0.009, 4);
        }),
      };
    });

    // Droplet 0 is the hero micelle that turns into the logo.
    const drops = Array.from({ length: N_DROPS }, (_, i) => {
      if (i === 0) return { from: V(0, 0.45, 0), to: V(0, 3, 0), r: 0.55 };
      const a = (i / (N_DROPS - 1)) * Math.PI * 2 + 0.3;
      const d = 1.3 + r() * 1.3;
      return {
        from: V(Math.cos(a) * d, 0.35, Math.sin(a) * d * 0.85),
        to: V(Math.cos(a) * (d + 2.4), 2.2 + r() * 3.6, Math.sin(a) * d - r() * 2.5),
        r: 0.24 + r() * 0.2,
      };
    });

    const molecules = Array.from({ length: TOTAL }, (_, i) => {
      const drop = i < N_HERO ? 0 : 1 + Math.floor((i - N_HERO) / PER_DROP);
      const k = i < N_HERO ? i : (i - N_HERO) % PER_DROP;
      const normal = fibonacci(k, drop === 0 ? N_HERO : PER_DROP);
      return {
        drop,
        k,
        normal,
        slot: new THREE.Quaternion().setFromUnitVectors(UP, normal),
        free: new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 6, r() * 6, r() * 6)),
        bug: Math.floor(r() * N_BUGS),
        cloud: V((r() - 0.5) * 7, 0.7 + r() * 2.2, (r() - 0.5) * 5),
        emit: 0.32 + r() * 0.08,
        dock: 0.47 + r() * 0.07,
      };
    });
    return { bugs, drops, molecules };
  }, [N_BUGS, N_DROPS, N_HERO, PER_DROP, TOTAL, lite]);

  const geo = useMemo(
    () => ({
      head: new THREE.SphereGeometry(1, lite ? 14 : 22, lite ? 10 : 16),
      tail: tailGeometry(lite ? 24 : 44),
      stain: stainGeometry(lite ? 64 : 128),
      rod: rodGeometry(lite ? 10 : 18),
      drop: new THREE.SphereGeometry(1, lite ? 24 : 40, lite ? 16 : 28),
      ring: new THREE.TorusGeometry(10.62, 0.46, 20, 160),
      grain: grainTexture(14, 14),
      cell: grainTexture(2, 2),
    }),
    [lite],
  );

  const heads = useRef<THREE.InstancedMesh>(null!);
  const tails = useRef<THREE.InstancedMesh>(null!);
  const bugRefs = useRef<(THREE.Group | null)[]>([]);
  const dropRefs = useRef<(THREE.Mesh | null)[]>([]);
  const stain = useRef<THREE.Group>(null!);
  const floor = useRef<THREE.Mesh>(null!);
  const ring = useRef<THREE.Mesh>(null!);
  const dof = useRef<any>(null);
  const focus = useMemo(() => V(), []);

  useEffect(() => {
    store.invalidate = invalidate;
    invalidate();
    // The environment map and effects finish a moment after mount; draw again then.
    const timers = [100, 400, 1200].map((ms) => window.setTimeout(() => invalidate(), ms));
    return () => {
      timers.forEach(clearTimeout);
      store.invalidate = undefined;
    };
  }, [store, invalidate]);

  const tmp = useMemo(
    () => ({
      m: new THREE.Matrix4(), q: new THREE.Quaternion(), s: V(), a: V(), b: V(), c: V(),
      camPos: V(), target: V(), centre: V(), logo: V(),
      flat: new THREE.Quaternion(), axis: V(0, 0, 1),
      centres: Array.from({ length: 9 }, () => V()),
      bugPos: Array.from({ length: 14 }, () => V()),
    }),
    [],
  );

  useFrame(() => {
    const { camera, size } = get();
    const p = store.p;
    const morph = seg(p, 0.81, 0.93);
    const aspect = size.width / size.height;
    // Pull back on narrow screens so the stain still fits.
    const fit = 1 + (Math.max(1, 1.1 / aspect) - 1) * (1 - morph);

    cameraAt(p, tmp.camPos, tmp.target);
    camera.position.copy(tmp.camPos).sub(tmp.target).multiplyScalar(fit).add(tmp.target);
    camera.lookAt(tmp.target);
    // Fog follows the pull-back, otherwise phones lose the whole scene in it.
    const fog = get().scene.fog as THREE.Fog;
    fog.near = 12 * fit;
    fog.far = 34 * fit;

    // Where the logo ring must sit so that it lines up with the SVG overlay.
    const perPx = (2 * CAM_END * Math.tan((FOV * Math.PI) / 360)) / size.height;
    const logoScale = (store.emblem.r * perPx) / 10.62;
    tmp.logo.set(store.emblem.x * perPx, 3 - store.emblem.y * perPx, 0);

    // Bacteria: drift in, reach the oil, leave.
    data.bugs.forEach((bug, i) => {
      const g = bugRefs.current[i];
      const enter = seg(p, 0.12 + bug.delay, 0.3 + bug.delay);
      const leave = seg(p, 0.66 + bug.delay, 0.8);
      const pos = tmp.bugPos[i].lerpVectors(bug.from, bug.to, enter).lerp(bug.exit, leave);
      pos.y += Math.sin(p * 30 + i) * 0.12;
      if (!g) return;
      g.position.copy(pos);
      g.rotation.set(bug.rot.x + p * 1.5 * (i % 2 ? 1 : -1), bug.rot.y, bug.rot.z + Math.sin(p * 9 + i) * 0.25);
      g.visible = enter > 0 && leave < 1;
    });

    // The pool shrinks as the droplets bead out of it.
    const pool = 1 - seg(p, 0.5, 0.72);
    stain.current.scale.setScalar(Math.max(0.0001, pool));
    stain.current.visible = pool > 0.001;

    const bead = seg(p, 0.48, 0.6);
    data.drops.forEach((d, i) => {
      const lift = seg(p, 0.64 + (i % 4) * 0.012, 0.86);
      const c = tmp.centres[i].lerpVectors(d.from, d.to, lift);
      if (i === 0) c.lerp(tmp.logo, morph);
      const mesh = dropRefs.current[i];
      if (!mesh) return;
      const size_ = d.r * bead * (i === 0 ? 1 - morph : 1 - seg(p, 0.8, 0.9));
      mesh.position.copy(c);
      mesh.scale.setScalar(Math.max(0.0001, size_));
      mesh.visible = size_ > 0.001;
    });

    data.molecules.forEach((mol, i) => {
      const d = data.drops[mol.drop];
      const hero = mol.drop === 0;
      const emit = seg(p, mol.emit, mol.emit + 0.07);
      const dock = seg(p, mol.dock, mol.dock + 0.11);
      let s = d.r * 0.13;
      const pos = tmp.a.lerpVectors(tmp.bugPos[mol.bug], mol.cloud, emit);
      tmp.b.copy(mol.normal).multiplyScalar(d.r * 1.4 * (hero ? 1.05 : 1)).add(tmp.centres[mol.drop]);
      pos.lerp(tmp.b, dock);
      tmp.q.slerpQuaternions(mol.free, mol.slot, dock);
      let visible = emit;

      if (hero && mol.k < 12) {
        // Turn into the flat, twelve-spoke logo (clockwise from 12 o'clock).
        const a = (mol.k * Math.PI) / 6;
        const finalS = THREE.MathUtils.lerp(s, logoScale, morph);
        tmp.c.set(Math.sin(a), Math.cos(a), 0).multiplyScalar(7.62 * finalS).add(tmp.centres[0]);
        pos.lerp(tmp.c, morph);
        tmp.flat.setFromAxisAngle(tmp.axis, -a);
        tmp.q.slerp(tmp.flat, morph);
        s = finalS;
      } else {
        visible *= 1 - (hero ? seg(p, 0.8, 0.87) : seg(p, 0.8, 0.9));
      }

      tmp.m.compose(pos, tmp.q, tmp.s.setScalar(Math.max(0.00001, s * visible)));
      heads.current.setMatrixAt(i, tmp.m);
      tails.current.setMatrixAt(i, tmp.m);
    });
    heads.current.instanceMatrix.needsUpdate = true;
    tails.current.instanceMatrix.needsUpdate = true;

    const ringIn = seg(p, 0.87, 0.93);
    ring.current.position.copy(tmp.logo);
    ring.current.scale.setScalar(Math.max(0.00001, logoScale * (1.5 - 0.5 * ringIn)));
    ring.current.visible = ringIn > 0;

    const floorOpacity = 1 - seg(p, 0.82, 0.9);
    (floor.current.material as THREE.MeshStandardMaterial).opacity = floorOpacity;
    floor.current.visible = floorOpacity > 0;

    if (dof.current) {
      focus.copy(tmp.target);
      dof.current.target = focus;
      dof.current.bokehScale = 4 * (1 - morph);
    }
  });

  return (
    <>
      <color attach="background" args={[BG]} />
      <fog attach="fog" args={[BG, 12, 34]} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[-5, 7, 3]} intensity={2.2} color="#ffe6c4" />
      <directionalLight position={[6, 3, -6]} intensity={2.6} color="#dc2127" />

      <Environment resolution={128} frames={1}>
        <color attach="background" args={['#0d0506']} />
        <Lightformer intensity={1.6} position={[0, 7, -5]} scale={[14, 5, 1]} color="#ffe9c2" />
        <Lightformer intensity={3} position={[0, 6, 4]} scale={[10, 0.5, 1]} color="#ffffff" />
        <Lightformer intensity={5} position={[-4, 5, 2]} scale={[6, 2, 1]} color="#fff1d8" />
        <Lightformer intensity={2} position={[5, 2, -3]} scale={[2, 6, 1]} color="#e0484d" />
        <Lightformer intensity={1.5} position={[0, 1, 7]} scale={[8, 1, 1]} color="#f3df9a" />
        <Lightformer form="ring" intensity={3} position={[2, 6, -2]} scale={2.5} color="#ffffff" />
      </Environment>

      <mesh ref={floor} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#1b0c0e" roughness={0.66} metalness={0.2} bumpMap={geo.grain} bumpScale={0.6} transparent envMapIntensity={0.5} />
      </mesh>

      <group ref={stain}>
        {[
          [0, 0, 2.7],
          [3.3, 1.1, 0.32],
          [-3.1, -1.6, 0.22],
          [-2.4, 2.3, 0.14],
        ].map(([x, z, s], i) => (
          <mesh key={i} geometry={geo.stain} position={[x, 0.01, z]} scale={s} rotation-y={i * 2}>
            <meshPhysicalMaterial color="#6e4306" emissive="#1c0e00" roughness={0.015} metalness={0.6}
              clearcoat={1} clearcoatRoughness={0.03} iridescence={lite ? 0 : 0.7} iridescenceIOR={1.4}
              envMapIntensity={2.6} />
          </mesh>
        ))}
      </group>

      {data.drops.map((_, i) => (
        <mesh key={i} geometry={geo.drop} ref={(m) => { dropRefs.current[i] = m; }}>
          <meshPhysicalMaterial color="#b98420" emissive="#3a2003" roughness={0.04} metalness={0.2} clearcoat={1}
            iridescence={lite ? 0 : 0.6} transparent opacity={0.72} depthWrite={false} envMapIntensity={1.8} />
        </mesh>
      ))}

      {data.bugs.map((bug, i) => (
        <group key={i} ref={(g) => { bugRefs.current[i] = g; }}>
          <mesh geometry={geo.rod}>
            <meshPhysicalMaterial color="#a8655a" emissive="#2c070a" roughness={0.55} clearcoat={0.35}
              clearcoatRoughness={0.4} bumpMap={geo.cell} bumpScale={1.4} sheen={1} sheenColor="#f3df9a" sheenRoughness={0.4} />
          </mesh>
          {bug.flagella.map((f, k) => (
            <mesh key={k} geometry={f}>
              <meshStandardMaterial color="#d9a08f" emissive="#3a1412" roughness={0.6} transparent opacity={0.7} />
            </mesh>
          ))}
        </group>
      ))}

      <instancedMesh ref={heads} args={[geo.head, undefined, TOTAL]} frustumCulled={false}>
        <meshPhysicalMaterial color="#c91a20" emissive="#3a0305" roughness={0.25} clearcoat={1} />
      </instancedMesh>
      <instancedMesh ref={tails} args={[geo.tail, undefined, TOTAL]} frustumCulled={false}>
        <meshStandardMaterial color="#e3bd5c" emissive="#3d2c08" roughness={0.3} metalness={0.8} />
      </instancedMesh>

      <mesh ref={ring} geometry={geo.ring}>
        <meshStandardMaterial color="#e3bd5c" emissive="#3d2c08" roughness={0.25} metalness={0.85} />
      </mesh>

      {!lite && (
        <EffectComposer multisampling={4}>
          <DepthOfField ref={dof} focalLength={0.03} bokehScale={4} height={480} />
          <Bloom mipmapBlur intensity={0.35} luminanceThreshold={0.85} />
          <Vignette darkness={0.55} offset={0.25} />
        </EffectComposer>
      )}
    </>
  );
}

export default function Scene({ store, lite, onReady }: { store: Store; lite: boolean; onReady: () => void }) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, lite ? 1.4 : 1.75]}
      camera={{ fov: FOV, near: 0.1, far: 80, position: [0, 8.5, 10.5] }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      onCreated={() => window.setTimeout(onReady, 500)}
      aria-hidden
    >
      <Film store={store} lite={lite} />
    </Canvas>
  );
}
