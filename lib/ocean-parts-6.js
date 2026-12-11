/* 해양 3D 부품 모음 6차 — 입주기업 장면용 정밀 부품
   1) 썬컴: 원양 참치 연승어선 · 양승기 · 투승대 · 선상 전자모니터링(EM) 카메라 · EM 화면 · 카메라 화면 · 조업감시센터 화면
   근거 자료
   - 썬컴 One Ocean Week 2026 발표자료(카메라 5대 배치: 갑판 · 양승 갑판 · 어구 · 저장 구역 · 투승, EM 플랫폼 화면 구성)
   - 썬컴 시연 영상(양승 갑판 위에서 내려다본 카메라 화면: 녹색 현장벽 · 흰 난간 · 주황 부이 · 노란 미끼 상자 · 빨간 구명조끼와 흰 안전모)
   - 미국 해양대기청(NOAA) 관찰 보고서: 공해 참치 연승어선 전장 54m · 폭 8.7m · 선원 22명, 양승기는 우현 난간의 작은 롤러 옆, 투승은 선미 투승기,
     새 쫓는 줄(토리 라인)은 선미 기둥에서 길이 150~200m, 매다는 높이 수면 위 약 7m
   크기: 1단위 = 1m, 바닥 중앙(수면 y=0) 기준, 정면(선수) +Z, 우현 -X */
import * as THREE from 'three';
import { H, person } from './ocean-parts.js';
const { put, B, C, S, G, seeded, addTick, tex, mat } = H;
const PI = Math.PI;
const DS = c => mat(c, { side: THREE.DoubleSide });
const glow = (c, op = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: op < 1, opacity: op, depthWrite: op >= 1, side: THREE.DoubleSide });
const FONT = '"Noto Sans KR",sans-serif';
function live(w, h, draw) { const t = tex(() => {}, w, h), x = t.userData.canvas.getContext('2d'); let last = null; return { t, upd(k) { const s = JSON.stringify(k); if (s === last) return; last = s; draw(x, w, h, k); t.needsUpdate = true; } }; }
function rr(x, a, b, w, h, r) { x.beginPath(); x.roundRect(a, b, w, h, r); }
function lineObj(c = '#2b2b2b') { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: c })); return l; }
const setLine = (l, pts) => { l.geometry.setFromPoints(pts); l.geometry.computeBoundingSphere(); };

/* ═════════════════ 선체: 단면을 이어 붙인 실제 선형 ═════════════════ */
/* hw(s): 반폭, deck(s): 갑판 높이(수면 위), s=0 선미 · s=1 선수 */
export function loftHull(o) {
  const { L, Bm, T, deck, hw, top = '#f4f5f2', bottom = '#b3262c', deckC = '#8a9096', rake = 3, N = 44, extra = [] } = o;
  const ss = []; for (let i = 0; i <= N; i++) ss.push(i / N); extra.forEach(e => ss.push(e)); ss.sort((a, b) => a - b);
  const prof = s => {                         // 한쪽 단면 점(갑판 끝 → 수선 → 빌지 → 용골)
    const w = hw(s), u = Math.max(0, (s - .55) / .45), fine = Math.pow(Math.max(0, 1 - u), .9), keel = -T + (s < .12 ? (.12 - s) / .12 * T * .55 : 0);
    const yd = deck(s), lw = w * (s > .55 ? fine : 1);
    const pts = [[w, yd], [w * .985, 0], [lw * .93, keel * .5], [lw * .72, keel * .88], [0, keel]];
    const bow = Math.max(0, (s - .8) / .2);
    return pts.map(([x, y]) => [x, y, -rake * bow * (yd - y) / (yd - keel + 1e-6)]);
  };
  const up = [], lo = [];
  const quad = (arr, a, b, c, d) => arr.push(...a, ...b, ...c, ...a, ...c, ...d);
  for (let i = 0; i < ss.length - 1; i++) {
    const s0 = ss[i], s1 = ss[i + 1], z0 = -L / 2 + s0 * L, z1 = -L / 2 + s1 * L, p0 = prof(s0), p1 = prof(s1);
    for (const sg of [1, -1]) for (let j = 0; j < 4; j++) {
      const P = (p, z, k) => [sg * p[k][0], p[k][1], z + p[k][2]];
      quad(j === 0 ? up : lo, P(p0, z0, j), P(p1, z1, j), P(p1, z1, j + 1), P(p0, z0, j + 1));
    }
  }
  const g = new THREE.Group(), mk = (arr, c) => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3)); geo.computeVertexNormals(); const m = put(geo, DS(c), 0, 0, 0, g); m.castShadow = false; m.userData.noCast = true; return m; };   // 양면 재질의 자기 그림자 줄무늬를 막으려고 그림자는 받기만 함
  /* 선미 판(트랜섬) */
  const p0 = prof(0), z0 = -L / 2, tu = [], tl = [];
  for (const sg of [1, -1]) { quad(tu, [0, p0[0][1], z0], [sg * p0[0][0], p0[0][1], z0], [sg * p0[1][0], 0, z0], [0, 0, z0]);
    for (let j = 1; j < 4; j++) quad(tl, [0, p0[j][1], z0], [sg * p0[j][0], p0[j][1], z0], [sg * p0[j + 1][0], p0[j + 1][1], z0], [0, p0[j + 1][1], z0]); }
  up.push(...tu); lo.push(...tl);
  /* 갑판 */
  const dk = []; for (let i = 0; i < ss.length - 1; i++) { const s0 = ss[i], s1 = ss[i + 1], z0 = -L / 2 + s0 * L, z1 = -L / 2 + s1 * L, a = prof(s0)[0], b = prof(s1)[0];
    quad(dk, [-a[0], a[1], z0], [a[0], a[1], z0], [b[0], b[1], z1 + b[2]], [-b[0], b[1], z1 + b[2]]); }
  mk(up, top); mk(lo, bottom); mk(dk, deckC);
  g.userData.prof = prof; return g;
}
/* 현장벽(불워크): 밖은 선체 색, 안은 녹색, 위는 흰 난간. gaps: 막지 않을 구간 [[s0,s1,현(-1 우현/1 좌현)]] */
export function bulwark(par, { L, hw, deck, s0, s1, h = 1.1, out = '#f4f5f2', inn = '#3f8a55', rail = '#ffffff', gaps = [], step = .02 }) {
  for (const sg of [1, -1]) for (let s = s0; s < s1 - 1e-6; s += step) {
    const a = s, b = Math.min(s1, s + step); if (gaps.some(([g0, g1, side]) => side === sg && a < g1 && b > g0)) continue;
    const za = -L / 2 + a * L, zb = -L / 2 + b * L, xa = sg * (hw(a) - .06), xb = sg * (hw(b) - .06), len = Math.hypot(zb - za, xb - xa), y = deck((a + b) / 2);
    const mats = [mat(sg > 0 ? out : inn), mat(sg > 0 ? inn : out), mat(rail), mat(rail), mat(out), mat(out)];
    const m = new THREE.Mesh(new THREE.BoxGeometry(.1, h, len + .02), mats); m.position.set((xa + xb) / 2, y + h / 2, (za + zb) / 2); m.rotation.y = Math.atan2(xb - xa, zb - za); m.castShadow = m.receiveShadow = true; par.add(m);
    B(.18, .06, len + .02, rail, (xa + xb) / 2, y + h, (za + zb) / 2, par).rotation.y = m.rotation.y;
  }
}

