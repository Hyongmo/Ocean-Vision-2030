/* 해양 3D 부품 모음 3차 — 시설(해상풍력 · 항만·해안 · 양식 · 해양바이오 · 건물)
   크기 규칙: 기본 규칙 그대로(실제 크기·실제 비율). 그림체(색·모양)는 미래상 그대로
   - 해상풍력 터빈·변전소처럼 원래 그림 비율이 실제와 크게 다른 것은 실제 치수로 다시 짬
   - 비율이 그럴듯한 건물·설비는 대표 치수 하나에 맞춰 통째로 키움(basis에 적음)
   - 기준점: 바닥 중앙(물 위 시설은 수면이 y = 0), 정면 +Z
   출처: 2030 해양수산 미래상 코드에서 옮김 */
import * as THREE from 'three';
import { H, person } from './ocean-parts.js';
import { container } from './ocean-parts-2.js';
const { put, B, C, S, G, seeded, addTick, tex } = H;
const PI = Math.PI;
const glow = c => new THREE.MeshBasicMaterial({ color: c });
/* 원래 그림(크기 cur)을 대표 치수(target)에 맞춰 통째로 키움 */
/* 건물: 폭·높이·깊이를 따로 실제 값으로 맞춤(문·창이 사람 키에 맞게) */
function U3(g, [w0, h0, d0], [w, h, d]) { const root = new THREE.Group(), s = { x: w / w0, y: h / h0, z: d / d0 }; g.scale.set(s.x, s.y, s.z); root.add(g); root.userData.s = s; root.userData.scale = s.y; return root; }
function U(g, cur, target) { const root = new THREE.Group(); g.scale.multiplyScalar(target / cur); root.add(g); root.userData.scale = target / cur; return root; }
const inv = (o, root) => { o.scale.multiplyScalar(1 / root.userData.scale); return o; };
function txtTx(txt, bg, fg = '#ffffff', w = 512, h = 160) {
  return tex((x, W, Hh) => { x.fillStyle = bg; x.fillRect(0, 0, W, Hh); x.fillStyle = fg; let fs = Hh * .62; x.font = 'bold ' + fs + 'px "Noto Sans KR",sans-serif'; const tw = x.measureText(txt).width; if (tw > W * .9) fs *= W * .9 / tw; x.font = 'bold ' + Math.floor(fs) + 'px "Noto Sans KR",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, W / 2, Hh / 2 + 2); }, w, h);
}
function sign(par, txt, bg, w, h, x, y, z, ry = 0) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: txtTx(txt, bg) })); m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m; }

/* ═════════════════ 해상풍력 ═════════════════ */
function turbine(o = {}) {                 // 해상풍력 터빈: 노란 이음부 · 흰 타워 · 나셀 · 날개 셋(실제 치수로 다시 짬)
  const g = new THREE.Group(), hub = o.hub || 150, R = (o.rotor || 240) / 2, tp = 15;
  C(4.5, 4.5, tp, '#f2c04b', 0, 0, 0, g, 16);                                // 이음부(수면 위)
  const segs = [0, 1, 2].map(i => { const h0 = tp + i * (hub - tp - 4) / 3, h = (hub - tp - 4) / 3; const rb = 4.2 - i * .9, rt = rb - .9; return C(rt, rb, h, '#ffffff', 0, h0, 0, g, 16); });
  const nac = G(g, 0, hub - 4, 0); B(9, 9, 22, '#f4f4f4', 0, 0, -3, nac);
  const rot = G(nac, 0, 4, 9); S(4.2, '#ffffff', 0, 0, 0, rot, 12, 10);
  for (let i = 0; i < 3; i++) { const bl = G(rot); bl.rotation.z = i * PI * 2 / 3; const b = new THREE.Mesh(new THREE.BoxGeometry(6, R - 3, 1.6), H.mat('#ffffff')); b.geometry.translate(0, (R - 3) / 2 + 3, 0); b.castShadow = true; bl.add(b); }
  rot.rotation.z = 1;
  if (o.build) {                            // 건설 주기 16초: 타워 3단 → 나셀·날개 → 완성 유지
    addTick(g, t => { const k = (t % 16) / 16; segs.forEach((s, i) => { s.visible = k > .08 + i * .12; }); nac.visible = k > .45; rot.rotation.z = k > .6 ? -t * .6 : 1; });
  } else addTick(g, (t, dt) => { rot.rotation.z -= dt * .6; });
  return g;
}
function monopile(o = {}) {                 // 하부 기초: 모노파일 · 세굴 방지석(수면 아래)
  const g = new THREE.Group(), d = o.depth || 30;
  C(5, 5, d, '#e8c45a', 0, -d, 0, g, 16); C(15, 17, 2.5, '#8d8f86', 0, -d, 0, g, 16); return g;
}
function substation(o = {}) {               // 해상변전소: 재킷 다리 · 상부 설비(48 × 33 × 17.5m)
  const g = new THREE.Group(), d = o.depth || 30, air = 20;
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) C(1.5, 1.5, d + air, '#e8c45a', dx * 20, -d, dz * 14, g, 8);
  for (const y of [-d * .5, 0, air * .6]) { B(42, 1.2, 1.2, '#e8c45a', 0, y, -14, g); B(42, 1.2, 1.2, '#e8c45a', 0, y, 14, g); B(1.2, 1.2, 30, '#e8c45a', -20, y, 0, g); B(1.2, 1.2, 30, '#e8c45a', 20, y, 0, g); }
  B(48, 17.5, 33, '#eef1f5', 0, air, 0, g); B(50, 2.5, 35, '#3b4f9a', 0, air + 17.5, 0, g); C(.8, .8, 12, '#c4ccd6', 18, air + 20, 12, g, 6);
  for (let i = 0; i < 4; i++) B(8, .6, .3, '#9ec5f0', -16 + i * 10, air + 9, 16.6, g);
  return g;
}
function seaCable(o = {}) {                 // 해저 케이블(표시용 굵기) · 흐르는 전기
  const g = new THREE.Group(), c = o.kind === '수출' ? '#ff9a3c' : '#ffd54a', L = o.L || 200;
  const cv = new THREE.CatmullRomCurve3([[-L / 2, 0], [-L / 4, 18], [0, 0], [L / 4, -18], [L / 2, 0]].map(([x, z]) => new THREE.Vector3(x, .8, z)));
  g.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 60, o.kind === '수출' ? 1.6 : 1.0, 6, false), glow(c)));
  const dots = []; for (let i = 0; i < 8; i++) dots.push(S(1.8, glow(o.kind === '수출' ? '#ffe0b8' : '#fff3a8'), 0, 0, 0, g, 8, 6));
  return addTick(g, t => dots.forEach((m, i) => cv.getPoint(((t * .12) + i / 8) % 1, m.position)));
}
function converter() {                      // 육상 변환소
  const g = new THREE.Group(); B(3, 2.2, 2.4, '#e9eef4', 0, 0, 0, g); for (let i = 0; i < 3; i++) C(.18, .18, 1.4, '#8a96a8', -1 + i, 2.2, 0, g, 6); return U(g, 3, 40);
}
function pylon() {                          // 송전탑
  const g = new THREE.Group(); for (const [a, b] of [[-.5, -.5], [.5, -.5], [-.5, .5], [.5, .5]]) B(.09, 4.2, .09, '#9aa3b0', a * .6, 0, b * .6, g).rotation.set(b * .06, 0, -a * .06);
  B(2.2, .12, .12, '#9aa3b0', 0, 3.6, 0, g); B(1.6, .12, .12, '#9aa3b0', 0, 2.8, 0, g); return U(g, 4.2, 60);
}
function windStock() {                      // 지원항만 기자재 적치(블레이드 · 타워 부재)
  const g = new THREE.Group(); B(160, 2, 110, '#c7ccd4', 0, -2, 0, g);
  for (let i = 0; i < 3; i++) B(6, 3, 117, '#ffffff', -50 + i * 9, 0, 0, g);
  for (let i = 0; i < 3; i++) put(new THREE.CylinderGeometry(4, 4.4, 30, 16), '#f4f4f4', 15 + i * 11, 4.4, 30, g).rotation.z = PI / 2;
  for (let i = 0; i < 2; i++) put(new THREE.CylinderGeometry(4.5, 4.5, 15, 16), '#f2c04b', 15 + i * 12, 4.5, -25, g).rotation.z = PI / 2;
  return g;
}

