/**
 * The R&D cleaning story in 3D. Everything that changes is a function of the scroll progress p
 * (0 to 6, one unit per stage), so it runs forwards and backwards and never resets; the clock
 * only adds the movement of the water and the jitter of things suspended in it.
 * It is an illustration: shapes and sizes are not to scale.
 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MarchingCubes } from 'three/examples/jsm/objects/MarchingCubes.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
const span = (p: number, a: number, b: number) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = THREE.MathUtils.lerp;
const UP = V(0, 1, 0);

/** the same numbers on every visit */
function seeded(seed: number) {
  return () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
}

/** a sphere, coloured, placed: the atom every molecule here is built from */
function atom(at: THREE.Vector3, r: number, color: number, detail = 1) {
  const g = new THREE.IcosahedronGeometry(r, detail);
  g.translate(at.x, at.y, at.z);
  const c = new THREE.Color(color);
  const n = g.attributes.position.count;
  const colors = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) colors.set([c.r, c.g, c.b], i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  // smooth shading: a sphere's normal points away from its centre
  const pos = g.attributes.position as THREE.BufferAttribute;
  const nor = g.attributes.normal as THREE.BufferAttribute;
  for (let i = 0; i < n; i++) {
    const v = V().fromBufferAttribute(pos, i).sub(at).normalize();
    nor.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}

/** a hydrocarbon tail: a zigzag of carbons going up the y axis from (x, y0) */
const tail = (x: number, y0: number, carbons: number, lean: number, color: number) =>
  Array.from({ length: carbons }, (_, i) => atom(V(x + (i % 2 ? 0.034 : -0.034) + lean * i, y0 + i * 0.062, 0), 0.046, color));

/** molecules are drawn head at the origin, tail up +y */
function surfactant() {
  const head = [atom(V(), 0.105, 0xe9c14a, 2)];
  for (const [x, y, z] of [[0.09, -0.05, 0], [-0.07, -0.06, 0.06], [-0.02, -0.04, -0.09]]) head.push(atom(V(x, y, z), 0.055, 0xd9534a));
  return mergeGeometries([...head, ...tail(0, 0.12, 8, 0, 0xcfd6dc)])!;
}
/** rhamnolipid type: two sugar rings for a head, two fatty tails */
function rhamnolipid() {
  const parts: THREE.BufferGeometry[] = [];
  for (const cx of [-0.11, 0.11]) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      parts.push(atom(V(cx + Math.cos(a) * 0.075, Math.sin(a) * 0.075 - 0.03, (i % 2) * 0.03), 0.047, i ? 0x37b39a : 0xd9534a));
    }
  }
  return mergeGeometries([...parts, ...tail(-0.06, 0.08, 7, -0.006, 0x9fd8c8), ...tail(0.06, 0.08, 7, 0.006, 0x9fd8c8)])!;
}
/** lipopeptide type: a ring of amino acids for a head, one branched tail */
function lipopeptide() {
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    parts.push(atom(V(Math.cos(a) * 0.14, -0.05 + Math.sin(a * 2) * 0.025, Math.sin(a) * 0.14), 0.07, i % 3 ? 0x8f7bd6 : 0xd9534a));
  }
  return mergeGeometries([...parts, ...tail(0, 0.06, 9, 0, 0xc9bff0), atom(V(0.08, 0.56, 0), 0.045, 0xc9bff0)])!;
}

