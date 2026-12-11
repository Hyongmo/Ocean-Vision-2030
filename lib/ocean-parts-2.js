/* 해양 3D 부품 모음 2차 — 선박 · 차량 · 장비
   크기 규칙(2026-12-11 결정): 길이(장비는 기준 치수 하나)만 실제 크기로 맞추고, 모양은 원래 그림 비율을 그대로 둠
   - 선박: 뱃머리가 +Z, 수면이 y = 0
   - 차량·장비: 바닥 중앙이 기준점, 정면이 +Z
   - basis: 기준 크기의 근거. "가정값"은 근거 자료를 찾지 못해 정한 값
   출처: 2030 해양수산 미래상 · K-OceanX 입주기업 장면(코아이·인터버드·오오아이·아가비타) 코드에서 옮김 */
import * as THREE from 'three';
import { H, mat, person, tick } from './ocean-parts.js';
const { put, B, C, S, G, seeded, addTick, tex } = H;
const PI = Math.PI;
const glow = c => new THREE.MeshBasicMaterial({ color: c });

/* 원래 그림(길이 L0 · 폭 W0 · 높이 H0)을 실제 길이·폭·높이에 맞춤(2026-12-11 결정: 세 방향 모두 실제 비율)
   - W를 주지 않으면 길이와 같은 배율(통째로 키움)
   - H를 주지 않으면 폭 배율 × k(원래 그림의 단면 모양 유지). 원래 그림의 앞쪽(+X)을 +Z로 돌림 */
function fit(inner, L0, L, ry = -PI / 2, d = {}) {
  const sx = L / L0, sz = d.W ? d.W / d.W0 : sx, sy = d.H ? d.H / d.H0 : sz * (d.k || 1);
  const root = new THREE.Group(); inner.rotation.y += ry; inner.scale.multiply(new THREE.Vector3(sx, sy, sz)); root.add(inner);
  root.userData.s = { x: sx, y: sy, z: sz }; root.userData.scale = sy; return root;
}
/* 크기를 맞춘 묶음 안에 실제 크기 물체(사람·컨테이너)를 넣을 때: 세 방향 배율을 되돌림(직각으로 돌린 물체는 x·z를 바꿔 씀) */
const inv = (o, root) => { const s = root.userData.s, q = Math.abs(Math.sin(o.rotation.y)) > .5; o.scale.multiply(new THREE.Vector3(1 / (q ? s.z : s.x), 1 / s.y, 1 / (q ? s.x : s.z))); return o; };

/* ───────── 컨테이너(ISO 표준 치수) ───────── */
const PAL = ['#ef7a32', '#2f9e9a', '#3b4f9a', '#f2c04b', '#7fae3b', '#c94c6a', '#5aa7d9'];
const boxMats = {};
function boxMat(c) {
  return boxMats[c] || (boxMats[c] = new THREE.MeshLambertMaterial({ map: tex((x, w, h) => {
    x.fillStyle = c; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(0,0,0,.13)'; for (let i = 4; i < 128; i += 9) x.fillRect(i, 0, 3, 64);
    x.fillStyle = 'rgba(255,255,255,.18)'; x.fillRect(0, 0, 128, 4);
  }, 128, 64) }));
}
const CT = { '20ft': [6.058, 2.591, 2.438], '40ft': [12.192, 2.591, 2.438] };
export function container(o = {}) {
  const [L, Hh, W] = CT[o.size || '20ft'], g = new THREE.Group();
  const m = new THREE.Mesh(new THREE.BoxGeometry(W, Hh, L), boxMat(o.color || PAL[0])); m.position.y = Hh / 2; m.castShadow = m.receiveShadow = true; g.add(m); return g;
}
const cGeo = new THREE.BoxGeometry(2.05, .86, 1.12);
const pick = r => boxMat(PAL[Math.floor(r() * PAL.length)]);

/* ═════════════════ 선박 ═════════════════ */
const HS = (() => { const s = new THREE.Shape(); s.moveTo(-8.4, -2.3); s.lineTo(4.6, -2.3); s.quadraticCurveTo(7.6, -2.1, 8.9, 0); s.quadraticCurveTo(7.6, 2.1, 4.6, 2.3); s.lineTo(-8.4, 2.3); s.lineTo(-8.6, 0); s.closePath(); return s; })();
function hull(g, c, stripe = '#f5f5f2') {
  const ext = (d, col, y, k = 1) => { const geo = new THREE.ExtrudeGeometry(HS, { depth: d, bevelEnabled: false }); geo.rotateX(-PI / 2); const m = put(geo, col, 0, y, 0, g); m.scale.set(k, 1, k); };
  ext(1.3, '#2f3b55', -1); ext(1.75, c, .3); ext(.32, stripe, 2.05, .985);
}
function bridge(g, x = -6.6, c = '#f7f7f3') {
  B(2.6, 3, 3.7, c, x, 2.35, 0, g); B(3.1, .95, 4.6, c, x + .2, 5.35, 0, g); B(.06, .42, 4.2, '#26375e', x + 1.77, 5.62, 0, g);
  for (const z of [-2.31, 2.31]) B(2.6, .36, .06, '#26375e', x + .2, 5.65, z, g); for (let i = 0; i < 3; i++) B(.06, .28, 3.2, '#26375e', x + 1.32, 2.9 + i * .8, 0, g);
}
function boxShipRaw(c = '#d23b3b', opt = {}) {          // 미래상 컨테이너선(길이 17.5)
  const g = new THREE.Group(), r = seeded(opt.seed || 5); hull(g, c, opt.stripe); bridge(g);
  C(.55, .65, 1.7, opt.funnel || c, -7.8, 6.3, 0, g); C(.66, .66, .32, '#f2c04b', -7.8, 6.3, 0, g);
  for (const bx of [-3.3, -1.15, 1, 3.15, 5.1]) for (const bz of [-1.18, 0, 1.18]) {
    const tiers = bx > 4.5 ? (bz === 0 ? 2 : 1) : (opt.low ? 1 : 2) + (r() < .5 ? 1 : 0);
    for (let t = 0; t < tiers; t++) { const m = new THREE.Mesh(cGeo, pick(r)); m.position.set(bx, 2.8 + t * .88, bz); m.castShadow = true; g.add(m); }
  }
  if (opt.icebreaker) { const bow = put(new THREE.ConeGeometry(1.25, 3.2, 4), '#a92e31', 8.4, .35, 0, g); bow.rotation.set(PI / 4, 0, -PI / 2); bow.scale.set(1, 1, .55); }
  if (opt.sensor) { S(.75, '#ffffff', -6.4, 7.4, 0, g); C(.08, .08, 1.2, '#d0d0d0', -5.2, 6.3, 0, g); const l = C(.35, .35, .3, '#2f9e9a', -5.2, 7.5, 0, g); addTick(g, t => { l.rotation.y = t * 4; }); }
  else { C(.06, .06, 1.6, '#d0d0d0', -6.4, 6.3, 0, g); const rd = B(1.1, .1, .16, '#f2c04b', -6.4, 7.85, 0, g); addTick(g, t => { rd.rotation.y = t * 1.5; }); }
  return g;
}
function bob(root, amp = .03) { const k = root.userData.scale || 1; return addTick(root, t => { root.children[0].position.y = Math.sin(t * 1.3) * amp * k; root.children[0].rotation.z = Math.sin(t * .9) * .01; }); }
/* 높이: HMM 형깊이 33.2m ↔ 그림의 용골~갑판 3.05 → 높이 배율이 폭 배율의 약 0.82배. 같은 선형이라 나머지 컨테이너선에도 적용 */
const CK = (33.2 / 3.05) / (61 / 4.6);
const CS = {
  초대형: { c: '#3b4f9a', opt: {}, L: 399.9, W: 61 }, 메탄올: { c: '#b04a8c', opt: { low: true, funnel: '#7fae3b', stripe: '#7fae3b' }, L: 350, W: 53.5 },
  자율운항: { c: '#2f9e9a', opt: { sensor: true, low: true }, L: 170, W: 27 }, 쇄빙형: { c: '#d23b3b', opt: { icebreaker: true }, L: 200, W: 32 }
};
export const CONTAINER_KINDS = CS;
function containerShip(o = {}) { const v = CS[o.kind || '초대형']; return bob(fit(boxShipRaw(v.c, v.opt), 17.5, o.L || v.L, -PI / 2, { W0: 4.6, W: o.W || v.W, k: CK })); }