/* ═════════════════ 항만·해안 ═════════════════ */
function quay(o = {}) {                     // 안벽(부두 한 구간): 상판 · 하부 · 말뚝 · 방충재
  const g = new THREE.Group(), L = o.L || 100, W = 30;
  for (let x = -L / 2 + 5; x <= L / 2 - 5; x += 10) for (const z of [-W / 2 + 2, W / 2 - 2]) C(.8, .8, 12, '#7d8592', x, -10, z, g, 6);
  B(L + 1, 1.2, W + 1, '#8a8f98', 0, 1, 0, g); B(L, 1.4, W, '#c7ccd4', 0, 2.2, 0, g);
  for (let x = -L / 2 + 4; x <= L / 2 - 4; x += 6) B(2, 1.6, .7, '#2b3550', x, .8, W / 2 + .3, g);
  for (let x = -L / 2 + 8; x <= L / 2 - 8; x += 16) C(.4, .5, .9, '#2b3550', x, 3.6, W / 2 - 1.2, g, 8);
  return g;
}
function breakwater(o = {}) {               // 방파제(굽은 둑)
  const g = new THREE.Group(), L = o.L || 200;
  const cv = new THREE.CatmullRomCurve3([[-L / 2, 0], [-L / 6, 10], [L / 6, 6], [L / 2, -14]].map(([x, z]) => new THREE.Vector3(x, 0, z)));
  const m = put(new THREE.TubeGeometry(cv, 40, 7, 8, false), '#a9a3d6', 0, 1, 0, g); m.scale.y = 1.2; return g;
}
function lighthouse(o = {}) {               // 등대(흰 몸체 · 빨간 띠 · 깜빡이는 불)
  const g = new THREE.Group(); C(.5, .75, 4.2, '#ffffff', 0, 0, 0, g, 10); for (const y of [1, 2.6]) C(.58, .66, .5, '#e2484d', 0, y, 0, g, 10);
  C(.65, .65, .9, '#26375e', 0, 4.2, 0, g, 10); C(.05, .75, .6, '#e2484d', 0, 5.1, 0, g, 10); const lt = S(.3, glow('#fff6a0'), 0, 4.65, 0, g, 10, 8);
  addTick(g, t => { lt.visible = Math.sin(t * 2.5) > 0; }); return U(g, 5.7, o.h || 20);
}
function floatingPier() {                   // 부잔교(마리나): 본선 · 손가락 잔교 · 말뚝
  const g = new THREE.Group(); B(5.8, .16, .7, '#d9c7a3', 0, .12, 0, g); for (const x of [-2.3, -.5, 1.3]) B(.4, .14, 4.2, '#d9c7a3', x, .12, 0, g);
  for (const x of [-2.7, -1.3, .1, 1.5, 2.5]) C(.08, .08, .8, '#8a7a5a', x, .05, -.4, g, 6); return U(g, 4.2, 12);
}
function cruisePier() {                     // 크루즈 부두(선석 · 말뚝 · 계선주 · 연결 통로)
  const g = new THREE.Group(); B(6.4, .34, 1.1, '#c9ced6', 0, .3, 0, g); for (let i = 0; i < 5; i++) C(.16, .16, .7, '#5a6b8a', -2.8 + i * 1.4, -.3, .42, g, 6);
  for (const x of [-2.2, 0, 2.2]) C(.12, .14, .3, '#2b3550', x, .64, -.4, g, 6); B(2, .3, .9, '#c9ced6', 3.4, .45, .9, g).rotation.y = -.5; return U(g, 6.4, 120);
}
function yardBlock(o = {}) {                // 장치장 블록(표준 20피트 컨테이너 적치)
  const g = new THREE.Group(), rows = o.rows || 6, bays = o.bays || 8, r = seeded(7), PAL = ['#ef7a32', '#2f9e9a', '#3b4f9a', '#f2c04b', '#7fae3b', '#c94c6a', '#5aa7d9'];
  for (let i = 0; i < bays; i++) for (let j = 0; j < rows; j++) { const h = 1 + Math.floor(r() * 3); for (let k = 0; k < h; k++) { const c = container({ color: PAL[Math.floor(r() * 7)] }); c.position.set((j - (rows - 1) / 2) * 2.7, k * 2.591, (i - (bays - 1) / 2) * 6.5); g.add(c); } }
  return g;
}
const TANK = { 메탄올: ['#7fae3b', 2, 4.4], 암모니아: ['#8a6fc9', 1.4, 2.4] };
function fuelTank(o = {}) {                 // 연료 탱크: 메탄올(녹색 띠) · 암모니아(보라 띠) · LNG(둥근 지붕 · 파란 띠)
  const g = new THREE.Group(), k = o.kind || '메탄올';
  if (k === 'LNG') { C(1.7, 1.7, 3.2, '#f4f6f8', 0, 0, 0, g, 18); S(1.7, '#f4f6f8', 0, 3.2, 0, g, 18, 8).scale.y = .35; C(1.73, 1.73, .32, '#2f6fb8', 0, 2.2, 0, g, 18); sign(g, 'LNG', '#2f6fb8', 1.6, .75, 0, 1.3, 1.75); return U(g, 3.4, 40); }
  const [c, r, h] = TANK[k]; C(r, r, h, '#e4e8ed', 0, 0, 0, g, 16); C(r * 1.02, r * 1.02, .3, c, 0, h * .7, 0, g, 16); sign(g, k, c, r * 1.6, r * .55, 0, h * .4, r + .02); return U(g, r * 2, k === '메탄올' ? 30 : 20);
}
function offshoreRig() {                    // 해상 구조물(불법 시설물 의심 장면)
  const g = new THREE.Group(); for (const [x, z] of [[-.9, -.9], [.9, -.9], [-.9, .9], [.9, .9]]) C(.12, .12, 2.2, '#7a8699', x, -.6, z, g, 6);
  B(2.4, .25, 2.4, '#9aa3b0', 0, 1.5, 0, g); B(1, .8, 1, '#c4ccd6', -.4, 1.75, -.3, g); C(.06, .06, 1.4, '#7a8699', .6, 1.75, .6, g, 6); return U(g, 2.4, 15);
}
function fishMarket() {                     // 위판장 하역장: 부두 위 판독 게이트 · 컨베이어 · 상자
  const g = new THREE.Group(); for (let x = -6.5; x <= 6.5; x += 2.6) for (const z of [-3.4, 3.4]) C(.2, .2, 1.6, '#7d8592', x, -1.2, z, g, 6);
  B(14.2, .28, 7.2, '#8a8f98', 0, .15, 0, g); B(14, .32, 7, '#c7ccd4', 0, .43, 0, g); const D = .75;
  const arch = G(g, -1, D, .5); B(.3, 2.8, .3, '#2b3550', -1.5, 0, 0, arch); B(.3, 2.8, .3, '#2b3550', 1.5, 0, 0, arch); B(3.3, .4, .5, '#2b3550', 0, 2.8, 0, arch); B(2.9, .12, .1, glow('#5fe0f5'), 0, 2.65, .28, arch);
  B(8.6, .35, 1, '#4a5568', -1, D, .5, g); const scan = B(2.9, .05, .9, new THREE.MeshBasicMaterial({ color: '#5fe0f5', transparent: true, opacity: .35 }), -1, D + .4, .5, g);
  for (let i = 0; i < 6; i++) B(.7, .4, .7, '#5aa7d9', 4 + (i % 3) * .8, D, 2 + Math.floor(i / 3) * .8, g);
  const bx = []; for (let i = 0; i < 4; i++) bx.push(B(.66, .38, .66, i % 2 ? '#5aa7d9' : '#ffffff', 0, D + .35, .5, g));
  addTick(g, t => { scan.position.y = D + .4 + (Math.sin(t * 3) + 1) * .9; bx.forEach((b, i) => { b.position.x = -5.2 + ((t * .75 + i * 2.2) % 8.4); }); });
  return U(g, 14.2, 60);
}

