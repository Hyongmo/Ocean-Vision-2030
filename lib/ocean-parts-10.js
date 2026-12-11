/* 해양 3D 부품 모음 10차 — 선박 일러스트형(「2030 해양수산 미래상」 화풍)
   선박 부품마다 「그리는 방식」 값으로 고름: 실사형(실제 비율 · 세부 장비, 기본) / 일러스트형(이 파일)
   그리는 법: 선체 길이 4.6 단위(뱃머리 +X · 우현 +Z · 수면 0)로 그린 뒤, 부품으로 쓸 때 실제 길이에 맞춰 통째로 키움(illuWrap).
   폭과 높이는 실제보다 크게 과장(길이 대 폭을 대략 실제의 절반), 핵심 장비는 크게, 난간 · 가는 기둥 같은 잔부품은 뺌, 밝은 단색.
   미래상 장면은 그린 단위 그대로(…Raw) 가져다 씀.
   일러스트형이 없는 배: 지금 부품이 곧 미래상 그림이라 따로 둘 필요가 없는 것(컨테이너선 · 크루즈선 · 쇄빙연구선 · 메탄올 벙커링선 · 요트 · 투어 요트, 사용자 결정 2026-12-12),
   시체스트 선체 단면(배가 아니라 단면 모형) */
import * as THREE from 'three';
import { H, person, COLORS } from './ocean-parts.js';
import { strut, glow } from './ocean-parts-8.js';
import { illuWrap, seinerIlluRaw } from './ocean-parts-9.js';
const { put, B, C, S, G, seeded, addTick, tex, mat } = H;
const PI = Math.PI, V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const WH = '#ffffff', NV = '#26375e', RF = '#e3e6ea', OR = '#ef7a32', DK = '#3a4660';
const fx = m => { m.userData.fx = true; return m; };