function smallBoatRaw(hullC = '#2f6fb8', cab = '#ffffff', len = 1) {   // 미래상 소형선(길이 4.6 × len)
  const g = new THREE.Group(), s = new THREE.Shape(); s.moveTo(-2, -.8); s.lineTo(1.2, -.8); s.quadraticCurveTo(2.2, -.6, 2.6, 0); s.quadraticCurveTo(2.2, .6, 1.2, .8); s.lineTo(-2, .8); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }); geo.rotateX(-PI / 2); put(geo, hullC, 0, -.4, 0, g);
  B(3.6, .12, 1.5, '#f4f4f0', 0, .6, 0, g); B(1.4, .9, 1.2, cab, -.8, .7, 0, g); B(.05, .3, 1, '#26375e', -.08, 1.2, 0, g); g.scale.setScalar(len); return g;
}
function smallBoat(o = {}) { return bob(fit(smallBoatRaw(o.hull || '#2f6fb8', '#ffffff', 1), 4.6, o.L || 10, -PI / 2, { W0: 1.6, W: 3.0 }), .04); }
function coastFisher() {                // 위판장 어선(선상 CCTV) → 10톤급 14.4m
  const fv = new THREE.Group(), sb = smallBoatRaw('#2f6fb8', '#ffffff', 1.5); fv.add(sb);
  C(.07, .07, 3.2, '#ffffff', .6, .7, 0, sb, 6); C(.06, .06, 2.4, '#ffffff', -1.6, .7, 0, sb, 6); const bm = C(.04, .04, 2.4, '#ffffff', .6, 2.2, 0, sb, 5); bm.rotation.z = 1;
  B(.9, .5, .9, '#ef7a32', 1.6, .7, 0, sb); B(1.6, .35, 1.2, '#5aa7d9', 1.9, .85, 0, fv);
  return bob(fit(fv, 6.9, 14.4, -PI / 2, { W0: 2.4, W: 4.2 }), .04);
}
function purseSeiner() {                // 조업선(그물 드럼 · 로봇팔) → 대형선망 본선 47m
  const hb = smallBoatRaw('#2f6fb8', '#ffffff', 1.6);
  C(.07, .07, 3.4, '#ffffff', .5, .7, 0, hb, 6); C(.04, .04, 2, '#ffffff', .5, 2.6, 0, hb, 5).rotation.x = PI / 2;
  const drum = G(hb, -1.55, 1.05, .45); put(new THREE.CylinderGeometry(.3, .3, .9, 12), '#3a4660', 0, 0, 0, drum).rotation.x = PI / 2;
  for (const z of [-.47, .47]) put(new THREE.CylinderGeometry(.42, .42, .06, 12), '#ef7a32', 0, 0, z, drum).rotation.x = PI / 2;
  B(.9, .45, .8, '#5aa7d9', .2, .7, .45, hb); B(.8, .3, .7, '#ffffff', .2, 1.15, .45, hb);
  const arm = robotArmRaw(hb, -1.5, .7, -.4);
  addTick(hb, t => { drum.rotation.z = t * .8; arm.move(t); });
  return bob(fit(hb, 7.36, 47, -PI / 2, { W0: 2.56, W: 9.34 }), .04);
}
function robotArmRaw(par, x, y, z) {     // 조업선 로봇팔(관절 셋)
  const rb = G(par, x, y, z); C(.22, .26, .25, '#3a4660', 0, 0, 0, rb, 10); const tur = G(rb, 0, .25, 0); C(.18, .18, .2, '#ef7a32', 0, 0, 0, tur, 10);
  const sh = G(tur, 0, .2, 0); B(.14, 1.4, .14, '#ef7a32', 0, 0, 0, sh); const el = G(sh, 0, 1.4, 0); S(.12, '#3a4660', 0, 0, 0, el, 8, 6);
  const fa = G(el); B(.12, 1.4, .12, '#ef7a32', 0, 0, 0, fa); const gr = G(fa, 0, 1.4, 0); B(.36, .08, .2, '#3a4660', 0, 0, 0, gr); for (const zz of [-.08, .08]) B(.05, .22, .05, '#3a4660', .12, -.22, zz, gr);
  return { move: t => { tur.rotation.y = Math.sin(t * .5) * .8; sh.rotation.z = .35 + Math.sin(t * .9) * .25; el.rotation.z = -1.1 + Math.sin(t * .9 + 1) * .35; } };
}
function patrolShip() {                  // 해경 경비함(미래상 AI 해양감시) → 3000톤급 122.3m
  const s = smallBoatRaw('#ffffff', '#e9eef4', 1.35);
  B(.05, .45, 1.5, '#2f5fb3', 1.2, .3, 0, s); B(.05, .2, 1.5, '#e2484d', 1.2, .8, 0, s); C(.05, .05, 1.3, '#999', -.9, 1.6, 0, s); B(.8, .08, .14, '#f2c04b', -.9, 2.9, 0, s); B(.06, .4, .4, '#2f5fb3', -1.95, .4, 0, s);
  return bob(fit(s, 6.21, 122.3, -PI / 2, { W0: 2.16, W: 15 }));
}
function patrolBoat() {                  // 해경 경비정(인터버드 장면) → 신형 경비정 42.3m
  const g = new THREE.Group(), s = new THREE.Shape(); s.moveTo(-1.1, -.38); s.lineTo(.9, -.38); s.lineTo(1.45, 0); s.lineTo(.9, .38); s.lineTo(-1.1, .38); s.closePath();
  const hg = new THREE.ExtrudeGeometry(s, { depth: .55, bevelEnabled: false }); hg.rotateX(-PI / 2); put(hg, '#ffffff', 0, -.2, 0, g);
  B(2.3, .1, .78, '#2f6fb8', .05, .12, 0, g); B(.9, .55, .6, '#f4f6f9', -.25, .35, 0, g);
  const r = S(.09, glow('#ff3b3b'), -.35, 1.0, -.12, g, 8, 6), b = S(.09, glow('#3b7bff'), -.35, 1.0, .12, g, 8, 6); C(.03, .03, .1, '#9aa3b0', -.35, .9, 0, g, 5);
  addTick(g, t => { const on = Math.sin(t * 8) > 0; r.visible = on; b.visible = !on; });
  return bob(fit(g, 2.55, 42.3, -PI / 2, { W0: .78, W: 6.8 }), .05);
}
function rescueBoat() { return bob(fit(smallBoatRaw('#ff8a1a', '#ffffff', .9), 4.14, 15, -PI / 2, { W0: 1.44, W: 4.24 }), .05); }
function guidanceShip() {                // 어업지도선 → 1천톤급(무궁화25호) 68m
  const s = smallBoatRaw('#ffffff', '#2f5fb3', 1); B(.05, .3, 1.5, '#2f5fb3', 1.3, .3, 0, s); return bob(fit(s, 4.6, 68, -PI / 2, { W0: 1.6, W: 12.4 }));
}
function yachtRaw(c = '#ffffff', band = '#2f6fb8', sail = true) {
  const g = new THREE.Group(), s = new THREE.Shape(); s.moveTo(-1.1, -.42); s.lineTo(.5, -.42); s.quadraticCurveTo(1.05, -.3, 1.3, 0); s.quadraticCurveTo(1.05, .3, .5, .42); s.lineTo(-1.1, .42); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: .4, bevelEnabled: false }); geo.rotateX(-PI / 2); put(geo, c, 0, -.15, 0, g);
  B(2.3, .07, .86, band, -.02, .08, 0, g); B(.9, .3, .6, '#ffffff', -.35, .38, 0, g); B(.6, .14, .62, '#26375e', -.25, .45, 0, g);
  if (sail) { C(.03, .03, 2.6, '#dfe3ea', .1, 1.5, 0, g, 5); const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0, 2.3); sh.lineTo(-1.1, 0); sh.closePath(); put(new THREE.ShapeGeometry(sh), new THREE.MeshLambertMaterial({ color: '#fdfdfd', side: THREE.DoubleSide }), .05, .3, 0, g); }
  return g;
}
function yacht(o = {}) { return bob(fit(yachtRaw('#ffffff', o.band || '#2f6fb8', o.sail !== false), 2.4, 12, -PI / 2, { W0: .86, W: 4 }), .04); }
function cruiseShipRaw() {
  const g = new THREE.Group(), s = new THREE.Shape(); s.moveTo(-7, -1.35); s.lineTo(4.6, -1.35); s.quadraticCurveTo(7.4, -1.1, 8.4, 0); s.quadraticCurveTo(7.4, 1.1, 4.6, 1.35); s.lineTo(-7, 1.35); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 1.7, bevelEnabled: false }); geo.rotateX(-PI / 2); put(geo, '#ffffff', 0, -.75, 0, g);
  const wl = put(geo, '#1f3a6e', 0, -.78, 0, g); wl.scale.set(1.004, .2, 1.01);
  B(15, .14, 2.72, '#2f6fb8', -.3, .62, 0, g);
  [[12.4, 2.5, -.6], [11.4, 2.36, -.9], [9.8, 2.2, -1.3], [7.4, 1.9, -1.8]].forEach(([l, w, dx], i) => { const y = .95 + i * .62; B(l, .62, w, '#f6f8fb', dx, y, 0, g); B(l + .02, .16, w + .02, '#5aa7d9', dx, y + .3, 0, g); });
  B(3.2, .08, 1.3, '#7fd3f2', -2.6, 3.44, 0, g); B(1.6, .5, 1.5, '#f6f8fb', 2.4, 3.42, 0, g); B(1.62, .14, 1.52, '#26375e', 2.4, 3.66, 0, g);
  C(.06, .06, 1.2, '#d0d0d0', 2.8, 3.9, 0, g, 6); C(.55, .68, 1.4, '#d23b3b', -5.2, 3.4, 0, g, 14); C(.57, .57, .16, '#1f2d4d', -5.2, 4.7, 0, g, 14);
  for (let i = 0; i < 7; i++) for (const z of [-1.3, 1.3]) B(.72, .32, .24, '#ef7a32', -4.6 + i * 1.25, 1.25, z, g);
  return g;
}
function cruiseShip() { return bob(fit(cruiseShipRaw(), 15.4, 315.83, -PI / 2, { W0: 2.72, W: 43, H0: 5.64, H: 65 })); }
let BOLT;
const boltTx = () => BOLT || (BOLT = tex((x, w, h) => { x.fillStyle = '#5fb84a'; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, 22); x.fill(); x.fillStyle = '#ffe34a'; x.beginPath(); x.moveTo(70, 12); x.lineTo(32, 70); x.lineTo(60, 70); x.lineTo(46, 118); x.lineTo(98, 52); x.lineTo(68, 52); x.lineTo(84, 12); x.closePath(); x.fill(); }, 128, 128));
function decal(par, w, x, y, z, rx, ry) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w), new THREE.MeshBasicMaterial({ map: boltTx(), transparent: true })); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); par.add(m); return m; }
function eFerry(o = {}) {                // 전기 여객선(번개 표시 · 초록 띠 · 태양광 지붕 · 배터리함)
  const big = o.big !== false, f = smallBoatRaw('#2f6fb8', '#ffffff', big ? 1.1 : .95);
  B(3.2, .14, 1.66, '#5fc25a', -.4, .02, 0, f);
  if (big) { B(2.6, .6, 1.3, '#ffffff', -.2, 1.25, 0, f); B(2.4, .18, .05, '#26375e', -.2, 1.6, .66, f); B(2.4, .18, .05, '#26375e', -.2, 1.6, -.66, f); B(2.5, .06, 1.2, '#2c4f8a', -.2, 1.88, 0, f); decal(f, .55, .75, 1.55, .67, 0, 0); decal(f, .55, .75, 1.55, -.67, 0, PI); }
  else { B(1.3, .06, 1.1, '#2c4f8a', -.8, 1.62, 0, f); decal(f, .45, -.15, 1.15, .62, 0, 0); decal(f, .45, -.15, 1.15, -.62, 0, PI); }
  decal(f, .6, big ? -1.1 : -.8, big ? 1.95 : 1.69, 0, -PI / 2, 0);
  B(.55, .42, 1, '#3a4660', -1.75, .6, 0, f); B(.57, .07, 1.02, glow('#7fe08a'), -1.75, .78, 0, f); B(.57, .07, 1.02, glow('#7fe08a'), -1.75, .9, 0, f);
  return bob(fit(f, 4.6 * (big ? 1.1 : .95), o.L || 40, -PI / 2, { W0: 1.66 * (big ? 1.1 : .95), W: o.W || 11 }), .04);
}
function txtTx(txt, bg, fg = '#ffffff', w = 512, h = 160) {
  return tex((x, W, Hh) => { x.fillStyle = bg; x.fillRect(0, 0, W, Hh); x.fillStyle = fg; let fs = Hh * .72; x.font = 'bold ' + fs + 'px "Noto Sans KR",sans-serif'; const tw = x.measureText(txt).width; if (tw > W * .9) fs *= W * .9 / tw; x.font = 'bold ' + Math.floor(fs) + 'px "Noto Sans KR",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, W / 2, Hh / 2 + 2); }, w, h);
}
function bunkerShip() {                  // 메탄올 벙커링선(탱크 두 개 · 이름판)
  const g = new THREE.Group(), s = new THREE.Shape(); s.moveTo(-2.4, -.85); s.lineTo(1.5, -.85); s.quadraticCurveTo(2.5, -.65, 2.9, 0); s.quadraticCurveTo(2.5, .65, 1.5, .85); s.lineTo(-2.4, .85); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: .95, bevelEnabled: false }); geo.rotateX(-PI / 2); put(geo, '#2f7d6a', 0, -.4, 0, g);
  B(4.6, .1, 1.6, '#e9eef2', .1, .55, 0, g); B(4.7, .12, 1.72, '#f4f6f8', .1, .42, 0, g);
  B(1.1, 1.05, 1.3, '#ffffff', -1.75, .62, 0, g); B(.05, .26, 1.1, '#26375e', -1.18, 1.32, 0, g); C(.04, .04, .9, '#d0d0d0', -1.9, 1.67, 0, g, 5);
  for (const z of [-.42, .42]) { put(new THREE.CylinderGeometry(.42, .42, 2.5, 12), '#f4f6f8', .75, .95, z, g).rotation.z = PI / 2; put(new THREE.CylinderGeometry(.44, .44, .22, 12), '#7fae3b', .75, .95, z, g).rotation.z = PI / 2; }
  C(.07, .07, 1.5, '#f2c04b', -.55, .6, .62, g, 6);
  const sg = G(g, .75, 1.55, 0); C(.04, .04, 1.1, '#d0d0d0', 0, 0, 0, sg, 5); B(2.5, .75, .06, '#2b3550', 0, 1.0, 0, sg);
  const tx = txtTx('메탄올 벙커링선', '#2f7d6a'); for (const k of [1, -1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.3, .55), new THREE.MeshBasicMaterial({ map: tx })); m.position.set(0, 1.375, .04 * k); m.rotation.y = k > 0 ? 0 : PI; sg.add(m); }
  return bob(fit(g, 5.3, 90, -PI / 2, { W0: 1.72, W: 15 }), .04);
}
function researchIcebreaker() {          // 차세대 쇄빙연구선: 빨간 선체 · 앞 흰 상부구조 · 뒤 헬기갑판 · A프레임
  const rv = new THREE.Group(); hull(rv, '#c8302f', '#ffffff');
  B(6.2, 3.2, 4.2, '#f7f7f3', 3.2, 2.3, 0, rv); B(4.4, 1.1, 4.6, '#f7f7f3', 3.6, 5.5, 0, rv); B(.06, .45, 4.2, '#26375e', 5.83, 5.8, 0, rv);
  for (let i = 0; i < 3; i++) B(.06, .3, 3.6, '#26375e', 6.32, 2.9 + i * .85, 0, rv); C(.07, .07, 2.2, '#d0d0d0', 3.2, 6.6, 0, rv, 6); S(.55, '#ffffff', 3.2, 9, 0, rv);
  B(4.2, .2, 4.4, '#5a6170', -5.6, 2.4, 0, rv); const hd = new THREE.Mesh(new THREE.RingGeometry(1, 1.25, 20), glow('#f2c04b')); hd.rotation.x = -PI / 2; hd.position.set(-5.6, 2.62, 0); rv.add(hd);
  for (const z of [-1.7, 1.7]) B(.3, 2.6, .3, '#ef7a32', -8.2, 2.3, z, rv); B(.3, .3, 3.7, '#ef7a32', -8.2, 4.9, 0, rv); C(.5, .6, 1.6, '#c8302f', .2, 2.3, 0, rv, 10);
  return bob(fit(rv, 17.5, 130, -PI / 2, { W0: 4.6, W: 24 }));
}
function wtiv() {                         // 해상풍력 설치선(다리를 내린 상태 · 크레인)
  const g = new THREE.Group(); B(7, 1.3, 4.4, '#f2c04b', 0, .6, 0, g); B(2, 1.6, 4.4, '#ffffff', -2.6, 1.9, 0, g);
  for (const [dx, dz] of [[-3, -1.9], [3, -1.9], [-3, 1.9], [3, 1.9]]) C(.22, .22, 5.3, '#d0d4da', dx, -1.4, dz, g, 8);   // 다리: 원래 장면은 해저까지 닿게 길었음 → 선체 길이의 약 0.75배로 줄임
  const cr = G(g, -2.3, 1.9, 0); C(.35, .45, 1.2, '#e2484d', 0, 0, 0, cr, 8); const bm = G(cr, 0, 1.1, 0); const bmm = B(.2, .2, 8, '#e2484d', 0, 0, 0, bm); bmm.geometry.translate(0, 0, 4); bmm.position.z = 0; bm.rotation.x = -.9;
  addTick(g, t => { cr.rotation.y = Math.sin(t * .15) * .6; });
  return fit(g, 7, 148, -PI / 2, { W0: 4.4, W: 56 });
}
function supplyBarge() {                  // 운반선(풍력 기자재 운반)
  const g = new THREE.Group(); B(4.4, .7, 1.9, '#3b4f9a', 0, -.2, 0, g); B(1.1, 1.1, 1.6, '#ffffff', -1.8, .5, 0, g);
  put(new THREE.CylinderGeometry(.5, .55, 2.8, 10), '#f4f4f4', .6, .85, 0, g).rotation.z = PI / 2; return bob(fit(g, 4.4, 80, -PI / 2, { W0: 1.9, W: 24 }));
}
function feedBarge() {                    // 급이선(아가비타 장면)
  const g = new THREE.Group(); B(4.2, .7, 2.6, '#2f6fb8', 0, -.35, 0, g); B(1.8, 1.3, 1.6, '#f4f6f9', -.9, .35, 0, g); B(1.0, 1.0, 1.0, '#ef7a32', .9, .35, 0, g);
  return bob(fit(g, 4.2, 30, -PI / 2, { W0: 2.6, W: 10 }), .04);
}
function coastalCargo() {                 // 연안 화물선(인터버드 바다타임 장면)
  const g = new THREE.Group(), s = new THREE.Shape(); s.moveTo(-1.6, -.5); s.lineTo(1.3, -.5); s.lineTo(1.9, 0); s.lineTo(1.3, .5); s.lineTo(-1.6, .5); s.closePath();
  const hg = new THREE.ExtrudeGeometry(s, { depth: .7, bevelEnabled: false }); hg.rotateX(-PI / 2); put(hg, '#2c3e8f', 0, -.25, 0, g);
  B(3.2, .12, .96, '#ffffff', -.15, .45, 0, g); B(1.1, .75, .8, '#ffffff', -.8, .55, 0, g); B(.5, .35, .62, '#f2c94c', -.8, 1.3, 0, g); B(1.0, .45, .75, '#d9434b', .5, .55, 0, g);
  return bob(fit(g, 3.5, 80, -PI / 2, { W0: 1.0, W: 13 }));
}
function bananaBoat() {                   // 바나나보트(수상오토바이가 끎 · 탑승자 넷)
  const bb = new THREE.Group(); B(.9, .3, .45, '#e2484d', 0, 0, 0, bb);
  const rider = (x, c, sw) => { const p = person({ pose: 'sit', color: c, swim: sw, seat: .3 }); p.scale.setScalar(.42); p.position.set(x, .05, 0); p.rotation.y = PI / 2; bb.add(p); };
  rider(-.05, '#2b3550');
  const ban = put(new THREE.CapsuleGeometry(.22, 2.2, 4, 8), '#ffd23f', -2.6, .12, 0, bb); ban.rotation.z = PI / 2;
  ['#2f9e9a', '#ff7fa8', '#2f6fb8', '#ef7a32'].forEach((c, i) => rider(-1.8 - i * .55, c, 1 + (i % 2)));
  bb.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-.45, .2, 0), new THREE.Vector3(-1.4, .2, 0)]), new THREE.LineBasicMaterial({ color: '#ffffff' })));
  return bob(fit(bb, 4.4, 9, -PI / 2, { W0: .45, W: 1.2 }), .05);
}
function kayak(o = {}) {                   // 카약
  const k = new THREE.Group(); B(1.4, .14, .36, o.color || '#ef7a32', 0, 0, 0, k);
  const p = person({ pose: 'sit', color: '#2f6fb8', seat: .1 }); p.scale.setScalar(.3); p.rotation.y = PI / 2; k.add(p);
  const pd = B(.04, .04, 1.3, '#2b3550', 0, .32, 0, k);
  addTick(k, t => { pd.rotation.y = .5 + Math.sin(t * 2) * .4; });
  return bob(fit(k, 1.4, 4, -PI / 2, { W0: .36, W: .7 }), .04);
}