/* ═════════════════ 양식 ═════════════════ */
function surfaceCage() {                    // 원형 가두리(수면): 노란 테 · 그물 · 기둥 · 빛 부이
  const g = new THREE.Group(); const ring = put(new THREE.TorusGeometry(4.4, .3, 8, 36), '#f2c04b', 0, .15, 0, g); ring.rotation.x = PI / 2;
  const net = new THREE.Mesh(new THREE.CircleGeometry(4.2, 36), new THREE.MeshLambertMaterial({ color: '#3f7fae', transparent: true, opacity: .6 })); net.rotation.x = -PI / 2; net.position.y = .08; g.add(net);
  for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; C(.12, .12, .8, '#d9a93a', Math.cos(a) * 4.4, -.3, Math.sin(a) * 4.4, g); }
  const lts = []; for (let i = 0; i < 4; i++) { const a = i / 4 * PI * 2 + .4; const bu = G(g, Math.cos(a) * 4.4, .3, Math.sin(a) * 4.4); C(.06, .06, 1, '#888', 0, 0, 0, bu); lts.push(S(.16, glow('#7fe3ff'), 0, 1.1, 0, bu)); }
  addTick(g, t => lts.forEach((l, i) => { l.visible = Math.sin(t * 2 + i) > -.3; }));
  return U(g, 8.8, 30);
}
function depthCage() {                      // 수심조절형 가두리(물속 그물 · 줄 · 닻 · 물고기)
  const g = new THREE.Group(), NH = 4.2;
  const ntx = tex((x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = '#e8f2f8'; x.lineWidth = 3; for (let k = -h; k < w + h; k += 32) { x.beginPath(); x.moveTo(k, 0); x.lineTo(k + h, h); x.stroke(); x.beginPath(); x.moveTo(k, h); x.lineTo(k + h, 0); x.stroke(); } }, 256, 256);
  ntx.wrapS = ntx.wrapT = THREE.RepeatWrapping; ntx.repeat.set(10, 2.2);
  const nm = new THREE.MeshBasicMaterial({ map: ntx, transparent: true, alphaTest: .2, side: THREE.DoubleSide, depthWrite: false });
  const cage = G(g, 0, -.35, 0); const wall = new THREE.Mesh(new THREE.CylinderGeometry(4.15, 4.15, NH, 36, 1, true), nm); wall.position.y = -NH / 2; cage.add(wall);
  const btx = ntx.clone(); btx.needsUpdate = true; btx.repeat.set(5, 5); const bot = new THREE.Mesh(new THREE.CircleGeometry(4.15, 36), new THREE.MeshBasicMaterial({ map: btx, transparent: true, alphaTest: .2, side: THREE.DoubleSide, depthWrite: false })); bot.rotation.x = -PI / 2; bot.position.y = -NH; cage.add(bot);
  const topR = put(new THREE.TorusGeometry(4.15, .08, 6, 36), '#f2c04b', 0, 0, 0, cage); topR.rotation.x = PI / 2; const botR = topR.clone(); botR.position.y = -NH; cage.add(botR);
  for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; C(.035, .035, .35, '#f4f4f4', Math.cos(a) * 4.2, -.35, Math.sin(a) * 4.2, g, 4); }
  for (let i = 0; i < 4; i++) { const a = i / 4 * PI * 2 + .8, p0 = new THREE.Vector3(Math.cos(a) * 4.4, 0, Math.sin(a) * 4.4), p1 = new THREE.Vector3(Math.cos(a) * 9, -7.9, Math.sin(a) * 9);
    const ln = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, p0.distanceTo(p1), 4), H.mat('#e0d2a0')); ln.position.copy(p0).lerp(p1, .5); ln.lookAt(p1); ln.rotateX(PI / 2); g.add(ln); B(.7, .4, .7, '#5a6170', p1.x, -8, p1.z, g); }
  const r = seeded(4), fsh = []; const fg = new THREE.SphereGeometry(.2, 7, 5);
  for (let i = 0; i < 34; i++) { const f = new THREE.Mesh(fg, H.mat(i % 3 ? '#b9c9d8' : '#f08a5a')); f.scale.set(1.9, .7, .55); cage.add(f); fsh.push({ f, r: 1.2 + r() * 2.2, y: -(.6 + r() * (NH - 1.1)), w: (.35 + r() * .25) * (i % 5 ? 1 : -1), ph: r() * 6.3 }); }
  addTick(g, t => fsh.forEach(q => { const a = t * q.w + q.ph; q.f.position.set(Math.cos(a) * q.r, q.y + Math.sin(t * .8 + q.ph) * .25, Math.sin(a) * q.r); q.f.rotation.y = -a - (q.w > 0 ? PI / 2 : -PI / 2); }));
  return U(g, 8.3, 30);
}
function feedDeck() {                       // 양식 관제 데크(상황판 · 작업자)
  const g = new THREE.Group(); for (const [x, z] of [[-1.4, -1], [1.4, -1], [-1.4, 1], [1.4, 1]]) C(.15, .15, 1.4, '#8a8f98', x, -.6, z, g, 6); B(3.4, .25, 2.6, '#c7ccd4', 0, .6, 0, g);
  H.screen(g, .9, .6, .8, 1.6, -.6); const root = U(g, 3.4, 10);
  const p = inv(person({ color: '#ef7a32', helmet: '#ffffff' }), root); p.position.set(-.3, .85, 0); g.add(p); return root;
}

