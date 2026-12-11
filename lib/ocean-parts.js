/* 해양 3D 부품 모음 (ocean-parts) — 1차: 사람 · 자연 · 사무·실내
   규칙
   - 크기: 1 = 1m (실제 크기). 일러스트 장면의 과장 배율은 장면에서 정함
   - 기준점: 바닥 중앙(y = 0). 물 위·물속 물체는 수면 또는 몸 중심
   - 정면: +Z 쪽(사람이 바라보는 쪽, 사람이 서거나 앉아 쓰는 쪽)
   - 색: 「2030 해양수산 미래상」 배색
   - 움직임: 부품.userData.tick(t, dt) — tick(장면, t, dt)로 한꺼번에 돌림
   출처: 2030 해양수산 미래상 · K-OceanX 층별 안내 · 입주기업 소개 장면(아가비타) 코드에서 옮김 */
import * as THREE from 'three';
const PI = Math.PI;

/* ───────── 색 ───────── */
export const COLORS = {
  skin: '#f3c9a0', pants: '#3a4660', hairDark: '#2a2a33', hairBrown: '#5a3a2a',
  clothes: ['#2f6fb8', '#ef7a32', '#2c3e8f', '#1f8a99', '#e2484d', '#7fae3b', '#ffffff'],
  orange: '#ef7a32', green: '#7fae3b', red: '#e2484d', blue: '#2f6fb8', yellow: '#f2c04b', teal: '#2f9e9a', navy: '#3b4f9a', ink: '#2b3550',
  leaf: ['#5fae5a', '#4f9e4c', '#72bd62'], leafRound: ['#4fb848', '#7ccf52'], trunk: '#8a6a4a', trunkRound: '#8b5a3c',
  ground: '#a8d46f', sand: '#e3d5a3', seaA: '#7ea6d2', seaB: '#98b8de', sky: '#cfe6f6',
  chair: ['#2c3e8f', '#1f8a99', '#ef7a32', '#3fb4cf'], wood: '#e0a86c'
};

/* ───────── 도우미 ───────── */
const cache = {};
export function mat(c, o) {
  const k = c + (o ? JSON.stringify(o) : '');
  return cache[k] || (cache[k] = new THREE.MeshLambertMaterial({ color: c, flatShading: true, ...(o || {}) }));
}
const glass = (c, op = .5) => mat(c, { transparent: true, opacity: op });
function put(geo, c, x, y, z, par, sh = true) {
  const m = new THREE.Mesh(geo, typeof c === 'string' ? mat(c) : c);
  m.position.set(x, y, z); if (sh) { m.castShadow = true; m.receiveShadow = true; }
  par.add(m); return m;
}
/* 상자·기둥은 바닥 높이(y)를 받아 그 위에 세움, 공은 중심 */
const B = (w, h, d, c, x, y, z, par) => put(new THREE.BoxGeometry(w, h, d), c, x, y + h / 2, z, par);
const C = (rt, rb, h, c, x, y, z, par, s = 10) => put(new THREE.CylinderGeometry(rt, rb, h, s), c, x, y + h / 2, z, par);
const S = (r, c, x, y, z, par, w = 10, h = 8) => put(new THREE.SphereGeometry(r, w, h), c, x, y, z, par);
const G = (par, x = 0, y = 0, z = 0, ry = 0, s = 1) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(s); par && par.add(g); return g; };
const rnd = (a, b, r = Math.random) => a + r() * (b - a);
function seeded(seed = 7) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
export function tex(draw, w = 256, h = 160) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.userData.canvas = cv; return t;
}
const addTick = (g, f) => { const prev = g.userData.tick; g.userData.tick = prev ? (t, dt) => { prev(t, dt); f(t, dt); } : f; return g; };
/* 장면 안의 모든 부품 움직임을 한꺼번에 */
export function tick(root, t, dt) { root.traverse(o => { if (o.userData.tick) o.userData.tick(t, dt); }); }

/* 화면 그림(미래상·층별 안내와 같은 그림) */
let _chart, _screen;
const chartTx = () => _chart || (_chart = tex((x, w, h) => {
  x.fillStyle = '#14234a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#5fe0f5'; x.lineWidth = 5; x.beginPath(); x.moveTo(10, 120);
  [50, 90, 130, 70, 170, 95, 210, 40, 250, 60].forEach((v, i, a) => { if (i % 2 === 0) x.lineTo(v, a[i + 1]); }); x.stroke();
  x.fillStyle = '#7fe08a'; [40, 70, 55, 95].forEach((v, i) => x.fillRect(20 + i * 30, 150 - v, 18, v));
}));
const screenTx = () => _screen || (_screen = tex((x, w, h) => {
  x.fillStyle = '#0f1c3a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#5fe0f5'; x.lineWidth = 5; x.beginPath();
  for (let i = 0; i <= 10; i++) { const yy = 110 - Math.sin(i * .8) * 35 - i * 4; i ? x.lineTo(20 + i * 21, yy) : x.moveTo(20, yy); } x.stroke();
  x.fillStyle = '#7fe08a'; for (let i = 0; i < 5; i++) x.fillRect(24 + i * 44, 128, 26, 14);
}));
function screen(par, w, h, x, y, z, txf = chartTx, rx = 0) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: txf() }));
  m.position.set(x, y, z); m.rotation.x = rx; par.add(m);
  const f = new THREE.Mesh(new THREE.BoxGeometry(w + .06, h + .06, .04), mat('#2b3550')); f.position.z = -.025; m.add(f); return m;
}

/* ═════════════════ 사람 ═════════════════
   원본: 층별 안내의 걷는 인형(키 약 1.48m) → 1.7m로 키움(1.15배). 앉은 자세에는 허벅지·정강이를 더함 */