/** a folded protein as a space-filling body: overlapping residues gathered into domains */
function protein(domains: [number, number, number, number][], color: number, seed: number) {
  const rand = seeded(seed);
  const base = new THREE.Color(color);
  const parts: THREE.BufferGeometry[] = [];
  for (const [x, y, z, r] of domains) {
    const n = Math.round(r * 260);
    for (let i = 0; i < n; i++) {
      const dir = V(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize();
      const tint = base.clone().offsetHSL((rand() - 0.5) * 0.04, 0, (rand() - 0.5) * 0.14);
      parts.push(atom(dir.multiplyScalar(r * (0.6 + rand() * 0.4)).add(V(x, y, z)), 0.075 + rand() * 0.02, tint.getHex()));
    }
  }
  return mergeGeometries(parts)!;
}

/** sugar ring, the unit of starch and cellulose */
const ring = (at: THREE.Vector3, color: number) =>
  Array.from({ length: 6 }, (_, i) => atom(V(at.x + Math.cos((i / 6) * Math.PI * 2) * 0.09, at.y + (i % 2) * 0.025, at.z + Math.sin((i / 6) * Math.PI * 2) * 0.09), 0.052, i ? color : 0xd9534a));

/** residues come as separate fragments, so the matching enzyme can take them apart */
function fragments(kind: 'protein' | 'fat' | 'starch' | 'cellulose') {
  const rand = seeded(kind.length * 977 + 13);
  return Array.from({ length: kind === 'cellulose' ? 6 : 7 }, (_, f) => {
    const parts: THREE.BufferGeometry[] = [];
    if (kind === 'protein') {
      // a short folded chain
      const at = V();
      for (let i = 0; i < 16; i++) {
        at.add(V(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize().multiplyScalar(0.085)).multiplyScalar(0.93);
        parts.push(atom(at.clone(), 0.07, i % 4 ? 0xc4566a : 0xe39aa5));
      }
    } else if (kind === 'fat') {
      // a triglyceride: a glycerol spine carrying three fatty chains
      for (let k = 0; k < 3; k++) {
        parts.push(atom(V(k * 0.08 - 0.08, 0, 0), 0.06, 0xd9534a));
        for (let i = 1; i < 6; i++) parts.push(atom(V(k * 0.08 - 0.08 + (i % 2 ? 0.02 : -0.02), 0, i * 0.065), 0.047, 0xf0c35c));
      }
    } else if (kind === 'starch') {
      // a branching chain
      for (let i = 0; i < 3; i++) parts.push(...ring(V(i * 0.19 - 0.19, Math.sin(i * 1.7) * 0.05, 0), 0xc7cf86));
      if (f % 2) parts.push(...ring(V(0, 0.05, 0.19), 0xc7cf86));
    } else {
      // straight chains lying side by side, as in a fibril
      for (let row = 0; row < 2; row++) for (let i = 0; i < 4; i++) parts.push(...ring(V(i * 0.19 - 0.28, 0, row * 0.2 - 0.1), 0x9fc3a0));
    }
    const g = mergeGeometries(parts)!;
    g.rotateY(rand() * (kind === 'cellulose' ? 0.25 : 6.3));
    return { g, home: V((rand() - 0.5) * 0.75, 0.08 + rand() * (kind === 'cellulose' ? 0.05 : 0.22), (rand() - 0.5) * 0.65), away: V((rand() - 0.5) * 1.3, 0.35 + rand() * 0.9, (rand() - 0.5) * 0.9), spin: rand() * 6 - 3 };
  });
}

/** fine surface grain, used as a bump map so that light catches the substrate */
function grain() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const x = c.getContext('2d')!;
  const rand = seeded(91);
  x.fillStyle = '#808080';
  x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 9000; i++) {
    const v = Math.floor(70 + rand() * 120);
    x.fillStyle = `rgba(${v},${v},${v},.55)`;
    x.beginPath();
    x.arc(rand() * 512, rand() * 512, 0.6 + rand() * rand() * 5, 0, 7);
    x.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 1.6);
  return t;
}