/* ═════════════════ 해양바이오 ═════════════════ */
function photobioreactor() {                // 미세조류 배양 장치(광생물반응기): 투명 초록 관 · 기포
  const g = new THREE.Group(), am = new THREE.MeshLambertMaterial({ color: '#5fc25a', transparent: true, opacity: .72 }), bub = [];
  for (let row = 0; row < 3; row++) for (let col = 0; col < 5; col++) { const x = (col - 2) * 1.25, z = (row - 1) * 1.6; C(.38, .38, 3, am, x, 0, z, g, 12); C(.42, .42, .25, '#d0d6de', x, 0, z, g, 12); C(.42, .42, .18, '#d0d6de', x, 3, z, g, 12); for (let k = 0; k < 2; k++) bub.push({ m: S(.07, glow('#e9ffe0'), 0, 0, 0, g, 5, 4), x, z, o: Math.random() }); }
  for (let row = 0; row < 3; row++) B(6.2, .14, .14, '#9aa3b0', 0, 3.15, (row - 1) * 1.6, g); B(.3, .3, 4.2, '#9aa3b0', -3, 3.15, 0, g);
  addTick(g, t => bub.forEach(q => { const k = (t * .35 + q.o) % 1; q.m.position.set(q.x + Math.sin(k * 9) * .12, .3 + k * 2.6, q.z); }));
  return U(g, 3.18, 2.5);
}
function bioBank() {                        // 초저온 시료 탱크(바이오뱅크): 탱크 · 파란 띠 · 김
  const g = new THREE.Group(); C(.62, .62, 1.9, '#c9d3de', 0, 0, 0, g, 14); S(.62, '#dfe7ef', 0, 1.9, 0, g, 14, 8).scale.y = .45; C(.64, .64, .12, '#5fa8d8', 0, 1.3, 0, g, 14);
  const v = []; for (let i = 0; i < 4; i++) v.push(S(.22, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true }), 0, 0, 0, g, 6, 5));
  addTick(g, t => v.forEach((m, i) => { const k = (t * .3 + i / 4) % 1; m.position.set(0, 2.3 + k * 1.3, 0); m.scale.setScalar(.6 + k); m.material.opacity = .6 * (1 - k); }));
  return U(g, 2.18, 2);
}
function fermenter() {                      // 발효·추출 탱크(다리 · 원뿔 바닥 · 둥근 지붕)
  const g = new THREE.Group(); for (const [a, b] of [[-.5, -.5], [.5, -.5], [-.5, .5], [.5, .5]]) C(.06, .06, 1, '#9aa3b0', a, 0, b, g, 6);
  C(.85, .85, 2.2, '#dfe3e8', 0, 1, 0, g, 14); put(new THREE.ConeGeometry(.85, .6, 14), '#dfe3e8', 0, .7, 0, g).rotation.x = PI; S(.85, '#e9edf2', 0, 3.2, 0, g, 14, 8).scale.y = .35; C(.06, .06, .8, '#9aa3b0', .5, 3.1, 0, g, 6);
  return U(g, 3.9, 4);
}
function sampleRack() {                     // 시료 보관대(색 칸)
  const g = new THREE.Group(); B(.9, 2.2, 2.2, '#e9eef4', 0, 0, 0, g); for (let k = 0; k < 4; k++) for (let j = 0; j < 4; j++) B(.05, .3, .3, ['#a77bc9', '#2f9e9a', '#f2c04b', '#e2484d'][(k + j) % 4], .47, .3 + k * .48, -.75 + j * .5, g);
  const root = new THREE.Group(); g.rotation.y = -PI / 2; g.scale.setScalar(2 / 2.2); root.add(g); return root;
}
function productShelf() {                   // 시제품 진열대(병 · 상자)
  const g = new THREE.Group(); B(3.6, 1.8, .8, '#f6f1e6', 0, 0, 0, g); B(3.6, .06, .8, '#c9b48a', 0, .9, 0, g);
  [['#f2b8d0', .08, .4], ['#ffffff', .1, .32], ['#a77bc9', .09, .36], ['#7fd0c8', .1, .3], ['#ffd27a', .08, .4], ['#f2b8d0', .1, .3]].forEach(([c, r, h], i) => { const x = -1.4 + i * .56; C(r, r, h, c, x, .96, .15, g, 8); C(r * .7, r * .7, .08, '#3a4660', x, .96 + h, .15, g, 8); });
  ['#e2484d', '#2f9e9a', '#f2c04b', '#7fae3b'].forEach((c, i) => B(.55, .4, .3, c, -1.3 + i * .85, 1.82, .1, g)); return g;
}
function exhibitModel(o = {}) {             // 전시 모형: 분자(회전) · DNA(회전)
  const g = new THREE.Group();
  if (o.kind === 'DNA') { C(.6, .8, .4, '#d6dde6', 0, 0, 0, g); const hx = G(g, 0, .4, 0); for (let i = 0; i < 12; i++) { const a = i * .6, y = .3 + i * .3; S(.16, '#a77bc9', Math.cos(a) * .6, y, Math.sin(a) * .6, hx, 8, 6); S(.16, '#2f9e9a', -Math.cos(a) * .6, y, -Math.sin(a) * .6, hx, 8, 6); } addTick(g, (t, dt) => { hx.rotation.y += dt * .6; }); return U(g, 4.3, 3); }
  const atoms = [[0, 0, 0], [1, .4, .2], [1.9, -.2, -.3], [-1, .5, -.3], [-1.8, -.3, .4], [.2, -1, .6], [2.8, .3, .4], [-.3, 1.3, -.8]], bonds = [[0, 1], [1, 2], [0, 3], [3, 4], [0, 5], [2, 6], [3, 7]], col = ['#3fa6d0', '#ff8a6a', '#3fa6d0', '#ffd23f', '#3fa6d0', '#ff8a6a', '#7fe08a', '#3fa6d0'];
  C(.7, .9, .5, '#d6dde6', 0, 0, 0, g); C(.12, .12, 1.7, '#c9ced6', 0, .5, 0, g, 6); const mg = G(g, 0, 2.6, 0);
  atoms.forEach(([x, y, z], i) => S(.26, col[i], x * .55, y * .55, z * .55, mg, 10, 8));
  bonds.forEach(([a, b]) => { const A = new THREE.Vector3(...atoms[a]).multiplyScalar(.55), Bv = new THREE.Vector3(...atoms[b]).multiplyScalar(.55), mid = A.clone().add(Bv).multiplyScalar(.5); const c = put(new THREE.CylinderGeometry(.06, .06, A.distanceTo(Bv), 6), '#c9ced6', mid.x, mid.y, mid.z, mg); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), Bv.clone().sub(A).normalize()); });
  addTick(g, (t, dt) => { mg.rotation.y += dt * .7; mg.rotation.x = Math.sin(t * .4) * .3; }); return U(g, 3.4, 3);
}