/* ═════════════════ 차량 ═════════════════ */
function truck(o = {}) {                   // 외부 트럭(운전자 · 40피트 컨테이너)
  const g = new THREE.Group(), c = o.color || '#e2484d'; B(3.6, .24, 1.2, '#4a5568', -.7, .42, 0, g);
  for (const x of [-2.1, -1.4, 1.9]) for (const z of [-.55, .55]) put(new THREE.CylinderGeometry(.3, .3, .2, 10), '#1d2230', x, .3, z, g).rotation.x = PI / 2;
  B(1.15, 1.2, 1.3, c, 1.85, .42, 0, g); B(.05, .45, 1.1, '#26375e', 2.43, 1.02, 0, g); for (const z of [-.66, .66]) B(.6, .35, .04, '#26375e', 1.85, 1.15, z, g);
  const root = fit(g, 4.95, 16, -PI / 2, { W0: 1.3, W: 2.5, H0: 1.62, H: 3.2 });
  const d = person({ pose: 'sit', color: '#3b4f9a' }); d.rotation.y = PI / 2; inv(d, root); d.position.set(1.75, .5, 0); g.add(d);
  if (o.box !== false) { const ct = container({ size: '40ft', color: o.boxColor || PAL[2] }); ct.rotation.y = PI / 2; inv(ct, root); ct.position.set(-.7, .66, 0); g.add(ct); }
  return root;
}
let REEFER;
function reeferMark(par, L, y0, Hh, W, fx) {
  if (!REEFER) REEFER = tex((x, w, h) => { x.fillStyle = '#2f86d0'; x.fillRect(0, h * .72, w, h * .14); x.save(); x.translate(h * .36, h * .4); x.strokeStyle = '#2f86d0'; x.lineWidth = h * .06; x.lineCap = 'round';
    for (let i = 0; i < 3; i++) { x.save(); x.rotate(i * Math.PI / 3); x.beginPath(); x.moveTo(-h * .26, 0); x.lineTo(h * .26, 0); x.stroke(); for (const sg of [-1, 1]) { x.beginPath(); x.moveTo(sg * h * .15, 0); x.lineTo(sg * h * .22, -h * .07); x.moveTo(sg * h * .15, 0); x.lineTo(sg * h * .22, h * .07); x.stroke(); } x.restore(); } x.restore();
    x.fillStyle = '#1f5fa8'; x.font = 'bold ' + Math.round(h * .4) + 'px "Noto Sans KR",sans-serif'; x.textBaseline = 'middle'; x.fillText('냉장', h * .74, h * .42); }, 512, 200);
  const dw = Math.min(L * .86, Hh * 2.56), dh = dw / 2.56, m0 = new THREE.MeshBasicMaterial({ map: REEFER, transparent: true, depthWrite: false });
  for (const sg of [1, -1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(dw, dh), m0); m.position.set(-L * .04, y0 + Hh * .5, sg * (W / 2 + .012)); m.rotation.y = sg > 0 ? 0 : PI; par.add(m); }
  B(.3, .42, W * .7, '#cfd6de', fx + .15, y0 + Hh - .42, 0, par); for (let i = 0; i < 3; i++) B(.02, .06, W * .6, '#7a8696', fx + .31, y0 + Hh - .34 + i * .11, 0, par);
}
function reeferTruck() {                   // 냉동탑차(눈송이 · 「냉장」 표시)
  const g = new THREE.Group(); B(3.4, 1.8, 1.5, '#f4f8fc', 0, .3, 0, g); B(1.1, 1.3, 1.5, '#2f6fb8', 2.3, .3, 0, g); reeferMark(g, 3.4, .3, 1.8, 1.5, 1.7);
  for (const [x, z] of [[-1.2, .65], [-1.2, -.65], [2.2, .65], [2.2, -.65]]) put(new THREE.CylinderGeometry(.32, .32, .25, 8), '#333', x, .32, z, g).rotation.x = PI / 2;
  return fit(g, 4.55, 9, -PI / 2, { W0: 1.5, W: 2.5, H0: 2.1, H: 3.6 });
}
function agv(o = {}) {                     // 무인 이송장비(운전석 없는 양방향 납작한 운반차)
  const g = new THREE.Group();
  for (const x of [-1.3, -.45, .45, 1.3]) for (const z of [-.66, .66]) put(new THREE.CylinderGeometry(.22, .22, .16, 10), '#1d2230', x, .22, z, g).rotation.x = PI / 2;
  B(3.9, .18, 1.36, '#2b3550', 0, .26, 0, g); B(3.8, .3, 1.5, '#e9eef2', 0, .48, 0, g); B(3.62, .07, 1.53, '#2f9e8a', 0, .42, 0, g);
  for (const sx of [-1, 1]) { B(.12, .3, 1.3, '#ffd36b', sx * 1.96, .4, 0, g); B(.04, .07, 1.0, glow('#5fe0f5'), sx * 2.03, .5, 0, g); for (const z of [-.6, .6]) C(.08, .08, .12, '#2b3550', sx * 1.78, .69, z, g, 8); }
  const led = S(.07, glow('#7fe08a'), 0, .66, .76, g, 6, 4);
  const root = fit(g, 3.9, 15, -PI / 2, { W0: 1.53, W: 3, H0: .78, H: 1.7 });
  if (o.box) { const ct = container({ size: '40ft', color: PAL[0] }); ct.rotation.y = PI / 2; inv(ct, root); ct.position.y = .78; g.add(ct); }
  return addTick(root, t => { led.visible = Math.sin(t * 4) > -.6; });
}
function amr() {                           // 위판장 이송 로봇(상자 운반)
  const g = new THREE.Group(); B(1.22, .12, .86, '#2b3550', 0, 0, 0, g); B(1.2, .3, .84, '#f4f6f8', 0, .12, 0, g); B(1.24, .05, .88, glow('#5fe0f5'), 0, .32, 0, g);
  C(.12, .12, .12, '#2f9e9a', .45, .37, 0, g, 8); const lt = S(.07, glow('#ffb347'), -.5, .45, 0, g, 6, 4);
  B(.7, .36, .62, '#5aa7d9', -.05, .37, 0, g); B(.72, .06, .64, '#ffffff', -.05, .73, 0, g);
  return addTick(fit(g, 1.24, 1.5, -PI / 2, { W0: .88, W: 1, H0: .79, H: .9 }), t => { lt.visible = Math.sin(t * 5) > 0; });
}
function airplane() {                      // 비행기(크루즈 관광 장면)
  const g = new THREE.Group(); B(2.2, .34, .34, '#ffffff', 0, 0, 0, g); B(.5, .06, 2.4, '#2f6fb8', .1, .12, 0, g); B(.3, .5, .06, '#2f6fb8', -1, .25, 0, g); B(.18, .04, .9, '#2f6fb8', -1, .25, 0, g);
  return fit(g, 2.2, 37.6, -PI / 2, { W0: 2.4, W: 35.8, H0: .75, H: 11.8 });
}