function backdrop() {
  const c = document.createElement('canvas');
  c.width = 8;
  c.height = 256;
  const x = c.getContext('2d')!;
  const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#241019');
  g.addColorStop(0.55, '#3a2330');
  g.addColorStop(1, '#120a0e');
  x.fillStyle = g;
  x.fillRect(0, 0, 8, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export type Label = { id: string; text: string; from: number; to: number };
export const LABELS: Label[] = [
  { id: 'oil', text: 'Oily film', from: 0, to: 2 },
  { id: 'surface', text: 'Textured surface', from: 0, to: 1 },
  { id: 'water', text: 'Water', from: 0, to: 1 },
  { id: 'angle', text: 'Contact angle θ decreasing', from: 1, to: 2 },
  { id: 'head', text: 'Hydrophilic head', from: 2, to: 3 },
  { id: 'tail', text: 'Hydrophobic tail', from: 2, to: 3 },
  { id: 'rhamno', text: 'Rhamnolipid type', from: 2, to: 3 },
  { id: 'lipo', text: 'Lipopeptide type', from: 2, to: 3 },
  { id: 'protease', text: 'Protease → protein', from: 3, to: 4 },
  { id: 'lipase', text: 'Lipase → fat', from: 3, to: 4 },
  { id: 'amylase', text: 'Amylase → starch', from: 3, to: 4 },
  { id: 'cellulase', text: 'Cellulase → cellulose', from: 3, to: 4 },
  { id: 'droplet', text: 'Dispersed oil droplet', from: 4, to: 5 },
  { id: 'flow', text: 'Rinse flow →', from: 5, to: 6 },
  { id: 'clean', text: 'Cleaner surface; traces can remain', from: 5, to: 6 },
];

export function createScene(canvas: HTMLCanvasElement, rich: boolean) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  let shadowAt = -1;
  let scale = 1;

  const scene = new THREE.Scene();
  scene.background = backdrop();
  scene.fog = new THREE.Fog(0x2a1822, 15, 27);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  const sun = new THREE.DirectionalLight(0xfff0dc, 2.4);
  sun.position.set(-4, 8, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(rich ? 1024 : 512);
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 5, bottom: -5 });
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0004;
  const rim = new THREE.DirectionalLight(0x9fd4e6, 1.3);
  rim.position.set(5, 3, -6);
  scene.add(sun, rim, new THREE.HemisphereLight(0xdfe9ee, 0x2a1418, 0.55));

  const molecule = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3 });
  const shaded = (mesh: THREE.Mesh) => { mesh.castShadow = true; mesh.receiveShadow = true; return mesh; };

  // ── substrate: a grained slab; the stain it carries is painted into its colours ──
  const slabGeo = new THREE.BoxGeometry(11.6, 0.9, 5.2, 120, 1, 60);
  slabGeo.translate(0, -0.45, 0);
  const slabPos = slabGeo.attributes.position as THREE.BufferAttribute;
  const rand = seeded(5);
  for (let i = 0; i < slabPos.count; i++) if (slabPos.getY(i) > -0.001) slabPos.setY(i, (rand() - 0.5) * 0.028);
  slabGeo.computeVertexNormals();
  const slabColor = new Float32Array(slabPos.count * 3);
  slabGeo.setAttribute('color', new THREE.BufferAttribute(slabColor, 3));
  const bump = grain();
  const slab = shaded(new THREE.Mesh(slabGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.25, bumpMap: bump, bumpScale: 1.4, roughnessMap: bump })));
  scene.add(slab);
  let painted = -1;
  const clean = new THREE.Color(0x8d949a);
  const dirty = new THREE.Color(0x4a3520);
  const paintSlab = (stain: number) => {
    if (Math.abs(stain - painted) < 0.004) return;
    painted = stain;
    const c = new THREE.Color();
    for (let i = 0; i < slabPos.count; i++) {
      const x = slabPos.getX(i);
      const z = slabPos.getZ(i);
      // ragged edge, darkest where the film lies: the shade between oil and surface
      const d = Math.hypot((x + 0.1) / 2.7, z / 1.7) + 0.13 * Math.sin(x * 3.1 + z * 2.3) + 0.08 * Math.sin(z * 6.7 - x * 4.9);
      c.copy(clean).lerp(dirty, clamp((1.12 - d) * 2.2) * stain);
      slabColor.set([c.r, c.g, c.b], i * 3);
    }
    slabGeo.attributes.color.needsUpdate = true;
  };

  // ── oil: metaballs, so a film can thin, neck and part into droplets ──
  const HALF = 3.6;
  const oilMat = new THREE.MeshPhysicalMaterial({ color: 0xb9791c, roughness: 0.07, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.04, ior: 1.47, transparent: true, opacity: 0.76, envMapIntensity: 1.8 });
  const oil = new MarchingCubes(rich ? 52 : 40, oilMat, false, false, 40000);
  oil.isolation = 80;
  oil.castShadow = true;
  oil.frustumCulled = false;
  scene.add(oil);
  // where each droplet ends up
  const DROPS = [[-2.7, 1.2, 0.3, 0.55], [-1.3, 2.15, -0.5, 0.43], [-0.2, 1.05, 0.8, 0.64], [1.05, 1.95, -0.2, 0.52], [2.3, 1.2, 0.45, 0.4], [1.2, 0.9, -1.15, 0.36]].map(([x, y, z, r]) => ({ at: V(x, y, z), r }));
  const BLOBS = Array.from({ length: 34 }, (_, i) => {
    const r = seeded(700 + i * 31);
    r();
    const a = i * 2.39996;
    const d = Math.sqrt((i + 0.5) / 34);
    const home = V(Math.cos(a) * d * 2.05 - 0.1 + (r() - 0.5) * 0.35, 0.02, Math.sin(a) * d * 1.2 + (r() - 0.5) * 0.3);
    let near = 0;
    DROPS.forEach((o, k) => { if (Math.hypot(home.x - o.at.x, home.z - o.at.z) < Math.hypot(home.x - DROPS[near].at.x, home.z - DROPS[near].at.z)) near = k; });
    return { home, drop: near, r: 0.34 + r() * 0.24, off: V(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(0.46) };
  });
  const dropAt = (k: number, emuls: number, rinse: number, time: number, into = V()) => {
    const d = DROPS[k];
    const early = V();
    let n = 0;
    BLOBS.forEach((b) => { if (b.drop === k) { early.add(b.home); n++; } });
    early.divideScalar(n || 1);
    early.y = 0.3;
    into.lerpVectors(early, d.at, emuls);
    into.x += rinse * (10 + k * 0.7);
    into.y += rinse * 0.3;
    return into;
  };
  let oilKey = '';
  const shapeOil = (wet: number, gather: number, emuls: number, rinse: number, time: number) => {
    const key = `${wet.toFixed(3)} ${gather.toFixed(3)} ${emuls.toFixed(3)} ${rinse.toFixed(3)}`;
    if (key === oilKey) return;
    oilKey = key;
    // the grid is squashed while the oil is a film, and grows round as it lets go
    const sy = lerp(0.55, 1, emuls) * HALF;
    oil.scale.set(HALF, sy, HALF);
    oil.position.set(0, sy * 0.62, 0);
    oil.reset();
    const centres = DROPS.map((_, k) => dropAt(k, emuls, rinse, time));
    for (const b of BLOBS) {
      const k = b.drop;
      const own = span(emuls, k * 0.06, 0.7 + k * 0.06);
      // gathering surfactant lifts the edges of the film: it starts to roll up
      const at = b.home.clone();
      at.x *= 1 - 0.1 * gather - 0.04 * wet;
      at.z *= 1 - 0.1 * gather;
      at.y = 0.02 + 0.12 * gather;
      const size = lerp(b.r * (1 - 0.05 * gather), DROPS[k].r * 0.62, own);
      at.lerp(centres[k].clone().addScaledVector(b.off, own), own);
      const x = (at.x / HALF + 1) / 2;
      const y = ((at.y - oil.position.y) / sy + 1) / 2;
      const z = (at.z / HALF + 1) / 2;
      // blobs that have left the box are gone with the rinse
      if (x > 0.97 || y > 0.97) continue;
      const r = size / (HALF * 2) / (1 + own * 0.62);
      oil.addBall(x, y, z, r * r * (80 + 12), 12);
    }
    oil.update();
  };

  // ── water: one sheet that starts as a high bead and spreads into a layer ──
  const NX = rich ? 80 : 56;
  const NZ = rich ? 36 : 28;
  const waterGeo = new THREE.PlaneGeometry(11.6, 5.2, NX, NZ);
  waterGeo.rotateX(-Math.PI / 2);
  const waterMat = new THREE.MeshStandardMaterial({ color: 0xbfe4ee, roughness: 0.04, metalness: 0.15, transparent: true, depthWrite: false, envMapIntensity: 1.1 });
  const water = new THREE.Mesh(waterGeo, waterMat);
  water.renderOrder = 2;
  water.frustumCulled = false;
  scene.add(water);
  // the near face of the water, seen as a cut through it
  const faceGeo = new THREE.PlaneGeometry(1, 1, NX, 1);
  const face = new THREE.Mesh(faceGeo, new THREE.MeshBasicMaterial({ color: 0x8fd0e2, transparent: true, opacity: 0.13, depthWrite: false, side: THREE.DoubleSide }));
  face.renderOrder = 3;
  face.frustumCulled = false;
  scene.add(face);
  const lineGeo = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array((NX + 1) * 3), 3));
  const waterline = new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: 0xd7f3fb, transparent: true, opacity: 0.85 }));
  waterline.frustumCulled = false;
  scene.add(waterline);
  const LAYER = 2.75;
  const bead = { x: -3.25, a: 1.25, h: 1.25 };
  const shapeWater = (wet: number, rinse: number, p: number, time: number) => {
    // a spherical cap whose footprint grows as its height falls: the contact angle closes
    const spread = span(wet, 0, 0.75);
    const a = lerp(bead.a, 4.4, spread);
    const h = lerp(bead.h, 0.5, spread);
    const R = (a * a + h * h) / (2 * h);
    const cx = lerp(bead.x, -0.8, spread);
    const level = span(wet, 0.7, 1);
    const flow = rinse > 0 ? p * 9 + time * 1.6 : time * 0.35;
    waterMat.opacity = lerp(0.36, 0.1, level);
    const height = (x: number, z: number) => {
      const r = Math.hypot(x - cx, z * lerp(1, 0.6, spread));
      const cap = r < a ? Math.sqrt(R * R - r * r) - (R - h) : 0;
      const wave = (Math.sin(x * 1.7 - flow * 1.4 + z) * 0.035 + Math.sin(z * 2.9 + flow + x * 0.6) * 0.025) * (1 + 2.4 * Math.sin(rinse * Math.PI));
      const y = lerp(cap, LAYER, level);
      return y > 0.02 ? y + wave * Math.min(y, 1) : -0.05;
    };
    const pos = waterGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) pos.setY(i, height(pos.getX(i), pos.getZ(i)));
    pos.needsUpdate = true;
    waterGeo.computeVertexNormals();
    const fp = faceGeo.attributes.position as THREE.BufferAttribute;
    const lp = lineGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i <= NX; i++) {
      // the face of the bead is cut through its middle; the layer's at the slab's edge
      const x = -5.8 + (11.6 * i) / NX;
      const z = lerp(0, 2.6, level);
      const y = Math.max(height(x, z), 0);
      fp.setXYZ(i, x, y, z);
      fp.setXYZ(i + NX + 1, x, 0, z);
      lp.setXYZ(i, x, y + 0.004, z);
    }
    fp.needsUpdate = lp.needsUpdate = true;
    return { cx, a, h, level };
  };

  // ── surfactants and biosurfactants ──
  const KINDS = [{ g: surfactant(), n: rich ? 32 : 26 }, { g: rhamnolipid(), n: rich ? 10 : 8 }, { g: lipopeptide(), n: rich ? 9 : 7 }];
  const total = KINDS.reduce((n, k) => n + k.n, 0);
  let order = 0;
  const molecules = KINDS.map(({ g, n }, kind) => {
    const mesh = shaded(new THREE.InstancedMesh(g, molecule, n)) as THREE.InstancedMesh;
    mesh.frustumCulled = false;
    scene.add(mesh);
    const r = seeded(300 + kind * 71);
    r();
    const list = Array.from({ length: n }, () => {
      // spread the three kinds through one another
      const i = (order++ * 37) % total;
      const a = i * 2.39996;
      const d = Math.sqrt((i + 0.5) / total);
      const film = V(Math.cos(a) * d * 2.0 - 0.1, 0.34 + 0.16 * (1 - d), Math.sin(a) * d * 1.2);
      const k = i % DROPS.length;
      const j = Math.floor(i / DROPS.length);
      const per = Math.ceil(total / DROPS.length);
      const y = 1 - (2 * (j + 0.5)) / per;
      const dir = V(Math.cos(j * 2.39996) * Math.sqrt(1 - y * y), y, Math.sin(j * 2.39996) * Math.sqrt(1 - y * y));
      return { film, drop: k, dir, far: V((r() - 0.5) * 9.5, 0.9 + r() * 1.7, (r() - 0.5) * 3.6), tumble: new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 6, r() * 6, r() * 6)), delay: r() * 0.35, phase: r() * 6 };
    });
    return { mesh, list };
  });
  const dummy = new THREE.Object3D();
  const centre = V();
  const placeMolecules = (arrive: number, emuls: number, rinse: number, time: number) => {
    for (const { mesh, list } of molecules) {
      list.forEach((m, i) => {
        const t = span(arrive, m.delay, m.delay + 0.65);
        dummy.position.copy(m.far).lerp(m.film, t);
        // head stays in the water, tail points into the oil
        const q = m.tumble.clone().slerp(new THREE.Quaternion().setFromUnitVectors(UP, V(m.film.x * -0.08, -1, m.film.z * -0.12).normalize()), t);
        dummy.position.y += 0.24 * t;
        if (emuls > 0) {
          const e = span(emuls, m.delay * 0.4, 0.75 + m.delay * 0.4);
          dropAt(m.drop, emuls, rinse, time, centre);
          const on = centre.clone().addScaledVector(m.dir, DROPS[m.drop].r + 0.3);
          dummy.position.lerp(on, e);
          q.slerp(new THREE.Quaternion().setFromUnitVectors(UP, m.dir.clone().negate()), e);
        }
        const loose = 1 - t * 0.85;
        dummy.position.x += Math.sin(time * 0.7 + m.phase) * 0.07 * loose + rinse * (1 - emuls) * 12;
        dummy.position.y += Math.cos(time * 0.9 + m.phase) * 0.05 * loose;
        dummy.quaternion.copy(q);
        // they arrive with the formulation: none before the water reaches the oil
        dummy.scale.setScalar(clamp(arrive * 3 - m.delay) * 1.2);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
    }
  };

  // ── residues and the enzyme that matches each ──
  const PAIRS = [
    { kind: 'protein' as const, at: V(-4.5, 0, 1.3), label: 'protease', color: 0x4f86c6, seed: 11,
      // two lobes with a cleft between them
      body: [[-0.24, 0.05, 0, 0.26], [0.22, 0.02, 0, 0.3], [0, 0.26, 0, 0.17]] },
    { kind: 'fat' as const, at: V(-2.3, 0, 1.75), label: 'lipase', color: 0xe08a3c, seed: 23,
      // a compact dome with a lid to one side
      body: [[0, 0, 0, 0.34], [0.26, -0.16, 0.08, 0.17], [-0.2, -0.18, -0.06, 0.15]] },
    { kind: 'starch' as const, at: V(2.85, 0, 1.1), label: 'amylase', color: 0x9a6fc0, seed: 37,
      // three domains in a row
      body: [[-0.34, 0, 0, 0.22], [0, 0.06, 0, 0.3], [0.36, -0.02, 0, 0.18]] },
    { kind: 'cellulose' as const, at: V(4.3, 0, -0.25), label: 'cellulase', color: 0x4aa27f, seed: 53,
      // a catalytic body, a thin linker and a small binding module
      body: [[0.2, 0.04, 0, 0.3], [-0.2, 0, 0, 0.07], [-0.34, -0.03, 0, 0.07], [-0.52, -0.08, 0, 0.16]] },
  ];
  const residues = PAIRS.map((pair) => {
    const bits = fragments(pair.kind).map((f) => {
      const mesh = shaded(new THREE.Mesh(f.g, molecule));
      mesh.frustumCulled = false;
      mesh.scale.setScalar(1.3);
      scene.add(mesh);
      return { ...f, mesh };
    });
    const enzyme = shaded(new THREE.Mesh(protein(pair.body as [number, number, number, number][], pair.color, pair.seed), molecule));
    scene.add(enzyme);
    return { ...pair, bits, enzyme };
  });
  const placeResidues = (enz: number, loose: number, rinse: number, time: number) => {
    residues.forEach((r, k) => {
      const come = span(enz, k * 0.08, 0.5 + k * 0.08);
      const cut = span(enz, 0.45 + k * 0.06, 0.82 + k * 0.06);
      r.enzyme.visible = enz > 0.01 && rinse < 0.95;
      r.enzyme.position.set(r.at.x + lerp(k < 2 ? 1.2 : -1.2, 0, come) + rinse * 11, lerp(3.6, 0.72 - 0.12 * cut, come) + loose * 0.7, r.at.z);
      r.enzyme.rotation.set(0.15 * Math.sin(time * 0.6 + k), (1 - come) * 2.5 + 0.12 * Math.sin(time * 0.4 + k), (k - 1.5) * 0.08);
      r.enzyme.scale.setScalar(clamp(enz * 4));
      r.bits.forEach((b, i) => {
        // the last fragment stays behind: not everything comes away
        const go = i === r.bits.length - 1 ? 0.08 : 1;
        b.mesh.position.copy(r.at).add(b.home).addScaledVector(b.away, (cut * 0.45 + loose * 0.55) * (go < 1 ? 0.15 : 1));
        b.mesh.position.x += span(rinse, i * 0.04, 0.8 + i * 0.02) * go * 12;
        b.mesh.position.y += Math.sin(time + i * 1.7) * 0.03 * cut * go;
        b.mesh.rotation.set(b.spin * cut * 0.3 * go, b.spin * (loose + rinse) * 0.6 * go, 0);
      });
    });
  };

  // ── fine particles that show which way the water is moving ──
  const SPECKS = rich ? 150 : 70;
  const speckMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.018, 8, 6), new THREE.MeshStandardMaterial({ color: 0xe6f7fb, roughness: 0.05, transparent: true, opacity: 0.55 }), SPECKS);
  speckMesh.frustumCulled = false;
  scene.add(speckMesh);
  const sr = seeded(4242);
  const specks = Array.from({ length: SPECKS }, () => ({ x: sr() * 14 - 7, y: 0.15 + sr() * 2.4, z: sr() * 4.6 - 2.3, s: 0.5 + sr() * sr() * 2.2, v: 0.5 + sr() }));
  const placeSpecks = (level: number, rinse: number, p: number, time: number) => {
    const moving = Math.sin(clamp(rinse) * Math.PI * 0.5);
    specks.forEach((s, i) => {
      const x = ((((s.x + (rinse > 0 ? (p - 5) * 9 * s.v : 0) + time * 0.04 * s.v + 7) % 14) + 14) % 14) - 7;
      dummy.position.set(x, s.y + Math.sin(time * 0.6 + i) * 0.04, s.z);
      dummy.quaternion.identity();
      // stretched into streaks while rinsing
      dummy.scale.set(s.s * (1 + moving * 9), s.s, s.s).multiplyScalar(level);
      dummy.updateMatrix();
      speckMesh.setMatrixAt(i, dummy.matrix);
    });
    speckMesh.instanceMatrix.needsUpdate = true;
  };

  // ── the contact angle, drawn where the bead meets the surface ──
  const angleLine = new THREE.Line(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(40 * 3), 3)), new THREE.LineBasicMaterial({ color: 0xffe2a0, depthTest: false }));
  angleLine.renderOrder = 9;
  angleLine.frustumCulled = false;
  scene.add(angleLine);
  const shapeAngle = (cx: number, a: number, h: number, show: boolean) => {
    angleLine.visible = show;
    if (!show) return V();
    const corner = V(cx + a, 0.03, 0.02);
    const theta = 2 * Math.atan(h / a); // of the cap: angle between surface and water
    const pos = angleLine.geometry.attributes.position as THREE.BufferAttribute;
    // tangent, back to the corner, the surface, then the arc between them
    const t = V(-Math.cos(theta), Math.sin(theta), 0);
    const pts = [corner.clone().addScaledVector(t, 1), corner, corner.clone().add(V(-1, 0, 0))];
    for (let i = 0; i <= 36; i++) {
      const f = theta * (1 - i / 36);
      pts.push(corner.clone().add(V(-Math.cos(f) * 0.55, Math.sin(f) * 0.55, 0)));
    }
    pts.splice(3, 0, corner.clone().add(V(-0.55, 0, 0)));
    for (let i = 0; i < 40; i++) pos.setXYZ(i, pts[i].x, pts[i].y, pts[i].z);
    pos.needsUpdate = true;
    return corner.add(V(-0.5, 0.75, 0));
  };

  const anchors: Record<string, THREE.Vector3> = Object.fromEntries(LABELS.map((l) => [l.id, V()]));
  let width = 1;
  let height = 1;
  let base = 15;

  return {
    resize(w: number, h: number) {
      width = w;
      height = h;
      renderer.setPixelRatio(Math.min(devicePixelRatio, rich ? 1.25 : 1.4) * scale);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      // far enough back to hold the slab's width, or the scene's height, whichever asks for more
      const tan = Math.tan((camera.fov * Math.PI) / 360);
      // a tall, narrow frame crops the slab's ends rather than shrinking everything
      base = Math.max((camera.aspect < 1.1 ? 4.7 : 5.25) / (tan * camera.aspect), 2.1 / tan) + (camera.aspect < 1.1 ? 0.3 : 1.6);
      (scene.fog as THREE.Fog).near = base + 1;
      (scene.fog as THREE.Fog).far = base + 13;
    },

    /** trades sharpness for speed on a machine that cannot keep up */
    soften() {
      if (scale <= 0.55) return;
      scale -= 0.15;
      this.resize(width, height);
    },

    /** draws one frame and returns where on the canvas each label belongs */
    render(p: number, time: number) {
      const wet = span(p, 1.02, 1.85);
      const arrive = span(p, 2.02, 2.85);
      const enz = clamp((p - 3.02) / 0.9);
      const emuls = span(p, 4.02, 4.85);
      const rinse = span(p, 5.02, 5.92);

      paintSlab(1 - 0.35 * emuls - 0.55 * rinse);
      shapeOil(wet, arrive, emuls, rinse, time);
      const w = shapeWater(wet, rinse, p, time);
      placeMolecules(arrive, emuls, rinse, time);
      placeResidues(enz, emuls, rinse, time);
      placeSpecks(w.level, rinse, p, time);
      const corner = shapeAngle(w.cx, w.a, w.h, p > 1 && p < 2);

      // a slow camera: closer for the molecules, back again for the rinse
      const close = span(p, 1.7, 2.5) * (1 - span(p, 2.95, 3.3)) * (camera.aspect > 1 ? 1 : 0.4);
      const d = base * (1 - 0.3 * close);
      const swing = Math.sin((p / 6) * Math.PI * 2) * 0.1;
      camera.position.set(Math.sin(swing) * d, d * (camera.aspect < 1.1 ? 0.55 : 0.36) + 0.4, Math.cos(swing) * d);
      camera.lookAt(0, lerp(0.8, 0.6, close), 0);
      if (Math.abs(p - shadowAt) > 0.01) { shadowAt = p; renderer.shadowMap.needsUpdate = true; }
      renderer.render(scene, camera);

      anchors.oil.set(0.5, 0.5, 0.4);
      anchors.surface.set(3.4, -0.3, 2.6);
      anchors.water.set(w.cx, w.h, 0.1);
      anchors.angle.copy(corner);
      const film = (kind: number, i: number) => { molecules[kind].mesh.getMatrixAt(i, dummy.matrix); return V().setFromMatrixPosition(dummy.matrix); };
      // label one molecule of each kind near the front
      const front = molecules.map(({ list }) => list.reduce((best, m, i) => (m.film.z - Math.abs(m.film.x + 0.6) * 0.5 > list[best].film.z - Math.abs(list[best].film.x + 0.6) * 0.5 ? i : best), 0));
      anchors.head.copy(film(0, front[0])).add(V(0, 0.55, 0));
      anchors.tail.copy(film(0, front[0])).add(V(0, -0.75, 0.3));
      anchors.rhamno.copy(film(1, front[1])).add(V(-1.7, 0.75, 0));
      anchors.lipo.copy(film(2, front[2])).add(V(1.7, 0.75, 0));
      const lift = [[0, 0.95], [0.2, 0.8], [-0.5, 0.85], [0, 1.6]];
      residues.forEach((r, k) => anchors[r.label].copy(r.enzyme.position).add(V(lift[k][0], lift[k][1], 0)));
      dropAt(2, emuls, rinse, time, anchors.droplet).add(V(0, -0.75, 0));
      anchors.flow.set(-2.6, LAYER + 0.45, 1);
      anchors.clean.set(0, 0.05, 2.4);

      return LABELS.map((l) => {
        const v = anchors[l.id].clone().project(camera);
        return { id: l.id, x: ((v.x + 1) / 2) * width, y: ((1 - v.y) / 2) * height, on: p >= l.from + (l.from ? 0.3 : 0) && (p < l.to || l.to === 6) };
      });
    },

    dispose() {
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        mesh.geometry?.dispose();
        const m = mesh.material;
        (Array.isArray(m) ? m : m ? [m] : []).forEach((x) => x.dispose());
      });
      bump.dispose();
      (scene.background as THREE.Texture).dispose();
      scene.environment?.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
