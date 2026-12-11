/* 해양 3D 부품 모음 11차 — 「K-OceanX 혁신지구 전경」에서 장면 안에 따로 그렸던 물체를 견본실 부품으로 옮김(2026-12-12)
   - 실습선: 한국해양대학교 한바다호 기준. 실사형(실제 비율) · 일러스트형(미래상 화풍) 둘 다
   - 승용차: 주차장 · 도로용. 세단 · SUV
   근거 자료
   - 한바다호 주요 치수(「실습선 한바다호의 조종성능과 실선 계측에 관한 연구」, 2018 한국항해항만학회): 전장 117.2m · 형폭 17.8m · 형깊이 주갑판 8.15m · 상갑판 10.8m · 계획 흘수 5.9m
   - 승용차: 국산 중형 세단 길이 약 4.9m · 폭 1.86m · 높이 1.45m, 중형 SUV 길이 약 4.8m · 폭 1.9m · 높이 1.7m
   - 실습선 색(남색 선체 · 흰 상부구조)과 상부구조 층수 · 구명정 수는 가정값 */
import * as THREE from 'three';
import { H } from './ocean-parts.js';
import { loftHull, bulwark } from './ocean-parts-6.js';
import { glow } from './ocean-parts-8.js';
import { illuWrap } from './ocean-parts-9.js';
const { put, B, C, S, G, addTick } = H;
const PI = Math.PI;
const WH = '#f7f9fc', NV = '#26375e', OR = '#ef7a32';

/* ───────── 실습선(실사형): 뱃머리 +Z · 우현 +X · 수면 0 ───────── */
export function trainingShipPrecise(o = {}) {
  const L = o.L || 117.2, Bm = o.W || 17.8, T = 5.9, D0 = 4.9, k = L / 117.2;
  const hw = s => { const b = Bm / 2; if (s < .05) return b * (.86 + .14 * s / .05); if (s <= .62) return b; const u = (s - .62) / .38; return b * Math.pow(Math.max(0, 1 - u * u), .75); };
  const deck = s => D0 + (s > .86 ? 1.2 * k : 0) + .6 * Math.pow(Math.max(0, (s - .7) / .3), 2);
  const Z = s => -L / 2 + s * L, root = new THREE.Group(), sh = G(root), top = o.hull || '#1f3a6e';
  sh.add(loftHull({ L, Bm, T, deck, hw, top, bottom: o.bottom || '#a3282d', deckC: '#8a9096', rake: 5, extra: [.86 - 1e-4, .86] }));
  bulwark(sh, { L, hw, deck, s0: .004, s1: .99, h: 1.1, out: top, inn: '#dfe3e8', step: .025 });
  /* 흰 띠(갑판 가장자리 아래) */
  for (const sg of [1, -1]) { const p = []; for (let i = 0; i <= 30; i++) { const s = .02 + i / 30 * .95; p.push(new THREE.Vector3(sg * (hw(s) + .03), deck(s) - .9, Z(s))); } put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 40, .32 * k, 4), '#ffffff', 0, 0, 0, sh); }
  /* 상부구조: 객실 · 강의실 4층(아래층이 가장 길고 위로 갈수록 짧아짐), 층마다 창 띠 */
  const tiers = [[.2, .8, Bm - 1.6], [.28, .79, Bm - 2.2], [.38, .78, Bm - 3.2], [.55, .77, Bm - 4.6]], fh = 2.9 * k;
  tiers.forEach(([a, b, w], i) => { const y = D0 + i * fh, z0 = Z(a), z1 = Z(b); B(w, fh, z1 - z0, o.house || WH, 0, y, (z0 + z1) / 2, sh); B(w + .06, .7 * k, z1 - z0 + .06, o.window || '#2f4f86', 0, y + 1.3 * k, (z0 + z1) / 2, sh); });
  /* 선교(조타실): 맨 위층 앞, 양쪽 날개 */
  const yb = D0 + 4 * fh, zb = Z(.745); B(Bm - 5, 2.5 * k, 8 * k, WH, 0, yb, zb, sh); B(Bm - 4.9, .9 * k, 8.1 * k, '#1d2a44', 0, yb + 1.1 * k, zb, sh); B(Bm - .4, .5 * k, 3 * k, WH, 0, yb + .4 * k, zb + 2 * k, sh);
  /* 돛대 · 레이더 */
  C(.25 * k, .3 * k, 9 * k, '#e3e6ea', 0, yb + 2.5 * k, zb - 2 * k, sh, 8); B(5 * k, .3 * k, .3 * k, '#e3e6ea', 0, yb + 8 * k, zb - 2 * k, sh);
  const rad = G(sh, 0, yb + 11.6 * k, zb - 2 * k); B(4 * k, .25 * k, .4 * k, '#2b3550', 0, 0, 0, rad); S(.7 * k, '#ffffff', 0, yb + 10.2 * k, zb - 2 * k, sh, 10, 8);
  /* 굴뚝: 상부구조 뒤쪽 */
  const zf = Z(.33), yf = D0 + 3 * fh; C(2.6 * k, 3 * k, 7 * k, '#ffffff', 0, yf, zf, sh, 16); C(2.65 * k, 2.65 * k, 1.5 * k, o.funnel || '#2f6fb8', 0, yf + 4.6 * k, zf, sh, 16); C(2.66 * k, 2.66 * k, .7 * k, '#1f2d4d', 0, yf + 6.3 * k, zf, sh, 16);
  /* 구명정: 양현 4척씩 */
  for (let i = 0; i < 4; i++) for (const sg of [1, -1]) { const z = Z(.36 + i * .1); B(1.6 * k, 1.5 * k, 6 * k, OR, sg * (Bm / 2 - 1.4), D0 + 2 * fh + .2, z, sh); B(1.3 * k, .25 * k, 5.6 * k, '#ffffff', sg * (Bm / 2 - 1.4), D0 + 2 * fh + 1.7 * k, z, sh); }
  /* 앞갑판 · 뒤갑판: 계류 장비 */
  for (const [s, sg] of [[.92, 1], [.92, -1], [.06, 1], [.06, -1]]) C(.6 * k, .6 * k, 1 * k, '#5a6170', sg * 2.5 * k, deck(s), Z(s), sh, 10);
  B(Bm - 6, .3, 10 * k, '#c9d0da', 0, D0, Z(.1), sh);
  addTick(root, t => { sh.position.y = Math.sin(t * .6) * .08; sh.rotation.z = Math.sin(t * .45) * .01; rad.rotation.y = t * 2; });
  return root;
}

