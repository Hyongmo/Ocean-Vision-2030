/* 해양 3D 부품 모음 9차 — 「보통」 부품 재검토(2026-12-12)에서 손볼 것으로 나온 26개를 새로 만든 것
   견본실은 같은 부품 코드의 make를 이 파일의 것으로 바꿔 끼움(REMAKE2). 부품 코드 · 보기 버튼 · 바꿀 수 있는 값 이름은 예전 것을 그대로 받음
   근거 자료
   - 안벽 크레인: Liebherr 메가맥스 안벽 크레인(미국 Maher 터미널 납품분) 레일 간격 30.48m · 뒤쪽 팔 22.9m · 바다 쪽 팔 69.5m · 레일 위 양정 53.34m
   - 장치장 크레인: 자동화 장치장 크레인(APM 마스플락테 II, Kuenz) 레일 간격 27.8m · 양정 18.1m · 9열 · 5단 위 1단. 부산신항 BNCT 자동화 장치장 크레인 10열 · 5단 위 1단(ABB 납품 목록)
   - 해상풍력 설치선: 한화오션이 2025년 카델라에 인도한 설치선 길이 148m · 폭 56m · 최대 2,600톤 인양 · 15MW 터빈 5기 적재 · 수심 65m까지 설치
   - 서버 랙: 42U 표준 랙 높이 약 2.0m · 폭 0.6m · 깊이 1.2m
   - 비행기: 중형 여객기(A320 급) 길이 37.6m · 날개 폭 35.8m
   - 나머지: 일반 구조. 치수는 가정값 */
import * as THREE from 'three';
import { H, person, COLORS } from './ocean-parts.js';
import { hullSet, hullText, strut, cyl, glow, bobber } from './ocean-parts-8.js';
const { put, B, C, S, G, seeded, addTick, tex, mat } = H;
const PI = Math.PI, V3 = (x, y, z) => new THREE.Vector3(x, y, z);

