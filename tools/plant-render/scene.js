// 3D model of the small-scale fuel plant, rendered to still images by render.mjs.
// Units are roughly metres. x = right, y = up, z = towards the viewer.
import * as THREE from "three";

const C = {
  steel: 0x9aa3ad, dark: 0x1b1e23, light: 0xd9dde2, ground: 0x7d3d2b, rock: 0x6a3325,
  cell: 0x14305e, insulation: 0xcfae6a, mfc: 0xe8d21d, board: 0x2f6fb5, coil: 0xc77f2e, tape: 0x6d6458,
  power: 0xf4c15d, hydrogen: 0x3f97de, water: 0x3fbdd3, oxygen: 0xf1f6fa, methane: 0xee8a35, co2: 0xb4533c,
};
const mats = {};
const mat = (c) => (mats[c] ??= new THREE.MeshStandardMaterial({ color: c, roughness: 0.75 }));
const mesh = (g, geo, c, x, y, z) => {
  const m = new THREE.Mesh(geo, mat(c));
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  g.add(m);
  return m;
};
// y is the underside of boxes and upright cylinders
const box = (g, w, h, d, c, x, y, z) => mesh(g, new THREE.BoxGeometry(w, h, d), c, x, y + h / 2, z);
const cyl = (g, r, h, c, x, y, z) => mesh(g, new THREE.CylinderGeometry(r, r, h, 48), c, x, y + h / 2, z);
const rod = (g, r, a, b, c) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
  const m = mesh(g, new THREE.CylinderGeometry(r, r, d.length(), 24), c, 0, 0, 0);
  m.position.copy(A).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return m;
};

// Slotted-angle frame like the one the real reactor sits in
function frame(g, w, h, d, levels) {
  const t = 0.07;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const x = sx * (w / 2 - t / 2), z = sz * (d / 2 - t / 2);
    box(g, t, h, t, C.steel, x, 0, z);
    if (sz > 0) for (let y = 0.1; y < h - 0.08; y += 0.11) box(g, 0.025, 0.055, 0.004, C.dark, x, y, z + t / 2);
  }
  for (const y of levels) {
    for (const s of [-1, 1]) {
      box(g, w, t, 0.03, C.steel, 0, y, s * (d / 2 - 0.015));
      box(g, 0.03, t, d, C.steel, s * (w / 2 - 0.015), y, 0);
    }
    for (let x = -w / 2 + 0.16; x < w / 2 - 0.1; x += 0.11) box(g, 0.055, 0.022, 0.004, C.dark, x, y + 0.024, d / 2);
  }
}

function resm() {
  const g = new THREE.Group(), p = new THREE.Group(), w = 2.7, h = 1.7;
  box(p, w, 0.05, h, C.light, 0, 0, 0);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++)
    box(p, w / 8 - 0.035, 0.012, h / 5 - 0.035, C.cell, -w / 2 + (i + 0.5) * (w / 8), 0.05, -h / 2 + (j + 0.5) * (h / 5));
  p.rotation.x = 0.72;
  p.position.set(-0.35, 1.05, 0);
  g.add(p);
  for (const x of [-1.25, 0.55]) {
    rod(g, 0.035, [x, 0, -0.5], [x, 1.45, -0.5], C.steel);
    rod(g, 0.035, [x, 0, 0.5], [x, 0.63, 0.5], C.steel);
    rod(g, 0.03, [x, 0.04, -0.6], [x, 0.04, 0.6], C.steel);
    rod(g, 0.025, [x, 0.1, 0.5], [x, 1.1, -0.5], C.steel);
  }
  // battery and power electronics
  box(g, 0.75, 0.75, 0.6, C.light, 1.6, 0.06, 0.35);
  box(g, 0.85, 0.06, 0.7, C.dark, 1.6, 0, 0.35);
  box(g, 0.77, 0.1, 0.62, C.power, 1.6, 0.58, 0.35);
  for (let i = 0; i < 4; i++) box(g, 0.45, 0.025, 0.01, C.dark, 1.6, 0.2 + i * 0.07, 0.655);
  rod(g, 0.035, [0.55, 0.5, 0.5], [1.25, 0.5, 0.5], C.power);
  return g;
}