/* ───────── 실습선(일러스트형, 그린 단위): 선체 길이 4.6 · 뱃머리 +X · 수면 0 ───────── */
function iHull(g, W, Hh, hc, boot) {
  const hw = W / 2, s = new THREE.Shape(), r = Math.min(.18, hw * .4), xb = 1.0;
  s.moveTo(-2.3, -hw + r); s.quadraticCurveTo(-2.3, -hw, -2.3 + r, -hw); s.lineTo(xb, -hw);
  s.quadraticCurveTo(2.1, -hw * .85, 2.3, 0); s.quadraticCurveTo(2.1, hw * .85, xb, hw);
  s.lineTo(-2.3 + r, hw); s.quadraticCurveTo(-2.3, hw, -2.3, hw - r); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: Hh, bevelEnabled: true, bevelThickness: .05, bevelSize: .04, bevelSegments: 2 }); geo.rotateX(-PI / 2);
  put(geo, hc, 0, -Hh * .4, 0, g);
  if (boot) { const b = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: boot })); b.scale.set(1.01, .12, 1.03); b.position.y = -Hh * .4 + .02; g.add(b); }
  const D = Hh * .6; B(4.2, .06, W - .14, '#f4f4f0', -.1, D, 0, g); return D;
}
export function trainingShipIlluRaw(o = {}) {
  const g = new THREE.Group(), W = 1.5, D = iHull(g, W, 1, o.hull || '#1f3a6e', o.bottom || '#a3282d');
  for (const sg of [1, -1]) B(4.1, .07, .02, '#ffffff', -.15, D - .2, sg * (W / 2 + .02), g);
  /* 흰 상부구조 4층(창 띠) */
  [[2.9, 1.3, -.35], [2.5, 1.2, -.25], [1.9, 1.05, -.05], [1.2, .9, .2]].forEach(([l, w, x], i) => { const y = D + .06 + i * .27; B(l, .27, w, WH, x, y, 0, g); B(l + .02, .08, w + .02, '#2f4f86', x, y + .12, 0, g); });
  const yb = D + .06 + 4 * .27; B(.55, .22, .8, WH, .55, yb, 0, g); B(.56, .08, .81, NV, .55, yb + .1, 0, g); B(.2, .05, 1.3, WH, .7, yb + .02, 0, g);
  C(.03, .035, .7, '#e3e6ea', .35, yb + .2, 0, g, 6); const rd = G(g, .35, yb + .85, 0); B(.36, .04, .07, '#2b3550', 0, 0, 0, rd); S(.06, '#ffffff', .35, yb + .7, 0, g, 8, 6);
  C(.2, .23, .6, '#ffffff', -1.1, D + .8, 0, g, 14); C(.205, .205, .14, o.funnel || '#2f6fb8', -1.1, D + 1.2, 0, g, 14); C(.21, .21, .07, '#1f2d4d', -1.1, D + 1.35, 0, g, 14);
  for (let i = 0; i < 3; i++) for (const sg of [1, -1]) B(.4, .14, .13, OR, -.9 + i * .55, D + .6, sg * .62, g);
  return addTick(g, t => { rd.rotation.y = t * 2; });
}