const PK = 1.7 / 1.48;
export function person(o = {}) {
  const root = new THREE.Group(), hs = (o.height || 1.7) / 1.7; const b = G(root, 0, 0, 0, 0, PK * hs);
  const c = o.color || COLORS.clothes[0], pose = o.pose || 'stand';
  const top = o.swim === 1 ? COLORS.skin : c, legC = o.swim ? COLORS.skin : (o.pants || COLORS.pants);
  const up = G(b); const legs = []; let headY;
  if (pose === 'sit') {
    const hipY = (o.seat ?? .45) / (PK * hs); up.position.y = hipY;
    if (o.swim) { C(.22, .24, .22, c, 0, 0, 0, up, 7); C(.2, .22, .33, top, 0, .22, 0, up, 7); } else C(.2, .24, .55, c, 0, 0, 0, up, 7);
    headY = .75;
    for (const sx of [-.08, .08]) {
      B(.11, .13, .42, legC, sx, hipY - .13, .19, b);          // 허벅지
      B(.11, hipY - .13, .13, legC, sx, 0, .37, b);           // 정강이
    }
  } else {
    for (const sx of [-.08, .08]) { const hip = G(b, sx, .52, 0); B(.11, .52, .13, legC, 0, -.52, 0, hip); legs.push(hip); }
    up.position.y = .52;
    if (o.swim) { C(.22, .24, .24, c, 0, 0, 0, up, 7); C(.2, .22, .38, top, 0, .24, 0, up, 7); } else C(.2, .24, .62, c, 0, 0, 0, up, 7);
    headY = .8;
  }
  S(.18, COLORS.skin, 0, headY, 0, up, 7, 5);
  if (o.arms !== false) {                       // 팔(기본으로 붙임, arms:false면 뺌): 어깨에서 내려오는 팔 둘. root.userData.arms[0]=오른팔(-X), [1]=왼팔
    const sleeve = o.swim === 1 ? COLORS.skin : c, shY = pose === 'sit' ? .5 : .56;
    root.userData.arms = [-1, 1].map(sx => { const a = G(up, sx * .265, shY, 0); B(.09, .44, .1, sleeve, 0, -.44, 0, a); S(.055, COLORS.skin, 0, -.48, 0, a, 6, 5); return a; });
    if (o.tablet) root.userData.arms.forEach(a => { a.rotation.x = -.9; a.rotation.z = a.position.x > 0 ? -.35 : .35; });   // 두 팔을 안쪽으로 모아 태블릿을 받침
  }
  if (o.hair) S(.19, o.hair, 0, headY + .05, -.03, up, 7, 4).scale.y = .7;
  if (o.helmet) S(.2, o.helmet, 0, headY + .08, 0, up, 7, 4).scale.y = .55;
  if (o.tablet) { const tb = B(.34, .26, .03, '#2b3550', 0, .36, .27, up); tb.rotation.x = -.6; }
  root.userData.legs = legs; root.userData.up = up; root.userData.body = b;
  let ph = Math.random() * 6;
  if (pose === 'walk' || pose === 'run') {
    const run = pose === 'run', sp = run ? 13 : 7, amp = run ? .8 : .5, hop = run ? .06 : .035;
    addTick(root, (t, dt) => { ph += dt * sp * (o.speed || 1); const s = Math.sin(ph) * amp; legs[0].rotation.x = s; legs[1].rotation.x = -s; const ar = root.userData.arms; if (ar && !o.tablet) { ar[0].rotation.x = -s * .8; ar[1].rotation.x = s * .8; } b.position.y = Math.abs(Math.sin(ph)) * hop; });
  } else if (pose === 'bow') {
    addTick(root, t => { const bt = (t % 4) - .5; up.rotation.x = bt > 0 && bt < 1.3 ? Math.sin(bt / 1.3 * PI) * .62 : 0; });
  } else if (pose === 'sit') {
    const r0 = root.rotation.y; addTick(root, t => { b.rotation.y = Math.sin(t * .6 + ph) * .12; });
  } else if (o.look) {
    addTick(root, t => { b.rotation.y = Math.sin(t * .5 + ph) * .45; });
  }
  return root;
}
function diver(o = {}) {
  const root = new THREE.Group();
  const p = person({ color: o.color || '#2b3550', swim: 2 }); p.rotation.x = PI / 2.2; p.position.set(0, 0, -.85); root.add(p);
  const bub = []; for (let k = 0; k < 4; k++) bub.push(S(.07, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .7 }), 0, 0, 0, root, 8, 6));
  return addTick(root, t => bub.forEach((m, k) => { const q = (t * .8 + k / 4) % 1; m.position.set(.15, .2 + q * 1.3, .6 - q * .1); m.material.opacity = .8 * (1 - q); }));
}
function surfer(o = {}) {
  const root = new THREE.Group(); const board = G(root);
  B(.55, .08, 2.1, o.board || COLORS.yellow, 0, 0, 0, board);
  const p = person({ color: o.color || COLORS.blue, swim: 1 }); p.rotation.y = PI / 2; p.position.y = .08; board.add(p);
  return addTick(root, t => { board.rotation.z = Math.sin(t * 1.6) * .12; board.position.y = Math.sin(t * 1.3) * .05; });
}