/* ═════════════════ 건물 ═════════════════ */
function house(o = {}) {                     // 어촌 집(삼각 지붕)
  const g = new THREE.Group(); B(2.2, 1.5, 1.8, o.wall || '#fbf6ea', 0, 0, 0, g);
  const r = put(new THREE.CylinderGeometry(1.2, 1.2, 2.5, 3), o.roof || '#e2484d', 0, 2.1, 0, g); r.rotation.set(-PI / 2, 0, PI / 2); r.scale.set(1, 1, .75);
  B(.5, .8, .05, '#8a5a3a', .4, 0, .92, g); B(.5, .45, .05, '#7fc4e8', -.5, .6, .92, g); return U3(g, [2.5, 2.7, 1.9], [9, 6, 7]);
}
function openRoom(o = {}) {                 // 벽 한쪽이 트인 실내(단면): 크기를 미터로 줌
  const g = new THREE.Group(), w = o.w || 11, d = o.d || 6.4, h = o.h || 3.2, wall = o.wall || '#f2f0ea';
  B(w, .2, d, o.floor || '#e3e7ee', 0, 0, 0, g); B(w, h, .3, wall, 0, 0, -d / 2, g); B(.3, h, d, wall, -w / 2, 0, 0, g); B(.3, h, d, wall, w / 2, 0, 0, g);
  if (o.trim) B(w + .4, .35, .4, o.trim, 0, h, -d / 2, g); return g;
}
function hotel() {                           // 해양관광 호텔(창 띠 · 옥상 수영장)
  const g = new THREE.Group(); B(6, 4, 4, '#ffffff', 0, 0, 0, g); for (let i = 0; i < 3; i++) B(6.06, .5, 4.06, '#7fc4e8', 0, .8 + i * 1.1, 0, g); B(6.6, .3, 4.6, '#2f6fb8', 0, 4, 0, g);
  B(3.4, .6, 2.4, new THREE.MeshLambertMaterial({ color: '#6fd0f0', transparent: true, opacity: .85 }), -1.4, 4.3, .2, g); return U3(g, [6.6, 4.9, 4.6], [40, 30, 28]);
}
function aquarium() {                        // 아쿠아리움 돔(유리 돔 · 빛 띠 · 도는 돌고래)
  const g = new THREE.Group(); C(3.4, 3.6, 3.4, '#4a7fc8', 0, 0, 0, g, 16); for (let i = 0; i < 3; i++) C(3.44, 3.44, .12, glow('#bfe6ff'), 0, .8 + i, 0, g, 16);
  put(new THREE.SphereGeometry(3, 16, 10, 0, PI * 2, 0, PI / 2), new THREE.MeshLambertMaterial({ color: '#a8dcf5', transparent: true, opacity: .55 }), 0, 3.4, 0, g, false);
  const dl = G(g, 0, 4.4, 0); S(.5, '#6f8fd0', 1.2, 0, 0, dl, 8, 6).scale.set(2, .7, .7); put(new THREE.ConeGeometry(.25, .5, 4), '#5f7fc0', 1.2, .45, 0, dl);
  addTick(g, (t, dt) => { dl.rotation.y += dt * .8; dl.position.y = 4.4 + Math.sin(t * 2) * .3; }); return U3(g, [7.2, 6.4, 7.2], [40, 24, 40]);
}
function lifeguardTower() {                  // 이안류 감시탑(빨간 단 · 경고판 · 안전요원)
  const g = new THREE.Group(); for (const [x, z] of [[-.6, -.6], [.6, -.6], [-.6, .6], [.6, .6]]) B(.14, 2.4, .14, '#8a5a3a', x, 0, z, g);
  B(1.6, .2, 1.6, '#e2484d', 0, 2.4, 0, g); B(1.4, 1, .1, '#ffffff', 0, 2.6, -.7, g);
  const ws = G(g, 1.4, 0, .4); C(.05, .05, 1.8, '#888', 0, 0, 0, ws); const p = new THREE.Mesh(new THREE.PlaneGeometry(.9, .8), new THREE.MeshBasicMaterial({ map: tex((x, w, h) => { x.fillStyle = '#ffd23f'; x.beginPath(); x.moveTo(w / 2, 10); x.lineTo(w - 14, h - 10); x.lineTo(14, h - 10); x.closePath(); x.fill(); x.strokeStyle = '#1d2a44'; x.lineWidth = 8; x.stroke(); x.strokeStyle = '#2f5fb3'; x.lineWidth = 7; x.beginPath(); x.moveTo(w / 2 - 30, h - 40); x.quadraticCurveTo(w / 2, h - 80, w / 2 + 30, h - 40); x.stroke(); }, 160, 140) })); p.position.y = 2.2; ws.add(p);
  const root = U(g, 3.6, 4.5); const lg = inv(person({ color: '#e2484d', swim: 1 }), root); lg.position.y = 2.6; g.add(lg); return root;
}
function parasol(o = {}) {                   // 파라솔과 선베드
  const g = new THREE.Group(), c = o.color || '#e2484d'; C(.05, .05, 1.6, '#888', 0, 0, 0, g); put(new THREE.ConeGeometry(1, .5, 8), c, 0, 1.75, 0, g); B(1.2, .06, .6, '#f2c04b', .9, 0, .4, g).rotation.y = .4;
  return U(g, 2, 2.6);
}
function cruiseTerminal() {                  // 크루즈 터미널(빨간 지붕 · 유리면)
  const g = new THREE.Group(); B(3.6, 1.8, 2.3, '#f4f6f8', 0, 0, 0, g); B(3.9, .28, 2.6, '#d23b3b', 0, 1.8, 0, g); B(3.2, .9, .05, '#9fd0f0', 0, .6, 1.16, g); B(1, 1.1, .05, '#26375e', .9, 0, 1.17, g);
  return U3(g, [3.9, 2.08, 2.6], [100, 20, 60]);
}
function marinaCenter() {                    // 마리나 비즈센터(파란 지붕 · 유리창)
  const g = new THREE.Group(); B(3.2, 1.6, 2.2, '#ffffff', 0, 0, 0, g); B(3.3, .14, 2.3, '#2f6fb8', 0, 1.6, 0, g); B(1.3, 1.1, .06, '#7fc4e8', -.6, .15, 1.12, g); B(.9, .12, .06, '#2f6fb8', .8, 1.25, 1.12, g);
  return U3(g, [3.3, 1.74, 2.3], [25, 8, 17]);
}
function ferryShelter() {                    // 섬 여객 대합실(지붕 · 기둥 · 의자 · 배 표지판)
  const g = new THREE.Group(); B(5, .2, 2.6, '#d9d2c2', 0, 0, 0, g); for (const [x, z] of [[-2.2, -1], [2.2, -1], [-2.2, 1], [2.2, 1]]) B(.18, 2.2, .18, '#5a6b8a', x, .2, z, g);
  B(5.6, .25, 3.2, '#4a6fb0', 0, 2.4, 0, g); B(3.6, .3, .5, '#8a6a4a', 0, .6, -.6, g);
  const sg = G(g, 3.4, 0, 1.4); C(.07, .07, 2.4, '#888', 0, 0, 0, sg); const p = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .8), new THREE.MeshBasicMaterial({ map: tex((x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.fillStyle = '#2f5fb3'; x.fillRect(60, 50, 136, 40); x.fillRect(80, 30, 90, 30); x.fillStyle = '#ffffff'; x.fillRect(90, 38, 20, 14); x.fillRect(130, 38, 20, 14); x.fillStyle = '#2f5fb3'; for (let i = 0; i < 5; i++) { x.beginPath(); x.arc(40 + i * 44, 120, 16, PI, 0); x.fill(); } }, 256, 160) })); p.position.y = 2.6; sg.add(p);
  return U3(g, [5.6, 2.65, 3.2], [15, 4, 8.5]);
}
function debrisStation() {                   // 해양쓰레기 수거 거점(건물 · 적재함 · 충전기)
  const g = new THREE.Group(); B(3.2, 1.8, 1.4, '#eef4fa', -2.4, 0, 0, g); B(3.4, .25, 1.6, '#2f9e9a', -2.4, 1.8, 0, g);
  const bin = G(g, 1.4, 0, 0); B(2.2, .12, 1.4, '#5a6170', 0, 0, 0, bin); for (const [w, d, x, z] of [[2.2, .1, 0, -.65], [2.2, .1, 0, .65], [.1, 1.4, -1.05, 0], [.1, 1.4, 1.05, 0]]) B(w, 1, d, '#4a7fc8', x, .1, z, bin);
  B(1.9, .3, 1.2, '#9fb0c0', 0, .12, 0, bin); const chg = G(g, -.2, 0, -.5); B(.4, 1.4, .3, '#7fae3b', 0, 0, 0, chg); S(.1, glow('#b8ff7a'), 0, 1.5, 0, chg, 6, 4);
  return U(g, 6.4, 20);
}
function warehouse() {                       // 배후 창고(지붕 없이 안이 보이게)
  const g = new THREE.Group(); B(4.6, .1, 2.8, '#cfd6de', 0, 0, 0, g);
  for (const x of [-1.52, 1.52]) { B(1.55, 2.2, .2, '#dfe4ea', x, 0, -1.4, g); B(1.55, .14, .24, '#2f6fb8', x, 2.2, -1.4, g); } B(1.5, .4, .2, '#dfe4ea', 0, 1.8, -1.4, g); B(1.5, .14, .24, '#2f6fb8', 0, 2.2, -1.4, g);
  for (const x of [-2.3, 2.3]) { B(.2, 2.2, 2.8, '#dfe4ea', x, 0, 0, g); B(.24, .14, 2.84, '#2f6fb8', x, 2.2, 0, g); } B(4.6, .5, .15, '#dfe4ea', 0, 0, 1.4, g);
  for (const x of [-1.4, 1.4]) B(1.2, .06, 1.6, '#8a8f99', x, .1, .5, g); return U(g, 4.6, 25);
}
const AGENCY = { 해수부: '#3f7fd6', 해경: '#e2484d', 해군: '#26375e' };
function agencyBuilding(o = {}) {            // 기관 건물(지붕 색 · 창 · 이름판)
  const g = new THREE.Group(), n = o.name || '해수부', c = AGENCY[n] || o.color || '#3f7fd6'; B(2.6, 1.9, 2, '#f2f0ea', 0, 0, 0, g); B(2.8, .3, 2.2, c, 0, 1.9, 0, g);
  for (const s of [-.7, 0, .7]) B(.4, .5, .05, '#9ec5f0', s, .9, 1.01, g); sign(g, n, c, 1.6, .45, 0, .45, 1.04); return U3(g, [2.8, 2.2, 2.2], [30, 15, 24]);
}
function companyBuilding(o = {}) {           // 기업 건물(지붕 색 · 이름판 · 창)
  const g = new THREE.Group(), c = o.color || '#ef7a32'; B(3, 2.4, 2.4, '#f4f6f8', 0, 0, 0, g); B(3.2, .3, 2.6, c, 0, 2.4, 0, g);
  for (let i = 0; i < 3; i++) B(.6, .5, .05, '#9fd0f0', -.9 + i * .9, 1.2, 1.21, g); B(.7, 1, .05, '#26375e', 0, 0, 1.21, g); sign(g, o.name || '기업', c, 2.6, .62, 0, 3.15, 1.32);
  return U3(g, [3.2, 2.7, 2.6], [25, 12, 20]);
}
function dataCenter() {                      // 데이터센터 외관(빛 띠 · 옥상 냉각 설비)
  const g = new THREE.Group(); B(6, 3, 4, '#eef1f5', 0, 0, 0, g); for (let i = 0; i < 3; i++) B(5.4, .2, .05, glow('#53d6ff'), 0, .7 + i * .8, 2.03, g);
  for (let i = 0; i < 3; i++) B(1.1, .6, 1.1, '#c4ccd6', -1.8 + i * 1.8, 3, -.6, g); return U3(g, [6, 3.6, 4], [60, 18, 40]);
}
function satDish() {                         // 위성 안테나(원격운항센터)
  const g = new THREE.Group(); C(.07, .07, 1.6, '#c4ccd4', 0, 0, 0, g); const d = new THREE.Mesh(new THREE.SphereGeometry(.55, 12, 8, 0, PI * 2, 0, PI / 2.6), H.mat('#ffffff')); d.material = new THREE.MeshLambertMaterial({ color: '#ffffff', side: THREE.DoubleSide }); d.rotation.x = -1.1; d.position.set(0, 1.7, .1); g.add(d);
  return U(g, 2.1, 4);
}