/* ═════════════════ 썬컴: 장비 ═════════════════ */
/* 양승기: 받침 · 유압 모터 · V자 홈 드럼(수평축) · 앞쪽 안내 롤러. 높이 약 1.15m, 드럼 지름 0.5m(가정값) */
export function lineHaulerRaw(o = {}) {
  const g = new THREE.Group(), c = o.color || '#2f6fb8';
  B(.55, .7, .55, '#5a6170', 0, 0, 0, g); B(.7, .06, .7, '#3a4150', 0, 0, 0, g);
  const hub = G(g, 0, .92, 0); const drum = G(hub);
  const d1 = put(new THREE.CylinderGeometry(.25, .25, .08, 24), c, -.07, 0, 0, drum); d1.rotation.z = PI / 2;
  const d2 = put(new THREE.CylinderGeometry(.25, .25, .08, 24), c, .07, 0, 0, drum); d2.rotation.z = PI / 2;
  put(new THREE.CylinderGeometry(.17, .17, .08, 20), '#1d2230', 0, 0, 0, drum).rotation.z = PI / 2;
  for (let k = 0; k < 6; k++) { const sp = B(.02, .22, .03, '#dfe5ec', -.11, -.11, 0, drum); sp.rotation.x = k * PI / 3; sp.position.set(-.115, Math.cos(k * PI / 3) * .0, 0); }
  put(new THREE.CylinderGeometry(.12, .12, .22, 14), '#26303f', .22, .92, 0, g).rotation.z = PI / 2;          // 유압 모터
  B(.08, .3, .08, '#5a6170', .0, .65, -.3, g); const gr = put(new THREE.CylinderGeometry(.05, .05, .26, 10), '#e9eef3', 0, 1.0, -.34, g); gr.rotation.z = PI / 2;   // 안내 롤러
  g.userData.drum = drum; g.userData.lineIn = new THREE.Vector3(0, 1.0, -.38);
  return addTick(g, (t, dt) => { drum.rotation.x -= dt * (o.speed ?? 6); });
}
/* 투승대: 투승기(주낙줄을 늦춰 내보내는 롤러 둘) · 작업대 · 부이 줄 · 무선 부표 */
export function lineShooterRaw(o = {}) {
  const g = new THREE.Group(); B(1.6, .8, .9, '#7f8a96', 0, 0, 0, g); B(1.7, .05, 1, '#5a6170', 0, .8, 0, g);
  const sh = G(g, 0, 1.05, -.35); B(.5, .35, .45, '#2f6fb8', 0, -.2, 0, sh);
  const r1 = put(new THREE.CylinderGeometry(.13, .13, .32, 16), '#e9eef3', 0, .12, -.08, sh), r2 = put(new THREE.CylinderGeometry(.13, .13, .32, 16), '#e9eef3', 0, .12, .18, sh);
  r1.rotation.z = r2.rotation.z = PI / 2; put(new THREE.CylinderGeometry(.09, .09, .2, 12), '#26303f', .3, .0, .05, sh).rotation.z = PI / 2;
  const rad = G(g, .55, .85, .25); for (let i = 0; i < 3; i++) { C(.09, .09, .5, '#f4f5f2', i * .2, 0, 0, rad, 8); C(.012, .012, .7, '#2b2b2b', i * .2, .5, 0, rad, 4); S(.03, '#e2484d', i * .2, 1.22, 0, rad, 6, 4); }
  for (let i = 0; i < 4; i++) S(.18, '#ff7a1a', -.55 + (i % 2) * .38, 1.0 + Math.floor(i / 2) * .3, .2, g, 10, 8);
  g.userData.lineOut = new THREE.Vector3(0, 1.2, -.55);
  return addTick(g, (t, dt) => { if (o.run !== false) { r1.rotation.x -= dt * 9; r2.rotation.x += dt * 9; } });
}
/* 선상 전자모니터링 카메라: 하우징 · 햇빛 가리개 · 받침. 고정형 / 줌(렌즈 와이퍼) / 광각(돔) */
export function emCameraRaw(o = {}) {
  const g = new THREE.Group(), k = o.kind || '고정형';
  B(.06, .25, .06, '#c9ced6', 0, 0, 0, g); const hd = G(g, 0, .3, 0); hd.rotation.x = (o.tilt ?? 25) * PI / 180;   // 앞(+Z)을 보다가 아래로 기울임
  if (k === '광각') { S(.11, '#f4f5f2', 0, 0, 0, hd, 14, 10); const dm = put(new THREE.SphereGeometry(.1, 16, 10, 0, PI * 2, 0, PI / 2), new THREE.MeshLambertMaterial({ color: '#1d2a44', transparent: true, opacity: .75 }), 0, 0, .04, hd); dm.rotation.x = PI / 2; }
  else { B(.13, .13, .3, '#f4f5f2', 0, -.065, 0, hd); B(.17, .02, .34, '#e9edf2', 0, .07, .02, hd); put(new THREE.CylinderGeometry(.045, .045, .02, 16), '#1d2a44', 0, 0, .16, hd).rotation.x = PI / 2;
    if (k === '줌') { const w = B(.012, .09, .012, '#2b3550', .02, -.04, .172, hd); addTick(g, t => { w.rotation.z = Math.sin(t * 2) * .9; }); } }
  const led = S(.012, glow('#ff3b3b'), .05, .05, .1, hd, 6, 4); addTick(g, t => { led.visible = Math.sin(t * 4) > 0; });
  g.userData.head = hd; return g;
}
export function viewConeRaw(len, ang, c) { const r = len * Math.tan(ang * PI / 360), geo = new THREE.ConeGeometry(r, len, 20, 1, true); geo.translate(0, -len / 2, 0); geo.rotateX(-PI / 2); const m = new THREE.Mesh(geo, glow(c, .13)); m.castShadow = false; m.userData.noShadow = true; m.userData.fx = true; return m; }
export function camLabel(txt, c = '#5fe0f5') {
  const t = tex((x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = 'rgba(15,28,58,.85)'; rr(x, 0, 0, w, h, 18); x.fill(); x.strokeStyle = c; x.lineWidth = 4; rr(x, 2, 2, w - 4, h - 4, 16); x.stroke(); x.fillStyle = c; x.font = `bold 40px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, w / 2, h / 2 + 2); }, 220, 64);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false })); s.scale.set(1.4, .4, 1); s.renderOrder = 10; s.userData.fx = true; return s;
}
function crewman(o = {}) { return person({ color: '#e2484d', pants: '#2b3550', helmet: '#ffffff', ...o }); }
function tunaRaw(len = 1.3) {                 // 황다랑어(노란 지느러미 · 은빛 배) 길이 len
  const root = new THREE.Group(), g = G(root, 0, 0, 0, -PI / 2, len / 1.6), geo = new THREE.SphereGeometry(.5, 14, 10);
  const b = put(geo, '#24395f', 0, 0, 0, g); b.scale.set(1.6, .5, .42); const bl = put(geo, '#d5dde6', 0, -.08, 0, g); bl.scale.set(1.45, .34, .38);
  const tl = put(new THREE.ConeGeometry(.28, .5, 4), '#24395f', -.92, 0, 0, g); tl.rotation.z = PI / 2; tl.scale.set(1, 1, .25);
  const d = put(new THREE.ConeGeometry(.08, .45, 3), '#f2c230', -.1, .38, 0, g); d.rotation.z = -.3; const a = put(new THREE.ConeGeometry(.07, .4, 3), '#f2c230', -.1, -.32, 0, g); a.rotation.z = PI + .3;
  for (let k = 0; k < 5; k++) B(.05, .05, .05, '#f2c230', -.3 - k * .11, .13, 0, g);
  return root;
}

/* ═════════════════ 썬컴: 원양 참치 연승어선 ═════════════════ */
export function longliner(o = {}) {
  const L = o.L || 54, Bm = o.W || 8.7, T = 3.3, mode = o.mode || '양승';
  const top = o.hull || '#f4f5f2', bottom = o.bottom || '#b3262c', inn = o.bulwark || '#3f8a55';
  const sF = .8, D0 = 1.25, DF = 3.25;                 // 주갑판 높이(수면 위) · 선수루 갑판 높이
  const hw = s => { const b = Bm / 2; if (s < .06) return b * (.84 + .16 * s / .06); if (s <= .6) return b; const u = (s - .6) / .4; return b * Math.pow(Math.max(0, 1 - u * u), .9); };
  const deck = s => s < sF ? D0 + .25 * Math.pow(Math.max(0, (s - .55) / .25), 2) : DF + .3 * Math.pow((s - sF) / (1 - sF), 2);
  const Z = s => -L / 2 + s * L, X = s => hw(s);
  const root = new THREE.Group(), ship = G(root);
  ship.add(loftHull({ L, Bm, T, deck, hw, top, bottom, extra: [sF - 1e-4, sF] }));
  B(Bm - .3, DF - D0 - .25, .12, top, 0, D0 + .25, Z(sF) - .05, ship);                       // 선수루 앞벽
  for (let k = 0; k < 2; k++) B(.7, .05, .12, '#26375e', -1.4 + k * 2.8, D0 + 1.1, Z(sF) - .12, ship);   // 앞벽 출입문
  /* 흘수선 띠 · 선명은 이름판으로 */
  const sH = .73, sgS = -1;                             // 양승 문 위치(우현)
  bulwark(ship, { L, hw, deck, s0: .004, s1: sF, out: top, inn, gaps: [[sH - .013, sH + .013, sgS]] });
  bulwark(ship, { L, hw, deck, s0: sF, s1: .995, h: .95, out: top, inn: top, step: .025 });
  /* 상부 구조: 갑판실(선실) + 조타실 + 굴뚝 + 마스트 */
  const zA = Z(.47), zF = Z(.655), dw = Bm - 1.8, hh = 2.3;
  B(dw, hh, zF - zA, '#f7f7f3', 0, D0, (zA + zF) / 2, ship);
  for (const sg of [1, -1]) for (let k = 0; k < 6; k++) put(new THREE.CylinderGeometry(.16, .16, .04, 12), '#26375e', sg * (dw / 2 + .02), D0 + 1.45, zA + 1.2 + k * (zF - zA - 2.2) / 5, ship).rotation.z = PI / 2;
  const whA = zF - 4.6, whH = 2.2, whY = D0 + hh;
  B(dw - .5, whH, 4.6, '#f7f7f3', 0, whY, zF - 2.3, ship); B(dw - .3, .14, 4.9, '#e3e6ea', 0, whY + whH, zF - 2.3, ship);
  B(dw - .46, .75, .05, '#26375e', 0, whY + 1.1, zF + .01, ship); for (const sg of [1, -1]) B(.05, .75, 4.0, '#26375e', sg * ((dw - .5) / 2 + .01), whY + 1.1, zF - 2.4, ship);
  for (const sg of [1, -1]) { B(1.0, .06, 1.6, '#e3e6ea', sg * (dw / 2 + .2), whY, zF - 1.6, ship); B(.04, .9, 1.6, '#ffffff', sg * (dw / 2 + .68), whY, zF - 1.6, ship); }   // 브리지 윙
  B(1.3, 1.3, 1.1, '#f7f7f3', 0, whY, whA - 1.0, ship); B(1.32, .3, 1.12, '#1d2230', 0, whY + 1.3, whA - 1.0, ship);   // 굴뚝
  for (const sg of [1, -1]) { put(new THREE.CylinderGeometry(.3, .3, 1.0, 12), '#f4f5f2', sg * (dw / 2 - .5), whY + .3, whA - 2.6, ship).rotation.x = PI / 2; }  // 구명뗏목
  const mastZ = zF - 2.2, mT = whY + whH + .14; C(.07, .09, 4.2, '#f4f5f2', 0, mT, mastZ, ship, 8); B(2.4, .08, .08, '#f4f5f2', 0, mT + 2.6, mastZ, ship);
  const rad = G(ship, 0, mT + 3.0, mastZ); B(1.8, .1, .18, '#2b3550', 0, 0, 0, rad); S(.18, '#ffffff', 0, mT + 4.35, mastZ, ship, 10, 8);   // 레이더 · GPS
  for (const sg of [1, -1]) { C(.015, .015, 1.4, '#2b2b2b', sg * 1.0, mT + 2.68, mastZ, ship, 4); }
  S(.07, glow('#ffffff'), 0, mT + 4.2, mastZ + .15, ship, 6, 4);
  C(.07, .09, 6.5, '#f4f5f2', 0, deck(.92), Z(.92), ship, 8); B(1.6, .07, .07, '#f4f5f2', 0, deck(.92) + 4.8, Z(.92), ship);   // 앞 마스트
  /* 양승 구역(우현 앞쪽): 문 · 롤러 · 양승기 · 작업대 · 부이 · 미끼 상자 · 지붕 틀 · 조명 */
  const zH = Z(sH), xH = sgS * (X(sH) - .1), yd = deck(sH);
  const roll = put(new THREE.CylinderGeometry(.07, .07, 1.0, 12), '#e9eef3', xH, yd + .75, zH, ship); roll.rotation.x = PI / 2;
  const lh = lineHaulerRaw({ speed: mode === '양승' ? 6 : 0 }); lh.position.set(xH - sgS * 1.25, yd, zH + .2); lh.rotation.y = sgS * PI / 2; ship.add(lh);
  B(2.2, .9, 1.3, '#9aa3ad', xH - sgS * 2.0, yd, zH - 1.9, ship); B(2.3, .05, 1.4, '#c9ced6', xH - sgS * 2.0, yd + .9, zH - 1.9, ship);   // 작업대
  for (let i = 0; i < 2; i++) put(new THREE.CylinderGeometry(.08, .08, Z(.36) - (zH - 2.6), 10), '#dfe3e8', xH - sgS * (.55 + i * .2), yd + 1.0, (Z(.36) + zH - 2.6) / 2, ship).rotation.x = PI / 2;   // 가지줄 관(PVC)
  const rnd = seeded(21); for (let i = 0; i < 14; i++) S(.19, '#ff7a1a', xH - sgS * (3.0 + (i % 4) * .38), yd + .2 + Math.floor(i / 8) * .33, zH + .9 + Math.floor((i % 8) / 4) * .38, ship, 10, 8);
  for (let i = 0; i < 3; i++) B(.6, .32, .42, '#f2c230', xH - sgS * (3.4), yd + i * .33, zH - 3.2, ship);     // 미끼 상자
  B(.9, .5, .6, '#2f8fd9', xH - sgS * 2.6, yd, zH - 4.2, ship);                                               // 생선 상자
  B(.55, .75, .45, '#26303f', xH - sgS * 1.0, yd, zH - 3.5, ship); B(.5, .04, .4, '#9aa3ad', xH - sgS * 1.0, yd + .75, zH - 3.5, ship);   // 저울
  const fx = xH - sgS * 1.6, fy = yd + 4.3; for (const dz of [-2.4, 2.4]) for (const dx of [-1.3, 1.3]) C(.05, .05, 4.3, '#c9ced6', fx + dx, yd, zH + dz, ship, 6);
  B(2.7, .08, .08, '#c9ced6', fx, fy, zH - 2.4, ship); B(2.7, .08, .08, '#c9ced6', fx, fy, zH + 2.4, ship); B(.08, .08, 4.9, '#c9ced6', fx + 1.3, fy, zH, ship); B(.08, .08, 4.9, '#c9ced6', fx - 1.3, fy, zH, ship);
  B(.5, .1, .3, glow('#fff6d8'), fx, fy - .12, zH, ship);
  /* 뒤쪽 갑판: 주낙줄 통 · 가지줄 바구니 · 부이 · 투승대 · 선미 기둥(새 쫓는 줄) */
  const zB = Z(.3); B(3.2, 1.25, 2.6, '#3f8a55', 0, D0, zB, ship); B(2.9, .02, 2.3, '#2b2b2b', 0, D0 + 1.1, zB, ship);
  for (let i = 0; i < 3; i++) { const tr = put(new THREE.TorusGeometry(.9 - i * .12, .1, 6, 24), '#7f8a96', 0, D0 + 1.12 + i * .02, zB, ship); tr.rotation.x = PI / 2; }
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const bx = sgS * (-1.2 - c * .0) , xx = -2.4 + c * 1.6, zz = Z(.4) + r * .9;
    B(.75, .45, .75, '#9aa3ad', xx, D0, zz, ship); const cl = put(new THREE.TorusGeometry(.25, .06, 5, 16), '#dfe3e8', xx, D0 + .47, zz, ship); cl.rotation.x = PI / 2; }
  for (let i = 0; i < 10; i++) S(.19, '#ff7a1a', 2.6 + (i % 2) * .38, D0 + .2 + Math.floor(i / 2) % 2 * .33, Z(.17) + Math.floor(i / 4) * .4, ship, 10, 8);
  const ls = lineShooterRaw({ run: mode === '투승' }); ls.position.set(0, D0, Z(.03)); ship.add(ls);
  const tpX = .6 * X(.02), tpZ = Z(.012); C(.07, .1, 7.0, '#f4f5f2', tpX, D0, tpZ, ship, 8); const tTop = new THREE.Vector3(tpX, D0 + 7.0, tpZ);
  /* 선미 문형 틀(조명 · 투승 카메라) */
  for (const sg of [1, -1]) C(.08, .08, 4.2, '#f4f5f2', sg * 2.2, D0, Z(.06), ship, 8); B(4.5, .14, .14, '#f4f5f2', 0, D0 + 4.2, Z(.06), ship); B(.5, .1, .3, glow('#fff6d8'), -1.2, D0 + 4.05, Z(.06), ship);
  /* 선원(빨간 구명조끼 · 흰 안전모) */
  const crew = G(ship); crew.visible = o.crew !== false;
  const cA = crewman(); cA.position.set(xH - sgS * .7, yd, zH - .5); cA.rotation.y = sgS * PI / 2; crew.add(cA);
  const cB = crewman({ pose: 'walk', color: '#ff6a3c' }); cB.position.set(xH - sgS * 2.2, yd, zH - 3.0); crew.add(cB);
  const cC = crewman(); cC.position.set(xH - sgS * 2.0, yd, zH - 1.0); cC.rotation.y = PI; crew.add(cC);
  const cD = crewman({ tablet: true }); cD.position.set(.9, D0, Z(.055)); cD.rotation.y = PI; crew.add(cD);
  addTick(crew, t => { cB.position.z = zH - 3.0 + Math.sin(t * .4) * 1.6; cB.rotation.y = Math.cos(t * .4) > 0 ? 0 : PI; });
  /* 카메라 5대(썬컴 발표자료 배치) */
  const cams = G(ship), CC = ['#5fe0f5', '#ffd36b', '#7fe08a', '#ff9ad5', '#b197fc'];
  const camAt = (n, kind, p, yaw, tilt, len, ang) => { const c = emCameraRaw({ kind, tilt }); c.position.copy(p); c.rotation.y = yaw; ship.add(c);
    const cg = G(cams); cg.position.copy(p).add(new THREE.Vector3(0, .3, 0)); cg.rotation.order = 'YXZ'; cg.rotation.y = yaw; cg.rotation.x = tilt * PI / 180; cg.add(viewConeRaw(len, ang, CC[n - 1]));
    const lb = camLabel('CAM ' + n, CC[n - 1]); lb.position.copy(p).add(new THREE.Vector3(0, .95, 0)); cams.add(lb); };
  camAt(1, '고정형', new THREE.Vector3(0, whY + whH + .14, zF - .05), 0, 35, 7, 60);                        // 갑판
  camAt(2, '줌', new THREE.Vector3(fx, fy - .3, zH), sgS * PI / 2, 75, 4.2, 70);                               // 양승 갑판(위에서 내려다봄)
  camAt(3, '광각', new THREE.Vector3(xH - sgS * .25, yd + 1.15, zH + 1.0), sgS * PI / 2, 35, 5, 100);   // 우현(-X) 바깥을 봄   // 어구(현측 바깥)
  camAt(4, '고정형', new THREE.Vector3(0, D0 + hh, zA - .05), PI, 25, 7, 70);                                // 저장 구역(뒤 갑판)
  camAt(5, '고정형', new THREE.Vector3(0, D0 + 4.2, Z(.06) - .1), PI, 20, 8, 60);                            // 투승
  cams.visible = o.cams !== false;
  /* 양승: 바다에서 올라오는 주낙줄 · 가끔 황다랑어 / 투승: 선미로 나가는 줄 · 새 쫓는 줄 */
  const sea = new THREE.Vector3(xH + sgS * 9, 0, zH + 7), rollP = new THREE.Vector3(xH, yd + .82, zH);
  const ml = lineObj('#2b2b2b'); ship.add(ml); const fishG = tunaRaw(1.3); ship.add(fishG); fishG.visible = false; ml.userData.fx = fishG.userData.fx = true;
  root.userData.cams = cams; root.userData.fish = fishG; root.userData.crew = crew;   // 장면에서 단계별로 켜고 끄거나 따라갈 때 쓰는 손잡이
  const out0 = new THREE.Vector3(0, D0 + 1.2, Z(.03) - .55), out1 = new THREE.Vector3(0, 0, Z(0) - 14), sl = lineObj('#2b2b2b'); ship.add(sl); sl.userData.fx = true;
  const tori = lineObj('#e2484d'); ship.add(tori); tori.userData.fx = true; const str = []; for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.06, 1), glow(i % 2 ? '#ff7a1a' : '#e2484d')); m.userData.fx = true; ship.add(m); str.push(m); }
  const P = new THREE.Vector3();
  const curve = (a, b, sag) => { const pts = []; for (let i = 0; i <= 24; i++) { const u = i / 24; P.lerpVectors(a, b, u); pts.push(new THREE.Vector3(P.x, P.y - Math.sin(u * PI) * sag, P.z)); } return pts; };
  addTick(root, t => {
    const hauling = mode === '양승', setting = mode === '투승';
    ml.visible = hauling; sl.visible = setting; tori.visible = setting; str.forEach(s => s.visible = setting);
    if (hauling) { setLine(ml, [sea, rollP, lh.position.clone().add(new THREE.Vector3(0, .95, 0))]);
      const k = (t % 16) / 16; fishG.visible = k < .45; if (fishG.visible) { const u = k / .45; fishG.position.lerpVectors(sea, rollP, u); fishG.position.y += -1.2 * (1 - u) * (u < .3 ? 1 : 0); fishG.rotation.set(0, sgS > 0 ? PI / 2 : -PI / 2, -.9 + u * .4); fishG.rotation.z += Math.sin(t * 9) * .15; } }
    else fishG.visible = false;
    if (setting) { setLine(sl, curve(out0, out1, -.4));
      const tEnd = new THREE.Vector3(tpX * .3, 0, Z(0) - 60), pts = curve(tTop, tEnd, 2.5); setLine(tori, pts);
      str.forEach((m, i) => { const q = pts[2 + i * 2]; const ln = Math.max(.4, q.y * .95); m.scale.y = ln; m.position.set(q.x + Math.sin(t * 6 + i) * .08, q.y - ln / 2, q.z); m.rotation.y = Math.sin(t * 5 + i) * .6; }); }
    /* 물결에 따른 흔들림 */
    ship.rotation.z = Math.sin(t * .7) * .025; ship.rotation.x = Math.sin(t * .5 + 1) * .012; ship.position.y = Math.sin(t * .9) * .08;
    rad.rotation.y = t * 2.2;
  });
  root.userData.cams = cams; return root;
}
export function lineHauler(o = {}) { return lineHaulerRaw(o); }
export function lineShooter(o = {}) { return lineShooterRaw(o); }
export function emCamera(o = {}) {
  const g = new THREE.Group(), c = emCameraRaw(o); g.add(c);
  if (o.cone !== false) { const cg = G(g, 0, .3, 0); cg.rotation.x = (o.tilt ?? 25) * PI / 180; cg.add(viewConeRaw(o.len || 3, o.kind === '광각' ? 100 : o.kind === '줌' ? 30 : 60, o.color || '#5fe0f5')); }
  return g;
}

/* ═════════════════ 썬컴: 화면(정보 표현) ═════════════════ */
/* 카메라 화면: 위에서 내려다본 양승 갑판(시연 영상 구성) · 탐지 상자 · 녹화 표시 */
function drawDeck(x, w, h, k, o) {
  const scene = o.scene || '양승 갑판';
  x.fillStyle = '#0b0f17'; x.fillRect(0, 0, w, h);
  if (scene === '바다') { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1f4f8f'); gr.addColorStop(1, '#0d2a55'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(255,255,255,.25)'; for (let i = 0; i < 18; i++) { x.beginPath(); const yy = (i * 37 + k * 20) % h; x.moveTo(0, yy); x.bezierCurveTo(w * .3, yy - 10, w * .6, yy + 10, w, yy); x.stroke(); }
    x.strokeStyle = '#e8e8e8'; x.lineWidth = 3; x.beginPath(); x.moveTo(w * .1, h); x.quadraticCurveTo(w * .4, h * .4, w * .95, h * .25); x.stroke();
    x.fillStyle = '#ff7a1a'; x.beginPath(); x.arc(w * (.55 + .05 * Math.sin(k)), h * .45, 9, 0, 7); x.fill(); return; }
  /* 갑판(회색) · 현측(오른쪽 검은 바다) · 녹색 현장벽 · 흰 난간 */
  x.fillStyle = '#5d6470'; x.fillRect(0, 0, w * .78, h); x.fillStyle = '#060a12'; x.fillRect(w * .82, 0, w * .18, h);
  x.fillStyle = '#2f7a4a'; x.fillRect(w * .74, 0, w * .05, h); x.fillStyle = '#e8edf2'; x.fillRect(w * .79, 0, w * .03, h);
  x.fillStyle = 'rgba(255,255,230,.18)'; x.beginPath(); x.ellipse(w * .5, h * .45, w * .32, h * .42, 0, 0, 7); x.fill();
  if (scene === '양승 갑판') {
    for (let i = 0; i < 4; i++) { x.fillStyle = '#e9b52a'; x.fillRect(w * .12, h * (.12 + i * .1), w * .1, h * .08); }
    x.fillStyle = '#2f8fd9'; x.fillRect(w * .03, h * .72, w * .12, h * .2); x.fillStyle = '#3f9a55'; x.fillRect(w * .3, h * .4, w * .05, h * .5);
    for (let i = 0; i < 9; i++) { x.fillStyle = '#ff7a1a'; x.beginPath(); x.arc(w * (.05 + (i % 3) * .05), h * (.05 + Math.floor(i / 3) * .07), 9, 0, 7); x.fill(); }
    x.fillStyle = '#b98a3a'; x.fillRect(w * .4, h * .7, w * .22, h * .28);
  } else { for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { x.fillStyle = '#9aa3ad'; x.fillRect(w * (.08 + c * .15), h * (.12 + r * .27), w * .12, h * .2); x.strokeStyle = '#dfe3e8'; x.lineWidth = 3; x.beginPath(); x.arc(w * (.14 + c * .15), h * (.22 + r * .27), 14, 0, 7); x.stroke(); } }
  /* 선원(위에서 본 모습) */
  const ppl = [[.55 + .03 * Math.sin(k * .7), .35], [.62, .62 + .04 * Math.sin(k)], [.45, .2]];
  ppl.forEach(([a, b]) => { x.fillStyle = '#e2484d'; x.beginPath(); x.ellipse(w * a, h * b, 16, 12, 0, 0, 7); x.fill(); x.fillStyle = '#ffffff'; x.beginPath(); x.arc(w * a, h * b - 2, 7, 0, 7); x.fill(); });
  /* 물고기 · 탐지 상자 */
  if (o.detect !== false) { const fx = w * (.5 + .02 * Math.sin(k)), fy = h * .5; x.fillStyle = '#c7d0db'; x.beginPath(); x.ellipse(fx, fy, 46, 12, .1, 0, 7); x.fill(); x.fillStyle = '#24395f'; x.beginPath(); x.ellipse(fx, fy - 4, 44, 7, .1, 0, 7); x.fill();
    const lab = o.label || '황다랑어 0.93 · 129cm', warn = /상어|보호/.test(lab), bc = warn ? '#ff5a4a' : '#ffd23f';
    x.strokeStyle = bc; x.lineWidth = 3; x.strokeRect(fx - 60, fy - 26, 120, 52); x.font = `bold 18px ${FONT}`; const tw = x.measureText(lab).width + 14;
    x.fillStyle = bc; x.fillRect(fx - 60, fy - 50, tw, 24); x.fillStyle = '#0b0f17'; x.fillText(lab, fx - 53, fy - 32);
    if (warn) { x.fillStyle = '#ff5a4a'; x.fillRect(10, 40, 170, 26); x.fillStyle = '#fff'; x.font = `bold 16px ${FONT}`; x.fillText('보호종 · 즉시 확인', 18, 59); } }
}
function camFeedDraw(x, w, h, k, o) {
  drawDeck(x, w, h, k, o);
  x.fillStyle = 'rgba(0,0,0,.55)'; x.fillRect(0, 0, w, 32); x.fillStyle = '#ffffff'; x.font = `bold 18px ${FONT}`; x.fillText(o.title || 'CAM 2 · 양승 갑판', 12, 22);
  x.fillStyle = Math.floor(k * 2) % 2 ? '#ff3b3b' : '#7a1a1a'; x.beginPath(); x.arc(w - 70, 16, 7, 0, 7); x.fill(); x.fillStyle = '#ffffff'; x.fillText('녹화', w - 58, 22);
  x.fillStyle = 'rgba(255,255,255,.7)'; x.font = `14px ${FONT}`; x.fillText('2026-07-22 06:' + String(17 + Math.floor(k / 60) % 40).padStart(2, '0') + ':' + String(Math.floor(k) % 60).padStart(2, '0') + ' · 35°03′N 129°07′E', 12, h - 10);
}
export function camFeed(o = {}) {
  const g = new THREE.Group(), W = o.w || 3.2, Hh = W * 9 / 16, L = live(640, 360, (x, w, h, k) => camFeedDraw(x, w, h, k, o));
  const m = new THREE.Mesh(new THREE.PlaneGeometry(W, Hh), new THREE.MeshBasicMaterial({ map: L.t })); m.position.y = (o.y ?? 1.2) + Hh / 2; g.add(m);
  B(W + .1, Hh + .1, .06, '#1d2230', 0, (o.y ?? 1.2) - .05, -.04, g); if (o.stand !== false) { C(.05, .05, o.y ?? 1.2, '#9aa3b0', 0, 0, -.06, g, 8); C(.4, .4, .05, '#9aa3b0', 0, 0, -.06, g, 16); }
  return addTick(g, t => L.upd(Math.floor(t * 6) / 6));
}
/* 선상 EM 화면: 왼쪽(선박 · 항해 나침반 · 저장 공간) · 가운데(배 모형 · 카메라 위치) · 오른쪽(카메라 5개) · 위(속력 · 투승 · 선원 · 양승 · 녹화) */
function emDraw(x, w, h, k, o) {
  x.fillStyle = '#0b1220'; x.fillRect(0, 0, w, h); const P = (a, b, c, d, r = 12) => { x.fillStyle = '#121c2e'; rr(x, a, b, c, d, r); x.fill(); };
  P(14, 14, 230, 150); x.fillStyle = '#e8f0ff'; x.font = `900 40px ${FONT}`; x.fillText('EM', 30, 60); x.font = `bold 20px ${FONT}`; x.fillText(o.vessel || '제55 원양호', 30, 145);
  x.fillStyle = '#f4f5f2'; x.fillRect(120, 90, 70, 16); x.fillStyle = '#b3262c'; x.fillRect(120, 106, 70, 8);
  P(14, 176, 230, 260); x.fillStyle = '#e8f0ff'; x.font = `bold 20px ${FONT}`; x.fillText('항해', 30, 206); x.strokeStyle = '#3a4d75'; x.lineWidth = 8; x.beginPath(); x.arc(129, 318, 78, 0, 7); x.stroke();
  const hd = (102 + Math.sin(k * .3) * 6) * PI / 180; x.strokeStyle = '#43d17a'; x.lineWidth = 4; x.beginPath(); x.moveTo(129, 318); x.lineTo(129 + Math.sin(hd) * 70, 318 - Math.cos(hd) * 70); x.stroke();
  x.fillStyle = '#e8f0ff'; x.font = `bold 22px ${FONT}`; x.textAlign = 'center'; x.fillText(Math.round(hd * 180 / PI) + '°', 129, 326); x.textAlign = 'left';
  P(14, 448, 230, 98); x.fillStyle = '#e8f0ff'; x.font = `bold 20px ${FONT}`; x.fillText('저장 공간', 30, 478); [0, 1].forEach(i => { x.fillStyle = '#26344d'; x.fillRect(30, 494 + i * 26, 196, 10); x.fillStyle = '#43d17a'; x.fillRect(30, 494 + i * 26, 172, 10); });
  P(256, 14, 600, 100); const G4 = [['속력', '9.5 kn'], ['투승', o.mode === '투승' ? '진행 중' : '대기'], ['선원', '4명 감지'], ['양승', o.mode === '투승' ? '대기' : '진행 중']];
  G4.forEach(([n, v], i) => { const cx = 300 + i * 140; x.strokeStyle = '#26344d'; x.lineWidth = 7; x.beginPath(); x.arc(cx + 30, 56, 24, PI * .8, PI * 2.2); x.stroke(); x.strokeStyle = /진행|감지|kn/.test(v) ? '#43d17a' : '#ffd36b'; x.beginPath(); x.arc(cx + 30, 56, 24, PI * .8, PI * (.8 + 1.4 * (.5 + .5 * Math.sin(k * .5 + i)))); x.stroke();
    x.fillStyle = '#9aa8c4'; x.font = `16px ${FONT}`; x.fillText(n, cx + 14, 30); x.fillStyle = '#e8f0ff'; x.font = `bold 16px ${FONT}`; x.fillText(v, cx, 104); });
  const rec = Math.floor(k * 2) % 2; x.fillStyle = rec ? '#e2484d' : '#a8343a'; rr(x, 868, 14, 158, 100, 12); x.fill(); x.fillStyle = '#fff'; x.font = `bold 18px ${FONT}`; x.fillText('● 녹화', 884, 42); x.font = `bold 34px ${FONT}`;
  const sec = Math.floor(k); x.fillText('00:' + String(Math.floor(sec / 60) % 60).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'), 884, 92);
  P(256, 126, 600, 420); x.strokeStyle = 'rgba(95,224,245,.15)'; x.lineWidth = 1; for (let i = 0; i < 12; i++) { x.beginPath(); x.moveTo(256, 300 + i * 20); x.lineTo(856, 260 + i * 26); x.stroke(); }
  x.save(); x.translate(556, 340); x.rotate(-.18); x.fillStyle = '#b3262c'; x.beginPath(); x.moveTo(-200, 20); x.lineTo(150, 20); x.lineTo(210, 0); x.lineTo(150, 36); x.lineTo(-200, 36); x.closePath(); x.fill();
  x.fillStyle = '#f4f5f2'; x.beginPath(); x.moveTo(-200, -20); x.lineTo(170, -20); x.lineTo(215, -2); x.lineTo(150, 20); x.lineTo(-200, 20); x.closePath(); x.fill(); x.fillStyle = '#e3e6ea'; x.fillRect(-20, -70, 110, 50); x.fillStyle = '#26375e'; x.fillRect(-14, -60, 98, 14);
  x.fillStyle = '#f4f5f2'; x.fillRect(30, -130, 6, 60); const cp = [[70, -74, 1], [140, -24, 2], [120, 18, 3], [-26, -66, 4], [-190, -40, 5]];
  cp.forEach(([a, b, n]) => { x.fillStyle = '#5fe0f5'; x.beginPath(); x.arc(a, b, 7, 0, 7); x.fill(); x.font = `bold 14px ${FONT}`; x.fillText('CAM ' + n, a + 8, b - 8); }); x.restore();
  const NM = ['CAM 1 · 갑판', 'CAM 2 · 양승 갑판', 'CAM 3 · 어구', 'CAM 4 · 저장 구역', 'CAM 5 · 투승'];
  NM.forEach((n, i) => { const yy = 126 + i * 86; P(868, yy, 158, 78, 8); x.save(); x.beginPath(); x.rect(872, yy + 4, 150, 70); x.clip(); x.translate(872, yy + 4); x.scale(150 / 640, 70 / 360);
    drawDeck(x, 640, 360, k + i, { scene: i === 2 || i === 4 ? '바다' : i === 3 ? '저장' : '양승 갑판', detect: i === 1 }); x.restore();
    x.fillStyle = 'rgba(0,0,0,.6)'; x.fillRect(872, yy + 54, 150, 20); x.fillStyle = '#fff'; x.font = `bold 13px ${FONT}`; x.fillText(n, 878, yy + 69); });
}
export function emScreen(o = {}) {
  const g = new THREE.Group(), W = o.w || 3.6, Hh = W * 560 / 1040, L = live(1040, 560, (x, w, h, k) => emDraw(x, w, h, k, o));
  const m = new THREE.Mesh(new THREE.PlaneGeometry(W, Hh), new THREE.MeshBasicMaterial({ map: L.t })); m.position.y = (o.y ?? 1.1) + Hh / 2; g.add(m);
  B(W + .12, Hh + .12, .07, '#1d2230', 0, (o.y ?? 1.1) - .06, -.05, g); if (o.stand !== false) { C(.06, .06, o.y ?? 1.1, '#9aa3b0', 0, 0, -.07, g, 8); C(.45, .45, .05, '#9aa3b0', 0, 0, -.07, g, 16); }
  return addTick(g, t => L.upd(Math.floor(t * 4) / 4));
}
/* 조업감시센터 화면: 지도(선박 위치 · 배타적경제수역 경계 · 의심 선박) / 선박 표 / 경보 목록 / 카메라. 실제 지도가 아닌 그림 */
function fmcDraw(x, w, h, k, kind, o) {
  x.fillStyle = '#0b1220'; x.fillRect(0, 0, w, h); x.fillStyle = '#5fe0f5'; x.font = `bold 26px ${FONT}`;
  const T = { 지도: '선박 위치 감시(VMS)', 표: '조업 선박 현황', 경보: '경보 · 확인 요청', 카메라: '선상 영상' }; x.fillText(o.title || T[kind], 20, 38);
  if (kind === '지도') { x.fillStyle = '#163a6b'; x.fillRect(20, 56, w - 40, h - 76); x.strokeStyle = 'rgba(127,211,255,.15)'; for (let i = 20; i < w - 20; i += 40) { x.beginPath(); x.moveTo(i, 56); x.lineTo(i, h - 20); x.stroke(); }
    x.fillStyle = '#3c6b4a'; x.beginPath(); x.moveTo(20, h - 20); x.lineTo(20, h - 150); x.bezierCurveTo(90, h - 160, 130, h - 90, 200, h - 20); x.fill();
    x.strokeStyle = '#ffd36b'; x.setLineDash([10, 8]); x.lineWidth = 3; x.beginPath(); x.moveTo(300, 56); x.bezierCurveTo(330, 200, 420, 300, 560, h - 20); x.stroke(); x.setLineDash([]);
    x.fillStyle = '#ffd36b'; x.font = `16px ${FONT}`; x.fillText('배타적경제수역 경계', 330, 90); const rnd = seeded(3);
    for (let i = 0; i < 26; i++) { const a = 60 + rnd() * (w - 120), b = 80 + rnd() * (h - 120), sus = i === 7; x.fillStyle = sus ? '#ff5a4a' : '#43d17a'; x.beginPath(); x.moveTo(a + 9, b); x.lineTo(a - 6, b - 6); x.lineTo(a - 6, b + 6); x.fill();
      if (sus) { const r = 14 + (k * 12) % 26; x.strokeStyle = 'rgba(255,90,74,' + (1 - r / 40) + ')'; x.lineWidth = 3; x.beginPath(); x.arc(a, b, r, 0, 7); x.stroke(); x.fillStyle = '#ff5a4a'; x.font = `bold 16px ${FONT}`; x.fillText('항적 끊김 · 확인 필요', a + 14, b - 12); } } }
  else if (kind === '표') { const C = ['선명', '위치', '속력', '조업', 'EM'], R = [['제55 원양호', '태평양 중부', '9.5', '양승', '정상'], ['제7 대양호', '인도양', '0.0', '대기', '정상'], ['제12 동양호', '대서양', '8.1', '투승', '정상'], ['제3 해성호', '태평양 서부', '2.3', '양승', '확인'], ['제21 금양호', '태평양 남부', '10.4', '이동', '정상'], ['제9 신양호', '인도양', '1.1', '양승', '정상']];
    const cw = [190, 160, 80, 90, 80]; let xx = 20; x.font = `bold 18px ${FONT}`; C.forEach((c, i) => { x.fillStyle = '#9aa8c4'; x.fillText(c, xx, 82); xx += cw[i]; });
    R.forEach((r, j) => { const yy = 118 + j * 42, hi = Math.floor(k / 2) % R.length === j; x.fillStyle = hi ? '#1d3358' : j % 2 ? '#111b2c' : '#0e1726'; x.fillRect(14, yy - 28, w - 28, 38); xx = 20;
      r.forEach((v, i) => { x.fillStyle = i === 4 && v === '확인' ? '#ff9a3c' : i === 3 && v !== '대기' && v !== '이동' ? '#43d17a' : '#e8f0ff'; x.font = `${i ? 500 : 700} 18px ${FONT}`; x.fillText(v, xx, yy); xx += cw[i]; }); }); }
  else if (kind === '경보') { const A = [['보호종(상어) 어획 의심', '제55 원양호 · CAM 2', '#ff5a4a'], ['항적 신호 끊김 2시간', '제3 해성호', '#ff9a3c'], ['투승 중 새 쫓는 줄 미사용', '제12 동양호 · CAM 5', '#ff9a3c'], ['어획 보고와 영상 불일치', '제9 신양호', '#ffd36b']];
    A.forEach(([a, b, c], i) => { const yy = 62 + i * 92, on = i === 0 && Math.floor(k * 2) % 2; x.fillStyle = on ? '#3a1a22' : '#121c2e'; rr(x, 16, yy, w - 32, 80, 10); x.fill(); x.fillStyle = c; x.fillRect(16, yy, 8, 80);
      x.font = `bold 22px ${FONT}`; x.fillText('⚠ ' + a, 40, yy + 34); x.fillStyle = '#9aa8c4'; x.font = `18px ${FONT}`; x.fillText(b, 40, yy + 64); }); }
  else { x.save(); x.translate(20, 56); x.scale((w - 40) / 640, (h - 76) / 360); camFeedDraw(x, 640, 360, k, { label: '상어 · 보호종 147cm', title: 'CAM 2 · 양승 갑판' }); x.restore(); }
}
export function fmcPanel(o = {}) {
  const g = new THREE.Group(), kind = o.kind || '지도', W = o.w || 3.2, Hh = W * 9 / 16, L = live(640, 360, (x, w, h, k) => fmcDraw(x, w, h, k, kind, o));
  const m = new THREE.Mesh(new THREE.PlaneGeometry(W, Hh), new THREE.MeshBasicMaterial({ map: L.t })); m.position.y = (o.y ?? 1.2) + Hh / 2; g.add(m);
  B(W + .1, Hh + .1, .06, '#1d2230', 0, (o.y ?? 1.2) - .05, -.04, g); if (o.stand !== false) { C(.05, .05, o.y ?? 1.2, '#9aa3b0', 0, 0, -.06, g, 8); C(.4, .4, .05, '#9aa3b0', 0, 0, -.06, g, 16); }
  return addTick(g, t => L.upd(Math.floor(t * 4) / 4));
}
/* 조업감시센터 상황판: 화면 3 × 2(지도 둘 · 표 · 경보 · 카메라 둘) + 관제 책상 · 근무자 */
export function fmcWall(o = {}) {
  const g = new THREE.Group(), pw = 2.4, ph = pw * 9 / 16, K = [['지도', '경보', '카메라'], ['표', '지도', '카메라']];
  B(3 * pw + .4, 2 * ph + .4, .2, '#1d2230', 0, .8, -.15, g);
  K.forEach((row, r) => row.forEach((kind, c) => { const p = fmcPanel({ kind, w: pw, y: 0, stand: false, title: kind === '지도' && r ? '어장 · 조업 구역' : undefined }); p.position.set((c - 1) * (pw + .04), .8 + .2 + (1 - r) * (ph + .04), 0); g.add(p); }));
  if (o.desk !== false) { B(5.2, .75, 1.0, '#e3e6ea', 0, 0, 2.6, g); for (const dx of [-1.6, 0, 1.6]) { B(.9, .55, .05, '#1d2230', dx, .78, 2.4, g); const p = person({ pose: 'sit', color: '#2c3e8f', hair: '#2a2a33', seat: .5 }); p.position.set(dx, 0, 3.4); p.rotation.y = PI; g.add(p); B(.5, .5, .5, '#4a5568', dx, 0, 3.4, g); } }
  return g;
}

/* ═════════════════ 목록 ═════════════════ */
const P = (id, group, name, from, desc, make, variants, basis) => ({ id, group, name, from, desc, make, basis, variants: variants || [{ label: '기본', o: {} }] });
const SUN = '썬컴 발표자료 · 시연 영상(One Ocean Week 2026)';
export const PARTS6 = [
  P('ship.longliner', '선박', '원양 참치 연승어선', '입주기업 장면(썬컴) — ' + SUN, '우현 앞 양승 구역(양승기 · 롤러 · 작업대 · 부이), 뒤 갑판 주낙줄 통 · 투승기 · 새 쫓는 줄 기둥, EM 카메라 5대와 보는 범위',
    longliner, [{ label: '양승 중', o: {} }, { label: '투승 중', o: { mode: '투승' } }, { label: '카메라 범위 끄기', o: { cams: false } }],
    '전장 54m · 폭 8.7m · 선원 22명(미국 해양대기청 관찰 보고서의 공해 참치 연승어선). 흘수 3.3m · 갑판 높이 · 상부구조 크기는 가정값. 카메라 배치는 썬컴 발표자료'),
  P('equip.lineHauler', '장비', '양승기(주낙 끌어올리는 기계)', '입주기업 장면(썬컴)', '받침 · 유압 모터 · V자 홈 드럼 · 안내 롤러. 드럼이 돎', lineHauler, null, '가정값: 높이 약 1.15m · 드럼 지름 0.5m'),
  P('equip.lineShooter', '장비', '투승대(투승기 · 작업대 · 무선 부표)', '입주기업 장면(썬컴)', '주낙줄을 내보내는 롤러 둘 · 부이 · 무선 부표', lineShooter, null, '가정값: 작업대 1.6 × 0.9m'),
  P('equip.emCamera', '장비', '선상 전자모니터링(EM) 카메라', '입주기업 장면(썬컴) — ' + SUN, '햇빛 가리개 달린 하우징 · 받침 · 보는 범위. 고정형 / 줌(렌즈 와이퍼) / 광각(돔)', emCamera,
    [{ label: '고정형', o: {} }, { label: '줌(와이퍼)', o: { kind: '줌' } }, { label: '광각(돔)', o: { kind: '광각' } }], '가정값: 하우징 약 0.3m. 종류는 썬컴 발표자료(광각 최대 180도 · 광학 줌 · 렌즈 와이퍼)'),
  P('info.emScreen', '정보 표현', '선상 EM 화면', '입주기업 장면(썬컴) — ' + SUN, '항해 나침반 · 저장 공간 · 배 모형과 카메라 위치 · 카메라 5개 · 속력 · 투승 · 선원 · 양승 · 녹화 시간', emScreen,
    [{ label: '양승 중', o: {} }, { label: '투승 중', o: { mode: '투승' } }], '표시용: 폭 3.6m — 장면에서 크기를 다시 정함. 화면 구성은 썬컴 EM 플랫폼 시연 화면을 따름'),
  P('info.camFeed', '정보 표현', '선상 카메라 화면', '입주기업 장면(썬컴) — ' + SUN, '위에서 내려다본 양승 갑판 · 탐지 상자와 이름 · 녹화 표시 · 시각과 위치', camFeed,
    [{ label: '황다랑어 탐지', o: {} }, { label: '보호종(상어) 경보', o: { label: '상어 · 보호종 147cm' } }, { label: '저장 구역', o: { scene: '저장', detect: false, title: 'CAM 4 · 저장 구역' } }, { label: '바다(투승)', o: { scene: '바다', detect: false, title: 'CAM 5 · 투승' } }],
    '표시용: 폭 3.2m. 장면 구성은 썬컴 시연 영상(양승 갑판 카메라)을 따름'),
  P('info.fmcPanel', '정보 표현', '조업감시센터 화면', '입주기업 장면(썬컴)', '선박 위치 지도 · 선박 표 · 경보 목록 · 선상 영상 중 하나', fmcPanel,
    [{ label: '지도', o: {} }, { label: '선박 표', o: { kind: '표' } }, { label: '경보', o: { kind: '경보' } }, { label: '카메라', o: { kind: '카메라' } }], '표시용: 폭 3.2m. 지도는 실제 지형이 아닌 그림'),
  P('info.fmcWall', '정보 표현', '조업감시센터 상황판', '입주기업 장면(썬컴)', '화면 3 × 2(지도 · 경보 · 카메라 · 선박 표) · 관제 책상 · 근무자 셋', fmcWall,
    [{ label: '책상 포함', o: {} }, { label: '화면만', o: { desk: false } }], '표시용: 폭 약 7.6m')
];