/* ═════════════════ 자연 ═════════════════ */
function coneTree(o = {}) {          // 층별 안내 배경 나무(원뿔형)
  const g = new THREE.Group(), s = o.s || 1;
  C(.22, .28, 1, COLORS.trunk, 0, 0, 0, g, 6);
  put(new THREE.ConeGeometry(1.3, 3.2, 7), mat(o.leaf || COLORS.leaf[0]), 0, 2.6, 0, g);
  g.scale.setScalar(s); return g;
}
function roundTree(o = {}) {         // 층별 안내 조경 나무(둥근 잎)
  const g = new THREE.Group();
  C(.18, .25, 2.6, COLORS.trunkRound, 0, 0, 0, g, 6);
  const f = put(new THREE.IcosahedronGeometry(1.9, 0), mat(o.leaf || COLORS.leafRound[0]), 0, 3.9, 0, g); f.scale.set(1, 1.15, 1);
  g.scale.setScalar(o.s || 1); return g;
}
function sea(o = {}) {
  const w = o.w || 30, d = o.d || 30;
  const geo = new THREE.PlaneGeometry(w, d, Math.round(w), Math.round(d)); geo.rotateX(-PI / 2);
  const base = geo.attributes.position.array.slice(), n = geo.attributes.position.count, col = new Float32Array(n * 3);
  const a = new THREE.Color(COLORS.seaA), bb = new THREE.Color(COLORS.seaB), c = new THREE.Color();
  for (let i = 0; i < n; i++) { c.copy(a).lerp(bb, (base[i * 3 + 2] + d / 2) / d); col.set([c.r, c.g, c.b], i * 3); }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })); m.receiveShadow = true;
  const g = new THREE.Group(); g.add(m);
  const wave = (x, z, t) => .12 * Math.sin(.32 * x + .4 * z + t * 1.1) + .08 * Math.cos(.27 * z - t * .8 + .2 * x);
  let last = -1;
  return addTick(g, t => { if (t - last < .04) return; last = t; const p = geo.attributes.position.array; for (let i = 0; i < p.length; i += 3) p[i + 1] = wave(base[i], base[i + 2], t); geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); });
}
function island(o = {}) {             // 미래상 섬 만들기: 수면 위 0.8m, 옆면 모래색
  const r = o.r || 10, seed = o.seed || 1, s = new THREE.Shape();
  for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, k = .8 + .2 * Math.sin(i * 2.3 + seed), x = Math.cos(a) * r * k * 1.3, z = Math.sin(a) * r * k * .82; i ? s.lineTo(x, -z) : s.moveTo(x, -z); }
  const geo = new THREE.ExtrudeGeometry(s, { depth: 1.3, bevelEnabled: false }); geo.rotateX(-PI / 2);
  const m = new THREE.Mesh(geo, [mat(o.top || COLORS.ground), mat(COLORS.sand)]); m.position.y = -.5; m.castShadow = m.receiveShadow = true;
  const g = new THREE.Group(); g.add(m); return g;
}
function snowMountain(o = {}) {
  const g = new THREE.Group(), r = o.r || 28, h = o.h || 36;
  put(new THREE.ConeGeometry(r, h, 7), '#b9cfe0', 0, h / 2, 0, g);
  put(new THREE.ConeGeometry(r * .45, h * .45, 7), '#ffffff', 0, h * .775 + .02, 0, g); return g;
}
function iceFloe(o = {}) {
  const r = o.r || 2.5, rr = seeded(o.seed || 3), s = new THREE.Shape(), n = 6 + Math.floor(rr() * 5);
  for (let i = 0; i < n; i++) { const a = (i + rnd(-.25, .25, rr)) / n * PI * 2, k = rnd(.6, 1, rr); i ? s.lineTo(Math.cos(a) * k, Math.sin(a) * k) : s.moveTo(Math.cos(a) * k, Math.sin(a) * k); }
  const geo = new THREE.ExtrudeGeometry(s, { depth: .28, bevelEnabled: true, bevelSize: .08, bevelThickness: .08, bevelSegments: 1 }); geo.rotateX(-PI / 2);
  const g = new THREE.Group(); const m = put(geo, '#f7fbff', 0, 0, 0, g); m.scale.set(r, 1, r);
  return addTick(g, t => { m.position.y = Math.sin(t * 1.1 + r) * .06 - .04; });
}
function iceberg(o = {}) {
  const g = new THREE.Group(), rr = seeded(o.seed || 5), geo = new THREE.IcosahedronGeometry(1, 1), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const k = rnd(.8, 1.12, rr); p.setXYZ(i, p.getX(i) * k, Math.max(p.getY(i) * k * 1.3, -.3), p.getZ(i) * k); }
  geo.computeVertexNormals(); put(geo, '#d9ecf7', 0, 0, 0, g).scale.setScalar(o.s || 5); return g;
}
function polarBear() {                // 미래상 북극곰(배율 0.9 = 실제 크기에 가까움)
  const root = new THREE.Group(), b = G(root, 0, 0, 0, -PI / 2, .9), fur = '#f4efe1';
  S(.62, fur, 0, .95, 0, b).scale.set(1.45, .92, .92); S(.36, fur, .95, 1.18, 0, b); S(.17, fur, 1.27, 1.1, 0, b); S(.06, '#2a2a33', 1.43, 1.13, 0, b);
  for (const z of [-.15, .15]) { S(.045, '#2a2a33', 1.18, 1.3, z, b); S(.09, fur, .86, 1.48, z * 1.6, b); }
  for (const [x, z] of [[.55, .3], [.55, -.3], [-.55, .3], [-.55, -.3]]) C(.16, .18, .6, fur, x, 0, z, b, 7);
  return root;
}
function reeds(o = {}) {               // 미래상 습지 갈대 덤불(9줄기 · 이삭 4)
  const g = new THREE.Group(), rr = seeded(o.seed || 11);
  const bladeG = new THREE.ConeGeometry(.07, 1.5, 3); bladeG.translate(0, .75, 0);
  const plumeG = new THREE.ConeGeometry(.13, .55, 5); plumeG.translate(0, .27, 0);
  const D = [];
  for (let k = 0; k < 9; k++) {
    const d = { a: rnd(0, 6.3, rr), lean: rnd(.12, .45, rr), h: rnd(.7, 1.15, rr), ph: rnd(0, 6.3, rr) };
    const piv = G(g, Math.cos(d.a) * .08, 0, Math.sin(d.a) * .08);
    const bl = new THREE.Mesh(bladeG, mat(k % 3 ? '#a9b85e' : '#c9bb7c')); bl.scale.y = d.h; bl.castShadow = true; piv.add(bl);
    if (k < 4) { const pl = new THREE.Mesh(plumeG, mat('#a5825a')); pl.position.y = 1.5 * d.h; piv.add(pl); }
    d.piv = piv; D.push(d);
  }
  return addTick(g, t => D.forEach(d => { const sw = Math.sin(t * 1.2 + d.ph) * .06; d.piv.rotation.set(Math.sin(d.a) * d.lean + sw, 0, Math.cos(d.a) * d.lean + sw * .5); }));
}
function blob(r, rr, sx = 1.3, sz = .85) { const p = []; for (let k = 0; k < 10; k++) { const a = k / 10 * PI * 2, q = r * rnd(.75, 1.1, rr); p.push([Math.cos(a) * q * sx, Math.sin(a) * q * sz]); } return p; }
function flatPoly(pts, c, y, h, par) {
  const s = new THREE.Shape(); pts.forEach(([x, z], i) => i ? s.lineTo(x, -z) : s.moveTo(x, -z));
  const geo = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }); geo.rotateX(-PI / 2);
  const m = new THREE.Mesh(geo, Array.isArray(c) ? c.map(q => mat(q)) : mat(c)); m.position.y = y; m.receiveShadow = true; par.add(m); return m;
}
function saltMarsh(o = {}) { const g = new THREE.Group(); flatPoly(blob(o.r || 3, seeded(o.seed || 2)), '#8fae5a', 0, .05, g); return g; }
function tidalFlat(o = {}) {          // 갯벌 + 갯골(물길)
  const g = new THREE.Group(), r = o.r || 10, rr = seeded(o.seed || 4);
  flatPoly(blob(r, rr, 1.3, .9), ['#a89a74', '#8f8466'], -.3, .3, g);
  const L = [], R = []; for (let i = 0; i <= 12; i++) { const z = -r * .8 + i / 12 * r * 1.5, x = Math.sin(i * .6) * r * .25, w = .5 + i * .05; L.push([x - w, z]); R.unshift([x + w, z]); }
  flatPoly(L.concat(R), '#86a9d0', 0, .02, g); return g;
}
function egret() {                     // 미래상 백로(S자 목) → 키 약 0.95m
  const root = new THREE.Group(), g = G(root, 0, 0, 0, -PI / 2, .45);
  C(.025, .025, .9, '#3a3a3a', .08, 0, 0, g, 4); C(.025, .025, .9, '#3a3a3a', -.08, 0, 0, g, 4);
  S(.34, '#ffffff', 0, 1.08, 0, g, 9, 7).scale.set(1.55, .82, .78); put(new THREE.ConeGeometry(.16, .5, 5), '#ffffff', -.6, 1.1, 0, g).rotation.z = PI / 2 + .3;
  const n1 = put(new THREE.CylinderGeometry(.07, .09, .55, 6), '#ffffff', .48, 1.32, 0, g); n1.rotation.z = -.7;
  const n2 = put(new THREE.CylinderGeometry(.06, .07, .55, 6), '#ffffff', .62, 1.72, 0, g); n2.rotation.z = .35;
  S(.12, '#ffffff', .56, 2.0, 0, g, 7, 5); put(new THREE.ConeGeometry(.045, .5, 4), '#f2c04b', .86, 1.98, 0, g).rotation.z = -PI / 2 - .1;
  return addTick(root, t => { g.rotation.y = -PI / 2 + Math.sin(t * .35) * .35; });
}
function crab(o = {}) {                // 미래상 게(옆걸음) → 폭 약 0.25m
  const root = new THREE.Group(), g = G(root, 0, .08, 0, -PI / 2, .45), c = o.color || '#d9534a';
  S(.17, c, 0, 0, 0, g, 8, 5).scale.set(1.25, .5, 1);
  for (const sx of [-1, 1]) { S(.07, c, .16, .04, sx * .17, g, 6, 4).scale.set(1.2, .8, .8); for (let i = 0; i < 3; i++) { const lg = B(.03, .03, .14, '#7a2a1e', -.05 + i * .06, -.045, sx * .2, g); lg.rotation.x = sx * .5; } }
  S(.03, '#1d2230', .12, .09, .06, g, 5, 4); S(.03, '#1d2230', .12, .09, -.06, g, 5, 4);
  return addTick(root, t => { const k = Math.sin(t * .7); g.position.x = k * .25; g.position.y = .08 + Math.abs(Math.sin(t * 9)) * .01; });
}
function octopus() {                   // 미래상 낙지(구멍을 드나듦) → 약 0.45m
  const root = new THREE.Group(), s = .8;
  const ho = new THREE.Mesh(new THREE.CircleGeometry(.16 * s, 12), new THREE.MeshBasicMaterial({ color: '#3d2f22' })); ho.rotation.x = -PI / 2; ho.position.y = .005; root.add(ho);
  const g = G(root, 0, 0, 0, 0, s); S(.16, '#b0604a', 0, 0, 0, g, 8, 6).scale.set(1, 1.3, 1);
  for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; const tn = B(.04, .04, .42, '#c0705a', Math.cos(a) * .16, -.16, Math.sin(a) * .16, g); tn.rotation.y = -a; tn.rotation.x = .9; }
  return addTick(root, t => { const k = (t * .25) % 1, up = k < .6 ? Math.sin(k / .6 * PI) : 0; g.position.y = (-.25 + up * .45) * s; g.visible = up > .05; g.rotation.y = t * .6; });
}
const FISHC = { 회색: ['#b9c9d8', '#a9b9c8'], 주황: ['#f08a5a', '#e07a4a'], 노랑: ['#f2c04b', '#d9a93a'], 하늘: ['#9fb8d0', '#8fa8c0'] };
function fishBody(kind = '회색') {     // 미래상 양식장 물고기(몸 + 꼬리)
  const [c1, c2] = FISHC[kind] || FISHC.회색, g = new THREE.Group(), f = S(.2, c1, 0, 0, 0, g, 7, 5); f.scale.set(1.9, .7, .55);
  put(new THREE.ConeGeometry(.14, .3, 4), c2, -.42, 0, 0, f, false).rotation.z = PI / 2;
  const root = new THREE.Group(); g.rotation.y = -PI / 2; root.add(g); root.scale.setScalar(.3); return root;   // 길이 약 0.4m, 머리 +Z
}
function fish(o = {}) {
  const root = new THREE.Group(), f = fishBody(o.kind); root.add(f);
  if (o.jump) addTick(root, t => { const k = (t * .55) % 2.6, j = k < 1 ? Math.sin(k * PI) : -1; f.visible = j > 0; f.position.set(0, j * .6, -.5 + k * .45); f.rotation.x = -(.5 - Math.min(k, 1)) * 1.5; });
  else addTick(root, t => { f.position.y = Math.sin(t * 2) * .03; f.rotation.y = Math.sin(t * 3) * .12; });
  return root;
}
function tuna() {                      // 아가비타 장면 참다랑어 → 길이 약 1.4m
  const root = new THREE.Group(), g = G(root, 0, 0, 0, -PI / 2, .7), bodyG = new THREE.SphereGeometry(.5, 14, 10);
  const b = put(bodyG, '#24395f', 0, 0, 0, g); b.scale.set(1.6, .5, .42);
  const bl = put(bodyG, '#c9d3de', 0, -.08, 0, g); bl.scale.set(1.45, .34, .38);
  const tl = put(new THREE.ConeGeometry(.28, .5, 4), '#24395f', -.92, 0, 0, g); tl.rotation.z = PI / 2; tl.scale.set(1, 1, .25);
  put(new THREE.ConeGeometry(.12, .34, 3), '#24395f', .1, .26, 0, g);
  for (let k = 0; k < 3; k++) B(.06, .06, .06, '#f2c230', -.35 - k * .15, .11, 0, g);
  return addTick(root, t => { tl.rotation.x = Math.sin(t * 6) * .3; });
}
function school(o = {}) {              // 물고기 떼: 반지름 r 안에서 돎
  const root = new THREE.Group(), n = o.n || (o.tuna ? 14 : 30), r = o.r || (o.tuna ? 4 : 2.5), H = o.h || 2, F = [], rr = seeded(9);
  for (let i = 0; i < n; i++) {
    const f = o.tuna ? tuna() : fishBody(i % 3 ? '회색' : '주황'); if (o.tuna) f.scale.setScalar(rnd(.85, 1.25, rr));
    root.add(f); F.push({ f, r: rnd(r * .3, r, rr), y: rnd(.3, H, rr), w: rnd(.35, .6, rr) * (i % 5 ? 1 : -1), ph: rnd(0, 6.3, rr) });
  }
  return addTick(root, t => F.forEach(q => { const a = q.ph + t * q.w; q.f.position.set(Math.cos(a) * q.r, q.y + Math.sin(t + q.ph) * .1, Math.sin(a) * q.r); q.f.rotation.y = Math.atan2(-Math.sin(a) * Math.sign(q.w), Math.cos(a) * Math.sign(q.w)); }));
}
function seabed(o = {}) {              // 미래상 양식장 해저면: 모래 · 바위 · 해초
  const g = new THREE.Group(), r = o.r || 10, rr = seeded(o.seed || 6);
  const bed = new THREE.Mesh(new THREE.CircleGeometry(r, 24), mat('#e2cb8e')); bed.rotation.x = -PI / 2; bed.receiveShadow = true; g.add(bed);
  for (let i = 0; i < 14; i++) { const a = rnd(0, 6.3, rr), d = rnd(r * .45, r * .9, rr); put(new THREE.DodecahedronGeometry(rnd(.35, .8, rr), 0), '#8f8a80', Math.cos(a) * d, .1, Math.sin(a) * d, g).scale.y = .6; }
  const K = []; for (let i = 0; i < 16; i++) { const a = rnd(0, 6.3, rr), d = rnd(r * .45, r * .9, rr), h = rnd(1.6, 3.2, rr); const piv = G(g, Math.cos(a) * d, 0, Math.sin(a) * d); C(.07, .12, h, i % 2 ? '#4f9a5a' : '#6fae4a', 0, 0, 0, piv, 5); K.push({ piv, ph: rnd(0, 6, rr) }); }
  return addTick(g, t => K.forEach(k => { k.piv.rotation.z = Math.sin(t * .9 + k.ph) * .08; k.piv.rotation.x = Math.cos(t * .7 + k.ph) * .05; }));
}
function seaFog(o = {}) {               // 미래상 AI 해양감시 해무(2배)
  const g = new THREE.Group(), s = o.s || 2, m = new THREE.MeshLambertMaterial({ color: '#f4f6fa', transparent: true, opacity: .55, depthWrite: false });
  [[0, 1, 0, 2.4], [2.4, .9, .8, 2], [-2.4, .8, -.4, 2.1], [1, 1.2, -1.6, 1.8], [-1, 1, 1.5, 1.9], [3.8, .7, -.8, 1.5], [-3.8, .6, .8, 1.6]].forEach(([x, y, z, r]) => { const q = new THREE.Mesh(new THREE.SphereGeometry(r * s, 10, 8), m); q.position.set(x * s, y * s, z * s); q.scale.y = .55; g.add(q); });
  return addTick(g, t => { g.position.x = Math.sin(t * .15) * s * .6; });
}