/* ═════════════════ 목록 ═════════════════ */
const A = s => '가정값: ' + s;
const P = (id, name, from, desc, make, variants, basis) => ({ id, group: '시설', name, from, desc, make, basis, variants: variants || [{ label: '기본', o: {} }] });
const NREL = 'NREL 15MW 기준 터빈: 로터 지름 240m, 허브 높이 150m';
export const GROUPS3 = ['시설'];
export const PARTS3 = [
  P('fac.turbine', '해상풍력 터빈', '미래상(해상풍력)', '노란 이음부, 흰 타워, 날개 셋이 돎. 건설 단계를 되풀이하는 모양도 있음', turbine, [{ label: '완성', o: {} }, { label: '건설 중(단계 반복)', o: { build: true } }], NREL + '. 이음부 15m·나셀 크기는 가정값'),
  P('fac.monopile', '하부 기초(모노파일)', '미래상(해상풍력 상세)', '수면 아래 노란 기둥과 세굴 방지석', monopile, [{ label: '수심 30m', o: {} }, { label: '수심 50m', o: { depth: 50 } }], A('기둥 지름 10m, 방지석 지름 약 32m')),
  P('fac.substation', '해상변전소', '미래상(해상풍력 상세)', '재킷 다리 위 상부 설비', substation, [{ label: '수심 30m', o: {} }, { label: '수심 50m', o: { depth: 50 } }], 'Jasmund 해상변전소 상부 설비 48 × 33 × 17.5m. 수면 위 높이 20m는 가정값'),
  P('fac.cable', '해저 케이블', '미래상(해상풍력 상세)', '굽은 케이블 위로 전기가 흐름. 굵기는 표시용', seaCable, [{ label: '단지 안(노랑)', o: {} }, { label: '육지로 수출(주황)', o: { kind: '수출' } }], A('구간 길이 200m, 굵기는 보이도록 키움')),
  P('fac.converter', '육상 변환소', '미래상(해상풍력 상세)', '건물 위 애자 셋', converter, null, A('폭 40m')),
  P('fac.pylon', '송전탑', '미래상(해상풍력 상세)', '네 다리와 팔 둘', pylon, null, A('높이 60m')),
  P('fac.windStock', '풍력 기자재 적치장', '미래상(해상풍력 지원항만)', '블레이드 셋, 타워 부재, 이음부', windStock, null, '블레이드 길이 117m(로터 240m 기준), 부재 크기는 가정값'),
  P('fac.quay', '안벽(부두 한 구간)', '미래상(위판장·항만)', '상판, 말뚝, 방충재, 계선주. 길이를 정해 이어 붙임', quay, [{ label: '100m', o: {} }, { label: '300m', o: { L: 300 } }], A('폭 30m, 수면 위 3.6m')),
  P('fac.breakwater', '방파제', '미래상(기후·해양 예측)', '굽은 둑', breakwater, null, A('길이 200m, 폭 약 14m')),
  P('fac.lighthouse', '등대', '미래상(AI 해양감시)', '빨간 띠, 깜빡이는 불', lighthouse, [{ label: '20m', o: {} }, { label: '30m', o: { h: 30 } }], A('높이 20m')),
  P('fac.floatPier', '부잔교', '미래상(마리나)', '본선과 손가락 잔교 셋', floatingPier, null, A('손가락 잔교 길이 12m')),
  P('fac.cruisePier', '크루즈 부두', '미래상(크루즈 관광)', '선석, 계선주, 연결 통로', cruisePier, null, A('길이 120m')),
  P('fac.yard', '장치장 블록', '미래상(자율하역)', '표준 20피트 컨테이너를 1~3단으로 쌓음', yardBlock, [{ label: '6열 × 8칸', o: {} }, { label: '10열 × 12칸', o: { rows: 10, bays: 12 } }], 'ISO 20피트 컨테이너 실제 치수'),
  P('fac.tank', '연료 탱크', '미래상(녹색해운항로)', '메탄올·암모니아·LNG', fuelTank, [{ label: '메탄올', o: {} }, { label: '암모니아', o: { kind: '암모니아' } }, { label: 'LNG', o: { kind: 'LNG' } }], A('지름 메탄올 30m · 암모니아 20m · LNG 40m')),
  P('fac.rig', '해상 구조물', '미래상(AI 해양감시)', '네 다리 위 작은 상판', offshoreRig, null, A('폭 15m')),
  P('fac.fishMarket', '위판장 하역장', '미래상(어획량 자원관리)', 'AI 판독 게이트, 컨베이어, 상자', fishMarket, null, A('길이 60m')),
  P('fac.surfaceCage', '원형 가두리', '미래상(스마트양식)', '노란 테, 그물, 깜빡이는 부이', surfaceCage, null, A('지름 30m')),
  P('fac.depthCage', '수심조절형 가두리(물속)', '미래상(양식장 물속)', '원통 그물, 줄, 닻, 도는 물고기', depthCage, null, A('지름 30m, 그물 깊이 약 15m')),
  P('fac.feedDeck', '양식 관제 데크', '미래상(스마트양식)', '상황판과 작업자', feedDeck, null, A('폭 10m')),
  P('fac.pbr', '광생물반응기', '미래상(해양바이오)', '투명 초록 관 열다섯, 올라가는 기포', photobioreactor, null, A('높이 2.5m')),
  P('fac.bioBank', '초저온 시료 탱크', '미래상(해양바이오)', '파란 띠, 피어오르는 김', bioBank, null, A('높이 2m')),
  P('fac.fermenter', '발효·추출 탱크', '미래상(해양바이오)', '다리 넷, 원뿔 바닥, 둥근 지붕', fermenter, null, A('높이 4m')),
  P('fac.sampleRack', '시료 보관대', '미래상(해양바이오)', '색 칸 열여섯', sampleRack, null, A('높이 2m')),
  P('fac.shelf', '시제품 진열대', '미래상(해양바이오)', '병과 상자', productShelf, null, '원래 그림 치수(높이 1.8m)'),
  P('fac.model', '전시 모형', '미래상(해양바이오)', '분자 모형과 DNA 모형이 돎', exhibitModel, [{ label: '분자', o: {} }, { label: 'DNA', o: { kind: 'DNA' } }], A('높이 3m')),
  P('fac.house', '어촌 집', '미래상(어촌과 섬)', '지붕 색 다섯 가지', house, ['#e2484d', '#ef7a32', '#3b6fb8', '#7fae3b', '#f2c04b'].map((c, i) => ({ label: ['빨강', '주황', '파랑', '연두', '노랑'][i], o: { roof: c } })), A('9 × 7m, 높이 6m(단층 지붕집)')),
  P('fac.room', '단면 실내', '미래상(연구동·관제실)', '벽 한쪽이 트인 방. 크기를 미터로 줌', openRoom, [{ label: '기본', o: {} }, { label: '연구동(보라 띠)', o: { wall: '#f3f0fa', floor: '#e8e4f2', trim: '#a77bc9' } }], '정해 준 크기 그대로(기본 11 × 6.4 × 3.2m)'),
  P('fac.hotel', '해양관광 호텔', '미래상(해양관광)', '창 띠와 옥상 수영장', hotel, null, A('40 × 28m, 높이 30m(약 9층)')),
  P('fac.aquarium', '아쿠아리움', '미래상(해양관광)', '유리 돔 안에서 돌고래가 돎', aquarium, null, A('지름 40m, 높이 24m')),
  P('fac.lifeguard', '이안류 감시탑', '미래상(해양관광)', '빨간 단, 경고판, 안전요원', lifeguardTower, null, A('높이 4.5m')),
  P('fac.parasol', '파라솔', '미래상(해양관광)', '파라솔과 선베드', parasol, ['#e2484d', '#ef7a32', '#2f9e9a', '#f2c04b', '#7fae3b'].map((c, i) => ({ label: ['빨강', '주황', '청록', '노랑', '연두'][i], o: { color: c } })), A('높이 2.6m')),
  P('fac.cruiseTerminal', '크루즈 터미널', '미래상(크루즈 관광)', '빨간 지붕과 유리면', cruiseTerminal, null, A('100 × 60m, 높이 20m')),
  P('fac.marina', '마리나 센터', '미래상(마리나)', '정비·판매 건물', marinaCenter, null, A('25 × 17m, 높이 8m(2층)')),
  P('fac.shelter', '섬 여객 대합실', '미래상(섬 생활교통)', '지붕, 의자, 배 표지판', ferryShelter, null, A('15 × 8.5m, 지붕 높이 약 3.8m')),
  P('fac.debrisStation', '쓰레기 수거 거점', '미래상(해양쓰레기 수거)', '건물, 적재함, 충전기', debrisStation, null, A('폭 20m')),
  P('fac.warehouse', '배후 창고', '미래상(해양쓰레기 수거)', '지붕 없이 안이 보임', warehouse, null, A('폭 25m')),
  P('fac.agency', '기관 건물', '미래상(AI 해양감시)', '지붕 색과 이름판', agencyBuilding, Object.keys(AGENCY).map(n => ({ label: n, o: { name: n } })), A('30 × 24m, 높이 15m(4층)')),
  P('fac.company', '기업 건물', '미래상(AX 실증 배후 단지)', '지붕 색과 이름판', companyBuilding, [{ label: '양식 기업', o: { name: '양식 기업', color: '#ef7a32' } }, { label: '항만운영사', o: { name: '항만운영사', color: '#2f6fb8' } }, { label: '해운사', o: { name: '해운사', color: '#e2484d' } }], A('25 × 20m, 높이 12m(3층), 이름판 별도')),
  P('fac.datacenter', '데이터센터', '미래상(AI·데이터 실증 기반)', '빛 띠와 옥상 냉각 설비', dataCenter, null, A('60 × 40m, 높이 18m')),
  P('fac.satDish', '위성 안테나', '미래상(원격운항센터)', '기둥 위 접시', satDish, null, A('높이 4m'))
];