/* ───────── 공통 도우미 ───────── */
/* 선체: 길이 4.6(선미 -2.3 · 뱃머리 +2.3) · 폭 W · 높이 Hh(수면 아래 0.4 · 위 0.6 비율). bow: 이물 곡선 길이, sharp: 뾰족한 이물. 갑판 윗면 높이를 돌려줌 */
function iHull(g, { W = 1.6, Hh = 1, bow = 1.3, sharp = false, hc = '#2f6fb8', deck = '#f4f4f0', boot = null, bulw = 0 } = {}) {
  const hw = W / 2, s = new THREE.Shape(), r = Math.min(.18, hw * .4), xb = 2.3 - bow;
  s.moveTo(-2.3, -hw + r); s.quadraticCurveTo(-2.3, -hw, -2.3 + r, -hw); s.lineTo(xb, -hw);
  if (sharp) { s.quadraticCurveTo(2.3 - bow * .35, -hw * .9, 2.3, 0); s.quadraticCurveTo(2.3 - bow * .35, hw * .9, xb, hw); }
  else { s.quadraticCurveTo(2.3 - bow * .15, -hw * .85, 2.3, 0); s.quadraticCurveTo(2.3 - bow * .15, hw * .85, xb, hw); }
  s.lineTo(-2.3 + r, hw); s.quadraticCurveTo(-2.3, hw, -2.3, hw - r); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: Hh, bevelEnabled: true, bevelThickness: .05, bevelSize: .04, bevelSegments: 2 }); geo.rotateX(-PI / 2);
  put(geo, hc, 0, -.4 * Hh, 0, g);
  if (boot) { const bg = new THREE.ExtrudeGeometry(s, { depth: .3 * Hh, bevelEnabled: true, bevelThickness: .05, bevelSize: .05, bevelSegments: 2 }); bg.rotateX(-PI / 2); put(bg, boot, 0, -.42 * Hh, 0, g).scale.set(1.004, 1, 1.01); }
  const top = .6 * Hh; const ds = new THREE.ShapeGeometry(s); ds.rotateX(-PI / 2); const dm = put(ds, deck, 0, top + .052, 0, g); dm.scale.set(.97, 1, .9);
  if (bulw) for (const sz of [-1, 1]) B(bow < 2 ? xb + 2.3 : 4.4, bulw, .06, hc, (xb - 2.3) / 2, top, sz * (hw - .02), g);
  return top + .06;
}
/* 상부구조 한 층: 흰 상자 · 창 띠 · 지붕 테 */
function tier(g, w, h, d, x, y, z = 0, c = WH, win = NV) { B(w, h, d, c, x, y, z, g); B(w + .02, h * .26, d + .02, win, x, y + h * .5, z, g); B(w + .06, .04, d + .06, RF, x, y + h, z, g); return y + h + .04; }
/* 돛대 · 레이더 · 등(레이더 묶음을 돌려줌) */
function mast(g, x, y, z, h = .7, c = WH) { C(.025, .03, h, c, x, y, z, g, 6); const rd = G(g, x, y + h * .85, z); B(.32, .035, .06, '#2b3550', 0, 0, 0, rd); S(.03, glow('#ffffff'), x, y + h + .03, z, g, 6, 4); return rd; }
/* 굴뚝 */
function funnel(g, x, y, z, c = '#d23b3b', w = .28, h = .4, d = .34) { B(w, h, d, c, x, y, z, g); B(w + .01, .08, d + .01, '#1d2230', x, y + h - .08, z, g); }
/* 선체 옆 띠(양쪽) */
function band(g, W, y, c, x0 = -2.25, x1 = 1.6, th = .09) { for (const sz of [-1, 1]) B(x1 - x0, th, .02, c, (x0 + x1) / 2, y, sz * (W / 2 + .045), g); }
/* 해경 사선 띠(양쪽) */
function kcg(g, W, x, top) { for (const sz of [-1, 1]) { for (const [dx, c, w] of [[0, '#1f4fb0', .16], [.2, '#e2484d', .05]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, top + .3), glow(c)); m.position.set(x - dx, top * .35, sz * (W / 2 + .05)); m.rotation.set(0, sz > 0 ? 0 : PI, -.45); g.add(m); } } }
/* 글자 판(배 옆) */
function hullWord(g, txt, h, x, y, z, ry, fg = '#1f3f8f') {
  const t = tex((c, W, Hh) => { c.clearRect(0, 0, W, Hh); c.fillStyle = fg; c.font = `900 ${Hh * .7}px "Noto Sans KR",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, W / 2, Hh / 2 + 3); }, 512, 110);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(h * 512 / 110, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m;
}
let _bolt; const boltTx = () => _bolt || (_bolt = tex((c, W, Hh) => { c.clearRect(0, 0, W, Hh); c.fillStyle = '#7fe08a'; c.beginPath(); c.arc(W / 2, Hh / 2, W / 2 - 4, 0, PI * 2); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(W * .56, Hh * .12); c.lineTo(W * .3, Hh * .55); c.lineTo(W * .48, Hh * .55); c.lineTo(W * .42, Hh * .88); c.lineTo(W * .7, Hh * .42); c.lineTo(W * .52, Hh * .42); c.closePath(); c.fill(); }, 128, 128));
function bolt(g, s, x, y, z, ry) { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ map: boltTx(), transparent: true, depthWrite: false })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; }
function solarTop(g, w, d, x, y, z, n = 3) { for (let i = 0; i < n; i++) B(w / n - .02, .03, d, '#2c4f8a', x - w / 2 + (i + .5) * w / n, y, z, g); }
const helideck = (g, x, y, z, r = .4) => { put(new THREE.CylinderGeometry(r, r, .04, 8), '#4a5160', x, y + .02, z, g).rotation.y = PI / 8; const ring = new THREE.Mesh(new THREE.RingGeometry(r * .45, r * .55, 24), glow('#f2c04b')); ring.rotation.x = -PI / 2; ring.position.set(x, y + .05, z); g.add(ring); };
const spin = (g, f) => addTick(g, f);

/* ═════════════════ 선박별 일러스트형(그린 단위) ═════════════════ */
export function eferryIlluRaw(o = {}) {
  const big = o.big !== false, g = new THREE.Group(), W = 1.7, hc = o.hull || '#2f6fb8', bd = o.band || '#5fc25a';
  for (const sz of [-1, 1]) { const p = G(g, 0, 0, sz * .55); iHull(p, { W: .55, Hh: .8, bow: 1.4, sharp: true, hc, deck: hc }); }
  const D = .62; B(4.3, .16, W, hc, -.1, D - .12, 0, g); B(4.3, .05, W - .1, '#f4f4f0', -.1, D + .04, 0, g);
  let y = tier(g, 3.0, .42, W - .3, -.2, D + .09); band(g, W - .3, D + .2, bd, -1.7, 1.3, .08);
  if (big) { y = tier(g, 1.6, .36, W - .55, .1, y); solarTop(g, 1.5, W - .65, .1, y, 0, 4); for (const sz of [-1, 1]) bolt(g, .32, -.3, y - .2, sz * ((W - .55) / 2 + .02), sz > 0 ? 0 : PI); }
  else { solarTop(g, 2.8, W - .4, -.2, y, 0, 5); for (const sz of [-1, 1]) bolt(g, .3, -.8, y - .25, sz * ((W - .3) / 2 + .02), sz > 0 ? 0 : PI); }
  B(.4, .28, .5, '#3a4660', -2.05, D + .09, 0, g); B(.42, .05, .52, glow('#7fe08a'), -2.05, D + .25, 0, g);
  return g;
}
export function patrolIlluRaw(o = {}) {
  const g = new THREE.Group(), W = 1.15, D = iHull(g, { W, Hh: 1, bow: 1.5, sharp: true, hc: WH, boot: '#a3282d' }); kcg(g, W, 1.2, D);
  for (const sz of [-1, 1]) hullWord(g, '해양경찰', .16, .2, D - .25, sz * (W / 2 + .05), sz > 0 ? 0 : PI);
  let y = tier(g, 1.3, .32, .95, .2, D); y = tier(g, .9, .3, .85, .45, y); y = tier(g, .5, .26, .9, .65, y); const rd = mast(g, .5, y, 0, .6);
  const lr = S(.04, glow('#ff3b3b'), .5, y + .45, -.15, g, 6, 4), lb = S(.04, glow('#3b7bff'), .5, y + .45, .15, g, 6, 4);
  const gun = G(g, 1.55, D, 0); C(.1, .13, .12, '#c9ced6', 0, 0, 0, gun, 10); B(.4, .04, .04, '#9aa3ad', .22, .09, 0, gun); funnel(g, -.45, D, 0, WH, .26, .55, .3);
  B(.9, .34, .8, WH, -1.0, D, 0, g); helideck(g, -1.85, D, 0, .38);
  return spin(g, t => { rd.rotation.y = t * 2; const on = Math.sin(t * 6) > 0; lr.visible = on; lb.visible = !on; });
}
export function patrolBoatIlluRaw(o = {}) {
  const g = new THREE.Group(), W = 1.35, D = iHull(g, { W, Hh: .9, bow: 1.6, sharp: true, hc: WH, boot: '#a3282d' }); kcg(g, W, 1.1, D);
  for (const sz of [-1, 1]) hullWord(g, '해양경찰', .18, -.4, D - .22, sz * (W / 2 + .05), sz > 0 ? 0 : PI);
  let y = tier(g, 1.6, .36, 1.05, .1, D); y = tier(g, .8, .38, .95, .3, y); const rd = mast(g, .2, y, 0, .7);
  const lr = S(.05, glow('#ff3b3b'), .2, y + .5, -.18, g, 6, 4), lb = S(.05, glow('#3b7bff'), .2, y + .5, .18, g, 6, 4);
  const gun = G(g, 1.5, D, 0); C(.08, .1, .1, '#5a6170', 0, 0, 0, gun, 8); B(.3, .03, .03, '#3a4150', .16, .07, 0, gun);
  const rib = G(g, -1.75, D, 0); for (const sz of [-1, 1]) put(new THREE.CapsuleGeometry(.08, .5, 3, 8), '#26303f', 0, .08, sz * .15, rib).rotation.z = PI / 2;
  return spin(g, t => { rd.rotation.y = t * 2.5; const on = Math.sin(t * 8) > 0; lr.visible = on; lb.visible = !on; });
}
export function rescueIlluRaw(o = {}) {
  const g = new THREE.Group(), W = 2.0, hc = o.hull || '#ff7a1a', D = iHull(g, { W, Hh: .9, bow: 1.5, sharp: true, hc, boot: '#2b3550' });
  for (const sz of [-1, 1]) { put(new THREE.CapsuleGeometry(.1, 3.6, 4, 8), '#26303f', -.2, D - .2, sz * (W / 2 + .06), g).rotation.z = PI / 2; hullWord(g, '해양경찰', .2, -.3, D - .45, sz * (W / 2 + .16), sz > 0 ? 0 : PI, '#ffffff'); }
  const y = tier(g, 1.4, .62, 1.3, .2, D); const rb = G(g, -.2, y, 0); for (const sz of [-1, 1]) B(.07, .45, .07, WH, 0, 0, sz * .5, rb); B(.07, .07, 1.07, WH, 0, .45, 0, rb);
  const lb = S(.07, glow('#3b7bff'), -.2, y + .55, 0, g, 6, 4); C(.07, .08, .25, '#26303f', 1.6, D, 0, g, 8);
  return spin(g, t => { lb.visible = Math.sin(t * 7) > 0; });
}
export function guidanceIlluRaw(o = {}) {
  const g = new THREE.Group(), W = 1.5, bc = o.band || '#1f4fb0', D = iHull(g, { W, Hh: 1, bow: 1.4, sharp: true, hc: WH, boot: '#a3282d' }); band(g, W, D - .2, bc, -2.25, 1.9, .12);
  for (const sz of [-1, 1]) { hullWord(g, '무궁화 25', .2, 1.3, D - .45, sz * (W / 2 + .05), sz > 0 ? 0 : PI, '#1d2a44'); hullWord(g, '해양수산부', .16, -.8, D - .45, sz * (W / 2 + .05), sz > 0 ? 0 : PI, bc); }
  let y = tier(g, 1.4, .32, 1.2, .5, D); y = tier(g, 1.05, .3, 1.1, .65, y); y = tier(g, .65, .28, 1.15, .8, y); B(.7, .08, 1.2, bc, .8, y, 0, g); const rd = mast(g, .7, y + .08, 0, .55);
  funnel(g, -.5, D, 0, WH, .3, .55, .34); const r = G(g, -1.1, D + .2, .55); put(new THREE.CapsuleGeometry(.07, .45, 3, 8), OR, 0, 0, 0, r).rotation.z = PI / 2;
  return spin(g, t => { rd.rotation.y = t * 2; });
}
export function fisherIlluRaw(o = {}) {
  const g = new THREE.Group(), W = 1.9, hc = o.hull || '#2f6fb8', D = iHull(g, { W, Hh: 1, bow: 1.5, hc });
  let y = tier(g, 1.2, .6, 1.25, -.8, D); const cc = G(g, -.4, y, .3); C(.03, .03, .12, '#2b3550', 0, 0, 0, cc, 6); S(.08, WH, 0, .18, 0, cc, 8, 6); S(.04, '#1d2230', .06, .16, 0, cc, 6, 4);
  C(.04, .05, 1.7, WH, .7, D, 0, g, 6); const bm = G(g, .7, D + .4, 0); bm.rotation.z = .9; B(.03, 1.0, .03, WH, 0, 0, 0, bm);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(.3, .2), mat('#e2484d', { side: THREE.DoubleSide })); fl.position.set(.55, D + 1.6, 0); g.add(fl);
  for (let i = 0; i < 4; i++) B(.32, .16, .26, i % 2 ? '#5aa7d9' : OR, -2.0 + (i % 2) * .34, D + Math.floor(i / 2) * .16, -.3, g);
  B(.5, .1, .5, RF, .3, D, 0, g); const dr = G(g, .4, D + .2, .7); put(new THREE.CylinderGeometry(.12, .12, .14, 12), '#f2c04b', 0, 0, 0, dr).rotation.x = PI / 2;
  return spin(g, t => { cc.rotation.y = Math.sin(t * .5) * .8; dr.rotation.z = t * 3; fl.rotation.y = Math.sin(t * 4) * .3; });
}
export function smallIlluRaw(o = {}) {
  const g = new THREE.Group(), hc = o.hull || '#2f6fb8', D = iHull(g, { W: 1.6, Hh: 1, bow: 1.5, hc });
  const y = tier(g, 1.4, .8, 1.2, -.8, D); const rd = mast(g, -.9, y, 0, .4); B(.5, .3, .5, OR, 1.0, D, .2, g);
  return spin(g, t => { rd.rotation.y = t * 2.5; });
}
export function cargoIlluRaw(o = {}) {
  const g = new THREE.Group(), W = 1.35, hc = o.hull || '#2c3e8f', D = iHull(g, { W, Hh: .95, bow: 1.2, hc, boot: '#a3282d', deck: '#7a4e3e' });
  for (const x of [-.5, .9]) { B(1.1, .18, W - .35, '#3a4150', x, D, 0, g); B(1.06, .12, W - .4, o.cargo || '#d9434b', x, D + .18, 0, g); }
  for (const x of [.2, 1.6]) { C(.06, .07, .9, '#f2c04b', x, D, 0, g, 8); const jb = G(g, x, D + .3, 0); jb.rotation.z = .6; B(.05, .9, .05, '#f2c04b', 0, 0, 0, jb); }
  let y = tier(g, .55, .32, 1.05, -1.75, D); y = tier(g, .5, .3, .95, -1.75, y); const rd = mast(g, -1.75, y, 0, .4); funnel(g, -2.1, D, 0, WH, .2, .6, .3);
  return spin(g, t => { rd.rotation.y = t * 2; });
}
export function wtivIlluRaw(o = {}) {
  const g = new THREE.Group(), W = 2.1, hc = o.hull || '#f2c04b', cr = o.crane || '#e2484d', D = iHull(g, { W, Hh: .8, bow: .9, hc, boot: '#2b3550', deck: '#9aa3ad' });
  for (const [x, z] of [[-1.6, -.75], [-1.6, .75], [1.2, -.75], [1.2, .75]]) { C(.12, .12, 3.4, '#c9ced6', x, -1.2, z, g, 8); for (let k = 0; k < 6; k++) C(.13, .13, .08, '#8a929c', x, -1 + k * .45, z, g, 8); B(.4, .3, .4, WH, x, D, z, g); }
  let y = tier(g, .6, .3, 1.6, 1.85, D); y = tier(g, .5, .28, 1.4, 1.85, y); helideck(g, 2.05, y, 0, .5);
  const cg = G(g, -1.6, D + .3, .75); C(.24, .28, .25, cr, 0, 0, 0, cg, 12); const sl = G(cg, 0, .25, 0); B(.4, .3, .35, cr, -.15, 0, 0, sl); const bm = G(sl, .1, .2, 0); bm.rotation.z = -.55; B(.1, 3.2, .1, cr, 0, 0, 0, bm);
  const tipL = new THREE.Vector3(), hook = G(g); B(.1, .12, .1, '#f2c04b', 0, -.06, 0, hook); const rope = put(new THREE.CylinderGeometry(.01, .01, 1, 4), '#3a4150', 0, 0, 0, g);
  for (let i = 0; i < 3; i++) C(.16, .18, 1.2, WH, -.5 + i * .4, D, -.45, g, 12); for (const z of [.1, .4]) B(.4, .3, .25, WH, .3, D, z, g);
  for (let i = 0; i < 3; i++) { const bl = put(new THREE.ConeGeometry(.08, 2.6, 6), WH, -.2, D + .12 + i * .1, .6 - i * .02, g); bl.rotation.z = -PI / 2; }
  return spin(g, t => { sl.rotation.y = Math.sin(t * .2) * .6; g.updateMatrixWorld(true); bm.localToWorld(tipL.set(0, 3.2, 0)); g.worldToLocal(tipL); const hy = D + 1.2 + Math.sin(t * .4) * .3;
    hook.position.set(tipL.x, hy, tipL.z); const d = tipL.y - hy; rope.scale.y = Math.max(.05, d); rope.position.set(tipL.x, hy + d / 2, tipL.z); });
}
export function bargeIlluRaw(o = {}) {
  const g = new THREE.Group(), W = 2.0, hc = o.hull || '#3b4f9a', D = iHull(g, { W, Hh: .75, bow: .8, hc, boot: '#a3282d', deck: '#9aa3ad' });
  let y = tier(g, .55, .34, 1.7, 1.75, D); y = tier(g, .5, .3, 1.2, 1.75, y); const rd = mast(g, 1.75, y, 0, .4);
  for (let i = 0; i < 3; i++) { const bl = put(new THREE.ConeGeometry(.1, 3.2, 6), WH, -.6, D + .1 + i * .13, -.55 + i * .05, g); bl.rotation.z = PI / 2; B(.15, .15, .2, '#f2c04b', -1.9, D, -.55 + i * .05, g); }
  for (let i = 0; i < 2; i++) put(new THREE.CylinderGeometry(.24, .26, 1.3, 14), WH, -.6, D + .26, .45 + i * .02 - .0, g).rotation.z = PI / 2;
  return spin(g, t => { rd.rotation.y = t * 2; });
}
export function feedIlluRaw(o = {}) {
  const g = new THREE.Group(), W = 2.1, hc = o.hull || '#2f6fb8', D = iHull(g, { W, Hh: .8, bow: .9, hc, deck: '#c9ced6' });
  const rf = new THREE.Shape(); rf.absarc(0, 0, .75, 0, PI, false); const rg = new THREE.ExtrudeGeometry(rf, { depth: 2.4, bevelEnabled: false, curveSegments: 16 }); rg.rotateY(PI / 2); rg.translate(-1.6, 0, 0);
  put(rg, o.tank || OR, 0, D + .1, 0, g); B(2.4, .1, 1.5, WH, -.4, D, 0, g);
  const y = tier(g, .8, .5, 1.2, 1.4, D); const rd = mast(g, 1.4, y, 0, .4);
  const cr = G(g, 1.0, D, .7); C(.06, .07, .5, '#f2c04b', 0, 0, 0, cr, 8); const jb = G(cr, 0, .45, 0); jb.rotation.z = .9; B(.05, .7, .05, '#f2c04b', 0, 0, 0, jb);
  if (o.pipes !== false) for (const [dz, c] of [[.4, '#2b2f36'], [.55, '#f2c04b']]) { const crv = new THREE.CatmullRomCurve3([V3(-1.9, D + .4, dz * .5), V3(-2.4, D + .1, dz), V3(-2.9, .1, dz + .2), V3(-3.8, 0, dz + .5)]); put(new THREE.TubeGeometry(crv, 16, .04, 6), c, 0, 0, 0, g); }
  return spin(g, t => { rd.rotation.y = t * 2; cr.rotation.y = Math.sin(t * .4) * .8; });
}
export function eYachtIlluRaw(o = {}) {
  const g = new THREE.Group(), W = 1.6, D = iHull(g, { W, Hh: .7, bow: 1.8, sharp: true, hc: WH, deck: '#c9a77a' }); band(g, W, .12, o.band || '#2f9e4a', -2.25, 1.0, .12);
  const y = tier(g, 1.6, .42, 1.15, -.2, D, 0, WH, '#1d2a44'); 
  for (const [x, z] of [[-.9, -.45], [-.9, .45], [.4, -.45], [.4, .45]]) C(.025, .025, .5, '#dfe3ea', x, y, z, g, 6); B(1.5, .05, 1.1, WH, -.25, y + .5, 0, g); solarTop(g, 1.4, 1.0, -.25, y + .55, 0, 3);
  for (const sz of [-1, 1]) bolt(g, .3, -1.0, .1, sz * (W / 2 + .05), sz > 0 ? 0 : PI); B(.4, .2, .35, '#2b3550', -1.9, D, 0, g); B(.42, .04, .37, glow('#7fe08a'), -1.9, D + .12, 0, g);
  return g;
}
export function bananaIlluRaw() {
  const g = new THREE.Group(), j = G(g, 1.4, 0, 0); put(new THREE.CapsuleGeometry(.22, .8, 4, 10), '#e2484d', 0, .12, 0, j).rotation.z = PI / 2; B(.4, .12, .2, '#26303f', -.05, .3, 0, j);
  const pr = person({ color: '#2f6fb8', swim: 1, pose: 'sit' }); pr.scale.multiplyScalar(.5); pr.position.set(-.05, .3, 0); pr.rotation.y = PI / 2; j.add(pr);
  put(new THREE.CylinderGeometry(.01, .01, 1, 4), '#f2c04b', .6, .2, 0, g).rotation.z = PI / 2;
  const bn = G(g, -.8, 0, 0); put(new THREE.CapsuleGeometry(.2, 1.9, 4, 12), '#f2c04b', 0, .18, 0, bn).rotation.z = PI / 2; for (const sz of [-1, 1]) put(new THREE.CapsuleGeometry(.08, 1.6, 3, 8), '#f2c04b', 0, .12, sz * .26, bn).rotation.z = PI / 2;
  const cs = COLORS.clothes; for (let i = 0; i < 4; i++) { const p = person({ color: cs[(i + 1) % cs.length], swim: 1, pose: 'sit' }); p.scale.multiplyScalar(.45); p.position.set(.6 - i * .42, .34, 0); p.rotation.y = PI / 2; bn.add(p); }
  return spin(g, t => { j.rotation.z = Math.sin(t * 3) * .03; bn.rotation.x = Math.sin(t * 2) * .06; });
}
export function kayakIlluRaw(o = {}) {
  const g = new THREE.Group(), c = o.color || OR; put(new THREE.CapsuleGeometry(.35, 3.6, 4, 12), c, 0, .05, 0, g).rotation.z = PI / 2; B(.7, .05, .45, '#26303f', 0, .32, 0, g);
  const p = person({ color: '#2f6fb8', pose: 'sit' }); p.scale.multiplyScalar(.75); p.position.set(0, -.1, 0); p.rotation.y = PI / 2; g.add(p);
  const pd = G(g, .1, .9, 0); B(.06, .06, 2.4, '#3a4150', 0, 0, 0, pd); for (const sz of [-1, 1]) B(.04, .2, .3, '#f2c04b', 0, 0, sz * 1.2, pd);
  return spin(g, t => { pd.rotation.x = Math.sin(t * 2) * .5; });
}
export function researchIlluRaw(o = {}) {
  const g = new THREE.Group(), W = 1.55, D = iHull(g, { W, Hh: 1, bow: 1.4, hc: WH, boot: '#a3282d' }); band(g, W, D - .22, o.band || '#a77bc9', -2.25, 1.9, .12);
  let y = tier(g, 1.4, .34, 1.25, .5, D); y = tier(g, 1.0, .3, 1.15, .65, y); const rd = mast(g, .6, y, 0, .6); S(.1, WH, .6, y + .7, 0, g, 10, 8);
  const af = G(g, -2.15, D, 0); for (const sz of [-1, 1]) B(.08, .7, .08, OR, 0, 0, sz * .55, af); B(.08, .08, 1.18, OR, 0, .7, 0, af);
  const w = G(g, -1.3, D + .15, 0); put(new THREE.CylinderGeometry(.15, .15, .5, 14), '#2f6fb8', 0, 0, 0, w).rotation.x = PI / 2;
  return spin(g, t => { rd.rotation.y = t * 2; af.rotation.z = Math.sin(t * .4) * .2; w.rotation.z = t; });
}
function usvBase(g, hc) {
  const D = iHull(g, { W: 1.5, Hh: .8, bow: 1.6, sharp: true, hc, deck: '#dfe3ea' }); B(1.4, .3, .9, WH, -.3, D, 0, g); solarTop(g, 1.3, .8, -.3, D + .32, 0, 3);
  C(.04, .05, 1.3, '#9aa3ad', .4, D, 0, g, 6); const rd = G(g, .4, D + 1.2, 0); B(.4, .05, .08, '#2b3550', 0, 0, 0, rd); S(.09, WH, .4, D + .9, 0, g, 8, 6); S(.04, glow('#ffd34a'), .4, D + 1.35, 0, g, 6, 4);
  return spin(g, t => { rd.rotation.y = t * 2.5; });
}
export function usvIlluRaw(o = {}) { return usvBase(new THREE.Group(), o.hull || '#f2c04b'); }
export function usvSurveyIlluRaw(o = {}) { return usvBase(new THREE.Group(), o.hull || '#ff7a1a'); }
export function longlinerIlluRaw(o = {}) {
  const g = new THREE.Group(), W = 1.45, D = iHull(g, { W, Hh: 1, bow: 1.4, hc: o.hull || '#f4f5f2', boot: o.bottom || '#b3262c', deck: '#7d8590', bulw: .18 });
  for (const sz of [-1, 1]) B(3.6, .16, .02, o.bulwark || '#3f8a55', -.3, D, sz * (W / 2 - .1), g);
  let y = tier(g, 1.1, .36, 1.1, .7, D); y = tier(g, .7, .32, 1.0, .8, y); const rd = mast(g, .8, y, 0, .55);
  const lh = G(g, -.1, D, .5); B(.25, .25, .2, '#2f6fb8', 0, 0, 0, lh); const dr = put(new THREE.CylinderGeometry(.13, .13, .12, 12), '#2f6fb8', 0, .35, 0, lh); dr.rotation.x = PI / 2;
  for (const [x, z] of [[-.1, .55], [-1.2, .55], [.3, -.55], [-1.9, 0], [1.4, 0]]) { const cm = G(g, x, D + .5, z); B(.08, .06, .1, '#2b2f36', 0, 0, 0, cm); C(.01, .01, .5, '#9aa3ad', 0, -.5, 0, cm, 4); }
  const crew = person({ color: OR, helmet: '#ffffff' }); crew.scale.multiplyScalar(.4); crew.position.set(-.5, D, .35); crew.rotation.y = PI / 2; g.add(crew);
  return spin(g, t => { rd.rotation.y = t * 2; dr.rotation.z = t * 3; });
}
export function bulkIlluRaw(o = {}) {
  const g = new THREE.Group(), W = 1.3, D = iHull(g, { W, Hh: .95, bow: 1.1, hc: o.hull || '#1f2a44', boot: o.bottom || '#a3282d', deck: '#7a4e3e' });
  for (let i = 0; i < 5; i++) B(.5, .14, .9, o.hatch || '#4f6b4a', -1.05 + i * .62, D, 0, g);
  for (let i = 0; i < 4; i++) { const x = -.74 + i * .62; C(.06, .07, .5, o.crane || '#f2c04b', x, D, .55, g, 8); const jb = G(g, x, D + .45, .55); jb.rotation.z = .7; B(.05, .7, .05, o.crane || '#f2c04b', 0, 0, 0, jb); }
  let y = tier(g, .5, .32, 1.05, -1.8, D); y = tier(g, .45, .3, .95, -1.8, y); const rd = mast(g, -1.8, y, 0, .4); funnel(g, -2.12, D, 0, o.funnel || '#f4f5f2', .22, .7, .3); B(.23, .08, .31, o.band || '#2f6fb8', -2.12, D + .45, 0, g);
  if (o.highlight !== false) { const hl = new THREE.Mesh(new THREE.TorusGeometry(.32, .025, 6, 24), glow('#ffd34a')); hl.position.set(-2.12, D + .45, 0); hl.rotation.y = PI / 2; fx(hl); g.add(hl); }
  if (o.smoke !== false) for (let i = 0; i < 4; i++) fx(S(.08 + i * .04, mat('#c9ced6', { transparent: true, opacity: .55 }), -2.12 - i * .12, D + .8 + i * .18, 0, g, 8, 6));
  return spin(g, t => { rd.rotation.y = t * 2; });
}
export function surveyIlluRaw(o = {}) {
  const g = new THREE.Group(), W = 1.6, D = iHull(g, { W, Hh: 1, bow: 1.4, hc: o.hull || '#f4f5f2', boot: o.bottom || '#a3282d' }); band(g, W, D - .22, o.band || '#2c4f8a', -2.25, 1.9, .12);
  let y = tier(g, 1.5, .34, 1.3, .55, D); y = tier(g, 1.0, .3, 1.15, .7, y); const rd = mast(g, .65, y, 0, .6); S(.1, WH, .65, y + .68, 0, g, 10, 8);
  const af = G(g, -2.15, D, 0); for (const sz of [-1, 1]) B(.08, .75, .08, OR, 0, 0, sz * .55, af); B(.08, .08, 1.18, OR, 0, .75, 0, af);
  const w = G(g, -1.2, D + .15, 0); put(new THREE.CylinderGeometry(.16, .16, .5, 14), o.winch || '#2f6fb8', 0, 0, 0, w).rotation.x = PI / 2;
  if (o.sonar !== false) { const fan = fx(new THREE.Mesh(new THREE.ConeGeometry(1.2, 1.4, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#5fe0f5', transparent: true, opacity: .18, side: THREE.DoubleSide, depthWrite: false }))); fan.position.set(.3, -1.1, 0); g.add(fan); }
  return spin(g, t => { rd.rotation.y = t * 2; af.rotation.z = Math.sin(t * .4) * .2; w.rotation.z = t; });
}

/* ═════════════════ 견본실 등록 ═════════════════
   id: [그린 단위 함수, 실제 길이(값에서 읽음)] — 실제 길이는 부품의 기본 길이와 같게 둠(크기 값 바꾸기가 그대로 맞도록) */
export const ILLU = {
  'ship.eferry': [eferryIlluRaw, o => o.L || (o.big === false ? 20 : 40)], 'ship.patrol': [patrolIlluRaw, () => 122.3], 'ship.patrolBoat': [patrolBoatIlluRaw, () => 42.3],
  'ship.rescue': [rescueIlluRaw, () => 15], 'ship.guidance': [guidanceIlluRaw, () => 68], 'ship.seiner': [seinerIlluRaw, () => 47], 'ship.fisher': [fisherIlluRaw, () => 14.4],
  'ship.small': [smallIlluRaw, () => 10], 'ship.cargo': [cargoIlluRaw, () => 80], 'ship.wtiv': [wtivIlluRaw, () => 148], 'ship.barge': [bargeIlluRaw, () => 80], 'ship.feed': [feedIlluRaw, () => 30],
  'ship.banana': [bananaIlluRaw, () => 10], 'ship.kayak': [kayakIlluRaw, () => 4], 'ship.research': [researchIlluRaw, () => 50], 'ship.usv': [usvIlluRaw, () => 8],
  'ship.eYacht': [eYachtIlluRaw, () => 12], 'ship.longliner': [longlinerIlluRaw, o => o.L || 54], 'ship.bulk': [bulkIlluRaw, o => o.L || 199.98],
  'ship.survey': [surveyIlluRaw, o => o.L || 63.8], 'ship.usvSurvey': [usvSurveyIlluRaw, o => o.L || 8]
};
/* 부품 목록에 일러스트형을 붙임: 「그리는 방식」이 일러스트면 일러스트형을 만들고, 보기 버튼 「일러스트형」을 더함 */
export function applyIllu(PARTS) {
  for (const p of PARTS) { const e = ILLU[p.id]; if (!e || p._illu) continue; const m0 = p.make; p._illu = true;
    p.make = o => (o && o.look === '일러스트') ? illuWrap(e[0](o), e[1](o)) : m0(o);
    p.variants = [...(p.variants && p.variants.length ? p.variants : [{ label: '기본', o: {} }]), { label: '일러스트형', o: { look: '일러스트' } }]; }
}