/* ───────── 승용차: 앞 +Z · 바닥 0 ───────── */
export function carPrecise(o = {}) {
  const suv = o.kind === 'SUV', L = suv ? 4.8 : 4.9, W = suv ? 1.9 : 1.86, Hh = suv ? 1.7 : 1.45, c = o.color || '#ffffff';
  const g = new THREE.Group(), cl = .16, bodyH = suv ? .72 : .6;
  const body = B(W, bodyH, L, c, 0, cl + .12, 0, g); body.userData.body = true;                 // 아래 몸체
  const cab = suv ? [W - .12, Hh - cl - .12 - bodyH, L * .62, -.25] : [W - .16, Hh - cl - .12 - bodyH, L * .5, -.2];
  const ca = B(cab[0], cab[1], cab[2], c, 0, cl + .12 + bodyH, cab[3], g); ca.userData.body = true;  // 지붕 · 기둥
  const gl = o.glass || '#2b3550', yW = cl + .12 + bodyH + .05, hW = cab[1] - .14;
  B(cab[0] + .02, hW, cab[2] - .5, gl, 0, yW, cab[3], g);                                         // 옆 유리
  B(cab[0] - .1, hW, .04, gl, 0, yW, cab[3] + cab[2] / 2 + .01, g); B(cab[0] - .1, hW, .04, gl, 0, yW, cab[3] - cab[2] / 2 - .01, g); // 앞 · 뒤 유리
  for (const sg of [1, -1]) { B(.28, .1, .04, '#fff6d8', sg * (W / 2 - .28), cl + .12 + bodyH - .22, L / 2 + .01, g); B(.3, .1, .04, '#e2484d', sg * (W / 2 - .28), cl + .12 + bodyH - .2, -L / 2 - .01, g); }
  for (const [x, z] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { const w = put(new THREE.CylinderGeometry(.33, .33, .24, 12), '#2a2d33', x * (W / 2 - .1), .33, z * (L / 2 - .85), g); w.rotation.z = PI / 2; }
  return g;
}

const A = s => '가정값: ' + s;
const P = (id, group, name, from, desc, make, variants, basis) => ({ id, group, name, from, desc, make, basis, variants: variants || [{ label: '기본', o: {} }] });
const trainMake = o => (o && o.look === '일러스트') ? illuWrap(trainingShipIlluRaw(o), o.L || 117.2) : trainingShipPrecise(o);
export const PARTS11 = [
  P('ship.training', '선박', '실습선(한바다호 크기)', '혁신지구 전경(K-OceanX)', '남색 선체 · 흰 상부구조 4층 · 선교 · 굴뚝 · 양현 구명정 · 돛대와 레이더', trainMake,
    [{ label: '실사형', o: {} }, { label: '일러스트형', o: { look: '일러스트' } }], '한바다호 전장 117.2m · 형폭 17.8m · 상갑판 높이 10.8m · 흘수 5.9m(2018 한국항해항만학회 논문). 색 · 층수는 가정값'),
  P('vehicle.car', '차량', '승용차', '혁신지구 전경(K-OceanX)', '세단 · SUV, 몸체 색을 고름', carPrecise,
    [{ label: '흰 세단', o: {} }, { label: '검은 세단', o: { color: '#2b3550' } }, { label: '은색 SUV', o: { kind: 'SUV', color: '#c9ced6' } }, { label: '빨간 세단', o: { color: '#e2484d' } }, { label: '파란 SUV', o: { kind: 'SUV', color: '#2f6fb8' } }],
    A('세단 4.9 × 1.86 × 1.45m · SUV 4.8 × 1.9 × 1.7m(국산 중형차 기준)'))
];
