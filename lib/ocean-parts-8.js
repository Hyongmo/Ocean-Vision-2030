/* 해양 3D 부품 모음 8차 — 「다시 만들 것」 25개를 새로 만든 것
   견본실은 같은 부품 코드의 make를 이 파일의 것으로 바꿔 끼움(REMAKE). 기본 크기는 예전 부품과 같게 두어 값 바꾸기 범위가 그대로 맞음
   근거 자료
   - 코아이 수거로봇: 코아이 One Ocean Week 2026 발표자료 사진(빨간 몸체 · 검은 부력체 · 흰 롤러 · 검은 말굽형 부력 띠 · 고리 · 노란 수거망), 길이 3.84m(회사 제원)
   - 해경 함정 도색: 흰 선체 · 파란 사선 띠 · 가는 빨간 띠 · 「해양경찰」 글자(해양경찰청 함정 공개 사진의 일반적 도색)
   - 3천톤급 경비함 122.3 × 15m, 신형 경비정 42.3 × 6.8m, 구조정 15 × 4.24m, 어업지도선(무궁화25호) 68 × 12.4m — 예전 부품의 근거 그대로
   - 해상 사료 바지선: 사료 저장고 · 송풍기 · 관제실 · 크레인 · 사료관이 가두리로 이어지는 일반 구조
   - 송전탑 · 선적 팔 · 웨이트 기구 · 네 다리 로봇 · 수상오토바이 · 카약: 일반 구조. 치수는 가정값 */