/* ═════════════════ 사무·실내 ═════════════════
   원본: 층별 안내(도면 기준 실제 미터) — 대부분 치수 그대로 */
const WH = '#ffffff';
function desk() { const g = new THREE.Group(); B(1.4, .72, .75, WH, 0, 0, 0, g); return g; }
function chair(o = {}) { const g = new THREE.Group(); B(.5, .5, .5, o.color || COLORS.chair[0], 0, 0, 0, g); return g; }
function workDesk(o = {}) {            // 책상 + 의자 + 근무자(+ 화면)
  const g = desk(); B(.5, .5, .5, o.chairColor || COLORS.chair[1], 0, 0, .75, g);
  if (o.monitor !== false) { screen(g, .8, .5, 0, 1.05, -.18); B(.08, .2, .08, '#9aa3b0', 0, .72, -.2, g); }
  if (o.worker !== false) { const p = person({ pose: 'sit', seat: .5, color: o.color || COLORS.clothes[0] }); p.position.z = .78; p.rotation.y = PI; g.add(p); }
  return g;
}
function meetingTable(o = {}) {        // 회의 탁자(나무) + 양쪽 의자
  const g = new THREE.Group(), L = o.L || 3.6, W = 1.2; B(L, .74, W, COLORS.wood, 0, 0, 0, g);
  for (let x = -L / 2 + .6; x < L / 2 - .3; x += 1.0) for (const z of [-W / 2 - .45, W / 2 + .45]) B(.48, .5, .48, '#2c3e8f', x, 0, z, g);
  return g;
}
function loungeSet() {                 // 라운지: 둥근 탁자 + 소파 의자 3
  const g = new THREE.Group(); C(.6, .6, .72, COLORS.wood, 0, 0, 0, g, 14);
  for (let a = 0; a < 3; a++) B(.5, .45, .5, '#3fb4cf', Math.cos(a * 2.1) * 1.05, 0, Math.sin(a * 2.1) * 1.05, g); return g;
}
function armChair(o = {}) {            // 1인 소파 의자(코지라운지)
  const g = new THREE.Group(), c = o.color || '#e9dfc6'; B(.85, .42, .85, c, 0, 0, 0, g); B(.85, .78, .18, c, 0, 0, -.34, g); return g;
}
function moduleSofa() {                // 모듈 소파(회색·노랑·베이지)
  const g = new THREE.Group(), cols = ['#9a9a9e', '#f0b733', '#e6dccb', '#bdb8ae'];
  cols.forEach((c, n) => { const x = (n - 1.5) * 1.15; B(1.1, .42, .9, c, x, 0, 0, g); B(1.1, .8, .22, c === '#f0b733' ? '#e6dccb' : c, x, 0, -.4, g); }); return g;
}
function builtinSofa(o = {}) {         // 붙박이 소파(나무 상자 사이) + 유리 탁자 · 1인 의자
  const g = new THREE.Group(), L = o.L || 2.8, WD = '#c9955f', CUS = '#c9cbcf';
  B(L + 1.4, 1.1, .1, WD, 0, 0, -.42, g);
  for (const x of [-(L / 2 + .35), L / 2 + .35]) B(.7, .55, .73, WD, x, 0, 0, g);
  B(L, .4, .73, WD, 0, 0, 0, g); B(L, .12, .7, CUS, 0, .4, .015, g); B(L, .38, .2, CUS, 0, .62, -.27, g);
  if (o.table !== false) { B(1.8, .42, .65, glass('#d6eef5', .55), 0, 0, 1.15, g); armChairAt(g, -.7, 2.1); armChairAt(g, .7, 2.1); }
  return g;
}
function armChairAt(par, x, z) { const a = armChair(); a.position.set(x, 0, z); a.rotation.y = PI; par.add(a); }
function standingDesk(o = {}) {        // 스탠딩 데스크(나무 상판 · 검은 다리 · 높은 의자)
  const g = new THREE.Group(), L = o.L || 4, WD = '#c9955f', BK = '#2b2f36';
  B(L, .06, .7, WD, 0, 1.02, 0, g); B(L, .3, .1, WD, 0, 1.02, -.32, g);
  for (let x = -L / 2 + .1; x < L / 2; x += 1.2) B(.07, 1.02, .07, BK, x, 0, -.3, g);
  B(L, .05, .07, BK, 0, .3, -.3, g);
  for (let x = -L / 2 + .45; x < L / 2 - .2; x += .85) C(.2, .2, .72, '#f7f7f5', x, 0, .6, g, 16);
  return g;
}
function cubicle(o = {}) {             // 칸막이 자리(H1600) — 앞쪽 트임
  const g = new THREE.Group(), w = o.w || 2.2, d = o.d || 2.2, P = WH, h = 1.6;
  B(w, h, .14, P, 0, 0, -d / 2, g); B(.14, h, d, P, -w / 2, 0, 0, g); B(.14, h, d, P, w / 2, 0, 0, g);
  const wd = workDesk({ worker: o.worker !== false }); wd.position.z = -d / 2 + .45; g.add(wd); return g;
}
function infoDesk() {                  // 안내데스크: 회색 2단 카운터(앞이 높음)
  const g = new THREE.Group(); B(3, .95, .8, '#6f7681', 0, 0, -.2, g); B(3, 1.2, .4, '#5d6470', 0, 0, .4, g); B(3.1, .05, 1.3, '#f2f4f7', 0, 1.2, 0, g);
  B(.5, .32, .05, '#1d2430', 0, 1.29, -.2, g); return g;
}
function cafeSet() {                   // 카페: 둥근 탁자 + 상자 의자 2
  const g = new THREE.Group(), CH = '#efe6d6';
  C(.34, .34, .06, WH, 0, .7, 0, g, 16); C(.04, .04, .7, '#c9d1dc', 0, 0, 0, g, 6);
  for (const z of [-.75, .75]) { const s = G(g, 0, 0, z, z > 0 ? PI : 0); B(.62, .55, .6, CH, 0, 0, 0, s); B(.62, .42, .1, CH, 0, .41, -.28, s); }
  return g;
}
function sink(o = {}) {                // 탕비실 긴 싱크대(개수대·위 선반)
  const g = new THREE.Group(), L = o.L || 3;
  B(L, .88, .65, '#f6f7f8', 0, 0, 0, g); B(L, .04, .67, '#e4e1da', 0, .88, 0, g); B(.8, .03, .4, mat('#8d949c'), -L / 2 + 1.4, .9, .05, g);
  B(L, .05, .3, '#f6f7f8', 0, 1.9, -.17, g); return g;
}
function fridge() { const g = new THREE.Group(); B(.8, 1.8, .75, '#5f646b', 0, 0, 0, g); B(.04, .7, .04, '#c9d1dc', .3, .9, .39, g); return g; }
function waterPurifier() { const g = new THREE.Group(); B(.4, 1.25, .4, '#f6f7f8', 0, 0, 0, g); B(.2, .08, .05, '#2f6fb8', 0, .95, .21, g); return g; }
function pantryTable() {               // 탕비실 둥근 탁자 + 의자 4
  const g = new THREE.Group(); C(.42, .42, .04, '#f6f7f8', 0, .7, 0, g, 18); C(.06, .06, .7, '#f6f7f8', 0, 0, 0, g, 8);
  for (const [dx, dz] of [[.75, 0], [-.75, 0], [0, .75], [0, -.75]]) {
    B(.44, .06, .44, '#9aa0a8', dx, .4, dz, g); B(.4, .4, .4, '#d8b88c', dx, 0, dz, g);
    B(dz ? .44 : .06, .32, dx ? .44 : .06, '#f6f7f8', dx * 1.27, .46, dz * 1.27, g);
  }
  return g;
}
function ledWall() {                   // 대형 화면(LED) 벽
  const g = new THREE.Group(); B(4.4, 3.4, .5, '#eef0e2', 0, 0, 0, g);
  const s = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.0), new THREE.MeshBasicMaterial({ color: '#c9b8f0' })); s.position.set(0, 2.1, .26); g.add(s); return g;
}
const DK = '#2f3540', BL = '#4a5160', ST = '#aeb6bf';
function treadmill() {                 // 러닝머신: 손잡이·화면이 뒤(-Z), 사람이 앞(+Z)에서 올라섬
  const g = new THREE.Group(); B(.76, .22, 1.9, DK, 0, 0, 0, g); B(.56, .03, 1.6, BL, 0, .22, .05, g);
  for (const x of [-.34, .34]) B(.08, 1.25, .1, ST, x, 0, -.9, g); B(.8, .1, .35, DK, 0, 1.25, -.88, g); return g;
}
function exerciseBike() {
  const g = new THREE.Group(); B(.24, .12, 1.1, DK, 0, 0, 0, g); B(.12, .6, .12, ST, 0, .12, .3, g); B(.36, .08, .45, DK, 0, .72, .27, g);
  B(.12, .85, .12, ST, 0, .12, -.4, g); B(.6, .05, .18, DK, 0, .97, -.45, g);
  const f = put(new THREE.CylinderGeometry(.25, .25, .08, 14), '#c94b4b', 0, .35, -.1, g); f.rotation.z = PI / 2; return g;
}
function gymBench() { const g = new THREE.Group(); B(.45, .1, 1.8, DK, 0, .4, 0, g); for (const z of [-.7, .7]) B(.15, .4, .1, ST, 0, 0, z, g); return g; }
function weightRack() {                // 웨이트 기구(틀 · 추 · 앉는 판)
  const g = new THREE.Group(); for (const x of [-1.45, 1.45]) B(.1, 2.1, 2.6, ST, x, 0, 0, g);
  B(2.9, .06, 2.6, ST, 0, 2.1, 0, g); B(2.3, 1.1, .5, DK, 0, 0, -1.0, g); B(1.2, .12, 1.2, BL, 0, .35, .2, g);
  for (const x of [-1.05, 1.05]) B(.1, .05, 1.8, DK, x, 1.45, .1, g); return g;
}
function labBench() {                  // 실험대 + 현미경 + 시약병 + 연구원(미래상 바이오 연구동)
  const g = new THREE.Group(); B(2.4, .86, .75, WH, 0, 0, 0, g); B(2.5, .05, .82, '#2b3550', 0, .86, 0, g);
  const mc = G(g, -.5, .91, 0); B(.2, .06, .2, '#2b3550', 0, 0, 0, mc); C(.03, .03, .28, '#d0d0d0', 0, .06, 0, mc, 6).rotation.z = .3; C(.05, .035, .15, '#2b3550', .05, .31, 0, mc, 6);
  [['#e2484d', .2], ['#2f9e9a', .45], ['#f2c04b', .7]].forEach(([c, dx]) => C(.05, .06, .18, glass(c, .85), dx, .91, 0, g, 8));
  const p = person({ color: WH, hair: COLORS.hairDark }); p.position.z = .7; p.rotation.y = PI; g.add(p); return g;
}
function labTank() {                    // 해양생물 수조(받침 · 해초 · 물고기)
  const g = new THREE.Group(); B(1.6, .7, .8, '#5a6170', 0, 0, 0, g); B(1.5, .9, .7, glass('#9fd8f2', .5), 0, .7, 0, g);
  for (let k = 0; k < 3; k++) put(new THREE.ConeGeometry(.06, .6, 4), '#4f9a6a', -.45 + k * .45, 1.0, -.1, g);
  const f = fish({ kind: '주황' }); f.position.y = 1.2; g.add(f);
  return addTick(g, t => { f.position.x = Math.sin(t * .8) * .5; f.rotation.y = Math.cos(t * .8) > 0 ? PI / 2 : -PI / 2; });
}
function serverRack(o = {}) {          // 서버 랙(앞면 표시등 · 위 노란 띠 · 번호)
  const g = new THREE.Group(), W = .9, H = 2.4, D = 1.25;
  const tx = tex((x, w, h) => { }, 128, 256), cv = tx.userData.canvas, cx = cv.getContext('2d');
  const draw = () => { cx.fillStyle = '#1d2740'; cx.fillRect(0, 0, 128, 256); for (let r = 0; r < 14; r++) { cx.fillStyle = '#2c3a5e'; cx.fillRect(10, 8 + r * 17.5, 108, 12); for (let q = 0; q < 6; q++) { cx.fillStyle = Math.random() < .6 ? '#5fe0f5' : '#7fe08a'; cx.fillRect(18 + q * 12, 11 + r * 17.5, 6, 6); } } tx.needsUpdate = true; };
  draw();
  const body = mat('#1d2740'), cap = mat('#2b3550'), front = new THREE.MeshBasicMaterial({ map: tx });
  put(new THREE.BoxGeometry(W, H, D), [body, body, cap, body, front, body], 0, H / 2, 0, g);
  B(W + .04, .1, D + .06, '#2b3550', 0, H, 0, g); B(W * .32, .1, D + .06, COLORS.yellow, 0, H + .08, 0, g);
  if (o.no) { const lt = tex((x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = '#1d2740'; x.font = '900 62px "Noto Sans KR",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(o.no).padStart(2, '0'), 64, 52); }, 128, 96);
    const fr = new THREE.Mesh(new THREE.PlaneGeometry(.6, .45), new THREE.MeshBasicMaterial({ map: lt })); fr.position.set(0, H - .35, D / 2 + .015); g.add(fr); }
  let last = 0; return addTick(g, t => { if (t - last > .6) { last = t; draw(); } });
}
function serverRoom(o = {}) {          // 서버 랙 두 줄(가운데 냉복도 빛줄)
  const g = new THREE.Group(), n = o.n || 6, GAP = .5; let no = 0;
  for (const [z, ry] of [[-1.9, 0], [1.9, PI]]) for (let i = 0; i < n; i++) { const r = serverRack({ no: ++no }); r.position.set((i - (n - 1) / 2) * (.9 + GAP), 0, z); r.rotation.y = ry; g.add(r); }
  for (const z of [-.7, 0, .7]) { const s = new THREE.Mesh(new THREE.BoxGeometry(n * 1.4, .03, .14), new THREE.MeshBasicMaterial({ color: '#53d6ff' })); s.position.set(0, .02, z); g.add(s); }
  return g;
}
function controlDesk() {               // 관제석: 책상 · 화면 2 · 근무자
  const g = new THREE.Group(); B(4, .75, 1, WH, 0, 0, 0, g);
  for (const x of [-1, 1]) { screen(g, 1.5, .95, x, 1.45, -.2, screenTx); B(.1, .5, .1, '#9aa3b0', x, .75, -.25, g); }
  const p = person({ pose: 'sit', seat: .5, color: WH }); p.position.z = 1.2; p.rotation.y = PI; g.add(p); return g;
}
function banner(o = {}) {              // 전시 배너(이미지는 o.image로)
  const g = new THREE.Group(), gm = mat('#dfe4ea');
  const tx = o.image ? new THREE.TextureLoader().load(o.image) : tex((x, w, h) => {
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.fillStyle = '#2c3e8f'; x.fillRect(0, 0, w, 220);
    x.fillStyle = '#fff'; x.font = '900 58px "Noto Sans KR",sans-serif'; x.fillText('기업 이름', 34, 130);
    x.fillStyle = '#2c3e8f'; x.font = '700 36px "Noto Sans KR",sans-serif'; ['주요 기술', '제품·서비스', '실증 사례'].forEach((s, i) => x.fillText(s, 34, 330 + i * 230));
    x.fillStyle = '#e6ebf2'; for (let i = 0; i < 3; i++) x.fillRect(34, 360 + i * 230, w - 68, 140);
    x.fillStyle = '#ef7a32'; x.fillRect(0, h - 40, w, 40);
  }, 410, 1120);
  tx.colorSpace = THREE.SRGBColorSpace;
  put(new THREE.BoxGeometry(.82, 2.24, .05), [gm, gm, gm, gm, new THREE.MeshBasicMaterial({ map: tx }), gm], 0, 1.3, 0, g);
  B(.7, .06, .36, '#9aa3b0', 0, 0, 0, g); return g;
}
export const DOOR_COLORS = { 스타트업: '#e0702a', 입주기업: '#2c3e8f', 입주가능: '#6fa82e', 앵커기업: '#ef7a32', KMI: '#2f6fb8' };
function door(o = {}) {                // 문(왼쪽 경첩, 문패 포함) — o.auto: 저절로 열고 닫힘
  const g = new THREE.Group(), col = DOOR_COLORS[o.kind] || DOOR_COLORS.입주기업;
  const hinge = G(g, -.55, 0, 0); B(1.1, 2.15, .26, col, .55, 0, 0, hinge);
  for (const z of [.16, -.16]) S(.06, '#e7e9ee', .98, 1.05, z, hinge, 8, 6);
  const label = o.label || '000 기업명', c = document.createElement('canvas'); c.width = 512; c.height = 128;
  const x = c.getContext('2d'); x.fillStyle = col; x.fillRect(0, 0, 512, 128); x.fillStyle = '#fff'; x.font = '900 56px "Noto Sans KR",sans-serif'; x.textBaseline = 'middle'; x.fillText(label, 22, 66);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
  for (const [z, r] of [[.1, 0], [-.1, PI]]) { const pl = new THREE.Mesh(new THREE.PlaneGeometry(2.0, .5), new THREE.MeshBasicMaterial({ map: tx })); pl.position.set(.25, 2.55, z); pl.rotation.y = r; g.add(pl); }
  g.userData.open = 0;
  return addTick(g, (t, dt) => { const target = o.auto ? ((t % 6) < 3 ? 1 : 0) : g.userData.open; hinge.userData.a = (hinge.userData.a || 0) + (target - (hinge.userData.a || 0)) * Math.min(1, dt * 4); hinge.rotation.y = -hinge.userData.a * 1.45; });
}
function elevator() {                  // 엘리베이터(흰 승강로 + 문)
  const g = new THREE.Group(), w = 2.6, d = 2.2; B(w, 2.7, d, WH, 0, 0, 0, g);
  B(w - .9, 2.1, .08, '#5d6b82', 0, 0, d / 2, g); B(w - 1.1, 2.0, .05, mat('#c9d1dc'), 0, .05, d / 2 + .05, g);
  B(.02, 2.0, .06, '#9aa3b0', 0, .05, d / 2 + .06, g); return g;
}
function stairs(o = {}) {              // 꺾인 계단(한쪽 오르고 반대쪽 내려옴) — 길이 L, 폭 2.7
  const g = new THREE.Group(), L = o.L || 5, W = 2.7, n = 7, c = '#cfd6e0'; B(L, .3, W, c, 0, 0, 0, g);
  for (let i = 0; i < n; i++) { const x = -L / 2 + L * (i + .5) / n; B(L / n, .3 + (i + 1) * .18, W / 2, c, x, 0, -W / 4, g); B(L / n, .3 + (n - i) * .18, W / 2, c, x, 0, W / 4, g); }
  return g;
}
function shutter() {                   // 고속 셔터 문(연구실 복도)
  const g = new THREE.Group(); B(2.6, 2.6, .14, '#7d8596', 0, 0, 0, g); for (let j = 1; j < 4; j++) B(2.6, .05, .18, '#c3cad6', 0, j * .62, 0, g); return g;
}
function cabinet() { const g = new THREE.Group(); B(1.2, 1.1, .5, '#c8a46a', 0, 0, 0, g); B(.02, .9, .02, '#8a6a3a', 0, .1, .26, g); return g; }
function partition(o = {}) { const g = new THREE.Group(); B(o.L || 4, o.h || 2.4, .14, WH, 0, 0, 0, g); return g; }

/* ═════════════════ 목록 ═════════════════
   name: 화면에 보이는 이름 · from: 원래 쓰인 곳 · variants: 고를 수 있는 모양 */
const P = (id, group, name, from, desc, make, variants, basis) => ({ id, group, name, from, desc, make, basis, variants: variants || [{ label: '기본', o: {} }] });
const CL = COLORS.clothes;
export const GROUPS = ['사람', '자연', '사무·실내'];
export const PARTS = [
  P('person.stand', '사람', '서 있는 사람', '미래상 · 층별 안내', '키 1.7m. 옷 색을 바꿔 씀', person, [
    { label: '파랑', o: { color: CL[0] } }, { label: '주황', o: { color: CL[1] } }, { label: '남색', o: { color: CL[2] } }, { label: '청록', o: { color: CL[3] } }, { label: '빨강', o: { color: CL[4] } }, { label: '연두', o: { color: CL[5] } }, { label: '흰색', o: { color: CL[6] } }]),
  P('person.walk', '사람', '걷는 사람', '층별 안내', '다리를 번갈아 내딛음. 장면에서는 정해진 길을 따라 이동', o => person({ ...o, pose: 'walk' }), [{ label: '파랑', o: { color: CL[0] } }, { label: '주황', o: { color: CL[1] } }, { label: '연두', o: { color: CL[5] } }]),
  P('person.run', '사람', '달리는 사람', '층별 안내(체력단련실)', '제자리 달리기', o => person({ ...o, pose: 'run' }), [{ label: '빨강', o: { color: CL[4] } }]),
  P('person.sit', '사람', '앉은 사람', '미래상 · 층별 안내', '앉는 높이 0.45m 기준. 몸을 조금씩 돌림', o => person({ ...o, pose: 'sit' }), [{ label: '파랑', o: { color: CL[0] } }, { label: '흰색', o: { color: CL[6] } }]),
  P('person.bow', '사람', '인사하는 사람', '층별 안내(입주기업 문 앞)', '허리 숙여 인사를 되풀이', o => person({ ...o, pose: 'bow' }), [{ label: '남색', o: { color: CL[2] } }]),
  P('person.worker', '사람', '작업자(안전모)', '미래상(부두·위판장)', '안전모 색을 고름', o => person({ color: COLORS.orange, helmet: '#ffffff', ...o }), [{ label: '흰 안전모', o: { helmet: '#ffffff' } }, { label: '노란 안전모', o: { helmet: COLORS.yellow, color: COLORS.yellow } }]),
  P('person.inspector', '사람', '검수원(태블릿)', '미래상(어획량 자원관리)', '노란 안전모와 태블릿', o => person({ color: COLORS.navy, helmet: COLORS.yellow, tablet: true, ...o })),
  P('person.researcher', '사람', '연구원', '미래상(해양바이오 연구동)', '흰 옷과 머리카락', o => person({ color: WH, ...o }), [{ label: '검은 머리', o: { hair: COLORS.hairDark } }, { label: '갈색 머리', o: { hair: COLORS.hairBrown } }]),
  P('person.swim', '사람', '수영객', '미래상(해양관광)', '수영복 두 가지', o => person({ color: COLORS.red, ...o }), [{ label: '하의만', o: { swim: 1 } }, { label: '전신', o: { swim: 2, color: COLORS.teal } }]),
  P('person.surfer', '사람', '서퍼(보드 포함)', '미래상(해양관광)', '보드 길이 2.1m. 파도에 흔들림', surfer),
  P('person.diver', '사람', '다이버', '미래상(해양관광)', '물속 자세와 올라가는 물방울', diver),

  P('nature.coneTree', '자연', '나무(원뿔형)', '미래상 · 층별 안내 배경', '높이 약 4.2m. 잎 색 세 가지', coneTree, [{ label: '초록', o: { leaf: COLORS.leaf[0] } }, { label: '짙은 초록', o: { leaf: COLORS.leaf[1] } }, { label: '연한 초록', o: { leaf: COLORS.leaf[2] } }]),
  P('nature.roundTree', '자연', '나무(둥근 잎)', '층별 안내 조경', '높이 약 6m', roundTree, [{ label: '초록', o: { leaf: COLORS.leafRound[0] } }, { label: '연두', o: { leaf: COLORS.leafRound[1] } }]),
  P('nature.sea', '자연', '바다(물결)', '미래상 · 층별 안내', '크기를 정해 깔고 물결이 움직임. 기본 30×30m', sea),
  P('nature.island', '자연', '섬', '미래상', '수면 위 0.8m, 옆면 모래색. 기본 반지름 10m', island, [{ label: '작은 섬', o: { r: 6, seed: 1 } }, { label: '큰 섬', o: { r: 12, seed: 2 } }]),
  P('nature.tidalFlat', '자연', '갯벌과 갯골', '미래상(습지·블루카본)', '갯벌 바닥과 굽은 물길', tidalFlat),
  P('nature.saltMarsh', '자연', '염생식물 군락', '미래상(습지)', '갯벌 위 풀밭', saltMarsh),
  P('nature.reeds', '자연', '갈대 덤불', '미래상(습지)', '높이 1.5~2m. 바람에 흔들림', reeds),
  P('nature.egret', '자연', '백로', '미래상(습지)', '키 약 0.95m. 고개를 천천히 돌림', egret),
  P('nature.crab', '자연', '게', '미래상(갯벌)', '폭 약 0.25m. 옆걸음', crab, [{ label: '빨강', o: { color: '#d9534a' } }, { label: '주황', o: { color: '#e07a3c' } }]),
  P('nature.octopus', '자연', '낙지', '미래상(갯벌)', '구멍을 드나듦', octopus),
  P('nature.fish', '자연', '물고기', '미래상(양식장·습지)', '길이 약 0.4m', fish, [{ label: '회색', o: { kind: '회색' } }, { label: '주황', o: { kind: '주황' } }, { label: '노랑', o: { kind: '노랑' } }, { label: '뛰어오르기', o: { kind: '하늘', jump: true } }]),
  P('nature.school', '자연', '물고기 떼', '미래상(양식장)', '반지름 안에서 돎. 기본 30마리', school, [{ label: '작은 물고기', o: {} }, { label: '참다랑어', o: { tuna: true } }]),
  P('nature.tuna', '자연', '참다랑어', '입주기업 장면(아가비타)', '길이 약 1.4m', tuna),
  P('nature.seabed', '자연', '해저면', '미래상(양식장 물속)', '모래 바닥 · 바위 · 흔들리는 해초', seabed),
  P('nature.fog', '자연', '해무', '미래상(AI 해양감시)', '천천히 흘러감', seaFog),
  P('nature.snowMountain', '자연', '설산', '미래상(북극항로)', '배경용. 기본 높이 36m', snowMountain),
  P('nature.iceberg', '자연', '빙산', '미래상(북극항로)', '배경용. 기본 지름 약 10m', iceberg),
  P('nature.iceFloe', '자연', '유빙', '미래상(북극항로)', '물에 뜬 얼음 조각. 기본 지름 약 4m', iceFloe, [{ label: '모양 1', o: { seed: 3 } }, { label: '모양 2', o: { seed: 8, r: 1.6 } }]),
  P('nature.polarBear', '자연', '북극곰', '미래상(북극항로)', '몸길이 약 2.3m', polarBear),

  P('office.desk', '사무·실내', '책상', '층별 안내', '1.4 × 0.75m, 높이 0.72m', desk),
  P('office.chair', '사무·실내', '간이 의자', '층별 안내', '0.5m 상자형. 색 네 가지', chair, COLORS.chair.map((c, i) => ({ label: ['남색', '청록', '주황', '하늘'][i], o: { color: c } }))),
  P('office.workDesk', '사무·실내', '근무 자리', '미래상 · 층별 안내', '책상 · 의자 · 화면 · 근무자 한 벌', workDesk, [{ label: '근무자 있음', o: {} }, { label: '빈자리', o: { worker: false } }]),
  P('office.cubicle', '사무·실내', '칸막이 자리', '층별 안내(7층 KMI 셀)', '높이 1.6m 칸막이, 앞쪽 트임', cubicle),
  P('office.meeting', '사무·실내', '회의 탁자', '층별 안내(회의실·704호)', '나무 탁자와 양쪽 의자. 기본 길이 3.6m', meetingTable, [{ label: '3.6m', o: { L: 3.6 } }, { label: '6m', o: { L: 6 } }]),
  P('office.lounge', '사무·실내', '라운지 탁자', '층별 안내(휴게실)', '둥근 탁자와 소파 의자 셋', loungeSet),
  P('office.armChair', '사무·실내', '1인 소파 의자', '층별 안내(코지라운지)', '등받이가 뒤(-Z)', armChair),
  P('office.moduleSofa', '사무·실내', '모듈 소파', '층별 안내(4층 코지라운지)', '회색·노랑·베이지 네 칸', moduleSofa),
  P('office.builtinSofa', '사무·실내', '붙박이 소파', '층별 안내(4층 코지라운지)', '나무 상자 사이 소파, 앞에 유리 탁자와 1인 의자', builtinSofa, [{ label: '탁자 포함', o: {} }, { label: '소파만', o: { table: false } }]),
  P('office.standingDesk', '사무·실내', '스탠딩 데스크', '층별 안내(4층 창가)', '상판 높이 1.02m, 높은 의자', standingDesk),
  P('office.infoDesk', '사무·실내', '안내데스크', '층별 안내(1층 로비)', '앞이 높은 2단 카운터', infoDesk),
  P('office.cafe', '사무·실내', '카페 탁자', '층별 안내(1층 카페)', '둥근 탁자와 의자 둘', cafeSet),
  P('office.sink', '사무·실내', '탕비실 싱크대', '층별 안내(탕비실)', '긴 싱크대와 위 선반. 기본 3m', sink),
  P('office.fridge', '사무·실내', '냉장고', '층별 안내(탕비실)', '높이 1.8m', fridge),
  P('office.purifier', '사무·실내', '정수기', '층별 안내(탕비실)', '높이 1.25m', waterPurifier),
  P('office.pantryTable', '사무·실내', '탕비실 탁자', '층별 안내(탕비실)', '둥근 탁자와 의자 넷', pantryTable),
  P('office.led', '사무·실내', '대형 화면 벽', '층별 안내(1층 로비)', '화면 3.4 × 2.0m', ledWall),
  P('office.treadmill', '사무·실내', '러닝머신', '층별 안내(체력단련실)', '길이 1.9m', treadmill),
  P('office.bike', '사무·실내', '실내 자전거', '층별 안내(체력단련실)', '', exerciseBike),
  P('office.bench', '사무·실내', '운동 벤치', '층별 안내(체력단련실)', '', gymBench),
  P('office.weight', '사무·실내', '웨이트 기구', '층별 안내(체력단련실)', '틀 높이 2.1m', weightRack),
  P('office.lab', '사무·실내', '실험대', '미래상(해양바이오 연구동)', '현미경 · 시약병 · 연구원', labBench),
  P('office.tank', '사무·실내', '연구용 수조', '미래상(해양바이오 연구동)', '받침 위 수조, 물고기가 오감', labTank),
  P('office.rack', '사무·실내', '서버 랙', '미래상 · 층별 안내(전산실)', '높이 2.4m. 표시등이 깜빡임', serverRack, [{ label: '번호 없음', o: {} }, { label: '번호 01', o: { no: 1 } }]),
  P('office.serverRoom', '사무·실내', '서버실(랙 12대)', '층별 안내(1층 전산실)', '두 줄 마주 보기, 가운데 냉복도', serverRoom),
  P('office.control', '사무·실내', '관제석', '층별 안내(1층 전산실)', '책상 · 화면 둘 · 근무자', controlDesk),
  P('office.banner', '사무·실내', '전시 배너', '층별 안내(입주기업 문 옆)', '높이 약 2.4m. 기업 배너 그림을 넣어 씀', banner),
  P('office.door', '사무·실내', '방 문(문패)', '층별 안내', '문 색은 공간 종류에 따름', door, Object.keys(DOOR_COLORS).map(k => ({ label: k, o: { kind: k, label: k === 'KMI' ? '701 KMI' : k === '입주가능' ? '406 입주 가능' : '000 ' + k, auto: true } }))),
  P('office.elevator', '사무·실내', '엘리베이터', '층별 안내', '승강로와 문', elevator),
  P('office.stairs', '사무·실내', '계단(꺾인 계단)', '층별 안내(코어)', '한쪽은 오르고 반대쪽은 내려옴', stairs),
  P('office.shutter', '사무·실내', '고속 셔터 문', '층별 안내(1층 연구실 복도)', '2.6 × 2.6m', shutter),
  P('office.cabinet', '사무·실내', '나무 수납장', '층별 안내(7층 KMI)', '1.2 × 0.5m, 높이 1.1m', cabinet),
  P('office.partition', '사무·실내', '칸막이 벽', '층별 안내', '두께 0.14m, 높이 2.4m', partition, [{ label: '높이 2.4m', o: {} }, { label: '높이 1.6m', o: { h: 1.6 } }])
];
/* 다른 부품 모음 파일에서 쓰는 도우미 */
export const H = { put, B, C, S, G, rnd, seeded, addTick, glass, tex, mat, screen };
export function make(id, o = {}) { const p = PARTS.find(q => q.id === id); if (!p) throw new Error('부품 없음: ' + id); const g = p.make({ ...(p.variants[0]?.o || {}), ...o }); g.userData.partId = id; return g; }