function mwe() {
  const g = new THREE.Group();
  frame(g, 2.2, 1.0, 1.0, [0.12, 0.62]);
  box(g, 2.12, 0.04, 0.92, C.dark, 0, 0.69, 0);
  const y = 0.73;
  // raw water tank, then two perchlorate treatment columns
  cyl(g, 0.27, 0.62, C.light, -0.75, y, -0.05);
  cyl(g, 0.275, 0.3, C.water, -0.75, y + 0.08, -0.05);
  for (const x of [-0.28, 0.02]) {
    cyl(g, 0.1, 0.6, C.co2, x, y + 0.04, -0.05);
    cyl(g, 0.12, 0.07, C.steel, x, y, -0.05);
    cyl(g, 0.12, 0.07, C.steel, x, y + 0.62, -0.05);
  }
  rod(g, 0.025, [-0.55, y + 0.12, 0.1], [-0.28, y + 0.12, 0.02], C.water);
  for (const x of [-0.28, 0.02]) rod(g, 0.025, [x, y + 0.68, -0.05], [x, y + 0.775, -0.05], C.water);
  rod(g, 0.025, [-0.305, y + 0.77, -0.05], [0.045, y + 0.77, -0.05], C.water);
  // electrolyzer stack: cell plates clamped between two end plates
  for (const x of [0.28, 0.94]) box(g, 0.06, 0.56, 0.6, C.steel, x, y + 0.04, 0);
  for (let i = 0; i < 11; i++) box(g, 0.034, 0.46, 0.5, i % 2 ? C.board : C.light, 0.36 + i * 0.05, y + 0.09, 0);
  for (const dy of [0.08, 0.56]) for (const z of [-0.27, 0.27]) rod(g, 0.018, [0.2, y + dy, z], [1.02, y + dy, z], C.steel);
  // power supply and pump under the bench
  box(g, 0.6, 0.32, 0.5, C.dark, -0.55, 0.19, 0.1);
  box(g, 0.5, 0.05, 0.01, C.power, -0.55, 0.4, 0.356);
  rod(g, 0.13, [0.2, 0.34, 0.1], [0.7, 0.34, 0.1], C.steel);
  box(g, 0.22, 0.26, 0.28, C.board, 0.1, 0.19, 0.1);
  return g;
}