/* ═════════════════ 장비 ═════════════════ */
function stsCrane() {                      // 안벽 크레인(붐이 +Z 바다 쪽 · 트롤리 하역 반복)
  const g = new THREE.Group(), blue = '#2f5fb3', r = seeded(3);
  for (const [x, z] of [[-1.4, -1.5], [1.4, -1.5], [-1.4, 2], [1.4, 2]]) B(.32, 8, .32, blue, x, 0, z, g);
  B(3.2, .4, .4, blue, 0, 3.2, -1.5, g); B(3.2, .4, .4, blue, 0, 3.2, 2, g); B(.5, .5, 11.4, blue, -1.2, 8, -2.7, g); B(.5, .5, 11.4, blue, 1.2, 8, -2.7, g); B(3, .9, 2.2, '#f2c04b', 0, 8.5, 2.2, g);
  const tr = B(2.8, .5, 1.2, '#e8eef5', 0, 7.6, -.5, g), cable = B(.06, 1, .06, '#444', 0, 0, 0, g), box = new THREE.Mesh(cGeo, pick(r)); box.rotation.y = PI / 2; box.castShadow = true; g.add(box);
  addTick(g, t => { const k = (t % 10) / 10, e = x => x * x * (3 - 2 * x); let z, y;
    if (k < .25) { z = -.5 - 4.7 * e(k / .25); y = 6.6; } else if (k < .4) { z = -5.2; y = 6.6 - 1.45 * Math.sin((k - .25) / .15 * PI); } else if (k < .65) { z = -5.2 + 4.7 * e((k - .4) / .25); y = 6.6; } else { z = -.5; y = 6.6 - 5.67 * Math.sin((k - .65) / .35 * PI); }
    tr.position.z = z; box.position.set(0, y, z); const drop = 7.6 - y; cable.scale.y = Math.max(.05, drop - .4); cable.position.set(0, y + .43 + (drop - .4) / 2, z); });
  const root = new THREE.Group(); g.rotation.y = PI; g.scale.setScalar(75 / 9.4); root.add(g); return root;
}
function yardCrane() {                     // 장치장 크레인(자동화 레일식)
  const g = new THREE.Group(), o = '#2f5fb3', r = seeded(4);
  for (const x of [-1.3, 1.3]) for (const z of [-3.1, 3.1]) B(.3, 4.2, .3, o, x, 0, z, g);
  for (const z of [-3.1, 3.1]) { B(2.9, .3, .4, o, 0, 0, z, g); B(2.9, .4, .4, o, 0, 3.9, z, g); } for (const x of [-1.3, 1.3]) B(.3, .4, 6.6, o, x, 3.9, 0, g);
  const tr = B(2.4, .45, 1.2, '#f2c04b', 0, 4.3, 0, g), cab = B(.06, 1, .06, '#444', 0, 0, 0, g), box = new THREE.Mesh(cGeo, pick(r)); box.castShadow = true; g.add(box);
  addTick(g, t => { const z = -2.3 + (Math.sin(t * .7) + 1) * 2.3; tr.position.z = z; const drop = .2 + Math.max(0, Math.sin(t * 1.4)) * 2.4; box.position.set(0, 4.3 - drop - .43, z); cab.scale.y = drop; cab.position.set(0, 4.3 - drop / 2, z); });
  const root = new THREE.Group(); g.scale.setScalar(30 / 6.5); root.add(g); return root;
}
function droneRaw(c = '#f4f4f4') {
  const g = new THREE.Group(); B(.9, .3, .9, c, 0, 0, 0, g); const rot = [];
  for (const [x, z] of [[.8, .8], [-.8, .8], [.8, -.8], [-.8, -.8]]) { B(.9, .08, .12, '#555', x / 2, .12, z / 2, g).rotation.y = Math.atan2(z, x); rot.push(put(new THREE.CylinderGeometry(.45, .45, .03, 12), new THREE.MeshBasicMaterial({ color: '#dfe6ee', transparent: true, opacity: .7 }), x, .25, z, g, false)); }
  return addTick(g, t => { g.position.y = Math.sin(t * 1.3) * .1; rot.forEach(m => m.rotation.y = t * 30); });
}
function drone() { return fit(droneRaw(), 2.5, 1.0, 0); }
function satellite(o = {}) {
  const g = new THREE.Group();
  if (o.style === '오오아이') { B(1.1, .9, .9, '#e8ecf1', 0, 0, 0, g); for (const s of [-1, 1]) B(1.9, .05, .9, '#2a4f9a', s * 1.55, .42, 0, g); put(new THREE.CylinderGeometry(.18, .28, .3, 12), '#c9d1db', 0, -.1, 0, g); }
  else { B(1, 1.2, 1, '#e9d9a6', 0, -.6, 0, g); for (const s of [-1, 1]) B(2.6, .08, 1.1, '#3f62b8', s * 1.9, -.04, 0, g); }
  addTick(g, t => { g.rotation.y = t * .1; });
  return fit(g, o.style === '오오아이' ? 5.0 : 6.4, o.style === '오오아이' ? 5 : 6, 0);
}
function koaiBot() {                       // 코아이 수거로봇(쌍동 부력체 · 앞 래킷 드럼 · 뒤 수거망)
  const g = new THREE.Group(), mk = (geo, c, par, x = 0, y = 0, z = 0) => put(geo, c, x, y, z, par), bx = (w, h, d, c, x, y, z, par) => B(w, h, d, c, x, y, z, par);
  for (const z of [-.37, .37]) mk(new THREE.CapsuleGeometry(.19, 2.32, 4, 10), '#2b3038', g, 0, .1, z).rotation.z = PI / 2;
  bx(1.9, .3, .98, '#d7303a', .05, .18, 0, g); bx(.55, .24, .98, '#d7303a', 1.1, .18, 0, g).rotation.z = -.3; bx(1.0, .08, .8, '#24282f', 0, .48, 0, g);
  const drum = G(g, 1.55, .18, 0); mk(new THREE.CylinderGeometry(.19, .19, .94, 12), '#1d2128', drum).rotation.x = PI / 2;
  for (let i = 0; i < 6; i++) { const f = bx(.05, .14, .92, '#3a4150', 0, 0, 0, drum); f.position.set(Math.cos(i) * .2, Math.sin(i) * .2, 0); f.rotation.z = i; }
  const bag = G(g, -1.1, .28, 0); bx(.7, .34, .9, '#f2c94c', 0, 0, 0, bag); bx(.24, .12, .28, '#ffffff', -.25, .56, 0, g); mk(new THREE.SphereGeometry(.06, 8, 6), glow('#5fe0f5'), g, .15, .6, 0);
  addTick(g, t => { drum.rotation.z = -t * 3; });
  return bob(fit(g, 3.2, 3.84), .03);
}
function debrisBot() {                     // 미래상 수거로봇(경사 수거판 · 적재함 · 카메라)
  const g = new THREE.Group();
  for (const z of [-.78, .78]) { put(new THREE.CylinderGeometry(.3, .3, 3, 10), '#ffffff', 0, .05, z, g).rotation.z = PI / 2; put(new THREE.CylinderGeometry(.31, .31, .4, 10), '#ef7a32', 1.3, .05, z, g).rotation.z = PI / 2; }
  B(2.3, .18, 1.9, '#f4f4f4', -.3, .32, 0, g);
  const ramp = G(g, 1.35, .35, 0); B(1.5, .08, 1.2, '#2b3550', .55, 0, 0, ramp); for (const z of [-.62, .62]) B(1.5, .22, .06, '#ef7a32', .55, 0, z, ramp); ramp.rotation.z = -.42;
  const bk = G(g, -.55, .5, 0); const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.3, .9, 1.3)), new THREE.LineBasicMaterial({ color: '#3a4660' })); e.position.y = .45; bk.add(e);
  const fill = B(1.24, 1, 1.24, '#9fb0c0', 0, 0, 0, bk); fill.scale.y = .4;
  for (const [x, z] of [[-1.25, -.75], [-1.25, .75], [.15, -.75], [.15, .75]]) B(.06, 1.1, .06, '#9aa3b0', x, .42, z, g); B(1.7, .06, 1.7, '#2c4f8a', -.55, 1.52, 0, g);
  C(.05, .05, .9, '#9aa3b0', .5, .42, 0, g, 6); B(.32, .22, .3, '#ffffff', .55, 1.32, 0, g); const lid = C(.14, .14, .14, '#2f9e9a', .5, 1.55, 0, g, 10); S(.08, glow('#7fe08a'), -.2, 1.62, 0, g, 6, 4);
  addTick(g, t => { lid.rotation.y = t * 4; });
  return bob(fit(g, 4.3, 4), .04);
}
function rov() {                           // 수중 점검 로봇(ROV)
  const g = new THREE.Group(); B(.9, .55, 1.2, '#f2c04b', 0, -.28, 0, g); for (const s of [-1, 1]) put(new THREE.CylinderGeometry(.14, .14, .35, 8), '#26375e', s * .55, .07, -.4, g).rotation.x = PI / 2;
  B(.3, .14, .06, '#26375e', 0, .05, .61, g);
  addTick(g, t => { g.position.y = Math.sin(t) * .05; });
  const root = new THREE.Group(); g.scale.setScalar(1.5 / 1.2); root.add(g); return root;
}
function patrolRobot() {                   // 기관실 순찰 로봇(네 다리)
  const g = new THREE.Group(); B(.6, .3, .34, '#f2c04b', 0, .32, 0, g); const legs = [];
  for (const [x, z] of [[-.22, -.14], [.22, -.14], [-.22, .14], [.22, .14]]) legs.push(B(.06, .32, .06, '#3b4f9a', x, 0, z, g)); B(.18, .16, .16, '#26375e', .32, .5, 0, g);
  addTick(g, t => legs.forEach((l, i) => { l.rotation.z = Math.sin(t * 6 + (i % 2) * PI) * .15; }));
  return fit(g, .68, 1.0);
}
function robotArm() {                      // 로봇팔(수산물 가공 라인)
  const g = new THREE.Group(); C(.35, .4, .6, '#ef7a32', 0, 0, 0, g); const up = G(g, 0, .6, 0); B(.3, 1.8, .3, '#ef7a32', 0, 0, 0, up);
  const fa = G(up, 0, 1.8, 0); B(1.6, .26, .26, '#ef7a32', .8, 0, 0, fa); B(.2, .4, .4, '#555', 1.6, -.3, 0, fa);
  addTick(g, t => { g.rotation.y = -PI / 2 + Math.sin(t * .9) * .6; up.rotation.z = Math.sin(t * 1.2) * .25; fa.rotation.z = -.5 + Math.sin(t * 1.5) * .3; });
  const root = new THREE.Group(); g.scale.setScalar(2.5 / 2.66); root.add(g); return root;
}
function conveyor() {                      // 컨베이어(상자가 흘러감)
  const g = new THREE.Group(); B(1, .5, 5, '#4a5568', 0, 0, 0, g); const bx = [];
  for (let i = 0; i < 4; i++) bx.push(B(.6, .35, .6, '#5aa7d9', 0, .5, 0, g));
  return addTick(g, t => bx.forEach((b, i) => { b.position.z = -2.3 + ((t * .7 + i * 1.2) % 4.6); }));
}
function cctv(o = {}) {                     // CCTV(기둥 · 카메라 · 시야 원뿔)
  const g = new THREE.Group(); C(.07, .07, 2.2, '#5a6170', 0, 0, 0, g, 6);
  const cam = G(g, 0, 2.2, 0); B(.45, .3, .7, '#f4f4f4', 0, -.15, 0, cam); put(new THREE.CylinderGeometry(.12, .12, .08, 10), '#1d2740', 0, -.0, .38, cam).rotation.x = PI / 2; S(.06, glow('#ff4b4b'), .18, 0, .3, cam, 6, 4);
  if (o.cone) { const len = 4.2, geo = new THREE.ConeGeometry(1.25, len, 18, 1, true); geo.translate(0, -len / 2, 0); geo.rotateX(-PI / 2); const cn = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: '#7ff0c8', transparent: true, opacity: .22, depthWrite: false, side: THREE.DoubleSide })); cn.rotation.x = .35; cam.add(cn); }
  addTick(g, t => { cam.rotation.y = Math.sin(t * .4) * .6; });
  const root = new THREE.Group(); g.scale.setScalar(4 / 2.35); root.add(g); return root;
}
function radar() { const g = new THREE.Group(); C(.06, .06, 1.6, '#d0d0d0', 0, 0, 0, g); const r = B(1.1, .1, .16, '#f2c04b', 0, 1.55, 0, g); addTick(g, t => { r.rotation.y = t * 1.5; }); const root = new THREE.Group(); g.scale.setScalar(2 / 1.1); root.add(g); return root; }
function lidar() { const g = new THREE.Group(); C(.08, .08, 1.2, '#d0d0d0', 0, 0, 0, g); const l = C(.35, .35, .3, '#2f9e9a', 0, 1.2, 0, g); addTick(g, t => { l.rotation.y = t * 4; }); return g; }
function stereoCam() {                     // 수중 스테레오 카메라(아가비타 장면)
  const g = new THREE.Group(); B(.5, .45, 1.0, '#e8ecf1', 0, -.22, 0, g);
  for (const z of [-.3, .3]) put(new THREE.CylinderGeometry(.13, .13, .16, 12), '#111a2c', -.3, 0, z, g).rotation.z = PI / 2;
  B(.06, 3, .06, '#9aa3ad', .1, .2, 0, g);
  const root = new THREE.Group(); g.rotation.y = PI / 2; g.scale.setScalar(.6); g.position.y = .22 * .6; root.add(g); return root;
}
function ptzCam() {                         // 물 위 회전 카메라
  const g = new THREE.Group(); B(.1, 1.8, .1, '#9aa3ad', 0, 0, 0, g); const ph = G(g, 0, 1.9, 0); B(.45, .35, .35, '#f4f6f9', 0, -.17, 0, ph); S(.12, '#111a2c', .2, 0, 0, ph, 10, 8);
  addTick(g, t => { ph.rotation.y = Math.sin(t * .5) * 1.2; });
  const root = new THREE.Group(); g.scale.setScalar(2.5 / 2.08); root.add(g); return root;
}
function controlBuoy() {                    // 관제 부이(태양광 · 수질 센서)
  const g = new THREE.Group(); put(new THREE.CylinderGeometry(.55, .7, .8, 14), '#f2c230', 0, 0, 0, g); B(.08, 1.6, .08, '#555', 0, .3, 0, g);
  const sol = B(1.0, .05, .7, '#24395f', 0, 1.5, 0, g); sol.rotation.x = -.5; put(new THREE.CylinderGeometry(.03, .03, .9, 5), '#555', .35, 2.2, 0, g);
  addTick(g, t => { g.position.y = Math.sin(t * 1.2) * .06; g.rotation.z = Math.sin(t * .9) * .05; }); return g;
}
function lightBuoy(o = {}) {                // 등부표(태양광 · 깜빡이는 불빛)
  const g = new THREE.Group(), c = o.color || '#f2c04b'; C(.62, .82, .8, c, 0, .12, 0, g); C(.86, .86, .12, '#2b3550', 0, -.2, 0, g); C(.1, .1, 2.2, '#999', 0, 1.2, 0, g);
  B(.8, .06, .6, '#3f62b8', 0, 2.1, 0, g).rotation.z = .4; const lt = S(.18, glow('#fff6a0'), 0, 3.35, 0, g);
  addTick(g, t => { lt.visible = Math.sin(t * 3) > 0; g.position.y = Math.sin(t * 1.1) * .08; });
  const root = new THREE.Group(); g.scale.setScalar(5 / 3.55); root.add(g); return root;
}
function floatingLidar() {                  // 부유식 라이다(풍황 계측 · 위로 쏘는 빔)
  const g = new THREE.Group(); C(.9, .7, .8, '#f2c04b', 0, -.3, 0, g, 10); C(.12, .12, 1.6, '#d0d4da', 0, .5, 0, g, 6); B(.5, .35, .5, '#26375e', 0, 2.1, 0, g);
  for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 9, 4), new THREE.MeshBasicMaterial({ color: '#7fd3ff', transparent: true, opacity: .6, depthWrite: false })); b.geometry.translate(0, 4.5, 0); b.position.y = 2.4; b.rotation.z = .25 * Math.cos(i * 2.1); b.rotation.x = .25 * Math.sin(i * 2.1); g.add(b); }
  addTick(g, t => { g.position.y = Math.sin(t * 1.1) * .06; });
  const root = new THREE.Group(); g.scale.setScalar(4 / 2.75); root.add(g); return root;
}
function tower5g() {                        // 5G 기지국(해안)
  const g = new THREE.Group(); C(.12, .2, 6.2, '#d6dce6', 0, 0, 0, g); for (const a of [0, 2.1, 4.2]) B(.18, .9, .45, '#ffffff', Math.cos(a) * .3, 5.2, Math.sin(a) * .3, g).rotation.y = -a;
  const root = new THREE.Group(); g.scale.setScalar(25 / 6.2); root.add(g); return root;
}
function charger() {                        // 전기 여객선 충전기
  const g = new THREE.Group(); B(.5, 1.4, .4, '#7fae3b', 0, 0, 0, g); decal(g, .42, 0, 1, .21, 0, 0); const lt = S(.1, glow('#b8ff7a'), 0, 1.52, 0, g, 6, 4);
  addTick(g, t => { lt.visible = Math.sin(t * 4) > -.3; }); const root = new THREE.Group(); g.scale.setScalar(1.8 / 1.62); root.add(g); return root;
}
function shorePower() {                     // 육상전원 공급 장치
  const g = new THREE.Group(); B(1.3, 1.7, .9, '#6b7382', 0, 0, 0, g); B(1.4, .12, 1, '#4a5160', 0, 1.7, 0, g);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(.8, .8), new THREE.MeshBasicMaterial({ map: tex((x, w, h) => { x.fillStyle = '#6b7382'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffffff'; x.fillRect(46, 18, 10, 26); x.fillRect(72, 18, 10, 26); x.beginPath(); x.roundRect(32, 42, 64, 40, 10); x.fill(); x.fillRect(58, 80, 12, 30); }, 128, 128) }));
  p.position.set(0, 1.05, .46); g.add(p); S(.08, glow('#7fe08a'), .45, 1.45, .46, g, 6, 4);
  const root = new THREE.Group(); g.scale.setScalar(2 / 1.82); root.add(g); return root;
}
function autoFeeder() {                     // 자동 사료 투입기(세 다리 · 깔때기 · 떨어지는 사료)
  const g = new THREE.Group(); for (const a of [0, 2.1, 4.2]) B(.12, 3.6, .12, '#c9ced6', Math.cos(a), 0, Math.sin(a), g).rotation.z = Math.cos(a) * -.2;
  put(new THREE.ConeGeometry(1.1, 1.4, 10), '#f2c04b', 0, 3.6, 0, g).rotation.x = PI; C(1.1, 1.1, .6, '#f2c04b', 0, 4.3, 0, g);
  const r = seeded(2), pel = []; for (let i = 0; i < 18; i++) pel.push({ m: put(new THREE.SphereGeometry(.07, 5, 4), '#c98a4a', 0, 0, 0, g, false), o: r(), a: r() * 6.3, rr: r() * 1.2 });
  addTick(g, t => pel.forEach(q => { const k = (t * .6 + q.o) % 1; q.m.position.set(Math.cos(q.a) * q.rr * k * 2, 2.9 - k * 2.9, Math.sin(q.a) * q.rr * k * 2); }));
  const root = new THREE.Group(); g.scale.setScalar(5 / 4.9); root.add(g); return root;
}
function glider() {                         // 수중 글라이더(해양 관측)
  const g = new THREE.Group(); put(new THREE.CylinderGeometry(.32, .32, 2.4, 10), '#f2c04b', 0, 0, 0, g).rotation.z = PI / 2; B(.06, .05, 2.4, '#f2c04b', 0, -.025, 0, g);
  S(.32, '#f2c04b', 1.2, 0, 0, g, 10, 8);
  addTick(g, t => { g.rotation.z = Math.cos(t * .9) * .25; g.position.y = Math.sin(t * .9) * .3; });
  return fit(g, 2.4, 2);
}

/* ═════════════════ 목록 ═════════════════
   basis: 기준 크기와 그 근거. "가정값"은 자료를 찾지 못해 정한 값 */
const SRC = {
  hmm: 'HMM 24,000TEU급(HMM Algeciras) 전장 399.9m',
  ane: '메탄올 추진 컨테이너선 Ane Mærsk(16,000TEU급) 전장 350m',
  msc: 'MSC 벨리시마(부산 준모항 운영 크루즈) 전장 약 315.8m · 폭 43m · 높이 65m',
  kcg: '해경 3000톤급 경비함(부산 3001함, 2024 인도) 길이 122.3m · 폭 15m. 높이는 그림 단면 비율(가정)',
  kcgb: '해경 신형 경비정(2022) 길이 42.3m · 폭 6.8m. 높이는 그림 단면 비율(가정)',
  rescue: '해경 신형 연안구조정(창원 S-59, 2024) 길이 15m · 폭 4.24m. 높이는 그림 단면 비율(가정)',
  guide: '국가어업지도선 무궁화25호(1,149톤) 전장 68m · 전폭 12.4m. 높이는 그림 단면 비율(가정)',
  wtiv: '한화오션 인도 해상풍력 설치선(2025) 길이 148m · 폭 56m. 높이·다리 길이는 가정',
  ferry: '부산항만공사 전기 여객선 e-Green 길이 40m · 폭 11m. 높이는 그림 단면 비율(가정)',
  seiner: '대형선망 본선(총톤수 214톤 기준선) 수선 길이 46.76m · 폭 9.34m. 높이는 그림 단면 비율(가정)',
  fisher10: '연안·근해 어선 회귀식 기준 10톤급 평균 길이 약 14.4m. 폭 4.2m는 가정',
  fisher5: '같은 회귀식 기준 5톤급 평균 길이 약 10m. 폭 3m는 가정',
  koai: '코아이 제공 사양: 길이 3.84 × 폭 1.36 × 높이 0.93m',
  iso: 'ISO 표준 컨테이너 치수'
};
const A = s => '가정값: ' + s;
const P = (id, group, name, from, desc, make, variants, basis) => ({ id, group, name, from, desc, make, basis, variants: variants || [{ label: '기본', o: {} }] });
export const GROUPS2 = ['선박', '차량', '장비'];
export const PARTS2 = [
  P('ship.container', '선박', '컨테이너선', '미래상(자율하역·녹색해운·자율운항·북극항로)', '종류마다 색과 장비가 다름. 길이는 종류별 기준값', containerShip, [
    { label: '초대형', o: { kind: '초대형' }, basis: SRC.hmm + ', 폭 61m, 형깊이 33.2m' }, { label: '메탄올 추진', o: { kind: '메탄올' }, basis: SRC.ane + ', 폭 53.5m. 높이는 HMM과 같은 단면 비율(가정)' },
    { label: '자율운항(센서)', o: { kind: '자율운항' }, basis: A('170 × 27m(중형 컨테이너선 크기로 가정)') }, { label: '북극항로(쇄빙형)', o: { kind: '쇄빙형' }, basis: A('200 × 32m(내빙 컨테이너선 크기로 가정)') }]),
  P('ship.cruise', '선박', '크루즈선', '미래상(크루즈 관광)', '흰 선체, 층층 객실, 빨간 굴뚝', cruiseShip, null, SRC.msc),
  P('ship.icebreaker', '선박', '쇄빙연구선', '미래상(북극항로 상세)', '빨간 선체, 앞 흰 상부구조, 뒤 헬기갑판과 A프레임', researchIcebreaker, null, A('130 × 24m. 차세대 쇄빙연구선은 총톤수 1만6,560톤(아라온호 7,507톤의 두 배 이상)으로 알려졌으나 길이는 찾지 못함')),
  P('ship.bunker', '선박', '메탄올 벙커링선', '미래상(녹색해운항로)', '녹색 선체, 연료 탱크 둘, 이름판', bunkerShip, null, A('90 × 15m(소형 연료공급선 크기로 가정)')),
  P('ship.eferry', '선박', '전기 여객선', '미래상(섬 생활교통)', '번개 표시, 초록 띠, 태양광 지붕, 배터리함', eFerry, [{ label: '여객선', o: {} }, { label: '작은 배', o: { big: false, L: 20, W: 6 }, basis: A('20 × 6m') }], SRC.ferry),
  P('ship.patrol', '선박', '해경 경비함', '미래상(AI 해양감시)', '흰 선체, 파랑·빨강 띠, 레이더 마스트', patrolShip, null, SRC.kcg),
  P('ship.patrolBoat', '선박', '해경 경비정', '입주기업 장면(인터버드)', '흰 선체, 파란 띠, 번갈아 켜지는 경광등', patrolBoat, null, SRC.kcgb),
  P('ship.rescue', '선박', '구조정', '미래상(AI 해양감시)', '주황 선체', rescueBoat, null, SRC.rescue),
  P('ship.guidance', '선박', '어업지도선', '미래상(AI 조업 안전)', '흰 선체, 파란 조타실과 띠', guidanceShip, null, SRC.guide),
  P('ship.seiner', '선박', '조업선(로봇팔)', '미래상(어획량 자원관리)', '그물 드럼과 로봇팔이 움직임', purseSeiner, null, SRC.seiner),
  P('ship.fisher', '선박', '연안 어선', '미래상(위판장)', '돛대·붐·어창 상자', coastFisher, null, SRC.fisher10),
  P('ship.small', '선박', '소형선', '미래상(여러 장면)', '가장 기본이 되는 작은 배. 선체 색을 고름', smallBoat, [{ label: '파랑', o: {} }, { label: '청록', o: { hull: '#2f9e9a' } }, { label: '보라', o: { hull: '#7a3fb0' } }], SRC.fisher5),
  P('ship.cargo', '선박', '연안 화물선', '입주기업 장면(인터버드)', '남색 선체, 흰 갑판, 빨간 화물', coastalCargo, null, A('80 × 13m')),
  P('ship.wtiv', '선박', '해상풍력 설치선', '미래상(해상풍력 상세)', '다리를 내리고 크레인이 돎. 다리 길이는 원래 장면보다 줄임', wtiv, null, SRC.wtiv),
  P('ship.barge', '선박', '운반선(풍력 기자재)', '미래상(해상풍력 상세)', '타워 부재를 싣고 지원항만과 설치선을 오감', supplyBarge, null, A('80 × 24m')),
  P('ship.feed', '선박', '급이선', '입주기업 장면(아가비타)', '파란 선체, 주황 사료 탱크', feedBarge, null, A('30 × 10m')),
  P('ship.yacht', '선박', '요트', '미래상(마리나)', '돛 있음과 없음', yacht, [{ label: '돛 있음', o: {} }, { label: '돛 없음', o: { sail: false } }, { label: '빨간 띠', o: { band: '#e2484d' } }], A('12 × 4m')),
  P('ship.banana', '선박', '바나나보트', '미래상(해양레저 상세)', '수상오토바이가 끌고 넷이 탐', bananaBoat, null, A('전체 9m, 폭 1.2m')),
  P('ship.kayak', '선박', '카약', '미래상(해양레저 상세)', '노를 저음', kayak, [{ label: '주황', o: {} }, { label: '청록', o: { color: '#2f9e9a' } }, { label: '노랑', o: { color: '#f2c04b' } }], A('4 × 0.7m')),

  P('vehicle.truck', '차량', '컨테이너 트럭', '미래상(자율하역)', '운전자와 40피트 컨테이너. 트럭 색을 고름', truck, [{ label: '빨강', o: {} }, { label: '주황', o: { color: '#ef7a32' } }, { label: '청록', o: { color: '#2f9e9a' } }, { label: '빈 트레일러', o: { box: false } }], A('길이 16m · 폭 2.5m · 운전석 높이 3.2m(컨테이너 포함 약 4m)')),
  P('vehicle.reefer', '차량', '냉동탑차', '미래상(수산물 유통)', '눈송이와 「냉장」 표시', reeferTruck, null, A('9 × 2.5 × 3.6m')),
  P('vehicle.agv', '차량', '무인 이송장비(AGV)', '미래상(자율하역)', '운전석 없는 납작한 양방향 운반차', agv, [{ label: '빈 차', o: {} }, { label: '40피트 적재', o: { box: true } }], A('15 × 3 × 1.7m')),
  P('vehicle.amr', '차량', '위판장 이송 로봇', '미래상(부두 ↔ 위판장)', '상자를 싣고 다니는 작은 로봇', amr, null, A('1.5 × 1.0 × 0.9m')),
  P('vehicle.plane', '차량', '비행기', '미래상(크루즈 관광)', '흰 동체와 파란 날개', airplane, null, A('길이 37.6m · 날개 폭 35.8m · 높이 11.8m(중형 여객기 크기로 가정)')),

  P('equip.container', '장비', '컨테이너', '미래상(항만)', '표준 치수. 색 일곱 가지', container, [{ label: '20피트', o: {} }, { label: '40피트', o: { size: '40ft', color: PAL[2] } }, ...PAL.slice(1).map((c, i) => ({ label: ['청록', '남색', '노랑', '연두', '자주', '하늘'][i], o: { color: c } }))], SRC.iso),
  P('equip.sts', '장비', '안벽 크레인', '미래상(자율하역)', '붐이 정면(바다) 쪽. 트롤리가 하역을 되풀이', stsCrane, null, A('높이 75m')),
  P('equip.yard', '장비', '장치장 크레인', '미래상(자율하역)', '레일식 자동화 크레인. 트롤리와 집게가 움직임', yardCrane, null, A('레일 간격 30m')),
  P('equip.drone', '장비', '드론', '미래상 · 오오아이 장면', '프로펠러가 돌고 떠 있음', drone, null, A('폭 1m')),
  P('equip.satellite', '장비', '위성', '미래상 · 오오아이 장면', '두 가지 모양', satellite, [{ label: '미래상', o: {} }, { label: '오오아이 장면', o: { style: '오오아이' } }], A('태양전지판 포함 폭 5~6m')),
  P('equip.koai', '장비', '수거로봇(코아이)', '입주기업 장면(코아이)', '붉은 선체, 쌍동 부력체, 앞쪽 드럼이 돎', koaiBot, null, SRC.koai),
  P('equip.debrisBot', '장비', '수거로봇(미래상)', '미래상(해양쓰레기 자율 수거)', '경사 수거판, 적재함, 회전 카메라', debrisBot, null, A('4m')),
  P('equip.rov', '장비', '수중 점검 로봇(ROV)', '미래상(해상풍력 유지관리)', '노란 몸체와 추진기 둘', rov, null, A('1.5m')),
  P('equip.patrolRobot', '장비', '순찰 로봇', '미래상(자율운항 기관실)', '네 다리로 걸음', patrolRobot, null, A('1m')),
  P('equip.arm', '장비', '로봇팔', '미래상(수산물 가공)', '돌고 굽히며 집는 동작', robotArm, null, A('높이 2.5m')),
  P('equip.conveyor', '장비', '컨베이어', '미래상(위판장·가공)', '상자가 흘러감', conveyor, null, A('5m')),
  P('equip.cctv', '장비', 'CCTV', '미래상(위판장)', '좌우로 돌아봄. 시야 원뿔을 켤 수 있음', cctv, [{ label: '기본', o: {} }, { label: '시야 원뿔', o: { cone: true } }], A('기둥 포함 4m')),
  P('equip.radar', '장비', '레이더', '미래상(선박 마스트)', '노란 안테나가 돎', radar, null, A('안테나 폭 2m')),
  P('equip.lidar', '장비', '라이다', '미래상(자율운항선)', '센서 머리가 돎', lidar, null, A('높이 1.5m')),
  P('equip.stereoCam', '장비', '수중 스테레오 카메라', '입주기업 장면(아가비타)', '렌즈 둘이 정면', stereoCam, null, A('본체 0.6m')),
  P('equip.ptz', '장비', '물 위 회전 카메라', '입주기업 장면(아가비타)', '머리가 좌우로 돎', ptzCam, null, A('높이 2.5m')),
  P('equip.controlBuoy', '장비', '관제 부이', '입주기업 장면(아가비타)', '태양광판과 안테나, 물결에 흔들림', controlBuoy, null, A('높이 약 3m')),
  P('equip.lightBuoy', '장비', '등부표', '미래상(기후·해양 예측)', '불빛이 깜빡이고 흔들림', lightBuoy, null, A('높이 5m')),
  P('equip.floatLidar', '장비', '부유식 라이다', '미래상(해상풍력 상세)', '위로 쏘는 빔 셋', floatingLidar, null, A('높이 4m(빔 제외)')),
  P('equip.tower5g', '장비', '5G 기지국', '미래상(자율운항 상세)', '안테나 판 셋', tower5g, null, A('높이 25m')),
  P('equip.charger', '장비', '전기선박 충전기', '미래상(섬 생활교통)', '번개 표시와 불빛', charger, null, A('높이 1.8m')),
  P('equip.shorePower', '장비', '육상전원 공급 장치', '미래상(녹색해운항로)', '플러그 그림과 녹색 불빛', shorePower, null, A('높이 2m')),
  P('equip.feeder', '장비', '자동 사료 투입기', '미래상(스마트양식)', '깔때기에서 사료가 떨어짐', autoFeeder, null, A('높이 5m')),
  P('equip.glider', '장비', '수중 글라이더', '미래상(기후·해양 예측)', '오르내리며 미끄러짐', glider, null, A('2m'))
];

/* 다른 부품 모음 파일에서 쓰는 도우미 */
export { fit, inv, smallBoatRaw, yachtRaw, droneRaw };