/* ───────── 도우미 ───────── */
/* 여러 모양을 한 덩어리로(그리는 횟수를 줄임) */
function merge(geos) {
  const P = [], N = []; let n = 0;
  for (const g0 of geos) { const g = g0.index ? g0.toNonIndexed() : g0; if (!g.attributes.normal) g.computeVertexNormals(); P.push(g.attributes.position.array); N.push(g.attributes.normal.array); n += g.attributes.position.count; }
  const pa = new Float32Array(n * 3), na = new Float32Array(n * 3); let o = 0;
  for (let i = 0; i < P.length; i++) { pa.set(P[i], o); na.set(N[i], o); o += P[i].length; }
  const r = new THREE.BufferGeometry(); r.setAttribute('position', new THREE.BufferAttribute(pa, 3)); r.setAttribute('normal', new THREE.BufferAttribute(na, 3)); return r;
}
/* 두 점을 잇는 막대 모양 */
function strutG(a, b, th) {
  const d = new THREE.Vector3().subVectors(b, a), g = new THREE.BoxGeometry(th, d.length(), th);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), d.clone().normalize())); const m = a.clone().add(b).multiplyScalar(.5); g.translate(m.x, m.y, m.z); return g;
}
/* 격자 철골 기둥(네 모서리 기둥 + 가로대 + 사선대), 아래(y=0)에서 위(len)로. taper: 위쪽 크기 비율 */
function latticeGeo(w, d, len, bay, t, tb = t * .6, taper = 1) {
  const gs = [], cs = y => 1 + (taper - 1) * y / len;
  const corner = (i, y) => { const s = cs(y), sx = (i === 0 || i === 3) ? -1 : 1, sz = i < 2 ? -1 : 1; return V3(sx * w / 2 * s, y, sz * d / 2 * s); };
  for (let i = 0; i < 4; i++) gs.push(strutG(corner(i, 0), corner(i, len), t));
  const nb = Math.max(1, Math.round(len / bay)), h = len / nb;
  for (let k = 0; k <= nb; k++) for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, y = k * h; gs.push(strutG(corner(i, y), corner(j, y), tb)); if (k < nb) gs.push(strutG(corner(i, y), corner(j, y + h), tb)); }
  return merge(gs);
}
/* 굵기가 줄어드는 관(문어 다리 등) */
function taperTube(curve, r0, r1, seg = 16, rs = 6) {
  const g = new THREE.TubeGeometry(curve, seg, 1, rs, false), p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) { const c = curve.getPointAt(i / seg), r = r0 + (r1 - r0) * i / seg; for (let j = 0; j <= rs; j++) { const k = i * (rs + 1) + j; v.fromBufferAttribute(p, k).sub(c).multiplyScalar(r).add(c); p.setXYZ(k, v.x, v.y, v.z); } }
  g.computeVertexNormals(); return g;
}
/* 바퀴(축이 X 방향) */
function wheel(par, r, w, x, y, z) { const g = G(par, x, y, z); put(new THREE.CylinderGeometry(r, r, w, 14), '#26282d', 0, 0, 0, g).rotation.z = PI / 2; put(new THREE.CylinderGeometry(r * .55, r * .55, w + .02, 10), '#c9ced6', 0, 0, 0, g).rotation.z = PI / 2; return g; }
/* 글자 판 */
function sign(par, txt, w, h, x, y, z, ry = 0, bg = '#ffffff', fg = '#1d2a44') {
  const t = tex((c, W, Hh) => { c.fillStyle = bg; c.fillRect(0, 0, W, Hh); c.fillStyle = fg; c.font = `900 ${Hh * .6}px "Noto Sans KR",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, W / 2, Hh / 2 + 2); }, Math.round(128 * w / h), 128);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t })); m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m;
}
/* 번개 표시(전기 배) */
let _bolt; const boltTx = () => _bolt || (_bolt = tex((c, W, Hh) => { c.clearRect(0, 0, W, Hh); c.fillStyle = '#7fe08a'; c.beginPath(); c.arc(W / 2, Hh / 2, W / 2 - 4, 0, PI * 2); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(W * .56, Hh * .12); c.lineTo(W * .3, Hh * .55); c.lineTo(W * .48, Hh * .55); c.lineTo(W * .42, Hh * .88); c.lineTo(W * .7, Hh * .42); c.lineTo(W * .52, Hh * .42); c.closePath(); c.fill(); }, 128, 128));
function bolt(par, s, x, y, z, ry) { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ map: boltTx(), transparent: true, depthWrite: false })); m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m; }
/* 태양광판 줄 */
function solar(par, w, d, x, y, z, nx = 4, nz = 2, tilt = 0) { const g = G(par, x, y, z); g.rotation.x = tilt; const gw = w / nx, gd = d / nz; for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) B(gw * .94, .05, gd * .92, '#2c4f8a', -w / 2 + gw * (i + .5), 0, -d / 2 + gd * (j + .5), g); return g; }
const fx = m => { m.userData.fx = true; return m; };
const PAL = ['#e2484d', '#2f6fb8', '#2f9e9a', '#f2c04b', '#ef7a32', '#7fae3b', '#3b4f9a'];
/* 컨테이너(길이 방향 X) */
function boxC(par, len, c, x, y, z) { const g = G(par, x, y, z); B(len, 2.59, 2.44, c, 0, 0, 0, g); for (const sx of [-1, 1]) B(.12, 2.6, 2.46, '#2b3550', sx * (len / 2 - .06), 0, 0, g); return g; }

/* ═════════════════ 고장처럼 보이던 것 3개 ═════════════════ */
/* 물고기(약 0.4m): 방추형 몸통에 꼬리지느러미를 바로 붙임 · 등지느러미 · 가슴지느러미 · 눈 · 꼬리 흔들기 */
const FISHC = { 회색: ['#b9c9d8', '#8fa3b8'], 주황: ['#f08a5a', '#d8643a'], 노랑: ['#f2c04b', '#d9a03a'], 하늘: ['#9fb8d0', '#7f9ab8'] };
export function fishPrecise(o = {}) {
  const [c1, c2] = FISHC[o.kind] || FISHC.회색, L = .4, R = .055, root = new THREE.Group(), f = G(root);
  const pts = []; for (let i = 0; i <= 18; i++) { const u = i / 18; pts.push(new THREE.Vector2(R * Math.pow(Math.sin(PI * Math.pow(u, .78)), .8) + (u < .5 ? .006 * (1 - u * 2) : 0), u * L)); }
  const bg = new THREE.LatheGeometry(pts, 12); bg.rotateX(PI / 2); bg.translate(0, 0, -L * .5); const body = put(bg, c1, 0, 0, 0, f); body.scale.set(.5, 1, 1);
  const fin = (sh, c) => new THREE.Mesh(new THREE.ShapeGeometry(sh), mat(c, { side: THREE.DoubleSide }));
  const tailG = G(f, 0, 0, -L * .5 + .012); const ts = new THREE.Shape(); ts.moveTo(0, .012); ts.lineTo(-.095, .07); ts.quadraticCurveTo(-.06, 0, -.095, -.07); ts.lineTo(0, -.012); ts.closePath();
  const tail = fin(ts, c2); tail.rotation.y = -PI / 2; tailG.add(tail);
  const ds = new THREE.Shape(); ds.moveTo(.05, 0); ds.lineTo(-.06, 0); ds.lineTo(-.03, .045); ds.closePath(); const dor = fin(ds, c2); dor.rotation.y = -PI / 2; dor.position.set(0, R * .85, 0); f.add(dor);
  const as = new THREE.Shape(); as.moveTo(0, 0); as.lineTo(-.05, 0); as.lineTo(-.04, -.03); as.closePath(); const an = fin(as, c2); an.rotation.y = -PI / 2; an.position.set(0, -R * .8, -.08); f.add(an);
  for (const sx of [-1, 1]) { const ps = new THREE.Shape(); ps.moveTo(0, 0); ps.lineTo(-.05, .012); ps.lineTo(-.045, -.012); ps.closePath(); const pf = fin(ps, c2); pf.rotation.set(PI / 2, -PI / 2 + sx * .5, 0); pf.position.set(sx * .02, -.015, .07); f.add(pf);
    S(.009, '#1d2230', sx * .024, .014, .14, f, 6, 4); S(.013, '#f4f6f8', sx * .022, .014, .138, f, 6, 4); }
  if (o.jump) addTick(root, t => { const k = (t * .55) % 2.6, j = k < 1 ? Math.sin(k * PI) : -1; f.visible = j > 0; f.position.set(0, j * .6, -.5 + k * .45); f.rotation.x = -(.5 - Math.min(k, 1)) * 1.5; tailG.rotation.y = Math.sin(t * 14) * .5; });
  else addTick(root, t => { f.position.y = Math.sin(t * 2) * .03; f.rotation.y = Math.sin(t * 3) * .12; tailG.rotation.y = Math.sin(t * 7) * .4; });
  return root;
}
/* 탕비실 싱크대(기본 3m): 하부장 · 상판 · 개수대 · 수전 · 벽 타일 · 벽에 붙은 상부장 · 상부장 밑 조명 · 커피 머신 */
export function sinkPrecise(o = {}) {
  const g = new THREE.Group(), L = o.L || 3, wh = '#f6f7f8', line = '#c9ced6';
  B(L - .02, .1, .54, '#c9ced6', 0, 0, -.02, g); B(L, .76, .6, wh, 0, .1, 0, g);
  for (let x = -L / 2 + .6; x < L / 2 - .1; x += .6) B(.012, .7, .006, line, x, .13, .301, g);
  for (let x = -L / 2 + .3; x < L / 2; x += .6) B(.14, .015, .02, '#8d949c', x, .78, .31, g);
  B(L + .02, .04, .64, '#e4e1da', 0, .86, .01, g);
  const sx = -L / 2 + 1.1; B(.62, .012, .4, '#8d949c', sx, .897, .03, g); B(.56, .01, .34, '#5f666e', sx, .905, .03, g);
  C(.018, .022, .28, '#c9ced6', sx, .9, -.2, g, 8); B(.025, .025, .2, '#c9ced6', sx, 1.16, -.11, g); B(.06, .015, .03, '#c9ced6', sx + .08, .93, -.21, g);
  B(.26, .36, .3, '#2b3550', L / 2 - .45, .9, -.1, g); B(.1, .06, .04, glow('#7fe08a'), L / 2 - .45, 1.12, .055, g); B(.2, .05, .18, '#c9ced6', L / 2 - .45, .9, .1, g);
  B(L, .62, .02, '#dfe9f0', 0, .9, -.3, g);
  if (o.wall !== false) B(L + .1, 2.4, .06, '#eef1f4', 0, 0, -.34, g);
  B(L, .7, .35, wh, 0, 1.52, -.135, g); for (let x = -L / 2 + .6; x < L / 2 - .1; x += .6) B(.012, .66, .006, line, x, 1.54, .041, g);
  for (let x = -L / 2 + .3; x < L / 2; x += .6) B(.02, .14, .02, '#8d949c', x, 1.56, .05, g);
  B(L - .1, .02, .05, glow('#fff4d6'), 0, 1.5, .0, g);
  return g;
}
/* 서버 랙(42U 표준: 높이 2.0m · 폭 0.6m · 깊이 1.2m): 앞면 장치 칸 · 표시등 깜빡임 · 위 노란 띠 · 받침 · 번호판 */
export function serverRackPrecise(o = {}) {
  const g = new THREE.Group(), W = .6, Hh = 2.0, D = 1.2;
  const tx = tex(() => { }, 96, 320), cv = tx.userData.canvas, cx = cv.getContext('2d');
  const draw = () => { cx.fillStyle = '#141c2e'; cx.fillRect(0, 0, 96, 320); cx.strokeStyle = '#3a4866'; cx.lineWidth = 4; cx.strokeRect(2, 2, 92, 316);
    let y = 10; while (y < 306) { const u = 1 + Math.floor(Math.random() * 3), hh = u * 6.8; cx.fillStyle = u === 1 ? '#2c3a5e' : u === 2 ? '#26324f' : '#33415f'; cx.fillRect(8, y, 80, hh - 1.4);
      for (let q = 0; q < 3; q++) { cx.fillStyle = Math.random() < .55 ? '#5fe0f5' : Math.random() < .5 ? '#7fe08a' : '#2c3a5e'; cx.fillRect(12 + q * 6, y + 2, 3.5, 3); } y += hh; }
    tx.needsUpdate = true; };
  draw();
  const body = mat('#1d2740'), cap = mat('#2b3550'), front = new THREE.MeshBasicMaterial({ map: tx });
  put(new THREE.BoxGeometry(W, Hh - .06, D), [body, body, cap, body, front, body], 0, .06 + (Hh - .06) / 2, 0, g);
  B(W - .02, .06, D - .04, '#11161f', 0, 0, 0, g); B(W + .02, .04, D + .02, '#2b3550', 0, Hh, 0, g); B(W * .5, .04, D * .9, COLORS.yellow, 0, Hh + .04, 0, g);
  for (const sx of [-1, 1]) B(.02, .03, .03, '#9aa3ad', sx * (W / 2 - .04), 1.0, D / 2 + .015, g);
  if (o.no) { const lt = tex((x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = '#1d2740'; x.font = '900 62px "Noto Sans KR",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(o.no).padStart(2, '0'), 64, 52); }, 128, 96);
    const fr = new THREE.Mesh(new THREE.PlaneGeometry(.36, .27), new THREE.MeshBasicMaterial({ map: lt })); fr.position.set(0, Hh - .25, D / 2 + .012); g.add(fr); }
  let last = 0; return addTick(g, t => { if (t - last > .6) { last = t; draw(); } });
}
/* 서버실(랙 12대): 두 줄이 앞면을 마주 봄 · 가운데 냉복도(구멍 뚫린 바닥판 · 빛줄) · 양 끝 유리문 · 위 케이블 선반 */
export function serverRoomPrecise(o = {}) {
  const g = new THREE.Group(), n = o.n || 6, P = .6, A = 1.2, zr = A / 2 + .6; let no = 0;
  for (const [z, ry] of [[-zr, 0], [zr, PI]]) { for (let i = 0; i < n; i++) { const r = serverRackPrecise({ no: ++no }); r.position.set((i - (n - 1) / 2) * P, 0, z); r.rotation.y = ry; g.add(r); }
    const tz = z + (z < 0 ? -.2 : .2); B(n * P + .2, .05, .4, '#f2c04b', 0, 2.45, tz, g); for (const sx of [-1, 1]) B(.02, .45, .02, '#9aa3ad', sx * (n * P / 2), 2.5, tz, g); }
  for (let i = 0; i < n; i++) B(P - .04, .012, A - .1, '#dfe5ec', (i - (n - 1) / 2) * P, 0, 0, g);
  for (const z of [-.35, .35]) { const s = new THREE.Mesh(new THREE.BoxGeometry(n * P, .02, .05), glow('#53d6ff')); s.position.set(0, .02, z); g.add(s); }
  if (o.contain !== false) for (const sx of [-1, 1]) { B(.04, 2.0, A, mat('#9fd0f0', { transparent: true, opacity: .35 }), sx * (n * P / 2 + .02), 0, 0, g); B(.06, .06, A, '#9aa3ad', sx * (n * P / 2 + .02), 2.0, 0, g); }
  return g;
}

/* ═════════════════ 사무 가구 4개 ═════════════════ */
/* 책상(1.4 × 0.75m, 높이 0.72m): 상판 · 양옆 다리 틀 · 가림판 · 서랍장 */
export function deskPrecise(o = {}) {
  const g = new THREE.Group(), L = o.L || 1.4, D = .75, top = o.top || '#f4f5f6', fr = '#5a6170';
  B(L, .03, D, top, 0, .69, 0, g);
  for (const sx of [-1, 1]) { const x = sx * (L / 2 - .05); for (const sz of [-1, 1]) B(.04, .66, .04, fr, x, .03, sz * (D / 2 - .06), g); B(.05, .03, D - .06, fr, x, 0, 0, g); B(.04, .04, D - .12, fr, x, .64, 0, g); }
  B(L - .14, .32, .015, '#d5d9df', 0, .34, -D / 2 + .07, g);
  const px = L / 2 - .3; B(.4, .54, .55, '#e4e7eb', px, .06, .05, g); for (let k = 0; k < 3; k++) { B(.38, .005, .005, '#b8bec6', px, .24 + k * .17, .326, g); B(.12, .015, .02, '#8d949c', px, .19 + k * .17, .33, g); }
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) S(.025, '#26282d', px + a * .16, .03, .05 + b * .22, g, 6, 4);
  return g;
}
/* 간이 의자(쌓는 의자): 좌판 · 등판 · 쇠 다리 넷. 앞이 +Z */
export function chairPrecise(o = {}) {
  const g = new THREE.Group(), c = o.color || COLORS.chair[0], m = '#9aa3ad';
  B(.44, .035, .42, c, 0, .44, .02, g); const bk = B(.42, .28, .025, c, 0, .52, -.19, g); bk.rotation.x = -.12;
  for (const [x, z] of [[-.19, .2], [.19, .2], [-.19, -.17], [.19, -.17]]) C(.011, .011, .44, m, x, 0, z, g, 6);
  for (const sx of [-1, 1]) { const p = C(.011, .011, .38, m, sx * .19, .44, -.19, g, 6); p.rotation.x = -.12; B(.012, .012, .38, m, sx * .19, .16, .015, g); }
  return g;
}
/* 회의 의자(바퀴 다섯 · 가스 기둥 · 좌판 · 등판 · 팔걸이). 앞이 +Z */
function officeChair(par, x, z, ry, c) {
  const g = G(par, x, 0, z, ry), k = '#2b2f36';
  for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2, sp = B(.3, .03, .04, k, Math.cos(a) * .15, .05, Math.sin(a) * .15, g); sp.rotation.y = -a; S(.025, k, Math.cos(a) * .29, .025, Math.sin(a) * .29, g, 6, 4); }
  C(.025, .03, .34, '#8d949c', 0, .06, 0, g, 8); B(.48, .08, .46, c, 0, .4, .02, g); const bk = B(.44, .5, .06, c, 0, .5, -.22, g); bk.rotation.x = -.1;
  for (const sx of [-1, 1]) { B(.03, .18, .03, k, sx * .25, .48, .02, g); B(.06, .03, .26, k, sx * .25, .66, .02, g); }
  return g;
}
/* 회의 탁자(나무 상판 L × 1.2m, 높이 0.74m): 판형 다리 둘 · 가운데 전원함 · 양쪽 회의 의자 */
export function meetingPrecise(o = {}) {
  const g = new THREE.Group(), L = o.L || 3.6, W = 1.2, wd = COLORS.wood, fr = '#4a5160';
  B(L, .045, W, wd, 0, .7, 0, g);
  for (const sx of [-1, 1]) { const x = sx * (L / 2 - .4); B(.06, .66, W - .4, fr, x, .04, 0, g); B(.1, .04, W - .2, fr, x, 0, 0, g); }
  B(L - .9, .05, .06, fr, 0, .6, 0, g); B(.3, .01, .12, '#2b2f36', 0, .745, 0, g);
  const n = Math.max(1, Math.floor((L - .4) / .9)), step = (L - .4) / n;
  for (let i = 0; i < n; i++) { const x = -L / 2 + .2 + step * (i + .5); officeChair(g, x, -W / 2 - .42, 0, '#2c3e8f'); officeChair(g, x, W / 2 + .42, PI, '#2c3e8f'); }
  return g;
}
/* 라운지 탁자: 둥근 탁자(지름 1.2m · 기둥 다리) · 통 모양 1인 의자 셋 */
export function loungePrecise(o = {}) {
  const g = new THREE.Group(), c = o.color || '#3fb4cf', fr = '#4a5160';
  C(.6, .6, .04, COLORS.wood, 0, .68, 0, g, 24); C(.06, .06, .66, fr, 0, .02, 0, g, 10); C(.28, .32, .03, fr, 0, 0, 0, g, 16);
  for (let i = 0; i < 3; i++) { const a = i / 3 * PI * 2 + PI / 6, r = 1.15, ch = G(g, Math.cos(a) * r, 0, Math.sin(a) * r, 0);
    ch.rotation.y = -a - PI / 2;                                                                       // 앞(+Z)이 탁자를 봄
    C(.3, .27, .3, '#2b3550', 0, 0, 0, ch, 14); C(.34, .34, .12, c, 0, .3, 0, ch, 16);
    const back = new THREE.Mesh(new THREE.CylinderGeometry(.36, .36, .42, 18, 1, true, PI * .2, PI * 1.6), mat(c, { side: THREE.DoubleSide })); back.position.y = .51; ch.add(back);
    const rimG = G(ch, 0, .72, 0); rimG.rotation.y = -2.2; const rim = new THREE.Mesh(new THREE.TorusGeometry(.36, .035, 6, 18, PI * 1.6), mat(c)); rim.rotation.x = PI / 2; rimG.add(rim); }
  return g;
}

/* ═════════════════ 생물 · 사람 3개 ═════════════════ */
/* 물장구치는 사람: 머리 · 어깨 · 번갈아 물을 치는 두 팔 · 퍼지는 물결 · 튀는 물방울 */
export function splashPrecise(o = {}) {
  const root = new THREE.Group(), g = G(root), sk = COLORS.skin;
  S(.105, sk, 0, .2, 0, g, 10, 8).scale.set(1, 1.15, 1.05); S(.11, o.hair || COLORS.hairDark, 0, .24, -.02, g, 10, 6).scale.set(1, .8, 1);
  C(.045, .05, .1, sk, 0, .02, 0, g, 8); B(.42, .28, .2, sk, 0, -.26, 0, g); B(.43, .1, .21, o.color || '#2f6fb8', 0, -.3, 0, g);
  const arms = [-1, 1].map(sx => { const a = G(g, sx * .22, -.01, 0); B(.085, .32, .085, sk, 0, -.32, 0, a); S(.05, sk, 0, -.34, 0, a, 6, 5); return a; });
  const wm = (op) => new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide });
  const rings = [0, 1, 2].map(() => { const r = fx(new THREE.Mesh(new THREE.RingGeometry(.3, .36, 24), wm(.6))); r.rotation.x = -PI / 2; r.position.y = .01; root.add(r); return r; });
  const foam = fx(new THREE.Mesh(new THREE.CircleGeometry(.32, 20), wm(.35))); foam.rotation.x = -PI / 2; foam.position.y = .008; root.add(foam);
  const drops = []; for (let i = 0; i < 14; i++) { const d = fx(S(.018, wm(.85), 0, 0, 0, root, 5, 4)); d.userData.a = (i / 14) * PI * 2; d.userData.side = i % 2 ? 1 : -1; drops.push(d); }
  return addTick(root, t => {
    g.position.y = Math.sin(t * 3) * .03; g.rotation.y = Math.sin(t * .7) * .3;
    arms.forEach((a, i) => { const ph = t * 4 + i * PI, k = (Math.sin(ph) + 1) / 2; a.rotation.z = (i ? -1 : 1) * -(.3 + k * 2.2); a.rotation.x = -.3; });
    rings.forEach((r, i) => { const k = (t * .7 + i / 3) % 1; r.scale.setScalar(1 + k * 2.4); r.material.opacity = .6 * (1 - k); });
    drops.forEach(d => { const side = d.userData.side, ph = ((t * 4 + (side > 0 ? PI : 0)) / (PI * 2)) % 1, k = (ph + .25) % 1; const hx = side * .55;
      d.position.set(hx * .8 + Math.cos(d.userData.a) * k * .35, .05 + Math.sin(k * PI) * .45, Math.sin(d.userData.a) * k * .35); d.visible = k < .9; });
  });
}
/* 낙지(약 0.45m): 머리(몸통) · 눈 · 가늘어지는 다리 여덟(끝이 말림) · 구멍을 드나듦 */
export function octopusPrecise(o = {}) {
  const root = new THREE.Group(), s = .9, c = o.color || '#b0604a', c2 = '#c97a62';
  const ho = new THREE.Mesh(new THREE.CircleGeometry(.14, 16), new THREE.MeshBasicMaterial({ color: '#3d2f22' })); ho.rotation.x = -PI / 2; ho.position.y = .005; root.add(ho);
  const g = G(root, 0, 0, 0, 0, s); const mt = S(.075, c, 0, .12, -.03, g, 12, 10); mt.scale.set(1, 1.35, 1.1); S(.055, c, 0, .02, .02, g, 10, 8);
  for (const sx of [-1, 1]) { S(.018, '#f4e6c8', sx * .035, .05, .055, g, 6, 5); S(.009, '#1d2230', sx * .037, .052, .07, g, 5, 4); }
  const legs = [];
  for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + .2, cu = (r, y, da = 0) => V3(Math.cos(a + da) * r, y, Math.sin(a + da) * r);
    const lg = G(g); const crv = new THREE.CatmullRomCurve3([cu(.03, 0), cu(.08, -.06, .05), cu(.14, -.13, .15), cu(.19, -.16, .32), cu(.2, -.14, .55), cu(.17, -.13, .7)]);
    put(taperTube(crv, .02, .004, 18, 6), c2, 0, 0, 0, lg); legs.push(lg); }
  return addTick(root, t => { const k = (t * .25) % 1, up = k < .6 ? Math.sin(k / .6 * PI) : 0; g.position.y = (-.25 + up * .42) * s; g.visible = up > .05; g.rotation.y = t * .5;
    legs.forEach((l, i) => { l.rotation.y = Math.sin(t * 2 + i) * .08; l.rotation.x = Math.sin(t * 1.6 + i * .7) * .05; }); });
}
/* 게(등딱지 폭 약 0.25m): 등딱지 · 눈자루 · 집게발 둘(집게가 벌어졌다 닫힘) · 걷는 다리 넷씩 · 옆걸음 */
export function crabPrecise(o = {}) {
  const root = new THREE.Group(), c = o.color || '#d9534a', c2 = '#8a2f22', g = G(root, 0, .07, 0);
  const sh = S(.1, c, 0, 0, 0, g, 12, 8); sh.scale.set(1.25, .42, .85); S(.07, c, 0, .01, .04, g, 10, 6).scale.set(1.5, .4, .8);
  for (const sx of [-1, 1]) { C(.007, .007, .04, c2, sx * .03, .02, .075, g, 5); S(.012, '#1d2230', sx * .03, .065, .075, g, 6, 4); }
  const claws = [], legs = [];
  for (const sx of [-1, 1]) {
    strut(g, V3(sx * .09, 0, .05), V3(sx * .14, .01, .11), .028, c);
    const cl = G(g, sx * .14, .015, .13); const palm = S(.034, c, 0, 0, 0, cl, 8, 6); palm.scale.set(.9, .75, 1.3);
    const f1 = B(.016, .014, .06, c2, sx * -.012, .006, .045, cl); const f2 = G(cl, sx * .012, -.004, .025); B(.016, .014, .055, c2, 0, -.007, .028, f2); claws.push(f2);
    for (let i = 0; i < 4; i++) { const z = .03 - i * .04, hip = G(g, sx * .1, -.005, z); strut(hip, V3(0, 0, 0), V3(sx * .08, .045, -.012), .018, c);
      strut(hip, V3(sx * .08, .045, -.012), V3(sx * .135, -.065, -.025), .014, c2); legs.push(hip); }
  }
  return addTick(root, t => { g.position.x = Math.sin(t * .7) * .25; g.position.y = .07 + Math.abs(Math.sin(t * 9)) * .006;
    legs.forEach((l, i) => { l.rotation.z = Math.sin(t * 9 + i * 1.3) * .18; }); claws.forEach((f, i) => { f.rotation.y = (i ? -1 : 1) * (.1 + (Math.sin(t * 2.2) + 1) * .18); }); });
}

/* ═════════════════ 배 6척 ═════════════════ */
/* 조타실(앞 · 옆 창, 지붕) */
function wheelhouse(par, w, h, len, y, z, c = '#f6f7f9', win = '#26375e') {
  B(w, h, len, c, 0, y, z, par); B(w - .1, h * .32, .04, win, 0, y + h * .55, z + len / 2 + .01, par);
  for (const sx of [-1, 1]) B(.04, h * .3, len * .75, win, sx * (w / 2 + .01), y + h * .56, z, par);
  B(w + .2, .08, len + .3, '#e3e6ea', 0, y + h, z, par);
}
/* 타이어 방현재 */
function tires(par, hw, deck, Z, ss, r = .2) { for (const s of ss) for (const sx of [-1, 1]) { const t = put(new THREE.TorusGeometry(r, r * .38, 6, 12), '#26303f', sx * (hw(s) + r * .35), deck(s) - r * 1.6, Z(s), par); t.rotation.y = PI / 2; } }
/* 작은 로봇팔(받침 · 두 마디 · 집게), 움직임 함수 돌려줌 */
function miniArm(par, x, y, z, s = 1, c = '#ef7a32') {
  const b = G(par, x, y, z, 0, s); C(.35, .42, .3, '#3a4150', 0, 0, 0, b, 12); const t = G(b, 0, .3, 0); C(.22, .22, .3, c, 0, 0, 0, t, 10);
  const a1 = G(t, 0, .3, 0); B(.2, 1.4, .2, c, 0, 0, 0, a1); const a2 = G(a1, 0, 1.4, 0); B(.16, 1.1, .16, c, 0, 0, 0, a2); const hd = G(a2, 0, 1.1, 0); B(.3, .12, .2, '#3a4150', 0, 0, 0, hd); B(.05, .25, .05, '#3a4150', -.1, -.25, 0, hd); B(.05, .25, .05, '#3a4150', .1, -.25, 0, hd);
  return tt => { t.rotation.y = Math.sin(tt * .5) * 1.2; a1.rotation.z = .5 + Math.sin(tt * .8) * .35; a2.rotation.z = 1.2 + Math.sin(tt * .8 + 1) * .4; };
}
/* 소형선(10 × 3m, 5톤급 연안 소형 어선형): 실제 선형 · 현장벽 · 뒤쪽 조타실 · 마스트(레이더 · 등) · 앞 갑판 해치 · 타이어 방현재 · 구명환 */
export function smallBoatPrecise(o = {}) {
  const L = 10, W = 3, root = new THREE.Group(), sh = G(root), hc = o.hull || '#2f6fb8';
  const { hw, deck, Z } = hullSet(sh, { L, W, T: .6, D0: .95, top: hc, bottom: '#a3282d', deckC: '#9aa3ad', fs: .45, fine: .75, raise: .2, rs: .78, rake: .8, bwh: .45, inn: '#e9edf2' });
  const z0 = Z(.25), z1 = Z(.5), y0 = deck(.38); wheelhouse(sh, W - 1, 1.55, z1 - z0, y0, (z0 + z1) / 2);
  const mz = (z0 + z1) / 2 - .3; C(.04, .05, 1.3, '#f6f7f9', 0, y0 + 1.63, mz, sh, 6); const rad = G(sh, 0, y0 + 2.6, mz); B(.7, .06, .14, '#2b3550', 0, 0, 0, rad);
  S(.06, glow('#ffffff'), 0, y0 + 2.95, mz, sh, 6, 4); B(.5, .03, .03, '#f6f7f9', 0, y0 + 2.4, mz, sh);
  B(.9, .16, .9, '#e3e6ea', 0, deck(.7), Z(.7), sh); B(.6, .5, .6, '#ef7a32', .5, deck(.15), Z(.13), sh);
  tires(sh, hw, deck, Z, [.3, .55], .16);
  const lr = put(new THREE.TorusGeometry(.2, .05, 6, 12), '#ef7a32', (W - 1) / 2 + .03, y0 + .9, z0 + .4, sh); lr.rotation.y = PI / 2;
  addTick(root, t => { rad.rotation.y = t * 2.5; });
  return bobber(root, sh, .05, .02);
}
/* 전기 여객선(쌍동선 40 × 11m): 선체 둘 · 2층 객실(긴 창 띠) · 조타실 · 지붕 태양광 · 초록 띠 · 번개 표시 · 배터리실 · 충전 연결구 */
export function eFerryPrecise(o = {}) {
  const big = o.big !== false, L = o.L || (big ? 40 : 20), W = o.W || (big ? 11 : 6), k = L / 40, root = new THREE.Group(), sh = G(root), hc = '#2f6fb8', band = '#5fc25a';
  const Wd = W * .27, D0 = 2.6 * Math.max(.7, k);
  for (const sx of [-1, 1]) { const hg = G(sh, sx * (W / 2 - Wd / 2)); hullSet(hg, { L, W: Wd, T: 1.5 * k, D0, top: hc, bottom: '#a3282d', fs: .55, fine: .9, rake: 1.5 * k, bw: false }); }
  B(W, .9 * k, L * .84, hc, 0, D0 - .9 * k, -L * .03, sh); B(W, .15, L * .86, '#dfe3e8', 0, D0, -L * .03, sh);
  const cy = D0 + .15, cl = L * .62, cz = -L * .04, cw = W - 1.0, ch = 2.6 * Math.max(.75, k);
  B(cw, ch, cl, '#f6f7f9', 0, cy, cz, sh);
  for (const sx of [-1, 1]) { B(.05, ch * .42, cl * .92, '#26375e', sx * (cw / 2 + .02), cy + ch * .45, cz, sh); B(.05, ch * .14, cl, band, sx * (cw / 2 + .02), cy + ch * .16, cz, sh); }
  const fw = B(cw - .3, ch * .4, .06, '#26375e', 0, cy + ch * .46, cz + cl / 2 + .02, sh); fw.rotation.x = -.15;
  let ty = cy + ch, tl = cl;
  if (big) { const c2 = W - 2.6, h2 = 2.3, l2 = L * .34, z2 = cz + L * .08; B(c2, h2, l2, '#f6f7f9', 0, ty, z2, sh);
    for (const sx of [-1, 1]) { B(.05, h2 * .42, l2 * .85, '#26375e', sx * (c2 / 2 + .02), ty + h2 * .45, z2, sh); bolt(sh, 1.6, sx * (c2 / 2 + .04), ty + h2 * .5, z2 - l2 * .3, sx * PI / 2); }
    B(c2 - .2, h2 * .45, .06, '#26375e', 0, ty + h2 * .45, z2 + l2 / 2 + .02, sh); ty += h2; tl = l2; solar(sh, c2 - .4, l2 - .6, 0, ty + .05, z2, 5, 3);
    C(.08, .1, 3, '#f6f7f9', 0, ty, z2 - l2 / 2 + 1, sh, 6); S(.12, glow('#ffffff'), 0, ty + 3.1, z2 - l2 / 2 + 1, sh, 6, 4);
    solar(sh, cw - .4, cl - l2 - 1.2, 0, cy + ch + .05, cz - cl / 2 + (cl - l2 - 1.2) / 2 + .4, 4, 3);
  } else { solar(sh, cw - .3, cl - .4, 0, ty + .05, cz, 4, 3); for (const sx of [-1, 1]) bolt(sh, 1.1, sx * (cw / 2 + .04), cy + ch * .72, cz - cl * .3, sx * PI / 2); }
  const bz = -L / 2 + 2.4 * k; B(3 * k + .6, .9, 2.2 * k + .4, '#3a4660', 0, D0 + .15, bz, sh); for (const y of [.3, .55]) B(3 * k + .62, .07, 2.2 * k + .42, glow('#7fe08a'), 0, D0 + .15 + y, bz, sh);
  B(.5, .5, .4, '#f2c04b', W / 2 - .8, D0 + .15, bz, sh);
  for (const sx of [-1, 1]) B(.06, .9, L * .8, '#f6f7f9', sx * (W / 2 - .1), D0 + .15, -L * .03, sh);
  return bobber(root, sh, .08, .01);
}
/* 조업선(대형선망 본선 47 × 9.34m): 앞쪽 상부구조 · 조타실 · 망루 마스트 · 붐과 파워블록 · 뒤 갑판 그물 더미 · 부표 줄 · 선미 보조선 · 그물 드럼 · 로봇팔 */
export function seinerPrecise(o = {}) {
  const L = 47, W = 9.34, root = new THREE.Group(), sh = G(root), hc = '#2f6fb8', r = seeded(11);
  const { hw, deck, Z } = hullSet(sh, { L, W, T: 3.6, D0: 2.8, top: hc, bottom: '#a3282d', deckC: '#7d8590', fs: .5, fine: .8, raise: 2.2, rs: .74, rake: 3.5, bwh: 1.1, inn: '#e9edf2' });
  const zA = Z(.56), zF = Z(.8), y1 = deck(.6); B(W - 2.4, 2.6, zF - zA, '#f6f7f9', 0, y1, (zA + zF) / 2, sh); B(W - 3.4, 2.4, (zF - zA) * .75, '#f6f7f9', 0, y1 + 2.6, (zA + zF) / 2 + 1, sh);
  wheelhouse(sh, W - 4, 2.2, 5, y1 + 5, zF - 3.5);
  const wy = y1 + 7.3, mz = zF - 5; const ms = G(sh, 0, wy, mz); strut(ms, V3(-1.2, 0, .8), V3(0, 7, 0), .22, '#f6f7f9'); strut(ms, V3(1.2, 0, .8), V3(0, 7, 0), .22, '#f6f7f9'); strut(ms, V3(0, 0, -1.2), V3(0, 7, 0), .22, '#f6f7f9');
  C(.55, .5, .9, '#f6f7f9', 0, 5.2, 0, ms, 10); const rad = G(ms, 0, 7.2, 0); B(2.6, .14, .3, '#2b3550', 0, 0, 0, rad); S(.12, glow('#ffffff'), 0, 7.6, 0, ms, 6, 4);
  const bz = Z(.5), my = deck(.5); C(.28, .34, 13, '#f6f7f9', 0, my, bz, sh, 10);
  /* 붐과 그물 끌어올림 도르래(파워블록): 우현(-X) 뱃전 바깥 위로 기울임 */
  const P0 = V3(0, my + 2, bz), P1 = V3(-(W / 2 + 1.5), my + 15, bz - 4); strut(sh, P0, P1, .38, '#f6f7f9'); strut(sh, V3(0, my + 12.5, bz), P1.clone().add(V3(0, .6, 0)), .08, '#3a4150');
  const pb = G(sh, P1.x, P1.y - .5, P1.z); const sheave = put(new THREE.CylinderGeometry(.95, .95, .55, 16), '#ef7a32', 0, 0, 0, pb); sheave.rotation.x = PI / 2; B(.25, .9, .7, '#3a4150', 0, .5, 0, pb);
  const pileZ = (Z(.12) + Z(.44)) / 2, pl = Z(.44) - Z(.12);
  for (let i = 0; i < 14; i++) { const w = 2 + r() * 2.5, l = 2 + r() * 3, h = .7 + r() * 1.1; B(w, h, l, r() < .5 ? '#2f5a46' : '#35664f', (r() - .5) * (W - 3.5 - w * .5), deck(.3) - .1 + r() * .4, pileZ + (r() - .5) * (pl - l), sh); }
  for (let i = 0; i < 24; i++) S(.18, '#f2c04b', (r() - .5) * (W - 4), deck(.3) + 1.6 + r() * .4, pileZ + (r() - .5) * pl, sh, 6, 4);
  /* 바다의 그물 → 도르래 → 갑판 그물 더미로 이어지는 그물 줄과 그 위를 지나가는 부표(끌어올리는 모습) */
  const netC = new THREE.CatmullRomCurve3([V3(-(W / 2 + 9), -.3, bz - 6), V3(-(W / 2 + 4), 4, bz - 5), V3(P1.x - .2, P1.y + .5, P1.z), V3(-4, my + 9, bz - 6.5), V3(-1.5, deck(.3) + 2.2, bz - 7)]);
  const netM = fx(put(new THREE.TubeGeometry(netC, 60, .28, 6), '#2f5a46', 0, 0, 0, sh));
  const fl = []; for (let i = 0; i < 9; i++) fl.push(fx(S(.24, '#f2c04b', 0, 0, 0, sh, 6, 5)));
  if (o.net !== false) { const rc = V3(-(W / 2 + 18), .05, bz - 6), rr = 9; const ring = fx(put(new THREE.TorusGeometry(rr, .07, 4, 48), glow('#f2d23f'), rc.x, rc.y, rc.z, sh)); ring.rotation.x = PI / 2;
    for (let i = 0; i < 26; i++) { const a = i / 26 * PI * 2; fx(S(.28, '#ef7a32', rc.x + Math.cos(a) * rr, .1, rc.z + Math.sin(a) * rr, sh, 6, 5)); } }
  const sk = G(sh, 0, deck(.05) + .3, Z(.02)); sk.rotation.x = .14; hullSet(sk, { L: 8, W: 3.2, T: .8, D0: 1.4, top: '#ef7a32', bottom: '#2b3550', fs: .45, fine: .7, rake: 1, bw: false }); wheelhouse(sk, 1.8, 1.3, 1.6, 1.4, .5, '#ffffff');
  /* 죔줄 드럼(그물 아래를 조이는 줄을 감음) */
  const drum = G(sh, 0, deck(.47) + 1.3, Z(.47)); put(new THREE.CylinderGeometry(.9, .9, W - 4.5, 14), '#3a4660', 0, 0, 0, drum).rotation.z = PI / 2;
  for (const sx of [-1, 1]) put(new THREE.CylinderGeometry(1.3, 1.3, .15, 16), '#ef7a32', sx * (W - 4.5) / 2, 0, 0, drum).rotation.z = PI / 2;
  /* 작업용 로봇팔: 우현 뱃전 옆, 도르래 아래에서 내려오는 그물을 잡아 그물 더미 위에 펴 놓음 */
  const ab = G(sh, -(W / 2 - 1.8), deck(.53), Z(.53)), oc = '#ef7a32', dk = '#3a4150';
  C(.75, .9, .8, dk, 0, 0, 0, ab, 14); B(2.2, .12, 2.2, mat('#e2484d', { transparent: true, opacity: .55 }), 0, .02, 0, ab);
  const tu = G(ab, 0, .8, 0); C(.55, .55, .6, oc, 0, 0, 0, tu, 12); const a1 = G(tu, 0, .6, 0); B(.5, 3.4, .5, oc, 0, 0, 0, a1); S(.38, dk, 0, 3.4, 0, a1, 8, 6);
  const a2 = G(a1, 0, 3.4, 0); B(.4, 3.0, .4, oc, 0, 0, 0, a2); const wr = G(a2, 0, 3.0, 0); S(.28, dk, 0, 0, 0, wr, 8, 6); B(.9, .2, .5, dk, 0, -.2, 0, wr);
  const f1 = G(wr, -.35, -.3, 0), f2 = G(wr, .35, -.3, 0); B(.14, .7, .3, dk, 0, -.35, 0, f1); B(.14, .7, .3, dk, 0, -.35, 0, f2);
  const pp = new THREE.Vector3();
  addTick(root, t => { rad.rotation.y = t * 2; drum.rotation.x = t * .5; sheave.rotation.y = 0; sheave.rotation.z = -t * 1.2;
    fl.forEach((f, i) => { netC.getPointAt(((t * .045) + i / 9) % 1, pp); f.position.copy(pp); });
    const k = (Math.sin(t * .55) + 1) / 2; tu.rotation.y = -.55 - k * 1.15; a1.rotation.z = .55 + k * .35; a2.rotation.z = 1.25 - k * .45; wr.rotation.z = -.4;
    const g = .25 + .2 * Math.max(0, Math.sin(t * 1.1)); f1.position.x = -g; f2.position.x = g; });
  return bobber(root, sh, .1, .012);
}
/* ───── 일러스트형(「2030 해양수산 미래상」 화풍) 공통 ─────
   미래상의 작은 배 틀과 같은 단위(길이 4.6 · 폭 1.6 · 뱃머리 +X · 우현 +Z · 갑판 높이 0.72)로 그린 뒤, 부품으로 쓸 때 실제 길이에 맞춰 키움.
   짧고 통통한 선체 · 큰 조타실 · 크게 과장한 핵심 장비 · 잔부품 없음 · 밝은 단색 */
export function illuHull(par, hc = '#2f6fb8', deckC = '#f4f4f0') {
  const s = new THREE.Shape(); s.moveTo(-2, -.8); s.lineTo(1.2, -.8); s.quadraticCurveTo(2.2, -.6, 2.6, 0); s.quadraticCurveTo(2.2, .6, 1.2, .8); s.lineTo(-2, .8); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: true, bevelThickness: .06, bevelSize: .05, bevelSegments: 2 }); geo.rotateX(-PI / 2); put(geo, hc, 0, -.4, 0, par);
  B(3.7, .12, 1.5, deckC, -.05, .6, 0, par); return par;
}
/* 일러스트형 부품 감싸기: 그린 단위(뱃머리 +X)를 실제 길이 L(뱃머리 +Z)로 */
export function illuWrap(raw, L, bob = .04) { const root = new THREE.Group(), g = G(root); g.add(raw); raw.rotation.y = -PI / 2; g.scale.setScalar(L / 4.6); root.userData.illu = raw;
  return addTick(root, t => { g.position.y = Math.sin(t * 1.3) * bob * L / 4.6; g.rotation.z = Math.sin(t * .9) * .01; }); }
/* 조업선 일러스트형(그린 단위): 앞쪽 2층 조타실 · 돛대와 레이더 · 우현 위로 기운 붐과 큰 주황 도르래 · 바다 → 도르래 → 그물 더미로 이어지는 그물 ·
   우현 작업 갑판의 큰 로봇팔 · 죔줄 드럼 · 좌현 어창 덮개 · 선미 보조선. o.net: 바다의 그물 고리(표시용) */
export function seinerIlluRaw(o = {}) {
  const g = new THREE.Group(), hc = o.hull || '#2f6fb8', wh = '#ffffff', nv = '#26375e', or = '#ef7a32', D = .72;
  illuHull(g, hc);
  B(1.05, .5, 1.12, wh, .9, D, 0, g); B(.78, .42, .92, wh, .95, D + .5, 0, g); B(.8, .13, .94, nv, .95, D + .7, 0, g); B(.86, .05, 1.0, '#e3e6ea', .95, D + .92, 0, g);
  C(.03, .035, .75, wh, .85, D + .97, 0, g, 6); const rad = G(g, .85, D + 1.72, 0); B(.36, .04, .07, '#2b3550', 0, 0, 0, rad); S(.035, glow('#ffffff'), .85, D + 1.82, 0, g, 6, 4);
  B(.75, .18, .6, '#5aa7d9', .3, D, -.45, g);                                                                    // 어창 덮개(좌현)
  const mx = .05, my = D, mz = -.15; C(.055, .065, 2.1, wh, mx, my, mz, g, 8);
  const tip = V3(0, 2.62, 1.0); strut(g, V3(mx, my + .5, mz), tip, .07, wh); strut(g, V3(mx, my + 2.05, mz), tip.clone().add(V3(0, .12, 0)), .02, '#3a4150');
  const pb = G(g, tip.x, tip.y - .1, tip.z); const sheave = put(new THREE.CylinderGeometry(.2, .2, .12, 16), or, 0, 0, 0, pb); sheave.rotation.z = PI / 2; B(.05, .2, .14, '#3a4150', 0, .14, 0, pb);
  const r = seeded(21); for (let i = 0; i < 7; i++) { const m = S(.28 + r() * .1, i % 2 ? '#2f7a55' : '#3a8f66', -1.85 + i * .19 + r() * .05, D + .08, (r() - .5) * .55, g, 8, 6); m.scale.set(1, .55, 1.2); }
  for (let i = 0; i < 14; i++) S(.04, '#f2c04b', -1.85 + r() * 1.2, D + .26 + r() * .06, (r() - .5) * .9, g, 6, 4);
  const netC = new THREE.CatmullRomCurve3([V3(-.1, -.06, 1.05), V3(-.05, 1.2, 1.02), V3(tip.x, tip.y + .14, tip.z), V3(-.45, 1.85, .62), V3(-.95, 1.2, .25), V3(-1.25, D + .3, .1)]);
  fx(put(new THREE.TubeGeometry(netC, 64, .06, 6), '#2e7d5b', 0, 0, 0, g));
  const fl = []; for (let i = 0; i < 8; i++) fl.push(fx(S(.05, '#f2c04b', 0, 0, 0, g, 6, 5)));
  if (o.net !== false) { const rc = V3(-.1, .02, 1.05 + 2.1); const ring = fx(put(new THREE.TorusGeometry(2.1, .03, 4, 48), glow('#f2d23f'), rc.x, rc.y, rc.z, g)); ring.rotation.x = PI / 2;
    for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2; fx(S(.08, or, rc.x + Math.cos(a) * 2.1, .04, rc.z + Math.sin(a) * 2.1, g, 6, 5)); } }
  const dr = G(g, -.42, D + .2, 0); put(new THREE.CylinderGeometry(.13, .13, .7, 12), '#3a4660', 0, 0, 0, dr).rotation.x = PI / 2; for (const z of [-.37, .37]) put(new THREE.CylinderGeometry(.21, .21, .05, 14), or, 0, 0, z, dr).rotation.x = PI / 2;
  const ab = G(g, .3, D, .5); C(.17, .21, .14, '#3a4660', 0, 0, 0, ab, 12); const tu = G(ab, 0, .14, 0); C(.13, .13, .14, or, 0, 0, 0, tu, 12);
  const a1 = G(tu, 0, .14, 0); B(.12, .75, .12, or, 0, 0, 0, a1); S(.09, '#3a4660', 0, .75, 0, a1, 8, 6); const a2 = G(a1, 0, .75, 0); B(.1, .62, .1, or, 0, 0, 0, a2);
  const wr = G(a2, 0, .62, 0); S(.07, '#3a4660', 0, 0, 0, wr, 8, 6); const f1 = G(wr, 0, 0, -.06), f2 = G(wr, 0, 0, .06); B(.035, .2, .05, '#3a4660', 0, -.1, 0, f1); B(.035, .2, .05, '#3a4660', 0, -.1, 0, f2);
  const sk = G(g, -2.15, .25, 0); sk.rotation.z = .12; const ss = new THREE.Shape(); ss.moveTo(-.4, -.18); ss.lineTo(.25, -.18); ss.quadraticCurveTo(.5, 0, .25, .18); ss.lineTo(-.4, .18); ss.closePath();
  const sg = new THREE.ExtrudeGeometry(ss, { depth: .28, bevelEnabled: false }); sg.rotateX(-PI / 2); put(sg, or, 0, 0, 0, sk); B(.25, .2, .22, wh, -.1, .28, 0, sk);
  const pp = new THREE.Vector3();
  return addTick(g, t => { rad.rotation.y = t * 2.5; sheave.rotation.x = -t * 2; dr.rotation.z = t * .8;
    fl.forEach((f, i) => { netC.getPointAt(((t * .07) + i / 8) % 1, pp); f.position.copy(pp); });
    const k = (Math.sin(t * .7) + 1) / 2; tu.rotation.y = -.25 + k * .42; a1.rotation.z = .9 - k * .55; a2.rotation.z = 1.2 - k * .6; wr.rotation.z = -.3;   // k=1: 도르래에서 내려오는 그물 쪽 · k=0: 그물 더미 쪽
    const op = .03 + .04 * Math.max(0, Math.sin(t * 1.4)); f1.position.z = -op; f2.position.z = op; });
}
/* 연안 어선(10톤급 14.4 × 4.2m): 높은 이물 · 가운데 뒤 조타실 · 돛대와 붐 · 어창 해치 · 양승기 · 어상자 · 선상 CCTV · 타이어 방현재 · 깃발 */
export function coastFisherPrecise(o = {}) {
  const L = 14.4, W = 4.2, root = new THREE.Group(), sh = G(root), hc = '#2f6fb8';
  const { hw, deck, Z } = hullSet(sh, { L, W, T: 1.1, D0: 1.4, top: hc, bottom: '#a3282d', deckC: '#9aa3ad', fs: .42, fine: .7, raise: .45, rs: .8, rake: 1.2, bwh: .6, inn: '#e9edf2' });
  const z0 = Z(.2), z1 = Z(.42), y0 = deck(.3); wheelhouse(sh, W - 1.2, 2.0, z1 - z0, y0, (z0 + z1) / 2);
  for (const sx of [-1, 1]) B(.04, .5, z1 - z0, '#f6f7f9', sx * ((W - 1.2) / 2 + .1), y0 + 2.08, (z0 + z1) / 2, sh);
  const cc = G(sh, .6, y0 + 2.08, z1 - .3); C(.06, .06, .3, '#2b3550', 0, 0, 0, cc, 6); S(.12, '#f6f7f9', 0, .38, 0, cc, 8, 6); S(.06, '#1d2230', 0, .34, .08, cc, 6, 4);
  const mz = Z(.7); C(.08, .1, 6, '#f6f7f9', 0, deck(.7), mz, sh, 8); B(1.6, .06, .06, '#f6f7f9', 0, deck(.7) + 4.8, mz, sh);
  const bm = G(sh, 0, deck(.7) + 1.2, mz); bm.rotation.x = -.9; B(.08, .08, 4.2, '#f6f7f9', 0, 0, -2.1, bm);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(.7, .45), mat('#e2484d', { side: THREE.DoubleSide })); fl.position.set(0, deck(.7) + 5.6, mz - .35); fl.rotation.y = PI / 2; sh.add(fl);
  C(.03, .03, .8, '#f6f7f9', 0, deck(.7) + 5.2, mz, sh, 5);
  B(1.4, .25, 1.4, '#e3e6ea', 0, deck(.55), Z(.55), sh);
  const lh = G(sh, W / 2 - .7, deck(.62), Z(.62)); B(.4, .6, .4, '#3a4150', 0, 0, 0, lh); const dr = put(new THREE.CylinderGeometry(.28, .28, .3, 12), '#f2c04b', 0, .85, 0, lh); dr.rotation.z = PI / 2;
  for (let i = 0; i < 4; i++) B(.7, .32, .5, i % 2 ? '#5aa7d9' : '#ef7a32', -.8 + (i % 2) * .8, deck(.12) + Math.floor(i / 2) * .32, Z(.12), sh);
  B(.9, .5, .9, '#ef7a32', -.6, deck(.6), Z(.6), sh);
  tires(sh, hw, deck, Z, [.25, .5, .7], .2);
  addTick(root, t => { cc.rotation.y = Math.sin(t * .5) * .8; dr.rotation.x = t * 3; fl.rotation.x = Math.sin(t * 5) * .1; });
  return bobber(root, sh, .06, .02);
}
/* 전기 추진 요트(12 × 4m): 날렵한 선형 · 초록 띠 · 유선형 선실(진한 창) · 앞 유리 · 하드톱 위 태양광 · 배터리함 · 선미 수영 발판 · 난간 · 번개 표시 */
export function eYachtPrecise(o = {}) {
  const L = 12, W = 4, root = new THREE.Group(), sh = G(root), band = '#2f9e4a';
  const { hw, deck, Z } = hullSet(sh, { L, W, T: .8, D0: 1.3, top: '#f8f9fb', bottom: '#2b3550', deckC: '#c9a77a', fs: .42, fine: .62, rake: 2.4, bw: false });
  for (const sx of [-1, 1]) { const pts = []; for (let i = 0; i <= 24; i++) { const s = .02 + i / 24 * .93; pts.push(V3(sx * (hw(s) + .02), deck(s) - .45, Z(s))); } put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, .09, 4), band, 0, 0, 0, sh);
    bolt(sh, .55, sx * (hw(.3) + .04), deck(.3) - .5, Z(.3), sx * PI / 2); }
  const cz = Z(.48), cl = 4.6, cw = W - 1.1, cy = deck(.48); B(cw, 1.0, cl, '#f8f9fb', 0, cy, cz, sh);
  for (const sx of [-1, 1]) B(.04, .42, cl * .85, '#1d2a44', sx * (cw / 2 + .01), cy + .45, cz, sh);
  const ws = B(cw - .2, .9, .05, '#1d2a44', 0, cy + .8, cz + cl / 2 + .25, sh); ws.rotation.x = -.9;
  const ht = cy + 2.1; for (const sx of [-1, 1]) for (const dz of [-1.6, .6]) C(.04, .04, 1.1, '#dfe3ea', sx * (cw / 2 - .15), cy + 1.0, cz + dz, sh, 6);
  B(cw + .2, .1, 3.6, '#f8f9fb', 0, ht, cz - .4, sh); solar(sh, cw - .1, 3.2, 0, ht + .1, cz - .4, 3, 2);
  B(.9, .5, .8, '#2b3550', 0, deck(.1), Z(.1), sh); for (const y of [.15, .3]) B(.92, .05, .82, glow('#7fe08a'), 0, deck(.1) + y, Z(.1), sh);
  B(W - .5, .08, .9, '#c9a77a', 0, .35, -L / 2 - .35, sh);
  for (const sx of [-1, 1]) { const pts = []; for (let i = 0; i <= 12; i++) { const s = .55 + i / 12 * .4; pts.push(V3(sx * (hw(s) - .1), deck(s) + .45, Z(s))); } put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, .025, 4), '#dfe3ea', 0, 0, 0, sh); }
  return bobber(root, sh, .05, .015);
}
/* 해상풍력 설치선(148 × 56m, 한화오션 2025년 인도 선박 크기): 바지형 선체(다리를 내려 물 위로 올린 상태) · 격자 다리 넷과 잭 하우스 ·
   다리를 감싸 도는 주 크레인(격자 붐 · 갈고리) · 앞쪽 거주구와 헬기갑판 · 갑판 위 타워 · 나셀 · 날개 */
export function wtivPrecise(o = {}) {
  const L = 148, W = 56, root = new THREE.Group(), hc = '#f2c04b', cr = '#e2484d', lift = 14, sh = G(root, 0, lift, 0);
  const { deck, Z } = hullSet(sh, { L, W, T: 6, D0: 10.5, top: hc, bottom: '#2b3550', deckC: '#8a9096', fs: .8, fine: .5, rake: 2, bw: false });
  const lx = W / 2 - 7, legZ = [Z(.17), Z(.74)], legLen = 140, legBot = -lift - 42, legGeo = latticeGeo(8, 8, legLen, 7, .9, .45);
  for (const z of legZ) for (const sx of [-1, 1]) { const lg = put(legGeo, '#d0d4da', sx * lx, legBot, z, sh); lg.castShadow = false; B(12, 5, 12, '#c9ced6', sx * lx, legBot - 5, z, sh);
    B(13, 16, 13, '#e9eef4', sx * lx, deck(.5), z, sh); B(13.2, 1.2, 13.2, hc, sx * lx, deck(.5) + 15, z, sh); }
  const az = Z(.84), ay = deck(.85); for (let d = 0; d < 4; d++) B(W - 16 - d * 3, 3.2, 14 - d, '#f6f7f9', 0, ay + d * 3.2, az + d * .5, sh);
  B(W - 26, 1.6, .2, '#26375e', 0, ay + 3 * 3.2 + 1.2, az + 7.5 + .1, sh); for (const sx of [-1, 1]) B(.2, 1.2, 10, '#26375e', sx * ((W - 25) / 2 + .1), ay + 3 * 3.2 + 1.4, az + 1.5, sh);
  const hd = G(sh, 0, ay + 13.2 + 3, az + 6); for (const [x, z] of [[-8, -6], [8, -6], [-8, 6], [8, 6]]) strut(hd, V3(x * .7, -3, z * .6 - 4), V3(x, 0, z), .5, '#c9ced6');
  put(new THREE.CylinderGeometry(13, 13, .5, 8), '#4a5160', 0, 0, 0, hd).rotation.y = PI / 8; const hr = new THREE.Mesh(new THREE.RingGeometry(5, 5.8, 32), glow('#f2c04b')); hr.rotation.x = -PI / 2; hr.position.y = .27; hd.add(hr);
  hullText(hd, 'H', 5, 0, .28, 0, 0, '#ffffff').rotation.x = -PI / 2;
  const cx = lx, czc = legZ[0], cg = G(sh, cx, deck(.2), czc);
  put(new THREE.CylinderGeometry(9, 10, 8, 24), cr, 0, 4, 0, cg); const sl = G(cg, 0, 8, 0);
  B(16, 9, 12, cr, 0, 0, -12, sl); B(4, 3, 4, '#26375e', 7, 4, 6, sl); strut(sl, V3(-5, 9, -16), V3(0, 26, -9), 1, cr); strut(sl, V3(5, 9, -16), V3(0, 26, -9), 1, cr);
  const bm = G(sl, 0, 3, 7); const bmG = latticeGeo(6, 4, 130, 6, .6, .3, .45); const boom = put(bmG, cr, 0, 0, 0, bm); boom.castShadow = false; bm.rotation.x = .38;
  const tipL = new THREE.Vector3(), hook = G(sh); B(2.2, 2.6, 2.2, '#f2c04b', 0, -1.3, 0, hook); const hrope = put(new THREE.CylinderGeometry(.15, .15, 1, 5), '#3a4150', 0, 0, 0, sh);
  for (let i = 0; i < 3; i++) { const tw = G(sh, -18 + i * 9, deck(.33), Z(.33)); C(3.6, 4, 28, '#f4f5f2', 0, 0, 0, tw, 18); C(4.1, 4.1, .6, '#9aa3ad', 0, 0, 0, tw, 18); }
  for (let i = 0; i < 2; i++) { const n = G(sh, -16 + i * 11, deck(.6), Z(.6)); B(8, 8, 18, '#f4f5f2', 0, 1, 0, n); S(2.6, '#dfe3ea', 0, 5, 10, n, 12, 8).scale.set(1, 1, 1.4); B(6, 1, 6, hc, 0, 0, -4, n); }
  const bl = G(sh, 8, deck(.4) + 2, Z(.4)); for (let i = 0; i < 3; i++) { const b = G(bl, 0, i * 5, 0); const geo = new THREE.BoxGeometry(1, 1, 1, 1, 1, 20), p = geo.attributes.position;
      for (let k = 0; k < p.count; k++) { const u = p.getZ(k) + .5, ch = u < .08 ? 5 : 5.8 - u * 5, th = u < .08 ? 5 : Math.max(.5, 3.2 - u * 3.2); p.setXYZ(k, p.getX(k) * ch, p.getY(k) * th, u * 110 - 55); } geo.computeVertexNormals(); put(geo, '#f8f8f6', 0, 0, 0, b); }
  for (const dz of [-40, 0, 40]) for (const sx of [-1, 1]) B(.8, 15, 1.5, '#3a4150', sx * 4, -2, dz, bl);
  addTick(root, t => { sl.rotation.y = Math.sin(t * .1) * .5; sh.updateMatrixWorld(true); boom.localToWorld(tipL.set(0, 130, 0)); sh.worldToLocal(tipL);
    const hy = deck(.3) + 30 + Math.sin(t * .3) * 6; hook.position.set(tipL.x, hy, tipL.z); const d = tipL.y - hy; hrope.scale.y = Math.max(.1, d); hrope.position.set(tipL.x, hy + d / 2, tipL.z); });
  return root;
}

/* ═════════════════ 항만 크레인 2개 ═════════════════ */
/* 줄(위 끝 기준으로 늘였다 줄임) */
function ropeSet(par, pts, c = '#3a4150') { const g = G(par); for (const [x, z] of pts) { const m = put(new THREE.CylinderGeometry(.06, .06, 1, 5), c, x, 0, z, g); m.geometry.translate(0, -.5, 0); } return g; }
/* 안벽 크레인(메가맥스급): 다리 넷(바퀴 대차) · 옆 문형 보 · 위 문형 보 · 거더 둘 · 바다 쪽 붐 · A자 틀과 당김줄 · 뒤쪽 기계실 ·
   트롤리 · 운전실 · 줄 · 스프레더와 컨테이너(육지 쪽 차로 ↔ 배 위를 오감). 바다 쪽이 +Z */
export function stsPrecise(o = {}) {
  const root = new THREE.Group(), g = G(root), bl = o.color || '#2f5fb3', wh = '#e9eef4', yl = '#f2c04b';
  const RS = 30.48 / 2, LX = 9, top = 56, zb = -RS - 26, zh = RS + 2, zt = RS + 69.5 + 6;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { B(2.4, top - 2, 2.4, bl, sx * LX, 2, sz * RS, g); B(3.2, 2, 8, '#3a4150', sx * LX, 0, sz * RS, g);
    for (const dz of [-2.6, 0, 2.6]) put(new THREE.CylinderGeometry(.55, .55, 1, 10), '#26282d', sx * LX, .55, sz * RS + dz, g).rotation.z = PI / 2; }
  for (const sx of [-1, 1]) { B(2, 2.6, 2 * RS, bl, sx * LX, 14, 0, g); strut(g, V3(sx * LX, 16.6, -RS), V3(sx * LX, top - 3, RS), 1.3, bl); strut(g, V3(sx * LX, 16.6, RS), V3(sx * LX, top - 3, -RS), 1.3, bl); }
  for (const sz of [-1, 1]) B(2 * LX + 2.4, 3, 2.6, bl, 0, top - 3, sz * RS, g);
  for (const sx of [-1, 1]) B(1.8, 3.6, zh - zb, bl, sx * 3.2, top, (zb + zh) / 2, g);
  const boom = G(g, 0, top, zh); for (const sx of [-1, 1]) B(1.6, 3.2, zt - zh, bl, sx * 3.2, .2, (zt - zh) / 2, boom); B(8, .2, zt - zh, '#9aa3ad', 0, 3.3, (zt - zh) / 2, boom);
  for (let z = 8; z < zt - zh; z += 12) B(6.4, .8, .8, bl, 0, .2, z, boom);
  const ay = 84, az = RS - 6;
  for (const sx of [-1, 1]) { const xa = sx * 4.5, A = V3(xa, ay, az); strut(g, V3(sx * LX, top, RS), A, 1.7, bl); strut(g, V3(sx * LX, top, -RS), A, 1.7, bl);
    strut(g, A, V3(sx * 3.2, top + 3.4, zt - 3), .45, bl); strut(g, A, V3(sx * 3.2, top + 3.4, RS + 36), .45, bl); strut(g, A, V3(sx * 3.2, top + 3.4, zb + 3), .45, bl); }
  B(11, 2.2, 2.2, bl, 0, ay - 1.1, az, g); S(.5, glow('#ff3b3b'), 0, ay + 1.4, az, g, 6, 4);
  B(13, 7, 14, wh, 0, top + 3.6, zb + 8, g); B(13.1, 1, 14.1, bl, 0, top + 10.6, zb + 8, g);
  B(1.6, top - 18, 1.6, wh, LX + 2, 16, -RS, g);                                                            // 승강기 통
  const tr = G(g, 0, top, 0); B(8.2, 2.4, 6.5, yl, 0, 3.6, 0, tr); const cab = G(tr, -4.6, -3.2, 2.6); B(2.4, 2.6, 2.8, wh, 0, 0, 0, cab); B(2.45, 1, 2.85, '#26375e', 0, .9, 0, cab);
  const sp = G(g); B(12.2, .7, 2.5, yl, 0, 0, 0, sp); const box = boxC(sp, 12.19, o.box || '#e2484d', 0, -2.62, 0);
  const ropes = ropeSet(g, [[-1.1, -1], [1.1, -1], [-1.1, 1], [1.1, 1]]);
  const zL = -4, zS = RS + 34, yHi = 50, yL = 2.65, yS = 16;
  addTick(root, t => { const k = (t % 16) / 16, e = x => x * x * (3 - 2 * x); let z, y, carry = true;
    if (k < .22) { z = zL + (zS - zL) * e(k / .22); y = yHi; } else if (k < .42) { z = zS; y = yHi - (yHi - yS) * Math.sin((k - .22) / .2 * PI); carry = (k - .22) / .2 < .5; }
    else if (k < .64) { z = zS + (zL - zS) * e((k - .42) / .22); y = yHi; carry = false; } else { z = zL; y = yHi - (yHi - yL) * Math.sin((k - .64) / .36 * PI); carry = (k - .64) / .36 > .5; }
    tr.position.z = z; sp.position.set(0, y + 2.6, z); box.visible = carry; ropes.position.set(0, top + 3.6, z); ropes.scale.y = Math.max(.1, top + 3.6 - (y + 3.3)); });
  return root;
}
/* 자동화 장치장 크레인(레일 간격 30m · 양정 18m · 5단 위 1단): 양쪽 다리 틀(대차) · 위 끝보 · 주 거더 둘 · 트롤리 · 줄 · 스프레더 ·
   전기실 · 케이블 릴 · 아래 컨테이너 줄(1열). 레일은 Z 방향 양쪽(z = ±15), 크레인은 X 방향으로 다님 */
export function yardPrecise(o = {}) {
  const root = new THREE.Group(), g = G(root), bl = o.color || '#2f5fb3', yl = '#f2c04b', RS = 15, LX = 6, HT = 22, r = seeded(5);
  for (const sz of [-1, 1]) { for (const sx of [-1, 1]) { B(1.4, HT - 1.6, 1.4, bl, sx * LX, 1.6, sz * RS, g); strut(g, V3(sx * LX, 2, sz * RS), V3(0, HT - .5, sz * RS), .7, bl); }
    B(2 * LX + 3, 1.6, 1.8, bl, 0, 0, sz * RS, g); for (const sx of [-1, 1]) for (const dx of [-1, 1]) put(new THREE.CylinderGeometry(.45, .45, .8, 10), '#26282d', sx * LX + dx * 1.2, .45, sz * RS, g).rotation.x = PI / 2;
    B(2 * LX + 1.4, 2.6, 1.6, bl, 0, HT, sz * RS, g); }
  for (const sx of [-1, 1]) B(1.2, 3, 2 * RS + 1.6, bl, sx * 2.4, HT + .2, 0, g);
  B(5, 3, 3, '#e9eef4', 0, HT + 2.6, -RS, g); B(5.05, .3, 3.05, '#2b3550', 0, HT + 5.6, -RS, g); const reel = G(g, -LX - 1.4, 3.2, -RS); put(new THREE.CylinderGeometry(2.4, 2.4, .5, 20), '#3a4150', 0, 0, 0, reel).rotation.z = PI / 2;
  if (o.stack !== false) for (let i = 0; i < 9; i++) { const z = -11 + i * 2.75, n = 1 + Math.floor(r() * 4); for (let k = 0; k < n; k++) boxC(g, 12.19, PAL[Math.floor(r() * PAL.length)], 0, k * 2.6, z); }
  const tr = G(g, 0, HT + 3.2, 0); B(6.6, 2.2, 5, yl, 0, 0, 0, tr); B(6.7, .3, 5.1, '#3a4150', 0, 2.2, 0, tr);
  const sp = G(g); B(12.2, .6, 2.5, yl, 0, 0, 0, sp); const box = boxC(sp, 12.19, o.box || '#2f9e9a', 0, -2.62, 0);
  const ropes = ropeSet(g, [[-1, -.8], [1, -.8], [-1, .8], [1, .8]]);
  const zA = -11 + 2.75, zB = 11 - 2.75;
  addTick(root, t => { const k = (t % 12) / 12, e = x => x * x * (3 - 2 * x), lo = 18 - 12; let z, y;
    if (k < .3) { z = zA + (zB - zA) * e(k / .3); y = 18; } else if (k < .5) { z = zB; y = 18 - (18 - lo) * Math.sin((k - .3) / .2 * PI); }
    else if (k < .8) { z = zB + (zA - zB) * e((k - .5) / .3); y = 18; } else { z = zA; y = 18 - (18 - lo) * Math.sin((k - .8) / .2 * PI); }
    tr.position.z = z; sp.position.set(0, y + 2.6, z); ropes.position.set(0, HT + 3.2, z); ropes.scale.y = Math.max(.1, HT + 3.2 - (y + 3.2)); reel.rotation.x = t * .3; });
  return root;
}

/* ═════════════════ 차량 2개 ═════════════════ */
/* 비행기(중형 여객기: 길이 37.6m · 날개 폭 35.8m): 원통 동체 · 둥근 기수와 조종석 창 · 위로 올라가는 꼬리 · 뒤로 젖힌 낮은 날개(상반각 · 날개 끝) ·
   날개 밑 엔진 둘 · 수직 꼬리날개 · 수평 꼬리날개 · 객실 창 띠. 기수가 +Z */
export function planePrecise(o = {}) {
  const root = new THREE.Group(), g = G(root), wh = '#f6f7f9', bl = o.tail || '#2f6fb8', gy = '#d5dbe3', R = 1.98, z0 = -9.6, z1 = 12.6;
  put(new THREE.CylinderGeometry(R, R, z1 - z0, 22), wh, 0, 0, (z0 + z1) / 2, g).rotation.x = PI / 2;
  const nose = S(R, wh, 0, 0, z1, g, 22, 14); nose.scale.set(1, 1, 2.2);
  const tg = new THREE.CylinderGeometry(.42, R, 11, 22, 8); tg.rotateX(-PI / 2); tg.translate(0, 0, z0 - 5.5); const tp = tg.attributes.position;
  for (let i = 0; i < tp.count; i++) { const z = tp.getZ(i); if (z < z0) tp.setY(i, tp.getY(i) + (z0 - z) / 11 * 1.5); } tg.computeVertexNormals(); put(tg, wh, 0, 0, 0, g);
  const cw = B(2.1, .34, .05, '#26375e', 0, 1.05, z1 + 3.35, g); cw.rotation.x = -1.0;
  for (const sx of [-1, 1]) { B(.02, .3, 21, '#26375e', sx * 1.93, .35, 1.6, g); B(.02, .14, 30, bl, sx * 1.96, -.2, -1, g); }
  const wsh = new THREE.Shape(); wsh.moveTo(1.2, -2.5); wsh.lineTo(17.9, 5.3); wsh.lineTo(17.9, 6.9); wsh.lineTo(1.2, 4.6); wsh.closePath();
  const wg = new THREE.ExtrudeGeometry(wsh, { depth: .38, bevelEnabled: false }); wg.rotateX(-PI / 2);
  const hsh = new THREE.Shape(); hsh.moveTo(.6, 15.8); hsh.lineTo(6.3, 18.6); hsh.lineTo(6.3, 19.9); hsh.lineTo(.6, 19.4); hsh.closePath();
  const hg = new THREE.ExtrudeGeometry(hsh, { depth: .2, bevelEnabled: false }); hg.rotateX(-PI / 2);
  for (const sx of [-1, 1]) { const side = G(g); side.scale.x = sx;
    const w = put(wg, gy, 0, -1.25, 0, side); w.rotation.z = .08; const wl = B(.15, 1.6, 1.4, bl, 17.85, -.4, -6.2, side); wl.rotation.z = -.25;
    const en = G(side, 5.75, -2.35, 1.4); put(new THREE.CylinderGeometry(1.05, .85, 4.3, 18), '#dfe3ea', 0, 0, 0, en).rotation.x = PI / 2;
    const ia = new THREE.Mesh(new THREE.CircleGeometry(.92, 18), mat('#2b2f36')); ia.position.z = 2.16; en.add(ia); B(.3, 1.1, 2.8, gy, 0, .8, -.6, en);
    put(hg, gy, 0, 1.0, 0, side).rotation.z = .05; }
  const vs = new THREE.Shape(); vs.moveTo(-11.8, 1.2); vs.lineTo(-17.8, 7.6); vs.lineTo(-20.3, 7.6); vs.lineTo(-20.2, 1.8); vs.closePath();
  const vg = new THREE.ExtrudeGeometry(vs, { depth: .34, bevelEnabled: false }); vg.rotateY(-PI / 2); vg.translate(.17, 0, 0); put(vg, bl, 0, 0, 0, g);
  if (o.gear) { for (const [x, z, n] of [[0, z1 + 1.2, 1], [-3.8, -1.2, 2], [3.8, -1.2, 2]]) { C(.12, .12, 1.4, '#9aa3ad', x, -R - 1.2, z, g, 6); for (let k = 0; k < n; k++) wheel(g, .55, .4, x + (k - (n - 1) / 2) * .5, -R - 1.4, z); } }
  return root;
}
/* 푸드트럭(6 × 2.2 × 3m): 앞 운전석(앞 유리 · 전조등 · 범퍼 · 거울) · 뒤 판매칸 · 옆 판매창과 위로 올린 줄무늬 차양 · 받침대 · 차림표 · 지붕 간판 · 바퀴. 앞이 +Z, 판매창은 오른쪽(+X) */
export function foodTruckPrecise(o = {}) {
  const root = new THREE.Group(), g = G(root), wh = '#ffffff', or = '#ef7a32';
  for (const sx of [-1, 1]) { wheel(g, .4, .28, sx * .96, .4, 1.95); wheel(g, .4, .28, sx * .96, .4, -1.75); }
  B(2.1, .3, 5.9, '#3a4150', 0, .35, 0, g);
  B(2.1, 1.0, 1.3, wh, 0, .55, 2.35, g); B(2.1, .85, .95, wh, 0, 1.55, 2.2, g); const ws = B(1.9, .8, .05, '#26375e', 0, 1.6, 2.72, g); ws.rotation.x = -.35;
  for (const sx of [-1, 1]) { B(.04, .5, .7, '#26375e', sx * 1.06, 1.75, 2.2, g); S(.1, glow('#fff4d6'), sx * .78, .85, 3.0, g, 8, 6); B(.08, .25, .14, '#2b2f36', sx * 1.18, 1.75, 2.65, g); }
  B(2.15, .25, .16, '#3a4150', 0, .3, 3.02, g); B(1.2, .25, .04, '#4a5160', 0, .62, 3.01, g);
  B(2.2, 2.35, 4.7, wh, 0, .6, -.65, g); B(2.22, .28, 4.72, or, 0, 2.62, -.65, g); B(2.22, .22, 4.72, or, 0, .62, -.65, g);
  B(.04, 1.0, 2.4, '#2b3550', 1.11, 1.3, -.7, g); B(.4, .05, 2.4, '#c9a77a', 1.3, 1.28, -.7, g);
  const stripe = tex((c, W, Hh) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#ffffff' : or; c.fillRect(i * W / 8, 0, W / 8, Hh); } }, 256, 32);
  const aw = G(g, 1.11, 2.35, -.7); const am = new THREE.Mesh(new THREE.BoxGeometry(1.1, .05, 2.6), [mat(or), mat(or), new THREE.MeshLambertMaterial({ map: stripe }), mat(or), mat(or), mat(or)]); am.position.x = .55; aw.add(am); aw.rotation.z = .3;
  for (const dz of [-1.25, 1.25]) strut(g, V3(1.11, 1.5, -.7 + dz), V3(2.15, 2.6, -.7 + dz), .04, '#9aa3ad');
  const menu = tex((c, W, Hh) => { c.fillStyle = '#1d2a44'; c.fillRect(0, 0, W, Hh); c.fillStyle = '#f2c04b'; c.font = '900 30px "Noto Sans KR",sans-serif'; c.textAlign = 'center'; c.fillText('차림표', W / 2, 38);
    c.fillStyle = '#ffffff'; c.font = '700 22px "Noto Sans KR",sans-serif'; c.textAlign = 'left'; ['어묵꼬치', '오징어구이', '새우튀김', '식혜'].forEach((s, i) => c.fillText(s, 14, 78 + i * 32)); }, 160, 210);
  const mm = new THREE.Mesh(new THREE.PlaneGeometry(.6, .8), new THREE.MeshBasicMaterial({ map: menu })); mm.position.set(1.115, 1.5, -2.4); mm.rotation.y = PI / 2; g.add(mm);
  B(1.6, .45, .1, '#2b3550', 0, 2.95, .9, g); sign(g, '바다 간식', 1.5, .38, 0, 3.17, .96, 0, or, '#ffffff');
  return root;
}

/* ═════════════════ 시설 6개 ═════════════════ */
/* 휘어진 선을 따라 단면을 늘여 만든 면 */
function sweepGeo(cv, prof, n) {
  const pos = [], fr = []; for (let i = 0; i <= n; i++) { const u = i / n, c = cv.getPointAt(u), t = cv.getTangentAt(u).setY(0).normalize(); fr.push([c, V3(-t.z, 0, t.x)]); }
  const P = (i, j) => { const [c, nr] = fr[i], [of, y] = prof[j]; return [c.x + nr.x * of, y, c.z + nr.z * of]; };
  for (let i = 0; i < n; i++) for (let j = 0; j < prof.length - 1; j++) { const a = P(i, j), b = P(i + 1, j), c = P(i + 1, j + 1), d = P(i, j + 1); pos.push(...a, ...b, ...c, ...a, ...c, ...d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return { g, fr };
}
/* 테트라포드(다리 넷) */
function tetrapodGeo(s = 1) { const gs = [], dirs = [V3(0, 1, 0)]; for (let k = 0; k < 3; k++) { const a = k * 2 * PI / 3; dirs.push(V3(Math.sin(1.9106) * Math.cos(a), Math.cos(1.9106), Math.sin(1.9106) * Math.sin(a))); }
  for (const d of dirs) { const c = new THREE.CylinderGeometry(.42 * s, .72 * s, 1.5 * s, 8); c.translate(0, .75 * s, 0); c.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), d)); gs.push(c); } return merge(gs); }
/* 방파제(길이 200m): 경사제 단면(항내 쪽 사석 · 마루 도로 · 바다 쪽 파라펫 벽 · 바다 쪽 경사면) · 바다 쪽 테트라포드 세 줄 · 항내 쪽 큰 돌 · 끝 등대 */
export function breakwaterPrecise(o = {}) {
  const g = new THREE.Group(), L = o.L || 200, r = seeded(8);
  const cv = new THREE.CatmullRomCurve3([[-L / 2, 0], [-L / 6, 10], [L / 6, 6], [L / 2, -14]].map(([x, z]) => V3(x, 0, z)));
  const PR = [[-17, -3], [-12, 0], [-7, 4.2], [-5, 4.5], [3, 4.5], [3, 7.6], [5, 7.6], [5.5, 6], [18, -3]], N = 60;
  const parts = [[0, 2, '#8f939b'], [2, 4, '#c9ccd2'], [4, 7, '#d8dade'], [7, 8, '#7f858e']]; let FR;
  for (const [a, b, c] of parts) { const { g: geo, fr } = sweepGeo(cv, PR.slice(a, b + 1), N); FR = fr; put(geo, mat(c, { side: THREE.DoubleSide }), 0, 0, 0, g); }
  for (const i of [0, N]) { const [c, nr] = FR[i], t = new THREE.Vector3().crossVectors(nr, V3(0, 1, 0)); const sh = new THREE.Shape(PR.map(([x, y]) => new THREE.Vector2(x, y)));
    const cg = new THREE.ShapeGeometry(sh); cg.applyMatrix4(new THREE.Matrix4().makeBasis(nr, V3(0, 1, 0), t).setPosition(c)); put(cg, mat('#b8bcc3', { side: THREE.DoubleSide }), 0, 0, 0, g); }
  const at = (u, of) => { const c = cv.getPointAt(u), t = cv.getTangentAt(u).setY(0).normalize(); return V3(c.x - t.z * of, 0, c.z + t.x * of); };
  const tg = tetrapodGeo(1.3), nT = 3 * 72, im = new THREE.InstancedMesh(tg, mat('#d3d5d9'), nT), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(); let k = 0;
  for (let row = 0; row < 3; row++) for (let i = 0; i < 72; i++) { const of = 7.6 + row * 3.6 + (r() - .5), u = (i + .5 * (row % 2) + r() * .3) / 72, p = at(Math.min(.999, u), of); p.y = 6 - (of - 5.5) * (9 / 12.5) + .9;
    Q.setFromEuler(E.set(r() * 6, r() * 6, r() * 6)); M.compose(p, Q, V3(1, 1, 1)); im.setMatrixAt(k++, M); }
  im.castShadow = true; im.receiveShadow = true; g.add(im);
  const rg = new THREE.IcosahedronGeometry(1.2, 0), nR = 2 * 70, rm = new THREE.InstancedMesh(rg, mat('#7d8188'), nR); k = 0;
  for (let row = 0; row < 2; row++) for (let i = 0; i < 70; i++) { const of = -8.5 - row * 2.6, u = (i + r() * .5) / 70, p = at(Math.min(.999, u), of); p.y = (of > -12 ? (of + 12) / 5 * 4.2 : 0) + .4;
    const s = .7 + r() * .6; Q.setFromEuler(E.set(r() * 6, r() * 6, r() * 6)); M.compose(p, Q, V3(s, s * .8, s)); rm.setMatrixAt(k++, M); }
  rm.castShadow = true; g.add(rm);
  if (o.light !== false) { const p = at(.985, -1), lt = G(g, p.x, 4.5, p.z); C(1.1, 1.4, 8, '#e2484d', 0, 0, 0, lt, 12); C(1.15, 1.15, 1, '#ffffff', 0, 4, 0, lt, 12); C(.7, .7, 1.2, '#2b3550', 0, 8, 0, lt, 10);
    const lm = S(.45, glow('#ff4b3b'), 0, 8.7, 0, lt, 8, 6); addTick(g, t => { lm.visible = (t % 4) < .6; }); }
  return g;
}
/* 해상 구조물(소형 재킷 플랫폼, 상판 폭 15m): 기울어진 다리 넷과 X자 가새(노란 재킷) · 아래 · 위 갑판 · 기둥 · 기계 모듈 둘 · 회전 크레인(격자 붐) · 보트 접안대 · 난간 · 항해등 */
export function rigPrecise(o = {}) {
  const root = new THREE.Group(), g = G(root), jc = o.jacket || '#f2c04b', dk = '#9aa3b0', bot = -6, top = 12, sb = 9.5, st = 6.5;
  const P = (i, y) => { const s = sb + (st - sb) * (y - bot) / (top - bot), sx = (i === 0 || i === 3) ? -1 : 1, sz = i < 2 ? -1 : 1; return V3(sx * s, y, sz * s); }, gs = [];
  for (let i = 0; i < 4; i++) gs.push(strutG(P(i, bot), P(i, top), 1.1));
  const lv = [bot, 0, 6, top]; for (let l = 0; l < lv.length; l++) for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; gs.push(strutG(P(i, lv[l]), P(j, lv[l]), .5)); if (l < lv.length - 1) { gs.push(strutG(P(i, lv[l]), P(j, lv[l + 1]), .4)); gs.push(strutG(P(j, lv[l]), P(i, lv[l + 1]), .4)); } }
  put(merge(gs), jc, 0, 0, 0, g);
  B(15, .6, 15, dk, 0, top, 0, g); B(16, .6, 16, dk, 0, top + 5.4, 0, g); for (const [x, z] of [[-6.5, -6.5], [6.5, -6.5], [-6.5, 6.5], [6.5, 6.5]]) C(.5, .5, 4.8, jc, x, top + .6, z, g, 10);
  const dy = top + 6; B(8, 4.5, 6, '#e9eef4', -3, dy, -4, g); B(7.9, .6, .05, '#26375e', -3, dy + 3, -.98, g); B(5, 3.2, 6, '#c9ced6', 4, dy, 3.5, g); B(1, 2.1, .05, '#4a5160', 4, dy, .48, g);
  for (const sz of [-1, 1]) { B(16, .08, .08, jc, 0, dy + 1.1, sz * 8, g); B(.08, .08, 16, jc, sz * 8, dy + 1.1, 0, g); }
  const cr = G(g, 5.2, dy, -5.2); C(.9, 1.1, 3.4, '#ef7a32', 0, 0, 0, cr, 12); const sl = G(cr, 0, 3.4, 0); B(2, 1.8, 2.6, '#ef7a32', 0, 0, .4, sl); B(1.2, .8, .05, '#26375e', .3, 1, 1.71, sl);
  const bm = G(sl, 0, .8, -.6); bm.rotation.x = -.95; put(latticeGeo(.9, .9, 16, 2, .16, .08, .45), '#ef7a32', 0, 0, 0, bm);
  const bl = G(g, -sb + 1, -1, 0); for (const dz of [-1.2, 1.2]) B(.25, 5, .25, jc, -.6, 0, dz, bl); for (const y of [0, 1.6, 3.2]) B(.25, .25, 2.6, jc, -.6, y, 0, bl);
  S(.3, glow('#ffffff'), -3, dy + 4.9, -4, g, 6, 4);
  addTick(root, t => { sl.rotation.y = Math.sin(t * .2) * 1.2; });
  return root;
}
/* 양식 관제 데크(떠 있는 사료 공급 바지, 10 × 10m): 부력관 둘 · 갑판 · 노란 난간 · 관제실(창 · 문 · 지붕 태양광 · 에어컨 · 안테나) ·
   사료 저장통 · 송풍기 · 가두리로 나가는 사료관 · 상황판 · 작업자 · 구명환 */
export function feedDeckPrecise(o = {}) {
  const root = new THREE.Group(), g = G(root), yl = '#f2c04b', D = .82;
  for (const sx of [-1, 1]) put(new THREE.CylinderGeometry(.55, .55, 10, 16), '#2b3550', sx * 4.2, 0, 0, g).rotation.x = PI / 2;
  for (const z of [-4.2, 0, 4.2]) B(10, .3, .4, '#4a5160', 0, .4, z, g); B(10, .12, 10, '#b8bec6', 0, .7, 0, g);
  const rails = [], E = 4.85; for (let i = 0; i <= 5; i++) { const a = -E + i * E * 2 / 5; for (const [x, z] of [[a, -E], [a, E], [-E, a], [E, a]]) if (!(z === E && Math.abs(x - 2) < 1)) rails.push(strutG(V3(x, D, z), V3(x, D + 1.05, z), .06)); }
  for (const y of [D + .5, D + 1.05]) for (const [a, b] of [[[-E, -E], [E, -E]], [[-E, E], [1, E]], [[3, E], [E, E]], [[-E, -E], [-E, E]], [[E, -E], [E, E]]]) rails.push(strutG(V3(a[0], y, a[1]), V3(b[0], y, b[1]), .06));
  put(merge(rails), yl, 0, 0, 0, g);
  const cx = -2.2, cz = -2.5; B(4.6, 2.6, 3.6, '#f6f7f9', cx, D, cz, g); B(4.4, .8, .05, '#26375e', cx, D + 1.4, cz + 1.82, g); B(.05, .8, 2.8, '#26375e', cx + 2.32, D + 1.4, cz, g); B(.9, 2, .05, '#4a5160', cx - 1.4, D, cz + 1.83, g);
  B(5, .12, 4, '#e3e6ea', cx, D + 2.6, cz, g); solar(g, 4.2, 3.2, cx, D + 2.85, cz, 3, 2, -.12); B(.8, .5, .5, '#c9ced6', cx + 2.5, D + .3, cz - 1, g);
  C(.05, .06, 3.4, '#9aa3ad', cx - 2, D + 2.7, cz - 1.5, g, 6); S(.1, glow('#ff3b3b'), cx - 2, D + 6.15, cz - 1.5, g, 6, 4);
  const sx0 = 2.6, sz0 = -2.4; for (const [dx, dz] of [[-.9, -.9], [.9, -.9], [-.9, .9], [.9, .9]]) C(.07, .07, 1.5, '#9aa3ad', sx0 + dx, D, sz0 + dz, g, 6);
  put(new THREE.ConeGeometry(1.3, 1.1, 18), '#e9eef4', sx0, D + 1.75, sz0, g).rotation.x = PI; C(1.3, 1.3, 2.6, '#e9eef4', sx0, D + 2.3, sz0, g, 18); C(1.32, 1.32, .35, '#2f9e9a', sx0, D + 3.6, sz0, g, 18);
  put(new THREE.ConeGeometry(1.3, .6, 18), '#e9eef4', sx0, D + 5.2, sz0, g);
  B(1.2, .9, 1, '#3a4150', sx0, D, sz0 + 1.9, g);
  for (const [dx, c] of [[-.3, '#2b2f36'], [.3, yl]]) { const crv = new THREE.CatmullRomCurve3([V3(sx0 + dx, D + .7, sz0 + 2.4), V3(sx0 + dx + .4, D + .4, 3.8), V3(sx0 + dx + 1, D + .6, 5.2), V3(sx0 + dx + 2, .2, 7.5), V3(sx0 + dx + 3.5, -.05, 11)]);
    put(new THREE.TubeGeometry(crv, 24, .09, 6), c, 0, 0, 0, g); }
  C(.05, .05, 1.6, '#4a5160', 2.8, D, 3.6, g, 6); H.screen(g, 1.8, 1.1, 2.8, D + 2.1, 3.62);
  const p = person({ color: '#ef7a32', helmet: '#ffffff' }); p.position.set(.4, D, 1.6); p.rotation.y = PI * .8; g.add(p);
  const lr = put(new THREE.TorusGeometry(.32, .07, 6, 14), '#ef7a32', -E - .02, D + .8, 1.5, g); lr.rotation.y = PI / 2;
  return addTick(root, t => { g.position.y = Math.sin(t * 1.1) * .05; g.rotation.z = Math.sin(t * .8) * .008; });
}
/* 육상 변환소(변전소 구역 40 × 30m): 자갈 바닥 · 울타리 · 제어동(창 · 문 · 간판) · 변압기 둘(방열판 · 보존 탱크 · 애자) · 격자 철골 가대 · 애자 줄 · 연결 전선 */
export function converterPrecise(o = {}) {
  const g = new THREE.Group(), Wx = 40, Dz = 30, st = '#8d99a6', wh = '#e9eef4';
  B(Wx, .2, Dz, '#b9bcc2', 0, 0, 0, g);
  const fg = [], hx = Wx / 2 - .3, hz = Dz / 2 - .3; for (let x = -hx; x <= hx + .01; x += 4) for (const z of [-hz, hz]) fg.push(strutG(V3(x, .2, z), V3(x, 2.6, z), .1)); for (let z = -hz; z <= hz + .01; z += 4) for (const x of [-hx, hx]) fg.push(strutG(V3(x, .2, z), V3(x, 2.6, z), .1));
  for (const y of [.4, 2.5]) for (const [a, b] of [[[-hx, -hz], [hx, -hz]], [[-hx, hz], [-4, hz]], [[4, hz], [hx, hz]], [[-hx, -hz], [-hx, hz]], [[hx, -hz], [hx, hz]]]) fg.push(strutG(V3(a[0], y, a[1]), V3(b[0], y, b[1]), .06));
  put(merge(fg), '#9aa3ad', 0, 0, 0, g); for (const [a, b] of [[[-hx, -hz], [hx, -hz]], [[-hx, -hz], [-hx, hz]], [[hx, -hz], [hx, hz]]]) { const len = Math.hypot(b[0] - a[0], b[1] - a[1]); const pl = new THREE.Mesh(new THREE.PlaneGeometry(len, 2.1), mat('#9aa3ad', { transparent: true, opacity: .25, side: THREE.DoubleSide })); pl.position.set((a[0] + b[0]) / 2, 1.45, (a[1] + b[1]) / 2); pl.rotation.y = a[0] === b[0] ? PI / 2 : 0; g.add(pl); }
  const bx = -11, bz = -7; B(13, 5, 9, wh, bx, .2, bz, g); B(12, .9, .05, '#26375e', bx, 3, bz + 4.52, g); B(1.6, 2.3, .05, '#4a5160', bx + 4, .2, bz + 4.53, g); B(3, 1, 2.4, '#c9ced6', bx - 3, 5.2, bz, g);
  sign(g, '변환소', 3.2, .8, bx - 2, 4.4, bz + 4.56);
  const bush = [];
  for (const tx of [5, 15]) { const t = G(g, tx, .2, -6); B(6.4, .3, 5, '#c9ced6', 0, 0, 0, t); B(4.8, 3.6, 3, st, 0, .3, 0, t);
    for (let k = 0; k < 7; k++) for (const sz of [-1, 1]) B(.08, 2.8, .9, '#7d8896', -2.1 + k * .7, .6, sz * 1.95, t);
    put(new THREE.CylinderGeometry(.5, .5, 3, 12), st, 0, 4.7, -1, t).rotation.z = PI / 2; for (const dx of [-1, 1]) B(.12, .8, .12, st, dx * 1.2, 3.9, -1, t);
    for (let k = 0; k < 3; k++) { const x = -1.2 + k * 1.2; C(.11, .16, 1.8, '#8b5a3c', x, 3.9, .7, t, 8); for (let d = 0; d < 5; d++) C(.22, .22, .06, '#8b5a3c', x, 4.1 + d * .3, .7, t, 10); bush.push(V3(tx + x, .2 + 5.7, -6 + .7)); } }
  const gz = 6, gh = 12, post = latticeGeo(1.2, 1.2, gh, 1.5, .16, .08); for (const x of [-1, 10, 21]) put(post, '#9aa3ad', x, .2, gz, g);
  const beam = latticeGeo(1, 1, 22, 1.5, .14, .07); beam.rotateZ(-PI / 2); put(beam, '#9aa3ad', -1, .2 + gh, gz, g);
  const wires = []; let k = 0; for (const tx of [5, 15]) for (let p2 = 0; p2 < 3; p2++) { const x = tx - 1.2 + p2 * 1.2, iz = gz; C(.12, .12, 1.4, '#d9d2c3', x, .2 + gh - 1.9, iz, g, 8); for (let d = 0; d < 5; d++) C(.25, .25, .05, '#d9d2c3', x, .2 + gh - 1.85 + d * .28, iz, g, 10);
    wires.push(strutG(V3(x, .2 + gh - 1.9, iz), bush[k++], .06)); wires.push(strutG(V3(x, .2 + gh - .4, iz), V3(x + 1, .2 + gh + 3, iz + 12), .05)); }
  put(merge(wires), '#3a4150', 0, 0, 0, g);
  return g;
}
/* 날개(길이 len, 뿌리 원통 쪽이 0, 끝이 +Z) */
function bladeGeo(len) { const geo = new THREE.BoxGeometry(1, 1, 1, 1, 1, 24), p = geo.attributes.position;
  for (let k = 0; k < p.count; k++) { const u = p.getZ(k) + .5, ch = u < .06 ? 5.2 : u < .22 ? 5.2 + (u - .06) / .16 * .9 : Math.max(.7, 6.1 - (u - .22) / .78 * 5.4), th = u < .06 ? 5.2 : Math.max(.35, 5.2 - (u - .06) * 9); p.setXYZ(k, p.getX(k) * ch, p.getY(k) * th, u * len); }
  geo.computeVertexNormals(); return geo; }
/* 풍력 기자재 적치장(지원 항만 160 × 110m): 콘크리트 바닥과 노란 구획선 · 날개 셋(117m, 운반 받침) · 누운 타워 마디 셋(이음 띠 · 받침) · 선 전이부 둘 · 나셀 둘(허브) */
export function windStockPrecise(o = {}) {
  const g = new THREE.Group(), yl = '#f2c04b', wh = '#f4f4f2';
  B(160, 2, 130, '#c7ccd4', 0, -2, 0, g); for (const [w, d, x, z] of [[150, .4, 0, 62], [150, .4, 0, -62], [.4, 124, -72, 0], [.4, 124, 72, 0], [.4, 124, -18, 0]]) B(w, .02, d, yl, x, 0, z, g);
  const bg = bladeGeo(117);
  for (let i = 0; i < 3; i++) { const x = -60 + i * 13, bl = G(g, x, 3.6, -58); put(bg, wh, 0, 0, 0, bl); put(new THREE.CylinderGeometry(2.7, 2.7, 1, 20), '#9aa3ad', 0, 0, -.4, bl).rotation.x = PI / 2;
    B(7, 3.6, 3, yl, 0, -3.6, 2, bl); B(5, 2.2, 2.5, yl, 0, -3.6, 80, bl); }
  for (let i = 0; i < 3; i++) { const tw = G(g, 22 + i * 12, 4.6, 26); put(new THREE.CylinderGeometry(4, 4.4, 30, 22), wh, 0, 0, 0, tw).rotation.z = PI / 2;
    for (const dx of [-15, 15]) put(new THREE.CylinderGeometry(4.5, 4.5, .5, 22), '#9aa3ad', dx, 0, 0, tw).rotation.z = PI / 2; for (const dx of [-10, 10]) B(3, 1.6, 9, yl, dx, -4.6, 0, tw); }
  for (let i = 0; i < 2; i++) { const tp = G(g, 26 + i * 16, 0, -22); C(4.5, 4.5, 15, yl, 0, 0, 0, tp, 22); C(6.5, 6.5, .6, '#9aa3ad', 0, 11, 0, tp, 22); C(4.7, 4.7, .5, '#9aa3ad', 0, 14.5, 0, tp, 22); }
  for (let i = 0; i < 2; i++) { const n = G(g, 58 + i * 0, 0, -36 + i * 30); B(9, 1.2, 22, yl, 0, 0, 0, n); B(8, 8, 20, wh, 0, 1.2, 0, n); B(8.05, .6, 20.05, '#2f6fb8', 0, 6.4, 0, n);
    S(3.2, wh, 0, 5.2, 12, n, 14, 10).scale.set(1, 1, 1.3); }
  return g;
}
/* 크루즈 터미널(100 × 60m, 높이 20m): 1층 기단 · 유리 커튼월 대합실 · 물결 지붕 · 기둥 · 바다 쪽 탑승교 둘 · 육지 쪽 입구 캐노피 · 간판 · 깃대. 바다 쪽이 +Z */
export function cruiseTerminalPrecise(o = {}) {
  const g = new THREE.Group(), Wx = 100, Dz = 60, wh = '#f4f6f8', rf = o.roof || '#d23b3b';
  B(Wx, 4, Dz, wh, 0, 0, 0, g); for (const sz of [-1, 1]) B(Wx - 6, 2.4, .1, '#9fd0f0', 0, .8, sz * (Dz / 2 + .02), g);
  const gt = tex((c, W, Hh) => { c.fillStyle = '#7fb8de'; c.fillRect(0, 0, W, Hh); c.fillStyle = '#a8d4ef'; c.fillRect(0, 0, W, Hh * .45); c.strokeStyle = '#e9eef4'; c.lineWidth = 6; c.strokeRect(0, 0, W, Hh); c.beginPath(); c.moveTo(0, Hh / 2); c.lineTo(W, Hh / 2); c.stroke(); }, 64, 64);
  gt.wrapS = gt.wrapT = THREE.RepeatWrapping; gt.repeat.set(24, 4); const gm = new THREE.MeshLambertMaterial({ map: gt }), wm = mat(wh);
  put(new THREE.BoxGeometry(Wx - 6, 10, Dz - 6), [gm, gm, wm, wm, gm, gm], 0, 4 + 5, 0, g);
  const rg = new THREE.PlaneGeometry(Wx + 8, Dz + 8, 48, 1); rg.rotateX(-PI / 2); const rp = rg.attributes.position; for (let i = 0; i < rp.count; i++) rp.setY(i, 16.6 + 2.4 * Math.sin((rp.getX(i) / (Wx + 8) + .25) * PI * 2));
  rg.computeVertexNormals(); put(rg, mat(rf, { side: THREE.DoubleSide }), 0, 0, 0, g);
  for (const sz of [-1, 1]) { const pts = []; for (let i = 0; i <= 48; i++) { const x = -(Wx + 8) / 2 + i * (Wx + 8) / 48; pts.push(V3(x, 16.6 + 2.4 * Math.sin((x / (Wx + 8) + .25) * PI * 2), sz * (Dz + 8) / 2)); } put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, .55, 6), rf, 0, 0, 0, g);
    for (let x = -Wx / 2; x <= Wx / 2 + .1; x += 12.5) C(.35, .35, 16.6 + 2.4 * Math.sin((x / (Wx + 8) + .25) * PI * 2) - 4, '#c9ced6', x, 4, sz * (Dz / 2 + 2.5), g, 8); }
  for (const bx of [-25, 25]) { const zz = Dz / 2 + 13; B(3.4, 3.4, 26, wh, bx, 7, zz, g); for (const sx of [-1, 1]) B(.05, 1.1, 24, '#26375e', bx + sx * 1.72, 8.6, zz, g);
    for (const dz of [-6, 6]) C(.45, .45, 7, '#9aa3ad', bx, 0, zz + dz, g, 8); B(4.4, 4, 3.4, '#c9ced6', bx, 6.8, Dz / 2 + 27.5, g); }
  for (const [x, z] of [[-11, -Dz / 2 - 7], [11, -Dz / 2 - 7]]) C(.35, .35, 5, '#c9ced6', x, 0, z, g, 8); B(26, .5, 9, '#e3e6ea', 0, 5, -Dz / 2 - 4, g);
  sign(g, '크루즈 터미널', 22, 3, 0, 13, -Dz / 2 + 2.95, PI, '#ffffff', '#1d2a44');
  for (let i = 0; i < 3; i++) { const x = -40 + i * 5, z = -Dz / 2 - 10; C(.1, .12, 12, '#dfe3ea', x, 0, z, g, 6); const fl = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.5), mat(PAL[i * 2], { side: THREE.DoubleSide })); fl.position.set(x + 1.2, 11, z); g.add(fl); }
  return g;
}

/* ═════════════════ 견본실에 바꿔 끼울 목록 ═════════════════ */
const RB = '(다시 만듦 2026-12-12 재검토) ';
export const REMAKE2 = {
  'nature.fish': { make: fishPrecise, desc: RB + '방추형 몸통에 꼬리지느러미를 붙임 · 등 · 가슴 · 뒷지느러미 · 눈 · 꼬리 흔들기' },
  'office.sink': { make: sinkPrecise, desc: RB + '하부장 · 상판 · 개수대 · 수전 · 커피 머신 · 벽 타일 · 벽에 붙은 상부장과 밑 조명. 기본 3m', basis: '가정값: 길이 3m · 깊이 0.65m · 높이 2.4m(벽 포함)' },
  'office.rack': { make: serverRackPrecise, desc: RB + '42U 표준 랙. 앞면 장치 칸과 표시등이 깜빡임 · 위 노란 띠 · 번호판', basis: '42U 표준 서버 랙: 높이 약 2.0m · 폭 0.6m · 깊이 1.2m' },
  'office.serverRoom': { make: serverRoomPrecise, desc: RB + '42U 랙 두 줄이 앞면을 마주 봄 · 가운데 냉복도(바닥판 · 빛줄) · 양 끝 유리문 · 위 케이블 선반', basis: '42U 랙(높이 2.0m · 폭 0.6m) 6대씩 두 줄, 냉복도 폭 1.2m(가정값)' },
  'office.desk': { make: deskPrecise, desc: RB + '상판 · 양옆 다리 틀 · 가림판 · 바퀴 달린 서랍장', basis: '1.4 × 0.75m, 높이 0.72m(일반 사무 책상)' },
  'office.chair': { make: chairPrecise, desc: RB + '쌓는 의자: 좌판 · 등판 · 쇠 다리 넷. 색 네 가지', basis: '가정값: 좌판 높이 0.45m · 전체 높이 약 0.8m' },
  'office.meeting': { make: meetingPrecise, desc: RB + '나무 상판 · 판형 다리 둘 · 전원함 · 양쪽 회의 의자(바퀴 · 팔걸이)' },
  'office.lounge': { make: loungePrecise, desc: RB + '둥근 탁자(기둥 다리) · 통 모양 1인 의자 셋', basis: '가정값: 탁자 지름 1.2m · 높이 0.72m' },
  'ship.small': { make: smallBoatPrecise, desc: RB + '실제 선형 · 현장벽 · 뒤쪽 조타실 · 마스트(레이더 · 등) · 앞 해치 · 타이어 방현재 · 구명환. 선체 색을 고름' },
  'ship.eferry': { make: eFerryPrecise, desc: RB + '쌍동선 · 2층 객실(긴 창 띠) · 조타실 · 지붕 태양광 · 초록 띠 · 번개 표시 · 배터리실 · 충전 연결구' },
  'ship.seiner': { make: seinerPrecise, desc: RB + '대형선망 본선: 앞쪽 상부구조 · 망루 마스트 · 우현 위로 기운 붐과 그물 끌어올림 도르래 · 바다에서 도르래를 거쳐 갑판 그물 더미로 이어지는 그물 · 우현 뱃전의 작업용 로봇팔(그물을 받아 펴 놓음) · 죔줄 드럼 · 선미 보조선',
    variants: [{ label: '바다 그물 포함', o: {} }, { label: '배만', o: { net: false } }] },
  'ship.fisher': { make: coastFisherPrecise, desc: RB + '높은 이물 · 조타실 · 돛대와 붐 · 깃발 · 어창 해치 · 양승기 · 어상자 · 선상 CCTV · 타이어 방현재' },
  'ship.eYacht': { make: eYachtPrecise, desc: RB + '날렵한 선형 · 초록 띠 · 선실 · 앞 유리 · 하드톱 태양광 · 배터리함 · 수영 발판 · 난간 · 번개 표시' },
  'ship.wtiv': { make: wtivPrecise, desc: RB + '다리를 내려 선체를 물 위로 올린 상태 · 격자 다리 넷과 잭 하우스 · 다리를 감싸 도는 주 크레인(격자 붐 · 갈고리) · 거주구와 헬기갑판 · 갑판 위 타워 · 나셀 · 날개',
    basis: '한화오션이 2025년 카델라에 인도한 설치선: 길이 148m · 폭 56m · 최대 2,600톤 인양 · 15MW 터빈 5기 적재 · 수심 65m까지 설치. 다리 길이(140m) · 크레인 붐(130m) · 거주구는 가정값' },
  'equip.sts': { make: stsPrecise, desc: RB + '다리 넷(대차) · 옆 문형 보 · 거더 둘 · 바다 쪽 붐 · A자 틀과 당김줄 · 기계실 · 트롤리 · 운전실 · 스프레더. 컨테이너가 육지 쪽 차로와 배 위를 오감',
    basis: 'Liebherr 메가맥스 안벽 크레인(미국 Maher 터미널): 레일 간격 30.48m · 뒤쪽 팔 22.9m · 바다 쪽 팔 69.5m · 레일 위 양정 53.34m. 다리 간격 18m · 옆 보 높이 14m · A자 틀 높이 84m는 가정값' },
  'equip.yard': { make: yardPrecise, desc: RB + '양쪽 다리 틀(대차) · 주 거더 둘 · 트롤리 · 스프레더 · 전기실 · 케이블 릴 · 아래 컨테이너 줄. 트롤리가 줄 사이를 오가며 내리고 올림',
    variants: [{ label: '컨테이너 줄 포함', o: {} }, { label: '크레인만', o: { stack: false } }],
    basis: '레일 간격 30m · 양정 18m · 5단 위 1단. 근거: APM 마스플락테 II 자동화 장치장 크레인(레일 간격 27.8m · 양정 18.1m · 9열), 부산신항 BNCT 자동화 장치장 크레인(10열 · 5단 위 1단). 다리 · 거더 치수는 가정값' },
  'vehicle.plane': { make: planePrecise, desc: RB + '원통 동체 · 기수와 조종석 창 · 올라간 꼬리 · 뒤로 젖힌 날개(상반각 · 날개 끝) · 엔진 둘 · 꼬리날개 · 객실 창 띠',
    variants: [{ label: '나는 모습', o: {} }, { label: '바퀴 내림', o: { gear: true } }],
    basis: '중형 여객기(A320 급) 길이 37.6m · 날개 폭 35.8m. 높이 11.8m는 바퀴를 내리고 땅에 선 높이. 이 부품은 바퀴를 접으면 약 11m, 내리면 약 12m' },
  'vehicle.foodtruck': { make: foodTruckPrecise, desc: RB + '앞 운전석(앞 유리 · 전조등 · 거울) · 판매칸 · 판매창과 줄무늬 차양 · 받침대 · 차림표 · 지붕 간판 · 바퀴' },
  'fac.breakwater': { make: breakwaterPrecise, desc: RB + '경사제 단면(항내 쪽 사석 · 마루 도로 · 파라펫 벽 · 바다 쪽 경사면) · 바다 쪽 테트라포드 세 줄 · 항내 쪽 큰 돌 · 끝 등대(깜빡임)',
    variants: [{ label: '등대 포함', o: {} }, { label: '등대 없음', o: { light: false } }], basis: '가정값: 길이 200m · 마루 폭 8m · 물 위 높이 4.5m(파라펫 7.6m) · 바닥 폭 약 35m' },
  'fac.rig': { make: rigPrecise, desc: RB + '소형 재킷 플랫폼: 기울어진 다리 넷과 X자 가새 · 갑판 둘 · 모듈 둘 · 회전 크레인 · 보트 접안대 · 난간 · 항해등', basis: '가정값: 상판 폭 15m · 수면 위 갑판 12m · 17.4m' },
  'fac.feedDeck': { make: feedDeckPrecise, desc: RB + '떠 있는 사료 공급 바지: 부력관 · 노란 난간 · 관제실(지붕 태양광) · 사료 저장통 · 송풍기 · 가두리로 가는 사료관 · 상황판 · 작업자', basis: '가정값: 10 × 10m' },
  'fac.converter': { make: converterPrecise, desc: RB + '변전소 구역: 울타리 · 제어동 · 변압기 둘(방열판 · 애자) · 격자 철골 가대 · 애자 줄 · 전선', basis: '가정값: 구역 40 × 30m · 가대 높이 12m' },
  'fac.windStock': { make: windStockPrecise, desc: RB + '구획선 · 날개 셋(운반 받침) · 누운 타워 마디 셋 · 선 전이부 둘 · 나셀 둘(허브)', basis: '날개 길이 117m(로터 240m 기준). 바닥 160 × 130m와 부재 크기는 가정값' },
  'fac.cruiseTerminal': { make: cruiseTerminalPrecise, desc: RB + '1층 기단 · 유리 커튼월 대합실 · 물결 지붕 · 바다 쪽 탑승교 둘 · 육지 쪽 입구 캐노피 · 간판 · 깃대', basis: '가정값: 건물 100 × 60m · 높이 20m(탑승교는 바다 쪽으로 약 30m 더 나옴)' },
  'person.splash': { make: splashPrecise, desc: RB + '머리 · 어깨 · 번갈아 물을 치는 두 팔 · 퍼지는 물결 · 튀는 물방울' },
  'nature.octopus': { make: octopusPrecise, desc: RB + '머리(몸통) · 눈 · 가늘어지며 끝이 말린 다리 여덟 · 구멍을 드나듦' },
  'nature.crab': { make: crabPrecise, desc: RB + '등딱지 · 눈자루 · 벌렸다 닫는 집게발 둘 · 걷는 다리 넷씩 · 옆걸음' }
};