// Follows the real reactor (src/images/papers/sabatier-reactor.webp). Gas path: in through the valves on the left
// short side, left to right through three parallel mass flow controllers, up the right end, back along the reactor
// tube, across the left end, then down the front-left column. That last stretch is the `product` flow in LAYOUTS.
function sabatier() {
  const g = new THREE.Group(), w = 2.5;
  frame(g, w, 1.75, 1.0, [0.18, 1.02, 1.6]);
  box(g, w - 0.06, 0.5, 0.86, C.insulation, 0, 1.67, 0);
  rod(g, 0.07, [-0.9, 2.2, 0], [w / 2 + 0.06, 2.2, 0], C.tape);
  rod(g, 0.05, [-0.9, 2.2, -0.62], [-0.9, 2.2, 0.5], C.steel);
  for (let z = -0.36; z < 0.37; z += 0.045) mesh(g, new THREE.TorusGeometry(0.066, 0.018, 10, 28), C.coil, -0.9, 2.2, z);
  // control electronics
  box(g, w - 0.08, 0.04, 0.92, C.dark, 0, 1.09, 0);
  for (const x of [-0.8, -0.5, -0.2]) {
    box(g, 0.24, 0.3, 0.3, C.dark, x, 1.13, 0.12);
    box(g, 0.14, 0.16, 0.006, C.light, x, 1.2, 0.272);
  }
  box(g, 0.75, 0.04, 0.5, C.board, 0.55, 1.13, 0.12);
  for (let i = 0; i < 7; i++) box(g, 0.07, 0.09, 0.08, C.light, 0.26 + i * 0.097, 1.17, 0.3);
  // front to back: hydrogen, purge gas, carbon dioxide. The rear two are nudged right so all three show.
  for (const z of [0.28, 0, -0.28]) {
    rod(g, 0.03, [-1.3, 0.34, z], [0.85, 0.34, z], C.steel);
    box(g, 0.15, 0.2, 0.14, C.dark, -1.05, 0.31, z);
    cyl(g, 0.045, 0.04, C.light, -1.05, 0.51, z);
    const x = -0.4 + (0.28 - z) * 0.75;
    box(g, 0.56, 0.13, 0.17, C.dark, x - 0.08, 0.27, z);
    box(g, 0.32, 0.38, 0.17, C.dark, x, 0.4, z);
    box(g, 0.2, 0.17, 0.15, C.dark, x - 0.25, 0.42, z);
    box(g, 0.25, 0.27, 0.006, C.mfc, x, 0.46, z + 0.087);
    box(g, 0.13, 0.11, 0.006, C.light, x - 0.27, 0.45, z + 0.077);
  }
  rod(g, 0.035, [0.85, 0.34, -0.31], [0.85, 0.34, 0.31], C.steel);
  const line = [[0.85, 0.34, 0], [1.4, 0.34, 0], [1.4, 2.2, 0], [1.3, 2.2, 0]];
  line.slice(1).forEach((p, k) => rod(g, 0.04, line[k], p, C.steel));
  line.slice(1, -1).forEach((p) => mesh(g, new THREE.SphereGeometry(0.05, 24, 16), C.steel, ...p));
  return g;
}

// Small pot at the foot of the column where water is split from the methane
function separator() {
  const g = new THREE.Group();
  cyl(g, 0.13, 0.46, C.steel, 0, 0, 0);
  cyl(g, 0.15, 0.04, C.dark, 0, 0.46, 0);
  return g;
}

function tank(band) {
  const g = new THREE.Group(), r = 0.42;
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + (i * Math.PI) / 2;
    rod(g, 0.04, [Math.cos(a) * 0.36, 0, Math.sin(a) * 0.36], [Math.cos(a) * 0.36, 0.5, Math.sin(a) * 0.36], C.steel);
  }
  cyl(g, r, 1.0, C.light, 0, 0.42, 0);
  for (const y of [0.42, 1.42]) mesh(g, new THREE.SphereGeometry(r, 48, 24), C.light, 0, y, 0).scale.y = 0.55;
  cyl(g, r + 0.006, 0.34, band, 0, 0.75, 0);
  return g;
}

function bottle() {
  const g = new THREE.Group();
  cyl(g, 0.16, 0.95, C.co2, 0, 0, 0);
  mesh(g, new THREE.SphereGeometry(0.16, 32, 16), C.co2, 0, 0.95, 0);
  cyl(g, 0.05, 0.22, C.steel, 0, 1.05, 0);
  return g;
}

const PARTS = { resm, mwe, sabatier, o2: () => tank(0x3a4048), ch4: () => tank(C.methane), co2: bottle, separator };