import * as THREE from 'three';
import { H, person, COLORS } from './ocean-parts.js';
import { loftHull, bulwark, camLabel } from './ocean-parts-6.js';
import { surveyVessel, surveyUSV, rovFalcon } from './ocean-parts-7.js';
const { put, B, C, S, G, seeded, addTick, tex, mat } = H;
const PI = Math.PI;
export const glow = (c, op = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: op < 1, opacity: op, depthWrite: op >= 1, side: THREE.DoubleSide });
export const cyl = (r, h, c, x, y, z, par, ax = 'y', seg = 14) => { const m = put(new THREE.CylinderGeometry(r, r, h, seg), c, x, y, z, par); if (ax === 'x') m.rotation.z = PI / 2; if (ax === 'z') m.rotation.x = PI / 2; return m; };
export function strut(par, a, b, th, c) { const d = new THREE.Vector3().subVectors(b, a), m = put(new THREE.BoxGeometry(th, d.length(), th), c, 0, 0, 0, par); m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return m; }
export function hullText(par, txt, h, x, y, z, ry, fg = '#1f3f8f') {
  const t = tex((c, W, Hh) => { c.clearRect(0, 0, W, Hh); c.fillStyle = fg; c.font = `900 ${Hh * .72}px "Noto Sans KR",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, W / 2, Hh / 2 + 3); }, 512, 110);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(h * 512 / 110, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m;
}
export const bobber = (root, inner, a = .06, r = .02) => addTick(root, t => { inner.position.y = Math.sin(t * 1.1) * a; inner.rotation.z = Math.sin(t * .8) * r; });
/* 공통 선체: 길이 L · 폭 W · 흘수 T · 갑판 높이 D0, 선수 쪽이 좁아지는 정도 fine */
export function hullSet(par, { L, W, T, D0, top, bottom, deckC = '#8a9096', fs = .6, fine = .8, raise = 0, rs = .8, rake = 2, bw = true, bwh = 1, inn = '#dfe3e8' }) {
  const hw = s => { const b = W / 2; if (s < .05) return b * (.88 + .12 * s / .05); if (s <= fs) return b; const u = (s - fs) / (1 - fs); return b * Math.pow(Math.max(0, 1 - u * u), fine); };
  const deck = s => D0 + (s > rs ? raise : 0) + .4 * Math.pow(Math.max(0, (s - .6) / .4), 2);
  par.add(loftHull({ L, Bm: W, T, deck, hw, top, bottom, deckC, rake, extra: raise ? [rs - 1e-4, rs] : [] }));
  if (bw) bulwark(par, { L, hw, deck, s0: .004, s1: .99, h: bwh, out: top, inn, step: .03 });
  return { hw, deck, Z: s => -L / 2 + s * L };
}
/* 해경 도색: 파란 사선 띠 + 가는 빨간 띠 + 「해양경찰」 */
function kcgLivery(par, L, hw, deck, Z, num) {
  for (const sg of [1, -1]) { const s0 = .78, x = sg * (hw(s0) + .03), yd = deck(s0), w = L * .035;
    const band = (off, c, ww) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(ww, yd * 1.6), glow(c)); m.position.set(sg * (hw(s0 - off / L) + .04), yd * .45, Z(s0) - off); m.rotation.y = sg * PI / 2; m.rotation.z = sg * .5; par.add(m); };
    band(0, '#1f4fb0', w); band(w * .9, '#e2484d', w * .25);
    hullText(par, '해양경찰', yd * .32, sg * (hw(.55) + .05), yd * .55, Z(.55), sg * PI / 2); if (num) hullText(par, num, yd * .35, sg * (hw(.88) + .05), yd * .62, Z(.88), sg * PI / 2, '#1d2230'); }
}

/* ═════════════════ 입주기업 장면 11개 ═════════════════ */
/* 해경 경비정(신형 42.3 × 6.8m): 고속 활주 선형 · 앞쪽 높은 조타실 · 마스트(레이더 · 경광등) · 선수 기관총 · 선미 고속단정 */
export function patrolBoatPrecise(o = {}) {
  const L = o.L || 42.3, W = o.W || 6.8, root = new THREE.Group(), sh = G(root);
  const { hw, deck, Z } = hullSet(sh, { L, W, T: 1.4, D0: 2.2, top: '#f6f7f9', bottom: '#a3282d', fs: .5, fine: .7, rake: 3, bwh: .8 });
  kcgLivery(sh, L, hw, deck, Z, o.num || '1007');
  const zA = Z(.4), zF = Z(.68); B(W - 1.6, 2.4, zF - zA, '#f6f7f9', 0, 2.2, (zA + zF) / 2, sh);
  const wy = 4.6; B(W - 2, 2.2, 6, '#f6f7f9', 0, wy, zF - 3, sh); const wf = B(W - 2.1, .9, .06, '#1d2a44', 0, wy + 1.1, zF + .02, sh); wf.rotation.x = -.25;
  for (const sg of [1, -1]) B(.05, .8, 5, '#1d2a44', sg * ((W - 2) / 2 + .02), wy + 1.2, zF - 3, sh);
  const mz = zF - 3.5; C(.12, .15, 4, '#f6f7f9', 0, wy + 2.2, mz, sh, 8); B(2.4, .12, .12, '#f6f7f9', 0, wy + 5.2, mz, sh); const rad = G(sh, 0, wy + 6.4, mz); B(1.8, .14, .26, '#2b3550', 0, 0, 0, rad);
  const lr = S(.13, glow('#ff3b3b'), -.6, wy + 5.45, mz, sh, 8, 6), lb = S(.13, glow('#3b7bff'), .6, wy + 5.45, mz, sh, 8, 6);
  const gun = G(sh, 0, deck(.86), Z(.86)); cyl(.25, .5, '#5a6170', 0, .25, 0, gun); cyl(.05, 1.3, '#3a4150', 0, .7, .6, gun, 'z');
  const rib = G(sh, 0, 2.2, Z(.1)); cyl(.32, 5, '#26303f', -.75, .35, 0, rib, 'z'); cyl(.32, 5, '#26303f', .75, .35, 0, rib, 'z'); B(1.3, .3, 4.6, '#f6f7f9', 0, .2, 0, rib); cyl(.06, 1.6, '#c9ced6', 0, 1.2, -1.6, rib);
  addTick(root, t => { sh.position.y = Math.sin(t * 1.2) * .08; sh.rotation.z = Math.sin(t * .9) * .015; rad.rotation.y = t * 2.5; const on = Math.sin(t * 8) > 0; lr.visible = on; lb.visible = !on; });
  return root;
}
/* 연안 화물선(80 × 13m): 선수루 · 화물창 덮개 둘 · 데릭 크레인 둘 · 선미 거주구와 굴뚝 */
export function coastalCargoPrecise(o = {}) {
  const L = o.L || 80, W = o.W || 13, root = new THREE.Group(), sh = G(root), hc = o.hull || '#2c3e8f';
  const { deck, Z } = hullSet(sh, { L, W, T: 4.5, D0: 2.2, top: hc, bottom: '#a3282d', deckC: '#7a4e3e', raise: 2.2, rs: .88, rake: 3.5, bwh: 1, inn: hc });
  for (const [s0, s1] of [[.22, .5], [.53, .84]]) { const zc = (Z(s0) + Z(s1)) / 2, l = (s1 - s0) * L; B(W * .7, 1.2, l, '#3a4150', 0, 2.2, zc, sh); B(W * .68, .5, l - .3, o.hatch || '#d9434b', 0, 3.4, zc, sh); for (let k = 1; k < 6; k++) B(W * .68, .08, .2, '#a8343a', 0, 3.9, zc - l / 2 + k * l / 6, sh); }
  for (const s of [.36, .69]) { const zc = Z(s); const kp = G(sh, 0, 2.2, zc + 5); C(.35, .4, 7, '#f2c94c', 0, 0, 0, kp, 10); const jb = G(kp, 0, 1.5, 0); B(.35, .35, 12, '#f2c94c', 0, 0, -6, jb); jb.rotation.x = .45; }
  const zA = Z(.02), zF = Z(.17); for (let d = 0; d < 3; d++) B(W - 2 - d * .5, 2.6, zF - zA - d * .8, '#f7f7f3', 0, 2.2 + d * 2.6, (zA + zF) / 2 - d * .3, sh);
  B(W - 1, .8, .06, '#26375e', 0, 2.2 + 2 * 2.6 + 1.2, zF - 1.6 + .03, sh); B(W, .2, 4, '#e3e6ea', 0, 2.2 + 3 * 2.6, zF - 3, sh);
  B(2, 3.6, 2.4, '#f7f7f3', 0, 2.2 + 3 * 2.6, zA + 2.5, sh); B(2.05, .8, 2.45, '#1d2230', 0, 2.2 + 3 * 2.6 + 3.6, zA + 2.5, sh);
  C(.12, .15, 5, '#f7f7f3', 0, 2.2 + 3 * 2.6, zF - 3, sh, 8); C(.1, .12, 7, '#f7f7f3', 0, deck(.95), Z(.95), sh, 8);
  if (o.name) for (const sg of [1, -1]) hullText(sh, o.name, 1.4, sg * (W / 2 + .05), 1.2, Z(.86), sg * PI / 2, '#ffffff');
  return bobber(root, sh, .1, .01);
}
/* 해상 사료 바지선(30 × 10m): 둥근 끝 바지 · 사료 저장고 6개(지붕 안) · 송풍기실 · 위층 관제실 · 크레인 · 가두리로 나가는 사료관 */
export function feedBargePrecise(o = {}) {
  const L = o.L || 30, W = o.W || 10, root = new THREE.Group(), sh = G(root), hc = o.hull || '#2f6fb8';
  const hw = s => { const b = W / 2; const e = Math.min(s, 1 - s); return e > .12 ? b : b * Math.sqrt(1 - Math.pow(1 - e / .12, 2)) * .5 + b * .5; };
  sh.add(loftHull({ L, Bm: W, T: 1.6, deck: () => 1.4, hw, top: hc, bottom: '#26303f', deckC: '#9aa3ad', rake: .5 }));
  const hh = 5.2; B(W - 1.2, hh, L * .62, o.house || '#f4f6f9', 0, 1.4, -L * .06, sh);                                    // 저장고 덮개 건물
  const R = W / 2 - .4, rs = new THREE.Shape(); rs.moveTo(R, 0); rs.absarc(0, 0, R, 0, PI, false); rs.lineTo(R, 0);           // 둥근 지붕(반원 단면)
  const rg = new THREE.ExtrudeGeometry(rs, { depth: L * .62, bevelEnabled: false, curveSegments: 16 }); rg.translate(0, 0, -L * .31); const roof = put(rg, o.roof || '#ef7a32', 0, 1.4 + hh, -L * .06, sh); roof.scale.y = .35;
  for (let i = 0; i < 3; i++) cyl(.35, .6, '#c9ced6', 0, 1.4 + hh + R * .35 + .2, -L * .06 - L * .2 + i * L * .2, sh);                   // 지붕 환기구
  for (let k = 0; k < 5; k++) B(.06, 1.2, 1.6, '#26375e', W / 2 - .58, 3.2, -L * .3 + k * 3.2, sh);
  const cr = G(sh, 0, 1.4, L * .36); B(W - 1.6, 3, 4, '#f4f6f9', 0, 0, 0, cr); B(W - 2, 2.4, 3.4, '#f4f6f9', 0, 3, -.2, cr); B(W - 2.1, .8, .06, '#1d2a44', 0, 4.1, 1.52, cr);   // 관제실
  C(.1, .1, 3, '#c9ced6', 1.5, 5.4, 0, cr, 6); S(.25, '#ffffff', 1.5, 8.5, 0, cr, 8, 6); B(1.6, .1, .2, '#2b3550', -1.2, 5.6, 0, cr);
  const kr = G(sh, -W / 2 + 1.2, 1.4, L * .2); C(.3, .35, 2, '#f2c04b', 0, 0, 0, kr, 8); const jb = G(kr, 0, 2, 0); B(.3, .3, 6, '#f2c04b', 0, 0, 3, jb); jb.rotation.x = -.5;
  const pipes = G(sh); for (let i = 0; i < 4; i++) { const pts = []; for (let k = 0; k <= 12; k++) { const u = k / 12; pts.push(new THREE.Vector3(W / 2 + u * 22, Math.sin(u * PI) * .2 + (u > .05 ? -.1 : 1.6), -L * .25 + i * 4 + u * (i - 1.5) * 10)); } put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, .12, 6), '#1d2230', 0, 0, 0, pipes); }
  pipes.userData.fx = true; pipes.visible = o.pipes !== false;                                                         // 사료관(가두리까지)
  if (o.name) for (const sg of [1, -1]) hullText(sh, o.name, 1, sg * (W / 2 + .05), .7, 0, sg * PI / 2, '#ffffff');
  return bobber(root, sh, .05, .006);
}
/* 수중 스테레오 카메라: 가로대 양 끝 원통 하우징(돔 창) 둘 · 가운데 조명 · 스테인리스 틀 · 케이블 */
export function stereoCamPrecise(o = {}) {
  const g = new THREE.Group(), base = o.base || .5, fr = G(g, 0, .45, 0);
  B(base + .3, .05, .05, '#c9ced6', 0, 0, 0, fr); for (const x of [-(base + .3) / 2, (base + .3) / 2]) B(.05, .4, .05, '#c9ced6', x, -.4, 0, fr); B(base + .3, .05, .05, '#c9ced6', 0, -.4, 0, fr);
  for (const x of [-base / 2, base / 2]) { cyl(.07, .3, '#2b3550', x, .1, 0, fr, 'z'); const d = put(new THREE.SphereGeometry(.068, 14, 10, 0, PI * 2, 0, PI / 2), new THREE.MeshLambertMaterial({ color: '#9fd8ff', transparent: true, opacity: .55 }), x, .1, .15, fr); d.rotation.x = PI / 2; }
  cyl(.05, .18, '#3a4150', 0, -.15, .02, fr, 'z'); const lamp = S(.04, glow('#fff6d8'), 0, -.15, .12, fr, 8, 6);
  put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, .5, -.1), new THREE.Vector3(.1, .9, -.3), new THREE.Vector3(.3, 1.6, -.4)]), 12, .012, 6), '#1d2230', 0, 0, 0, g).userData.fx = true;
  if (o.view !== false) for (const x of [-base / 2, base / 2]) { const geo = new THREE.ConeGeometry(.9, 2.4, 16, 1, true); geo.translate(0, -1.2, 0); geo.rotateX(-PI / 2); const c = new THREE.Mesh(geo, glow('#7fe3ff', .1)); c.position.set(x, .55, .15); c.userData.fx = true; g.add(c); }
  return addTick(g, t => { lamp.visible = Math.sin(t * 2) > -.5; });
}
/* 물 위 회전 카메라(PTZ): 기둥 · 함 · 팔 · 회전하는 돔 카메라 · 적외선 조명 · 태양광판 */
export function ptzCamPrecise(o = {}) {
  const g = new THREE.Group(), hP = o.h || 3; cyl(.07, hP, '#c9ced6', 0, hP / 2, 0, g); B(.5, .05, .5, '#9aa3ad', 0, 0, 0, g); B(.35, .45, .2, '#e9edf2', 0, 1.2, .12, g);
  const sp = G(g, 0, hP, 0); sp.rotation.x = -.5; B(.8, .04, .55, '#1d3f8f', 0, .4, 0, sp);                     // 태양광판
  B(.4, .06, .06, '#e9edf2', .2, hP - .2, 0, g); const pan = G(g, .4, hP - .23, 0); cyl(.12, .1, '#f4f5f2', 0, -.05, 0, pan);
  const tilt = G(pan, 0, -.15, 0); S(.12, '#f4f5f2', 0, 0, 0, tilt, 14, 10); const dm = put(new THREE.SphereGeometry(.1, 14, 10, 0, PI * 2, PI / 2, PI / 2), new THREE.MeshLambertMaterial({ color: '#1d2a44', transparent: true, opacity: .75 }), 0, -.02, 0, tilt);
  put(new THREE.CylinderGeometry(.03, .03, .03, 10), '#0b0f17', 0, -.02, .1, tilt).rotation.x = PI / 2;
  const ir = S(.03, glow('#ff5a4a'), .06, .03, .1, tilt, 6, 4);
  return addTick(g, t => { pan.rotation.y = Math.sin(t * .35) * 1.6; tilt.rotation.x = .3 + Math.sin(t * .5) * .2; ir.visible = Math.sin(t * 3) > 0; });
}
/* 관제 부이(지름 2.4m 원반형): 노란 부체 · 세 면 태양광판 탑 · 등명기 · 풍향풍속계 · 안테나 · X자 표지 · 계류 사슬 */
export function controlBuoyPrecise(o = {}) {
  const root = new THREE.Group(), g = G(root), yc = o.color || '#f2c04b';
  put(new THREE.CylinderGeometry(1.2, .9, .9, 24), yc, 0, 0, 0, g); put(new THREE.TorusGeometry(1.18, .08, 6, 24), '#2b2f36', 0, .2, 0, g).rotation.x = PI / 2;
  put(new THREE.CylinderGeometry(.9, .6, .6, 20), '#2b2f36', 0, -.75, 0, g);
  const tw = G(g, 0, .45, 0); for (let i = 0; i < 3; i++) { const a = i * PI * 2 / 3; strut(tw, new THREE.Vector3(Math.cos(a) * .7, 0, Math.sin(a) * .7), new THREE.Vector3(Math.cos(a) * .25, 2.2, Math.sin(a) * .25), .07, yc);
    const pn = B(.62, .7, .04, '#1d3f8f', 0, 0, 0, tw); pn.position.set(Math.cos(a + PI / 3) * .5, .7, Math.sin(a + PI / 3) * .5); pn.rotation.y = -(a + PI / 3) + PI / 2; pn.rotation.x = -.2; }
  const lamp = S(.12, glow('#ffd36b'), 0, 2.45, 0, tw, 10, 8); C(.13, .13, .12, '#2b2f36', 0, 2.25, 0, tw, 10);
  for (const r of [0, PI / 2]) { const x = B(.5, .08, .08, yc, 0, 2.75, 0, tw); x.rotation.set(0, r, .78); }
  C(.015, .015, .9, '#2b2b2b', .2, 2.2, 0, tw, 4); const an = G(tw, -.2, 2.6, 0); for (let i = 0; i < 3; i++) { const c = put(new THREE.SphereGeometry(.05, 6, 4, 0, PI * 2, 0, PI / 2), '#f4f5f2', Math.cos(i * 2.1) * .14, 0, Math.sin(i * 2.1) * .14, an); }
  const ch = []; for (let i = 0; i < 10; i++) ch.push(new THREE.Vector3(Math.sin(i * .5) * .3, -1.05 - i * .5, i * .2)); const chain = put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ch), 20, .03, 5), '#5a6170', 0, 0, 0, g); chain.userData.fx = true;
  addTick(root, t => { g.position.y = Math.sin(t * 1.2) * .08; g.rotation.z = Math.sin(t * .9) * .05; g.rotation.x = Math.sin(t * .7) * .04; lamp.visible = (t % 4) < .5; an.rotation.y = t * 4; });
  return root;
}
/* 작은 서버: 24U 짧은 랙(0.6 × 0.8 × 1.2m) · 유리문 · 서버 · 스위치 · 깜빡이는 표시등 */
export function miniServerPrecise(o = {}) {
  const g = new THREE.Group(), W = .6, D = .8, Hh = o.h || 1.2, fc = '#1d2230';
  B(W, .08, D, fc, 0, 0, 0, g); B(W, .04, D, fc, 0, Hh - .04, 0, g); for (const x of [-W / 2 + .02, W / 2 - .02]) B(.04, Hh, D, '#262c38', x, 0, 0, g); B(W, Hh, .03, '#262c38', 0, 0, -D / 2 + .015, g);
  const leds = []; let y = .12; const units = [[.09, '#cfd5de', 4], [.09, '#cfd5de', 4], [.045, '#2b3550', 24], [.135, '#9aa3ad', 6], [.09, '#cfd5de', 4], [.045, '#2b3550', 24]];
  units.forEach(([h, c, n]) => { B(W - .08, h - .006, D - .12, c, 0, y, 0, g); B(W - .1, h - .02, .01, '#1d2230', 0, y + .007, D / 2 - .06, g);
    for (let i = 0; i < Math.min(n, 12); i++) { const m = S(.006, glow(i % 3 ? '#43d17a' : '#5fe0f5'), -W / 2 + .07 + i * .035, y + h / 2, D / 2 - .05, g, 4, 3); leds.push(m); } y += h; });
  const door = B(W - .02, Hh - .14, .02, new THREE.MeshLambertMaterial({ color: '#9fb8d8', transparent: true, opacity: .25 }), 0, .1, D / 2 + .01, g); door.castShadow = false;
  B(.02, .3, .03, '#c9ced6', W / 2 - .06, Hh / 2, D / 2 + .03, g);
  return addTick(g, t => leds.forEach((m, i) => { m.visible = Math.sin(t * (4 + i % 5) + i) > -.2; }));
}
/* 자료 수집 로봇: 바퀴 넷 이동 로봇 · 라이다 · 카메라 마스트 · 짐칸의 자료 상자(인터버드 장면의 「자료를 모아 나르는」 상징을 실제 이동 로봇 모양으로) */
export function collectorBotPrecise(o = {}) {
  const g = new THREE.Group(), c = o.color || '#ef7a32', b = G(g);
  B(.8, .28, 1.0, '#f4f5f2', 0, .12, 0, b); B(.82, .06, 1.02, c, 0, .38, 0, b); for (const [x, z] of [[-.38, -.32], [.38, -.32], [-.38, .32], [.38, .32]]) cyl(.12, .08, '#26303f', x, .12, z, b, 'x', 16);
  cyl(.07, .08, '#26303f', 0, .48, .4, b); const lid = cyl(.06, .05, '#5fe0f5', 0, .55, .4, b);          // 라이다
  C(.025, .025, .7, '#c9ced6', -.3, .44, .4, b, 6); B(.12, .08, .1, '#26303f', -.3, 1.12, .4, b); const led = S(.03, glow('#43d17a'), .3, .5, .45, b, 6, 4);
  B(.7, .1, .55, '#3a4150', 0, .44, -.15, b); const box = B(.4, .3, .35, o.box || '#9b8ff5', 0, .54, -.15, b);
  return addTick(g, t => { lid.rotation.y = t * 8; led.visible = Math.sin(t * 3) > 0; b.position.y = Math.abs(Math.sin(t * 6)) * .006; });
}
/* 코아이 수거로봇(길이 3.84m): 빨간 몸체 · 고리 · 검은 전지함 · 앞 흰 롤러 · 검은 말굽형 부력 띠(신형) 또는 양옆 부력체와 노란 수거망(구형) */
export function koaiBotPrecise(o = {}) {
  const root = new THREE.Group(), g = G(root), red = '#d9312b', blk = '#1d1f24', nw = o.kind !== '구형';
  B(1.5, .08, 2.2, red, 0, .05, -.2, g);                                                                     // 빨간 바닥판
  if (nw) { const sh = new THREE.Shape(); sh.absarc(0, 0, 1.45, PI * .08, PI * .92, true); sh.absarc(0, 0, 1.05, PI * .92, PI * .08, false); const tg = new THREE.ExtrudeGeometry(sh, { depth: .38, bevelEnabled: true, bevelSize: .08, bevelThickness: .08, bevelSegments: 2 });
    tg.rotateX(-PI / 2); const ring = put(tg, blk, 0, .02, -.25, g); ring.rotation.y = PI; ring.scale.set(1, 1, 1.25); }   // 열린 쪽이 앞(+Z), 몸체가 그 자리에                 // 말굽형 부력 띠(뒤쪽이 열림)
  else for (const x of [-.85, .85]) { put(new THREE.CapsuleGeometry(.22, 2.6, 4, 10), blk, x, .2, 0, g).rotation.x = PI / 2; }
  const body = G(g, 0, .13, .45); B(1.2, .5, .9, blk, 0, 0, 0, body); for (let k = 0; k < 5; k++) B(.14, .12, .5, '#2b2f36', -.4 + k * .2, .5, 0, body);    // 검은 전지 · 전장함
  const hs = G(body, 0, .5, -.75); const hp = new THREE.Shape(); hp.moveTo(-.4, 0); hp.lineTo(.4, 0); hp.lineTo(.4, .3); hp.lineTo(-.2, .75); hp.lineTo(-.4, .75); hp.closePath();
  const hg = new THREE.ExtrudeGeometry(hp, { depth: .9, bevelEnabled: false }); hg.translate(0, 0, -.45); const hm = put(hg, red, 0, 0, 0, hs); hm.rotation.y = PI / 2;   // 빨간 덮개(뒤로 기운 판)
  const hook = put(new THREE.TorusGeometry(.12, .035, 6, 14, PI * 1.3), red, 0, 1.1, -.55, body); hook.rotation.y = PI / 2; C(.035, .035, .45, red, 0, .55, -.55, body, 6);
  put(new THREE.TorusGeometry(.18, .025, 6, 14, PI), blk, 0, .5, .3, body).rotation.y = PI / 2;            // 손잡이
  const rl = cyl(.22, 1.1, '#f2efe8', 0, .2, 1.15, g, 'x', 18);                                              // 앞 흰 롤러
  const cam = G(body, 0, .5, .4); B(.16, .1, .1, '#26303f', 0, .05, 0, cam); const ld = cyl(.06, .07, '#26303f', .3, .06, 0, cam);
  if (!nw || o.bag) { const bag = put(new THREE.CapsuleGeometry(.3, 1.2, 4, 10), '#f2d23f', 0, .1, -1.9, g); bag.rotation.x = PI / 2; bag.userData.fx = false; }
  const wake = G(root); wake.userData.fx = true; for (let i = 0; i < 6; i++) { const m = S(.2, glow('#ffffff', .5), (i % 2 ? .6 : -.6), .02, 1.3 + i * .1, wake, 6, 4); m.scale.y = .2; }
  addTick(root, t => { g.position.y = Math.sin(t * 1.3) * .03; g.rotation.z = Math.sin(t * 1.1) * .02; rl.rotation.x = t * 3; ld.rotation.y = t * 6; });
  return root;   // 길이 약 3.8m(말굽 띠 포함)
}
/* 강사: 팔 있는 사람 · 한 팔로 지시봉을 화면 쪽(+X)으로 듦 · 작은 발표 화면 */
export function teacherPrecise(o = {}) {
  const g = new THREE.Group(), p = person({ color: o.color || '#2c3e8f', hair: o.hair ?? COLORS.hairDark, pants: o.pants, height: o.height, arms: true }); g.add(p);
  const [rA, lA] = p.userData.arms; lA.rotation.z = 1.1; lA.rotation.x = -.3; const rod = cyl(.012, 1.0, '#333333', 0, -.95, 0, lA);
  rA.rotation.x = -.5;
  if (o.screen !== false) { const sc = G(g, 1.6, 0, .6); sc.rotation.y = -PI / 2 + .5; B(1.8, 1.05, .05, '#1f2d4d', 0, 1.0, 0, sc); B(1.7, .95, .02, glow('#5fe0f5', .9), 0, 1.05, .03, sc); C(.04, .04, 1.0, '#9aa3b0', 0, 0, -.05, sc, 6); }
  return addTick(g, t => { lA.rotation.z = 1.0 + Math.sin(t * 1.4) * .2; p.rotation.y = Math.sin(t * .4) * .25; });
}
/* 참다랑어: 방추형 몸통(회전체) · 낫 모양 꼬리 · 낫 모양 둘째 등지느러미와 뒷지느러미 · 노란 토막지느러미 · 짧은 가슴지느러미 */
export function tunaPrecise(o = {}) {
  const Lf = o.len || 1.4, root = new THREE.Group(), g = G(root, 0, Lf * .25, 0), back = o.back || '#1d2f5a';
  const pr = []; for (let i = 0; i <= 24; i++) { const u = i / 24, r = .135 * Math.pow(Math.sin(Math.min(1, u * 1.15) * PI * .5 + (u > .87 ? 0 : 0)), .7) * (u < .9 ? Math.pow(1 - Math.max(0, u - .6) / .4, 1.4) : .12) + .004; pr.push(new THREE.Vector2(r, u)); }
  const geo = new THREE.LatheGeometry(pr, 20); geo.rotateX(-PI / 2); geo.scale(Lf, Lf, Lf);   // 주둥이(u=0)가 z=0, 꼬리가 -Z
  geo.translate(0, 0, Lf * .55); const pos = geo.attributes.position, col = []; const cB = new THREE.Color(back), cS = new THREE.Color('#d8dee6');
  for (let i = 0; i < pos.count; i++) { pos.setX(i, pos.getX(i) * .78); const k = THREE.MathUtils.smoothstep(pos.getY(i), -.02 * Lf, .03 * Lf); col.push(...cS.clone().lerp(cB, k).toArray()); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
  const body = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })); g.add(body);
  const fin = (pts, c) => { const s = new THREE.Shape(); s.moveTo(...pts[0]); pts.slice(1).forEach(p => s.lineTo(...p)); const m = new THREE.Mesh(new THREE.ShapeGeometry(s), mat(c, { side: THREE.DoubleSide })); m.rotation.y = -PI / 2; return m; };   // 모양의 -x가 뒤(-Z)
  const tail = G(g, 0, 0, -Lf * .5); const tf = fin([[0, 0], [-.05, .17], [-.13, .2], [-.05, 0], [-.13, -.2], [-.05, -.17]].map(([a, b]) => [a * Lf, b * Lf]), back); tail.add(tf);
  const d2 = fin([[0, 0], [-.08, .13], [-.1, .12], [-.06, 0]].map(([a, b]) => [a * Lf, b * Lf]), '#c9a23a'); d2.position.set(0, .11 * Lf, -Lf * .08); g.add(d2);
  const an = fin([[0, 0], [-.08, -.12], [-.1, -.11], [-.06, 0]].map(([a, b]) => [a * Lf, b * Lf]), '#c9a23a'); an.position.set(0, -.1 * Lf, -Lf * .08); g.add(an);
  const d1 = fin([[0, 0], [.02, .07], [-.12, .02], [-.12, 0]].map(([a, b]) => [a * Lf, b * Lf]), back); d1.position.set(0, .12 * Lf, Lf * .12); g.add(d1);
  for (const sg of [1, -1]) { const pf = fin([[0, 0], [-.1, .02], [-.12, -.01]].map(([a, b]) => [a * Lf, b * Lf]), back); pf.rotation.set(0, -PI / 2 + sg * .35, 0); pf.position.set(sg * .09 * Lf, -.01 * Lf, Lf * .2); g.add(pf); }
  for (let k = 0; k < 7; k++) for (const sg of [1, -1]) B(.012 * Lf, .02 * Lf, .02 * Lf, '#f2c230', 0, sg * (.055 - k * .006) * Lf - .01 * Lf, -Lf * (.2 + k * .035), g);
  addTick(root, t => { tail.rotation.y = Math.sin(t * 5) * .35; g.rotation.y = Math.sin(t * 5) * .05; });
  return root;
}

/* ═════════════════ 미래상의 배 6개 ═════════════════ */
/* 3천톤급 해경 경비함(122.3 × 15m): 날카로운 함수 · 함포 · 높은 함교 · 레이더 마스트 · 굴뚝 · 고속단정 둘 · 격납고와 헬기갑판 */
export function patrolShipPrecise(o = {}) {
  const L = o.L || 122.3, W = o.W || 15, root = new THREE.Group(), sh = G(root);
  const { hw, deck, Z } = hullSet(sh, { L, W, T: 4.8, D0: 6.5, top: '#f6f7f9', bottom: '#a3282d', fs: .45, fine: .65, rake: 7, raise: 1.5, rs: .7, bwh: 1.1 });
  kcgLivery(sh, L, hw, deck, Z, o.num || '3009');
  const gun = G(sh, 0, deck(.82), Z(.82)); put(new THREE.CylinderGeometry(1.1, 1.4, 1.4, 10), '#c9ced6', 0, .7, 0, gun); cyl(.12, 3.5, '#9aa3ad', 0, 1.0, 2, gun, 'z');
  const zA = Z(.38), zF = Z(.68); B(W - 3, 3, zF - zA, '#f6f7f9', 0, 6.5, (zA + zF) / 2, sh); B(W - 4, 3, (zF - zA) * .7, '#f6f7f9', 0, 9.5, zF - (zF - zA) * .35, sh);
  const by = 12.5; B(W - 4, 3, 9, '#f6f7f9', 0, by, zF - 4.5, sh); const bw = B(W - 4.1, 1.2, .08, '#1d2a44', 0, by + 1.4, zF + .04, sh);
  for (const sg of [1, -1]) { B(.08, 1.1, 8, '#1d2a44', sg * ((W - 4) / 2 + .04), by + 1.4, zF - 4.5, sh); B(2.2, .12, 2, '#e3e6ea', sg * (W / 2 - .5), by, zF - 2, sh); }
  const mz = zF - 6; const mast = G(sh, 0, by + 3, mz); strut(mast, new THREE.Vector3(-1.5, 0, 1), new THREE.Vector3(0, 10, 0), .35, '#f6f7f9'); strut(mast, new THREE.Vector3(1.5, 0, 1), new THREE.Vector3(0, 10, 0), .35, '#f6f7f9'); strut(mast, new THREE.Vector3(0, 0, -1.5), new THREE.Vector3(0, 10, 0), .35, '#f6f7f9');
  B(4, .2, .2, '#f6f7f9', 0, 7, 0, mast); const rad = G(mast, 0, 10.6, 0); B(3.5, .2, .4, '#2b3550', 0, 0, 0, rad); S(.7, '#ffffff', 0, 12, 0, mast, 12, 8);
  const lr = S(.2, glow('#ff3b3b'), -1.6, 7.3, 0, mast, 8, 6), lb = S(.2, glow('#3b7bff'), 1.6, 7.3, 0, mast, 8, 6);
  B(3.5, 5, 4.5, '#f6f7f9', 0, 9.5, zA + 3.5, sh); B(3.55, 1, 4.55, '#1d2230', 0, 14.5, zA + 3.5, sh);                       // 굴뚝
  for (const sg of [1, -1]) { const r = G(sh, sg * (W / 2 - 1.2), 8.5, zA + 9); cyl(.4, 6, '#ef7a32', -.4, .4, 0, r, 'z'); cyl(.4, 6, '#ef7a32', .4, .4, 0, r, 'z'); B(.9, .3, 5.6, '#f6f7f9', 0, .4, 0, r); }   // 고속단정
  B(W - 4, 5, 14, '#f6f7f9', 0, 6.5, Z(.27), sh); B(W - 4.2, 4.2, .1, '#c9ced6', 0, 6.5, Z(.27) - 7.05, sh);                 // 격납고
  const hd = G(sh, 0, deck(.1) + .05, Z(.1)); B(W - 1, .1, 22, '#5a6170', 0, 0, 0, hd); const hc = new THREE.Mesh(new THREE.RingGeometry(4, 4.4, 32), glow('#f2c04b')); hc.rotation.x = -PI / 2; hc.position.y = .12; hd.add(hc);
  hullText(hd, 'H', 3, 0, .13, 0, 0, '#ffffff').rotation.x = -PI / 2;
  addTick(root, t => { sh.position.y = Math.sin(t * .6) * .15; sh.rotation.z = Math.sin(t * .45) * .012; rad.rotation.y = t * 1.8; const on = Math.sin(t * 6) > 0; lr.visible = on; lb.visible = !on; });
  return root;
}
/* 구조정(15 × 4.24m): 주황 선체 · 흰 조타실 · 롤바(경광등 · 탐조등) · 견인 기둥 · 방현재 · 구조 사다리 */
export function rescueBoatPrecise(o = {}) {
  const L = o.L || 15, W = o.W || 4.24, root = new THREE.Group(), sh = G(root);
  const { hw, deck, Z } = hullSet(sh, { L, W, T: .9, D0: 1.3, top: o.hull || '#ff7a1a', bottom: '#2b3550', fs: .45, fine: .7, rake: 1.2, bwh: .6 });
  for (const sg of [1, -1]) { const pts = []; for (let i = 0; i <= 20; i++) { const s = .03 + i / 20 * .9; pts.push(new THREE.Vector3(sg * (hw(s) + .1), 1.0, Z(s))); } put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, .14, 6), '#26303f', 0, 0, 0, sh); }   // 방현재
  const zc = Z(.55); B(W - 1.2, 1.9, 4.5, '#f6f7f9', 0, 1.3, zc, sh); B(W - 1.3, .7, .06, '#1d2a44', 0, 2.3, zc + 2.26, sh).rotation.x = -.3; for (const sg of [1, -1]) B(.06, .6, 3.6, '#1d2a44', sg * ((W - 1.2) / 2 + .03), 2.35, zc, sh);
  const rb = G(sh, 0, 3.2, zc - 1.5); for (const sg of [1, -1]) strut(rb, new THREE.Vector3(sg * (W / 2 - .7), 0, 0), new THREE.Vector3(sg * (W / 2 - 1.1), 1.4, 0), .12, '#f6f7f9'); B(W - 2.1, .12, .12, '#f6f7f9', 0, 1.4, 0, rb);
  const lr = S(.12, glow('#3b7bff'), 0, 1.6, 0, rb, 8, 6); cyl(.15, .25, '#26303f', .6, 1.6, .1, rb, 'z'); S(.06, '#ffffff', -.7, 1.7, 0, rb, 6, 4);
  C(.15, .18, .7, '#26303f', 0, deck(.08), Z(.08), sh, 10); B(.6, .9, .06, '#c9ced6', W / 2 - .2, .3, Z(.2), sh);                // 견인 기둥 · 사다리
  hullText(sh, '해양경찰', .4, -(hw(.5) + .05), .75, Z(.5), -PI / 2, '#ffffff'); hullText(sh, '해양경찰', .4, hw(.5) + .05, .75, Z(.5), PI / 2, '#ffffff');
  addTick(root, t => { sh.position.y = Math.sin(t * 1.3) * .06; sh.rotation.z = Math.sin(t * 1.0) * .03; lr.visible = Math.sin(t * 7) > 0; });
  return root;
}
/* 어업지도선(무궁화25호 68 × 12.4m): 흰 선체 · 파란 띠 · 앞쪽 3층 상부구조 · 마스트 · 고속단정 · 「무궁화」 글자 */
export function guidanceShipPrecise(o = {}) {
  const L = o.L || 68, W = o.W || 12.4, root = new THREE.Group(), sh = G(root), bc = o.band || '#1f4fb0';
  const { hw, deck, Z } = hullSet(sh, { L, W, T: 4, D0: 3.6, top: '#f6f7f9', bottom: '#a3282d', fs: .5, fine: .75, rake: 4, raise: 2.4, rs: .78, bwh: 1 });
  for (const sg of [1, -1]) { const pts = []; for (let i = 0; i <= 30; i++) { const s = .02 + i / 30 * .95; pts.push(new THREE.Vector3(sg * (hw(s) + .03), deck(s) - 1.3, Z(s))); } put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .45, 4), bc, 0, 0, 0, sh);
    hullText(sh, o.name || '무궁화 25', 1.3, sg * (hw(.8) + .06), deck(.8) - .1, Z(.8), sg * PI / 2, '#1d2a44'); hullText(sh, '해양수산부', 1, sg * (hw(.45) + .06), 1.8, Z(.45), sg * PI / 2, bc); }
  const zA = Z(.45), zF = Z(.74); for (let d = 0; d < 3; d++) B(W - 2 - d, 2.6, zF - zA - d * 2.5, '#f6f7f9', 0, 3.6 + d * 2.6, (zA + zF) / 2 + d * 1.25, sh);
  const by = 3.6 + 3 * 2.6; B(W - 4, 2.5, 6, '#f6f7f9', 0, by, zF - 3, sh); B(W - 4.1, 1, .06, '#1d2a44', 0, by + 1.2, zF + .03, sh); for (const sg of [1, -1]) B(.06, .9, 5, '#1d2a44', sg * ((W - 4) / 2 + .03), by + 1.2, zF - 3, sh);
  B(W - 3, .5, 6.6, bc, 0, by + 2.5, zF - 3, sh); C(.15, .2, 6, '#f6f7f9', 0, by + 3, zF - 3.5, sh, 8); B(3, .15, .15, '#f6f7f9', 0, by + 7, zF - 3.5, sh); const rad = G(sh, 0, by + 8.2, zF - 3.5); B(2.6, .18, .3, '#2b3550', 0, 0, 0, rad);
  B(2.2, 4, 3, '#f6f7f9', 0, 3.6 + 2.6, zA + 2, sh); B(2.25, .8, 3.05, '#1d2230', 0, 3.6 + 6.6, zA + 2, sh);
  const r = G(sh, W / 2 - 1.5, 3.6 + 2.6, Z(.4)); cyl(.35, 5.5, '#ef7a32', -.4, .35, 0, r, 'z'); cyl(.35, 5.5, '#ef7a32', .4, .35, 0, r, 'z');
  addTick(root, t => { sh.position.y = Math.sin(t * .8) * .1; sh.rotation.z = Math.sin(t * .6) * .015; rad.rotation.y = t * 2; });
  return root;
}
/* 풍력 기자재 운반선(80 × 24m): 앞쪽 선교 · 넓은 평갑판 · 날개 세 장(받침대) · 타워 마디 둘 · 고정 줄 */
export function supplyBargePrecise(o = {}) {
  const L = o.L || 80, W = o.W || 24, root = new THREE.Group(), sh = G(root);
  const { Z } = hullSet(sh, { L, W, T: 3.5, D0: 2.5, top: o.hull || '#3b4f9a', bottom: '#a3282d', deckC: '#6d7682', fs: .78, fine: 1.1, rake: 2, bwh: .8 });
  const zF = Z(.92); B(W - 4, 3, 7, '#f6f7f9', 0, 2.5, zF - 3.5, sh); B(W - 6, 3, 5, '#f6f7f9', 0, 5.5, zF - 2.5, sh); B(W - 6.1, 1, .06, '#1d2a44', 0, 6.6, zF + .03, sh);
  C(.15, .2, 5, '#f6f7f9', 0, 8.5, zF - 3, sh, 8);
  for (let i = 0; i < 3; i++) { const bl = G(sh, -6 + i * 4, 2.5 + 1.2, Z(.42)); const sp = new THREE.Shape(); sp.moveTo(0, -1.6); sp.quadraticCurveTo(1.2, -1.6, 1.8, 0); sp.lineTo(.4, 50); sp.lineTo(-.1, 50); sp.quadraticCurveTo(-.6, 0, 0, -1.6);
    const bg = new THREE.ExtrudeGeometry(sp, { depth: .5, bevelEnabled: false }); bg.rotateX(-PI / 2); bg.translate(0, 0, 25); const m = put(bg, '#f4f5f2', 0, 0, 0, bl); m.rotation.y = PI;
    for (const z of [-20, 0, 18]) B(1.6, 1.2, .6, '#ef7a32', 0, -1.2, z, bl); }
  for (const [x, len] of [[7.5, 26], [-7.5 + 0, 0]]) if (len) { cyl(3, len, '#f4f5f2', x, 2.5 + 3.4, Z(.32), sh, 'z', 20); cyl(3.05, .4, '#c9ced6', x, 2.5 + 3.4, Z(.32) - len / 2, sh, 'z', 20); B(5, 1, 1, '#ef7a32', x, 2.5, Z(.32) - 8, sh); B(5, 1, 1, '#ef7a32', x, 2.5, Z(.32) + 8, sh); }
  cyl(2.6, 22, '#f4f5f2', 7.5, 2.5 + 2.6, Z(.12), sh, 'z', 18);
  return bobber(root, sh, .1, .008);
}

/* ═════════════════ 나머지 8개 ═════════════════ */
/* 다이버: 팔 있는 사람 · 공기통 · 부력조끼 · 마스크 · 오리발 · 물방울 */
export function diverPrecise(o = {}) {
  const root = new THREE.Group(), body = G(root, 0, .6, 0), p = person({ color: o.color || '#1d2230', pants: o.color || '#1d2230', swim: 2, arms: true }); p.rotation.x = PI / 2.15; p.position.set(0, 0, -.85); body.add(p);
  const up = p.userData.up, [ra, la] = p.userData.arms; ra.rotation.x = la.rotation.x = .2;
  cyl(.11, .62, '#f2c04b', 0, .45, -.2, up); S(.06, '#9aa3ad', 0, .78, -.2, up, 6, 4);                                       // 공기통(등)
  B(.42, .4, .18, o.bcd || '#2f6fb8', 0, .28, .02, up); B(.2, .08, .06, '#1d2a44', 0, .82, .15, up);                        // 부력조끼 · 마스크
  for (const leg of p.userData.legs) { const f = B(.15, .03, .45, o.fin || '#f2c04b', 0, -.55, .15, leg); }
  const bub = []; for (let k = 0; k < 5; k++) { const m = S(.05, glow('#ffffff', .7), 0, 0, 0, root, 8, 6); m.userData.fx = true; bub.push(m); }
  return addTick(root, t => { body.position.y = .6 + Math.sin(t * .8) * .05; p.userData.legs.forEach((l, i) => { l.rotation.x = Math.sin(t * 3 + i * PI) * .35; }); bub.forEach((m, k) => { const q = (t * .7 + k / 5) % 1; m.position.set(.05, .85 + q * 1.4, .2); m.material.opacity = .8 * (1 - q); }); });
}
/* 웨이트 기구: 파워랙(기둥 넷 · 안전봉) · 바벨과 원판 · 벤치 */
export function weightRackPrecise() {
  const g = new THREE.Group(), fc = '#26303f', W = 1.2, D = 1.2, Hh = 2.3;
  for (const [x, z] of [[-W / 2, -D / 2], [W / 2, -D / 2], [-W / 2, D / 2], [W / 2, D / 2]]) B(.07, Hh, .07, fc, x, 0, z, g);
  for (const z of [-D / 2, D / 2]) { B(W, .07, .07, fc, 0, Hh - .07, z, g); B(W, .06, .06, fc, 0, .05, z, g); } for (const x of [-W / 2, W / 2]) B(.07, .07, D, fc, x, Hh - .07, 0, g);
  for (const x of [-W / 2, W / 2]) B(.05, .05, D, '#c9ced6', x, .75, 0, g);                                                  // 안전봉
  const bar = G(g, 0, 1.4, -D / 2 + .1); cyl(.015, 2.2, '#c9ced6', 0, 0, 0, bar, 'x'); for (const sg of [1, -1]) { cyl(.22, .05, '#1d2230', sg * .8, 0, 0, bar, 'x', 20); cyl(.17, .04, '#e2484d', sg * .86, 0, 0, bar, 'x', 20); }
  B(.3, .45, 1.2, '#1d2230', 0, 0, .1, g); B(.32, .08, 1.2, '#2c3e8f', 0, .45, .1, g);                                     // 벤치
  return g;
}
/* 송전탑(높이 60m): 격자 철골 네 다리 · 팔 세 단 · 애자 · 피뢰선 꼭대기 */
export function pylonPrecise(o = {}) {
  const g = new THREE.Group(), Hh = o.h || 60, c = '#9aa3ad', b0 = 7, b1 = 1.6, segs = 12, pts = [];
  const half = y => b0 + (b1 - b0) * Math.min(1, y / (Hh * .85));
  for (let i = 0; i < segs; i++) { const y0 = i * Hh * .85 / segs, y1 = (i + 1) * Hh * .85 / segs, h0 = half(y0), h1 = half(y1);
    for (const [sx, sz] of [[1, 1], [1, -1], [-1, -1], [-1, 1]]) strut(g, new THREE.Vector3(sx * h0, y0, sz * h0), new THREE.Vector3(sx * h1, y1, sz * h1), .35, c);
    for (const f of [[[1, 1], [1, -1]], [[1, -1], [-1, -1]], [[-1, -1], [-1, 1]], [[-1, 1], [1, 1]]]) { const [a, b] = f; pts.push(new THREE.Vector3(a[0] * h0, y0, a[1] * h0), new THREE.Vector3(b[0] * h1, y1, b[1] * h1), new THREE.Vector3(b[0] * h0, y0, b[1] * h0), new THREE.Vector3(a[0] * h1, y1, a[1] * h1)); } }
  const top = Hh * .85; strut(g, new THREE.Vector3(-b1, top, 0), new THREE.Vector3(0, Hh, 0), .3, c); strut(g, new THREE.Vector3(b1, top, 0), new THREE.Vector3(0, Hh, 0), .3, c);
  const lat = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: '#7f8a96' })); g.add(lat);
  [[.55, 9], [.68, 8], [.8, 7]].forEach(([f, w]) => { const y = Hh * f; strut(g, new THREE.Vector3(-w, y, 0), new THREE.Vector3(w, y, 0), .5, c); strut(g, new THREE.Vector3(-w, y, 0), new THREE.Vector3(-half(y - 3), y - 3, 0), .3, c); strut(g, new THREE.Vector3(w, y, 0), new THREE.Vector3(half(y - 3), y - 3, 0), .3, c);
    for (const sg of [1, -1]) { const ins = G(g, sg * (w - .3), y, 0); for (let k = 0; k < 8; k++) put(new THREE.CylinderGeometry(.22, .22, .06, 10), '#6b8fb8', 0, -.25 - k * .3, 0, ins); C(.04, .04, 2.6, '#5a6170', 0, -2.6, 0, ins, 5); } });
  if (o.wires !== false) { const wl = []; [[.55, 9], [.68, 8], [.8, 7]].forEach(([f, w]) => { for (const sg of [1, -1]) for (const dz of [-1, 1]) { const y = Hh * f - 2.7; for (let k = 0; k < 12; k++) { const z0 = dz * k * 4, z1 = dz * (k + 1) * 4; wl.push(new THREE.Vector3(sg * (w - .3), y - Math.pow(k / 12, 2) * 4, z0), new THREE.Vector3(sg * (w - .3), y - Math.pow((k + 1) / 12, 2) * 4, z1)); } } });
    const wires = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(wl), new THREE.LineBasicMaterial({ color: '#1d2230' })); wires.userData.fx = true; g.add(wires); }
  return g;
}
/* 해상 선적 팔(높이 약 10m): 기둥(라이저) · 안쪽 팔 · 바깥 팔 · 균형추 · 회전 관절 · 연결구 · 배로 내려가는 끝 */
export function loadingArmPrecise(o = {}) {
  const g = new THREE.Group(), y = o.color || '#f2c04b', pc = '#f4f5f2'; B(1.8, .5, 1.8, '#5a6170', 0, 0, 0, g); cyl(.35, 6, pc, 0, 3.25, 0, g); cyl(.5, .4, '#5a6170', 0, 6.4, 0, g);
  const base = G(g, 0, 6.6, 0); const inA = G(base); inA.rotation.x = .6; cyl(.3, 7, y, 0, 3.5, 0, inA); const cw = G(inA, 0, -.6, 0); B(1.2, 1.2, 1.4, '#3a4150', 0, -1.2, 0, cw);   // 안쪽 팔 · 균형추
  const apex = G(inA, 0, 7, 0); S(.45, '#5a6170', 0, 0, 0, apex, 10, 8); const outA = G(apex); outA.rotation.x = 2.0; cyl(.26, 7, y, 0, 3.5, 0, outA);
  const sw = G(outA, 0, 7, 0); S(.35, '#5a6170', 0, 0, 0, sw, 10, 8); cyl(.24, .6, '#5a6170', 0, .4, 0, sw); B(.7, .35, .7, '#e2484d', 0, .7, 0, sw);   // 회전 관절 · 연결구
  for (const [a, b] of [[base, inA], [apex, outA]]) {} const st = put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(.5, .5, 0), new THREE.Vector3(.5, 4, 0), new THREE.Vector3(.5, 6.6, 0)]), 8, .08, 6), '#3a4150', 0, 0, 0, g);
  return addTick(g, t => { base.rotation.y = Math.sin(t * .2) * .3; inA.rotation.x = .6 + Math.sin(t * .3) * .1; outA.rotation.x = 2.0 - Math.sin(t * .3) * .15; });
}
/* 네 다리 순찰 로봇(길이 1.1m): 몸통 · 앞뒤 센서 · 다리 넷(엉덩이 · 무릎) · 걸음 */
export function quadrupedPrecise(o = {}) {
  const g = new THREE.Group(), c = o.color || '#f2c04b', bd = G(g, 0, .55, 0); B(.42, .2, 1.0, c, 0, -.1, 0, bd); B(.36, .08, .9, '#26303f', 0, .1, 0, bd);
  for (const z of [.52, -.52]) { B(.3, .14, .06, '#26303f', 0, -.06, z, bd); B(.2, .06, .02, glow('#5fe0f5'), 0, -.03, z + (z > 0 ? .035 : -.035), bd); }
  B(.12, .12, .16, '#26303f', 0, .16, .3, bd); const ld = cyl(.06, .06, '#5fe0f5', 0, .26, .3, bd);
  const legs = []; for (const [x, z, ph] of [[-.24, .38, 0], [.24, .38, PI], [-.24, -.38, PI], [.24, -.38, 0]]) { const hip = G(bd, x, -.12, z); B(.08, .3, .08, '#26303f', 0, -.3, 0, hip); const kn = G(hip, 0, -.3, 0); B(.06, .3, .06, c, 0, -.3, 0, kn); S(.04, '#1d2230', 0, -.3, 0, kn, 6, 4); legs.push({ hip, kn, ph }); }
  return addTick(g, t => { legs.forEach(l => { const s = Math.sin(t * 5 + l.ph); l.hip.rotation.x = .5 + s * .3; l.kn.rotation.x = -1.0 + Math.max(0, s) * .4; }); bd.position.y = .52 + Math.abs(Math.sin(t * 5)) * .015; ld.rotation.y = t * 6; });
}
/* 바나나보트(전체 9m): 수상오토바이(3.3m · 좌석 · 손잡이) · 줄 · 노란 바나나 튜브(손잡이 · 발판) · 탑승자 다섯 */
export function bananaBoatPrecise() {
  const root = new THREE.Group(), g = G(root), pw = G(g, 0, 0, 2.6);
  const hs = new THREE.Shape(); hs.moveTo(-.55, -1.6); hs.lineTo(.55, -1.6); hs.quadraticCurveTo(.6, .6, 0, 1.7); hs.quadraticCurveTo(-.6, .6, -.55, -1.6);
  const hg = new THREE.ExtrudeGeometry(hs, { depth: .55, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 2 }); hg.rotateX(-PI / 2); put(hg, '#e2484d', 0, -.25, 0, pw);
  B(.42, .2, 1.1, '#1d2230', 0, .36, -.4, pw); B(.7, .05, .08, '#1d2230', 0, .85, .5, pw); C(.04, .04, .4, '#1d2230', 0, .45, .5, pw, 6); B(.5, .1, .3, '#f4f5f2', 0, .3, .95, pw);
  const drv = person({ pose: 'sit', color: '#2b3550', seat: .35, arms: true }); drv.position.set(0, .2, -.5); drv.userData.arms.forEach(a => a.rotation.x = -1.1); pw.add(drv);
  const tube = G(g, 0, .15, -3.2); const tb = put(new THREE.CapsuleGeometry(.27, 4.2, 6, 12), '#ffd23f', 0, 0, 0, tube); tb.rotation.x = PI / 2; const nose = put(new THREE.ConeGeometry(.27, .8, 12), '#ffd23f', 0, .25, 2.6, tube); nose.rotation.x = -1.1;
  for (const sg of [1, -1]) put(new THREE.CapsuleGeometry(.12, 3.2, 4, 8), '#ffd23f', sg * .38, -.1, 0, tube).rotation.x = PI / 2;
  ['#2f9e9a', '#ff7fa8', '#2f6fb8', '#ef7a32'].forEach((c, i) => { const p = person({ pose: 'sit', color: c, swim: 1 + (i % 2), seat: .25, arms: true }); p.position.set(0, .2, 1.4 - i * .95); p.userData.arms.forEach(a => a.rotation.x = -.8); tube.add(p); C(.025, .025, .25, '#1d2230', 0, .25, 1.7 - i * .95, tube, 6); });
  const rope = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, .25, 1.0), new THREE.Vector3(0, .3, -.6)]), new THREE.LineBasicMaterial({ color: '#ffffff' })); g.add(rope);
  addTick(root, t => { pw.rotation.z = Math.sin(t * 2) * .05; tube.rotation.z = Math.sin(t * 2 + 1) * .08; tube.position.y = .15 + Math.sin(t * 2.4) * .05; });
  return root;   // 길이 약 9m, 수상오토바이가 +Z(앞)
}
/* 카약(4m): 양 끝이 뾰족한 선체 · 조종석 · 사람(실제 크기) · 2.2m 양날 노 */
export function kayakPrecise(o = {}) {
  const root = new THREE.Group(), g = G(root), L = 4, W = .7;
  const hw = s => W / 2 * Math.pow(Math.max(0, Math.sin(s * PI)), .7); g.add(loftHull({ L, Bm: W, T: .18, deck: s => .2 + .06 * Math.sin(s * PI), hw, top: o.color || '#ef7a32', bottom: o.color || '#ef7a32', deckC: o.color || '#ef7a32', rake: .25, N: 24 }));
  const ck = put(new THREE.TorusGeometry(.26, .04, 6, 20), '#1d2230', 0, .3, 0, g); ck.rotation.x = PI / 2; ck.scale.y = 1.6;
  const p = person({ pose: 'sit', color: '#2f6fb8', seat: .05, arms: true }); p.position.y = .02; g.add(p); p.userData.arms.forEach(a => { a.rotation.x = -1.0; });
  const pd = G(g, 0, .95, .38); cyl(.015, 2.2, '#2b3550', 0, 0, 0, pd, 'x'); for (const sg of [1, -1]) { const bl = B(.04, .4, .15, '#f2c04b', sg * 1.05, -.2, 0, pd); bl.rotation.x = sg * .6; }
  addTick(root, t => { pd.rotation.z = Math.sin(t * 2) * .45; pd.rotation.y = Math.sin(t * 2) * .2; g.position.y = Math.sin(t * 1.4) * .03; g.rotation.z = Math.sin(t * 2) * .04; });
  return root;
}

/* ═════════════════ 바꿔 끼울 목록 ═════════════════ */
const RB = '(다시 만듦 2026-12-12) ';
export const REMAKE = {
  'ship.patrolBoat': { make: patrolBoatPrecise, desc: RB + '고속 선형 · 높은 조타실 · 레이더 마스트 · 경광등 · 선수 기관총 · 선미 고속단정 · 해경 도색', variants: [{ label: '기본', o: {} }] },
  'ship.cargo': { make: coastalCargoPrecise, desc: RB + '선수루 · 화물창 덮개 둘 · 데릭 크레인 둘 · 선미 거주구와 굴뚝', variants: [{ label: '기본', o: {} }] },
  'ship.feed': { make: feedBargePrecise, desc: RB + '둥근 끝 바지 · 사료 저장고 6개(지붕 안) · 관제실 · 크레인 · 가두리로 가는 사료관', variants: [{ label: '사료관 포함', o: {} }, { label: '바지선만', o: { pipes: false } }], basis: '가정값: 30 × 10m. 해상 사료 바지선의 일반 구조(저장고 · 송풍기 · 관제실 · 사료관)를 따름. 아가비타 자료는 찾지 못함' },
  'equip.stereoCam': { make: stereoCamPrecise, desc: RB + '가로대 양 끝 하우징 둘(돔 창) · 가운데 조명 · 틀 · 케이블 · 보는 범위', variants: [{ label: '기본', o: {} }, { label: '보는 범위 끄기', o: { view: false } }], basis: '가정값: 두 렌즈 간격 0.5m(수중 스테레오 측정 카메라의 일반 구조)' },
  'equip.ptz': { make: ptzCamPrecise, desc: RB + '기둥 · 함 · 태양광판 · 팔 끝에서 좌우로 도는 돔 카메라 · 적외선 등', variants: [{ label: '기본', o: {} }], basis: '가정값: 기둥 3m · 돔 지름 0.24m' },
  'equip.controlBuoy': { make: controlBuoyPrecise, desc: RB + '원반형 노란 부체 · 세 면 태양광판 탑 · 등명기 · 풍향풍속계 · 안테나 · X자 표지 · 계류 사슬', variants: [{ label: '기본', o: {} }], basis: '가정값: 지름 2.4m · 탑 높이 2.9m(해양 관측 부이의 일반 구조)' },
  'equip.miniServer': { make: miniServerPrecise, desc: RB + '24U 짧은 랙 · 유리문 · 서버 · 스위치 · 표시등', variants: [{ label: '기본', o: {} }], basis: '가정값: 0.6 × 0.8 × 1.2m(19인치 24U 랙)' },
  'equip.collectorBot': { make: collectorBotPrecise, desc: RB + '바퀴 넷 이동 로봇 · 라이다 · 카메라 기둥 · 짐칸의 자료 상자', variants: [{ label: '기본', o: {} }], basis: '가정값: 0.8 × 1.0m' },
  'equip.koai': { make: koaiBotPrecise, desc: RB + '빨간 몸체 · 고리 · 검은 전지함 · 앞 흰 롤러 · 검은 말굽형 부력 띠(신형) / 양옆 부력체와 노란 수거망(구형)', variants: [{ label: '신형(말굽 띠)', o: {} }, { label: '구형(수거망)', o: { kind: '구형' } }], basis: '길이 3.84m(코아이 제원). 모양은 코아이 One Ocean Week 2026 발표자료 사진' },
  'person.teacher': { make: teacherPrecise, desc: RB + '팔 있는 사람 · 지시봉을 든 팔 · 작은 발표 화면', variants: [{ label: '화면 포함', o: {} }, { label: '사람만', o: { screen: false } }] },
  'nature.tuna': { make: tunaPrecise, desc: RB + '방추형 몸통 · 낫 모양 꼬리 · 낫 모양 등 · 뒷지느러미 · 노란 토막지느러미 · 꼬리 움직임', variants: [{ label: '1.4m', o: {} }, { label: '2m(큰 개체)', o: { len: 2 } }], basis: '길이 1.4m(양식 참다랑어 크기, 가정값). 모양은 참다랑어 일반 형태' },
  'ship.patrol': { make: patrolShipPrecise, desc: RB + '날카로운 함수 · 함포 · 높은 함교 · 레이더 마스트 · 굴뚝 · 고속단정 둘 · 격납고와 헬기갑판 · 해경 도색', variants: [{ label: '기본', o: {} }] },
  'ship.rescue': { make: rescueBoatPrecise, desc: RB + '주황 선체 · 흰 조타실 · 롤바(경광등 · 탐조등) · 방현재 · 견인 기둥 · 사다리', variants: [{ label: '기본', o: {} }] },
  'ship.guidance': { make: guidanceShipPrecise, desc: RB + '흰 선체 · 파란 띠 · 앞쪽 상부구조 · 마스트 · 고속단정 · 「무궁화」 글자', variants: [{ label: '기본', o: {} }] },
  'ship.barge': { make: supplyBargePrecise, desc: RB + '앞쪽 선교 · 넓은 평갑판 · 날개 세 장과 받침대 · 타워 마디 둘', variants: [{ label: '기본', o: {} }] },
  'ship.research': { make: o => surveyVessel({ L: 50, W: 10, band: '#a77bc9', ...o }), desc: RB + '정밀 해양조사선 부품을 50 × 10m · 보라 띠로 씀', variants: [{ label: '기본', o: {} }] },
  'ship.usv': { make: o => surveyUSV({ L: 8, W: 2.6, hull: '#f2c04b', ...o }), desc: RB + '정밀 무인 조사선 부품을 노란 선체로 씀', variants: [{ label: '기본', o: {} }] },
  'person.diver': { make: diverPrecise, desc: RB + '팔 있는 사람 · 공기통 · 부력조끼 · 마스크 · 오리발 · 발차기 · 물방울', variants: [{ label: '기본', o: {} }] },
  'office.weight': { make: weightRackPrecise, desc: RB + '파워랙 · 안전봉 · 바벨과 원판 · 벤치', variants: [{ label: '기본', o: {} }], basis: '가정값: 1.2 × 1.2 × 2.3m' },
  'fac.pylon': { make: pylonPrecise, desc: RB + '격자 철골 네 다리 · 팔 세 단 · 애자 · 전선', variants: [{ label: '전선 포함', o: {} }, { label: '탑만', o: { wires: false } }] },
  'equip.loadingArm': { make: loadingArmPrecise, desc: RB + '기둥 · 안쪽 팔 · 균형추 · 바깥 팔 · 회전 관절 · 연결구', variants: [{ label: '기본', o: {} }] },
  'equip.rov': { make: o => rovFalcon(o), desc: RB + '정밀 ROV 부품(소형 관측급)을 씀', variants: [{ label: '기본', o: {} }], basis: '길이 1.0m · 폭 0.6m · 높이 0.5m(Saab Seaeye Falcon)' },
  'equip.patrolRobot': { make: quadrupedPrecise, desc: RB + '몸통 · 앞뒤 센서 · 엉덩이와 무릎이 있는 다리 넷 · 걸음', variants: [{ label: '기본', o: {} }], basis: '가정값: 길이 1.1m · 높이 약 0.7m(산업용 네 다리 로봇 크기)' },
  'ship.banana': { make: bananaBoatPrecise, desc: RB + '수상오토바이(좌석 · 손잡이 · 운전자) · 줄 · 노란 바나나 튜브 · 탑승자 넷', variants: [{ label: '기본', o: {} }] },
  'ship.kayak': { make: kayakPrecise, desc: RB + '양 끝이 뾰족한 선체 · 조종석 · 실제 크기 사람 · 2.2m 양날 노', variants: [{ label: '기본', o: {} }] }
};