// Flows run in the order the points are listed.
const LAYOUTS = {
  wide: {
    size: [2400, 1140], view: [14.6, 24, 29], target: [0.15, 0.62, 0], slab: [14, 4.4, 0.15, 0], arrows: { hydrogen: 0.45, co2: 0.35, methane: 0.75 },
    parts: { resm: [-4.75, 0, -0.3], mwe: [-0.75, 0, -0.5], sabatier: [2.95, 0, -0.5], separator: [1.75, 0, 0.14], co2: [0.8, 0, -1.35], o2: [5.3, 0, 0.95], ch4: [6.15, 0, -0.85] },
    flows: {
      power1: ["power", [-2.75, 0.3, 0.05], [-2.2, 0.3, 0.05], [-2.2, 0.08, 0.05], [-2.2, 0.08, 1.6], [-1.3, 0.08, 1.6], [-1.3, 0.08, 0.3], [-1.3, 0.33, 0.3], [-1.3, 0.33, -0.15]],
      power2: ["power", [-1.3, 0.08, 1.6], [3.8, 0.08, 1.6], [3.8, 0.08, 0.25], [3.8, 1.2, 0.25], [3.8, 1.2, -0.2]],
      hydrogen: ["hydrogen", [0.25, 1.15, -0.4], [1.0, 1.15, -0.4], [1.0, 0.34, -0.4], [1.0, 0.34, -0.22], [1.8, 0.34, -0.22]],
      co2: ["co2", [0.8, 1.2, -1.35], [1.25, 1.2, -1.35], [1.25, 0.34, -1.35], [1.25, 0.34, -0.78], [1.8, 0.34, -0.78]],
      product: ["methane", [2.05, 2.2, 0], [2.05, 2.2, 0.14], [2.05, 2.5, 0.14], [1.75, 2.5, 0.14], [1.75, 0.5, 0.14]],
      methane: ["methane", [1.75, 0.24, 0.14], [1.75, 0.24, 0.55], [4.6, 0.24, 0.55], [4.6, 0.24, -0.85], [4.6, 0.6, -0.85], [5.8, 0.6, -0.85]],
      water: ["water", [1.75, 0.08, 0.14], [1.3, 0.08, 0.14], [1.3, 0.08, 0.4], [-0.2, 0.08, 0.4], [-0.2, 0.34, 0.4], [-0.2, 0.34, -0.3]],
      oxygen: ["oxygen", [0.05, 0.85, -0.2], [0.05, 0.85, 0.15], [0.05, 0.24, 0.15], [0.05, 0.24, 1.1], [5.3, 0.24, 1.1], [5.3, 0.5, 1.1]],
    },
  },
  tall: {
    size: [1100, 1800], view: [6.5, 5, 47], target: [0, 0.5, 0.2], slab: [5.1, 12.6, 0, 0.3], arrows: { power1: 0.6, hydrogen: 0.3, water: 0.6 },
    parts: { resm: [-0.35, 0, -4.7], mwe: [0.1, 0, -1.75], sabatier: [0.4, 0, 2.3], separator: [-0.8, 0, 2.94], co2: [-1.4, 0, 1.2], o2: [1.5, 0, 5.5], ch4: [-0.5, 0, 5.5] },
    flows: {
      power1: ["power", [1.6, 0.3, -4.35], [2.35, 0.3, -4.35], [2.35, 0.08, -4.35], [2.35, 0.08, -1.87], [1.45, 0.08, -1.87], [1.45, 0.33, -1.87], [-0.2, 0.33, -1.87]],
      power2: ["power", [2.35, 0.08, -1.87], [2.35, 0.08, 3.1], [1.25, 0.08, 3.1], [1.25, 1.2, 3.1], [1.25, 1.2, 2.6]],
      hydrogen: ["hydrogen", [0.8, 1.0, -1.5], [0.8, 1.0, -1.0], [0.8, 0.08, -1.0], [0.8, 0.08, -0.5], [-1.75, 0.08, -0.5], [-1.75, 0.08, 2.58], [-1.75, 0.34, 2.58], [-0.75, 0.34, 2.58]],
      co2: ["co2", [-1.4, 1.2, 1.2], [-1.4, 1.2, 2.02], [-1.4, 0.34, 2.02], [-0.75, 0.34, 2.02]],
      product: ["methane", [-0.5, 2.2, 2.8], [-0.5, 2.2, 2.94], [-0.5, 2.5, 2.94], [-0.8, 2.5, 2.94], [-0.8, 0.5, 2.94]],
      methane: ["methane", [-0.8, 0.24, 2.94], [-0.8, 0.24, 5.2], [-0.8, 0.45, 5.2], [-0.6, 0.45, 5.3]],
      water: ["water", [-0.8, 0.08, 2.94], [-2.15, 0.08, 2.94], [-2.15, 0.08, -1.0], [0.2, 0.08, -1.0], [0.2, 0.34, -1.0], [0.2, 0.34, -1.6]],
      oxygen: ["oxygen", [1.1, 0.95, -1.6], [2.05, 0.95, -1.6], [2.05, 0.24, -1.6], [2.05, 0.24, 5.5], [1.8, 0.24, 5.5], [1.8, 0.45, 5.5]],
    },
  },
  resm: { size: [1200, 800], view: [5.2, 28, 26], target: [0.25, 0.6, 0], slab: [5.4, 3, 0.25, 0], parts: { resm: [0, 0, 0] }, flows: {}, bg: 0x0d1119 },
  mwe: { size: [1200, 800], view: [3.7, 28, 26], target: [0, 0.55, 0], slab: [3.6, 2.2, 0, 0], parts: { mwe: [0, 0, 0] }, flows: {}, bg: 0x0d1119 },
};

export function render(name, passes = 240) {
  const L = LAYOUTS[name], [W, H] = L.size, [width, az, el] = L.view;
  const scene = new THREE.Scene();
  const [sw, sd, sx, sz] = L.slab;
  box(scene, sw, 0.22, sd, C.ground, sx, -0.22, sz);
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < sw * 3; i++) {
    const s = 0.02 + rnd() * 0.05;
    const r = mesh(scene, new THREE.IcosahedronGeometry(s, 0), C.rock, sx + (rnd() - 0.5) * (sw - 0.3), s * 0.4, sz + (rnd() - 0.5) * (sd - 0.3));
    r.rotation.set(rnd() * 3, rnd() * 3, 0);
  }
  for (const [id, pos] of Object.entries(L.parts)) {
    const g = PARTS[id]();
    g.position.set(...pos);
    scene.add(g);
  }
  const pipes = {};
  for (const [id, [kind, ...pts]] of Object.entries(L.flows)) {
    const g = new THREE.Group(), r = 0.05;
    pts.slice(1).forEach((p, i) => rod(g, r, pts[i], p, C[kind]));
    pts.slice(1, -1).forEach((p) => mesh(g, new THREE.SphereGeometry(r * 1.25, 24, 16), C[kind], ...p));
    // arrowhead on the longest straight run
    const runs = pts.slice(1).map((p, i) => [new THREE.Vector3(...pts[i]), new THREE.Vector3(...p)]);
    const [a, b] = runs.reduce((m, q) => (q[0].distanceTo(q[1]) > m[0].distanceTo(m[1]) ? q : m));
    const cone = mesh(g, new THREE.ConeGeometry(0.13, 0.3, 32), C[kind], ...a.clone().lerp(b, L.arrows?.[id] ?? 0.6).toArray());
    cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
    scene.add(g);
    pipes[id] = { g, pts, kind };
  }

  const rad = Math.PI / 180, dir = new THREE.Vector3(Math.sin(az * rad) * Math.cos(el * rad), Math.sin(el * rad), Math.cos(az * rad) * Math.cos(el * rad));
  const target = new THREE.Vector3(...L.target), hh = (width * H) / W / 2;
  const cam = new THREE.OrthographicCamera(-width / 2, width / 2, hh, -hh, 0.1, 80);
  cam.position.copy(target).addScaledVector(dir, 35);
  cam.lookAt(target);
  cam.updateMatrixWorld();

  // One shadowed light per pass, averaged: soft sun plus sky light, and antialiasing from camera jitter.
  const renderer = new THREE.WebGLRenderer({ alpha: true });
  renderer.shadowMap.enabled = true;
  const opt = { type: THREE.FloatType, colorSpace: THREE.NoColorSpace };
  const one = new THREE.WebGLRenderTarget(W, H, opt), sum = new THREE.WebGLRenderTarget(W, H, { ...opt, depthBuffer: false });
  const light = new THREE.DirectionalLight(0xffffff, 1);
  light.castShadow = true;
  light.shadow.mapSize.set(2048, 2048);
  light.shadow.bias = -0.0004;
  light.shadow.normalBias = 0.012;
  Object.assign(light.shadow.camera, { left: -8.5, right: 8.5, top: 8.5, bottom: -8.5, near: 1, far: 50 });
  scene.add(light, light.target);
  const quadScene = new THREE.Scene(), quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  quadScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: { t: { value: one.texture } }, depthTest: false, transparent: true,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation,
    vertexShader: "varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: "uniform sampler2D t;varying vec2 u;void main(){gl_FragColor=texture2D(t,u);}",
  })));
  renderer.setClearColor(0, 0);
  renderer.autoClear = false;
  renderer.setRenderTarget(sum);
  renderer.clear();
  const halton = (i, b) => { let f = 1, r = 0; while (i) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
  const sun = new THREE.Vector3(-0.5, 1, 0.72).normalize();
  for (let i = 1; i <= passes; i++) {
    const a = halton(i, 2), b = halton(i, 3);
    if (i % 2) {
      light.position.copy(sun).add(new THREE.Vector3(a - 0.5, b - 0.5, halton(i, 5) - 0.5).multiplyScalar(0.09)).multiplyScalar(22);
      light.intensity = Math.PI * 2 * 0.82;
      light.color.set(0xfff1e0);
    } else {
      const s = Math.sqrt(1 - a * a);
      light.position.set(Math.cos(b * 6.2832) * s, a + 0.03, Math.sin(b * 6.2832) * s).multiplyScalar(22);
      light.intensity = Math.PI * 2 * 1.0;
      light.color.set(0xe6edf7);
    }
    cam.setViewOffset(W, H, halton(i, 7) - 0.5, halton(i, 11) - 0.5, W, H);
    renderer.setRenderTarget(one);
    renderer.clear();
    renderer.render(scene, cam);
    renderer.setRenderTarget(sum);
    renderer.render(quadScene, quadCam);
  }
  const px = new Float32Array(W * H * 4);
  renderer.readRenderTargetPixels(sum, 0, 0, W, H, px);
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const cx = cv.getContext("2d"), im = cx.createImageData(W, H);
  const srgb = (v) => 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.min(1, v) ** (1 / 2.4) - 0.055);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const s = ((H - 1 - y) * W + x) * 4, d = (y * W + x) * 4, al = px[s + 3];
    for (let k = 0; k < 3; k++) im.data[d + k] = al ? srgb(px[s + k] / al) : 0;
    im.data[d + 3] = (255 * al) / passes;
  }
  cx.putImageData(im, 0, 0);
  if (L.bg) {
    cx.globalCompositeOperation = "destination-over";
    cx.fillStyle = `#${L.bg.toString(16).padStart(6, "0")}`;
    cx.fillRect(0, 0, W, H);
  }

  // Screen positions, for the moving flow marks
  cam.clearViewOffset();
  const proj = (v) => { const p = v.clone().project(cam); return [Math.round(((p.x + 1) / 2) * W), Math.round(((1 - p.y) / 2) * H)]; };
  const ray = new THREE.Raycaster();
  const flows = Object.entries(pipes).map(([id, { g, pts, kind }]) => {
    const others = scene.children.filter((o) => o !== g && o.type !== "DirectionalLight" && o.type !== "Object3D");
    const lines = [];
    let run = null, len = 0;
    pts.slice(1).forEach((p, i) => {
      const A = new THREE.Vector3(...pts[i]), B = new THREE.Vector3(...p), n = Math.ceil(A.distanceTo(B) / 0.03);
      for (let k = i ? 1 : 0; k <= n; k++) {
        const q = A.clone().lerp(B, k / n), s = proj(q);
        ray.set(q.clone().addScaledVector(dir, 0.06), dir);
        if (ray.intersectObjects(others, true).length) { run = null; continue; }
        if (!run) lines.push((run = []));
        if (run.length > 1 && k > 1) run.pop();
        run.push(s);
      }
    });
    return { id, kind, lines: lines.filter((l) => l.length > 1 && Math.hypot(l[0][0] - l.at(-1)[0], l[0][1] - l.at(-1)[1]) > 24) };
  });
  return { png: cv.toDataURL("image/png"), data: { width: W, height: H, flows } };
}
