/* 해양 3D 부품 모음 4차 — 대조표로 찾은 빠진 물체(사람 · 자연 · 선박 · 차량 · 장비 · 시설 묶음에 추가)
   크기: 실제 크기·실제 비율. 근거 자료가 없는 것은 basis에 "가정값"
   출처: 2030 해양수산 미래상(상세 보기) · K-OceanX 층별 안내 · 입주기업 장면(오오아이·인터버드·아가비타·코아이) 코드에서 옮김 */
import * as THREE from 'three';
import { H, person, make } from './ocean-parts.js';
import { fit, inv, smallBoatRaw, yachtRaw, droneRaw } from './ocean-parts-2.js';
import { PARTS3 } from './ocean-parts-3.js';
const { put, B, C, S, G, seeded, addTick, tex } = H;
const PI = Math.PI;
const glow = c => new THREE.MeshBasicMaterial({ color: c });
/* 건물: 폭·깊이·높이를 따로 실제 값으로 맞춤(문·창이 사람 키에 맞게) */
function U3(g, [w0, h0, d0], [w, h, d]) { const root = new THREE.Group(), s = { x: w / w0, y: h / h0, z: d / d0 }; g.scale.set(s.x, s.y, s.z); root.add(g); root.userData.s = s; root.userData.scale = s.y; return root; }
function U(g, cur, target) { const root = new THREE.Group(); g.scale.multiplyScalar(target / cur); root.add(g); root.userData.scale = target / cur; root.userData.s = { x: target / cur, y: target / cur, z: target / cur }; return root; }
const bobT = (g, amp = .05) => addTick(g, t => { g.children[0].position.y = Math.sin(t * 1.3) * amp; });
function txtTx(txt, bg, fg = '#ffffff', w = 512, h = 160, font = 'bold') {
  return tex((x, W, Hh) => { x.fillStyle = bg; x.fillRect(0, 0, W, Hh); x.fillStyle = fg; let fs = Hh * .62; x.font = font + ' ' + fs + 'px "Noto Sans KR",sans-serif'; const tw = x.measureText(txt).width; if (tw > W * .9) fs *= W * .9 / tw; x.font = font + ' ' + Math.floor(fs) + 'px "Noto Sans KR",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, W / 2, Hh / 2 + 2); }, w, h);
}

/* ═════════════════ 사람 ═════════════════ */
function survivor(o = {}) {                     // 구명조끼 입은 조난자(물에 떠서 팔을 듦)
  const g = new THREE.Group(), b = G(g, 0, 0, 0, 0, 1.2);
  const jc = o.color || '#ff7a1a'; const jk = put(new THREE.TorusGeometry(.32, .13, 6, 16), jc, 0, .12, 0, b); jk.rotation.x = PI / 2; S(.2, '#f2c9a0', 0, .42, 0, b, 8, 6);
  const arms = [-1, 1].map(s => { const a = B(.1, .5, .1, jc, s * .42, .2, 0, b); a.rotation.z = -s * .5; return a; });
  return addTick(g, t => { g.position.y = Math.sin(t * 1.4) * .05; arms.forEach((a, i) => { a.rotation.z = (i ? -.5 : .5) + Math.sin(t * 5 + i) * .25; }); });
}
function tubeSwimmer(o = {}) {            // 튜브 탄 수영객
  const g = new THREE.Group(); const t = put(new THREE.TorusGeometry(.45, .17, 8, 16), o.color || '#ff7fa8', 0, 0, 0, g); t.rotation.x = PI / 2;
  const p = person({ pose: 'sit', swim: 1, color: o.suit || '#2f6fb8', seat: .3 }); p.position.y = -.55; g.add(p);
  return addTick(g, tt => { g.position.y = Math.sin(tt * 1.3) * .06; g.rotation.y = tt * .1; });
}
function splasher() {                      // 물장구(머리만 보이고 물결이 퍼짐)
  const g = new THREE.Group(); S(.21, '#f3c9a0', 0, .15, 0, g, 7, 5);
  const r = new THREE.Mesh(new THREE.RingGeometry(.28, .38, 16), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .6, depthWrite: false })); r.rotation.x = -PI / 2; r.position.y = .02; g.add(r);
  return addTick(g, t => { const k = (t * .8) % 1; r.scale.setScalar(1 + k * 1.5); r.material.opacity = .6 * (1 - k); g.children[0].position.y = .15 + Math.sin(t * 3) * .04; });
}
function lyingPerson(o = {}) {             // 돗자리에 누운 사람
  const g = new THREE.Group(); B(1.9, .02, .9, o.towel || '#f2c04b', 0, 0, 0, g);
  const p = person({ swim: 1, color: o.color || '#e2484d', hair: o.hair }); p.rotation.z = PI / 2; p.position.set(.85, .2, 0); g.add(p); return g;
}
const elder = (o = {}) => person({ hair: '#e9eef4', color: '#9aa3b0', pants: '#5a6170', ...o });
function teacher(o = {}) {                        // 지시봉 든 강사
  const p = person({ color: '#2c3e8f', hair: '#2a2a33', ...o }); const rod = put(new THREE.CylinderGeometry(.02, .02, 1.2, 5), '#333', .32, .85, .3, p.userData.up); rod.rotation.x = .8;
  return addTick(p, t => { rod.rotation.x = .8 + Math.sin(t * 1.5) * .25; });
}
function laptopStudent(o = {}) {                  // 노트북으로 실습하는 수강생(책상 · 노트북)
  const g = new THREE.Group(); B(1.7, .72, .9, '#d7c2a3', 0, 0, 0, g); const lp = G(g, 0, .74, 0); B(.56, .03, .42, '#c9ced6', 0, 0, 0, lp);
  const sc = B(.52, .36, .03, glow('#7fd3f0'), 0, .02, -.2, lp); sc.rotation.x = -.25;
  const p = person({ pose: 'sit', seat: .45, color: o.color || '#7fae3b', hair: o.hair ?? '#5a3a2a' }); p.position.z = .75; p.rotation.y = PI; g.add(p); (p.userData.arms || []).forEach(ar => { ar.rotation.x = -1.0; });   // 자판 위로 팔을 뻗음
  B(.5, .45, .45, '#4a5568', 0, 0, .78, g); return addTick(g, t => { sc.material.color.set(Math.sin(t * 2) > 0 ? '#7fd3f0' : '#9fe6ff'); });
}
function angler(o = {}) {                          // 낚시하는 사람(던지기 · 찌 · 가끔 물고기)
  const g = new THREE.Group(), p = person({ color: '#ef7a32', ...o }); g.add(p);
  const ar = p.userData.arms, held = !!ar;                         // 팔이 있으면 오른손으로 낚싯대를 쥐고 왼손으로 받침
  if (held) { ar[0].rotation.set(-1.0, 0, .2); ar[1].rotation.set(-1.25, 0, -.55); }
  const rp = held ? G(ar[0], 0, -.46, 0) : G(p.userData.up, .25, .5, .2); const rod = put(new THREE.CylinderGeometry(.02, .035, 2.8, 6), '#333', 0, 1.4, 0, rp);
  const A0 = held ? 1.69 : .9; rp.rotation.x = A0; if (held) C(.03, .03, .08, '#9aa3ad', .04, .25, 0, rp, 8);   // 낚싯대(쥔 손 앞으로) · 릴
  const bob = S(.07, glow('#ff5a3c'), 0, 0, 3.6, g, 8, 6);
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: '#555' })); g.add(line);
  const fish = put(new THREE.ConeGeometry(.08, .32, 8), '#c9d6e3', 0, 0, 0, g); fish.rotation.x = PI / 2; fish.visible = false;
  const tip = new THREE.Vector3();
  return addTick(g, t => { const k = t % 8; rp.rotation.x = k < .6 ? A0 - Math.sin(k / .6 * PI) * .9 : A0; if (held) ar[0].rotation.x = -1.0 - (k < .6 ? Math.sin(k / .6 * PI) * .5 : 0); bob.position.y = -.15 + Math.sin(t * 2) * .03 - (k > 5 && k < 5.6 ? .12 : 0);
    fish.visible = k > 6 && k < 7; if (fish.visible) fish.position.set(0, -.1 + (k - 6) * .3, 3.4);
    g.updateMatrixWorld(); rod.localToWorld(tip.set(0, 1.4, 0)); g.worldToLocal(tip); line.geometry.setFromPoints([tip.clone(), bob.position.clone()]); });
}

/* ═════════════════ 자연 ═════════════════ */
function seabird() {                         // 바닷새(날갯짓)
  const g = new THREE.Group(), b = G(g, 0, 0, 0, -PI / 2, .6); S(.28, '#ffffff', 0, 0, 0, b, 8, 6).scale.set(1.6, .8, .8);
  const w1 = G(b, 0, 0, .1), w2 = G(b, 0, 0, -.1); B(.5, .04, .9, '#ffffff', 0, 0, .45, w1); B(.5, .04, .9, '#ffffff', 0, 0, -.45, w2);
  put(new THREE.ConeGeometry(.05, .35, 4), '#f2c04b', .55, .05, 0, b).rotation.z = -PI / 2;
  return addTick(g, t => { const f = Math.sin(t * 8) * .6; w1.rotation.x = -f; w2.rotation.x = f; g.position.y = Math.sin(t * 1.5) * .15; });
}

/* ═════════════════ 선박 ═════════════════ */
function researchVessel() { const s = smallBoatRaw('#ffffff', '#2f9e9a', 1.35); B(3.7, .14, 1.55, '#a77bc9', 0, .42, 0, s); return bobT(fit(s, 6.21, 50, -PI / 2, { W0: 2.16, W: 10 })); }
function usv() { return bobT(fit(smallBoatRaw('#f2c04b', '#ffffff', 1.1), 5.06, 8, -PI / 2, { W0: 1.76, W: 2.6 })); }
function tourYacht() {
  const y = yachtRaw('#ffffff', '#ef7a32'); const root = fit(y, 2.4, 12, -PI / 2, { W0: .86, W: 4 });
  ['#e2484d', '#2f9e9a', '#f2c04b'].forEach((c, i) => { const p = person({ pose: 'sit', color: c, swim: 1, seat: .3 }); p.rotation.y = PI / 2; inv(p, root); p.position.set(-.6 + i * .35, .25, i % 2 ? .18 : -.18); y.add(p); });
  return bobT(root, .04);
}
function eYacht() { const y = yachtRaw('#ffffff', '#2f9e4a', false); B(.5, .06, .4, '#2b3550', -.55, .52, 0, y); return bobT(fit(y, 2.4, 12, -PI / 2, { W0: .86, W: 4 }), .04); }

/* ═════════════════ 차량 ═════════════════ */
function shuttleBus() {                      // 크루즈 관광 셔틀버스
  const g = new THREE.Group(); B(2.4, 1.1, 1.1, '#ffffff', 0, .3, 0, g); B(2.42, .34, 1.12, '#e2484d', 0, .62, 0, g); B(.06, .5, .9, '#9fd0f0', 1.2, .75, 0, g);
  for (const s of [-1, 1]) B(1.8, .3, .02, '#9fd0f0', -.1, .95, s * .56, g);
  for (const [x, z] of [[-.8, .56], [-.8, -.56], [.8, .56], [.8, -.56]]) put(new THREE.CylinderGeometry(.22, .22, .16, 8), '#333', x, .22, z, g).rotation.x = PI / 2;
  return fit(g, 2.4, 11, -PI / 2, { W0: 1.1, W: 2.5, H0: 1.4, H: 3.3 });
}
function foodTruck() {                       // 푸드트럭(주황 띠 · 창 · 차양)
  const g = new THREE.Group(); B(2.4, 1.3, 1.2, '#ffffff', 0, .25, 0, g); B(2.42, .3, 1.22, '#ef7a32', 0, 1.25, 0, g); B(1.3, .5, .06, '#2b3550', .1, .75, .61, g); B(1.5, .06, .5, '#ef7a32', .1, 1.25, .85, g);
  for (const [x, z] of [[-.8, .56], [-.8, -.56], [.8, .56], [.8, -.56]]) put(new THREE.CylinderGeometry(.22, .22, .16, 8), '#333', x, .22, z, g).rotation.x = PI / 2;
  return fit(g, 2.4, 6, -PI / 2, { W0: 1.2, W: 2.2, H0: 1.55, H: 3 });
}

/* ═════════════════ 장비·물체 ═════════════════ */
function debris(o = {}) {                     // 해양쓰레기(실제 크기)
  const g = new THREE.Group(), k = o.kind || '페트병';
  if (k === '페트병') { const b = put(new THREE.CylinderGeometry(.15, .15, .62, 8), new THREE.MeshLambertMaterial({ color: '#a6dcf2', transparent: true, opacity: .85 }), 0, .15, 0, g); b.rotation.z = PI / 2; put(new THREE.CylinderGeometry(.08, .08, .12, 6), '#e2484d', .37, .15, 0, g).rotation.z = PI / 2; return U(g, .74, .3); }
  if (k === '캔') { put(new THREE.CylinderGeometry(.13, .13, .34, 8), '#d8dde3', 0, .13, 0, g).rotation.z = PI / 2; put(new THREE.CylinderGeometry(.135, .135, .14, 8), '#e2484d', 0, .13, 0, g).rotation.z = PI / 2; return U(g, .34, .12); }
  if (k === '스티로폼') { B(.8, .42, .55, '#fbfbf7', 0, 0, 0, g); return U(g, .8, .6); }
  const n = put(new THREE.TorusKnotGeometry(.32, .06, 40, 5, 2, 3), '#3d6b4a', 0, .12, 0, g); n.scale.y = .35; put(new THREE.TorusGeometry(.42, .03, 4, 16), '#2f5a3f', 0, .1, 0, g).rotation.x = PI / 2; return U(g, .9, 1.2);
}
function volleyCourt() {                       // 비치발리볼 코트(실제 치수 8 × 16m · 네트 2.43m · 선수 넷 · 공)
  const g = new THREE.Group(); B(8, .02, 16, '#f6e6b8', 0, 0, 0, g);
  for (const [w, d, x, z] of [[8, .08, 0, -8], [8, .08, 0, 8], [.08, 16, -4, 0], [.08, 16, 4, 0]]) B(w, .03, d, '#ffffff', x, 0, z, g);
  for (const x of [-4.5, 4.5]) C(.05, .05, 2.55, '#ffffff', x, 0, 0, g, 6); B(9, 1, .03, '#2b3550', 0, 1.43, 0, g);
  const ps = [[-2, -4], [2, -3.5], [-1.8, 4], [2, 4.5]].map(([x, z], i) => { const p = person({ swim: 1, color: i < 2 ? '#e2484d' : '#2f6fb8' }); p.position.set(x, 0, z); p.rotation.y = i < 2 ? 0 : PI; g.add(p); return p; });
  const ball = S(.11, '#ffd23f', 0, 0, 0, g, 10, 8);
  return addTick(g, t => { const k = (t * .35) % 2, u = k < 1 ? k : 2 - k; ball.position.set(-1 + u * 2, 1.6 + Math.sin(u * PI) * 3.5, -4 + u * 8); ps.forEach((p, i) => { p.position.y = Math.abs(Math.sin(t * 3 + i)) * .15; }); });
}
function sandcastle() {                        // 모래성과 아이들
  const g = new THREE.Group(); C(.5, .6, .35, '#e8cf8a', 0, 0, 0, g, 8);
  for (const [x, z] of [[-.3, -.3], [.3, -.3], [-.3, .3], [.3, .3]]) { C(.11, .13, .55, '#e8cf8a', x, .35, z, g, 6); put(new THREE.ConeGeometry(.14, .22, 6), '#e2484d', x, 1.0, z, g); }
  [[-.9, .4, '#f2c04b'], [.9, .3, '#2f9e9a']].forEach(([x, z, c]) => { const p = person({ pose: 'sit', swim: 2, color: c, seat: .15 }); p.scale.setScalar(.68); p.position.set(x, 0, z); p.rotation.y = x < 0 ? PI / 2 : -PI / 2; g.add(p); });
  return g;
}
function sensorGate() {                         // 수산물 센서 게이트(깜빡이는 빛) · 불량품 분리함
  const g = new THREE.Group(); for (const z of [-.62, .62]) B(.12, 1.3, .12, '#2b3550', 0, 0, z, g); B(.2, .2, 1.4, '#2b3550', 0, 1.3, 0, g); const gl = B(.5, .08, 1.1, glow('#5fe0f5'), 0, 1.22, 0, g);
  const bin = G(g, 1.6, 0, 1.2); B(1.1, .6, .9, '#e2484d', 0, 0, 0, bin); B(1.12, .06, .92, '#b0303a', 0, .6, 0, bin);
  addTick(g, t => { gl.material.color.set(Math.sin(t * 6) > 0 ? '#7fe3ff' : '#ffffff'); }); return U(g, 1.5, 1.9);
}
function loadingArm() {                         // 연료 선적 팔(벙커링 기지)
  const g = new THREE.Group(); C(.16, .2, 2.4, '#f2c04b', 0, 0, 0, g, 8); B(.3, .3, 1.4, '#f2c04b', 0, 2.3, -.6, g);
  const hose = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 2.45, -1.3), new THREE.Vector3(.1, 1.6, -1.55), new THREE.Vector3(.2, .6, -1.9)]); put(new THREE.TubeGeometry(hose, 10, .1, 6), '#2b3550', 0, 0, 0, g);
  return U(g, 2.6, 10);
}
function cableMast() {                          // 육상전원 케이블 기둥(케이블이 배로 내려감)
  const g = new THREE.Group(); C(.13, .16, 3.4, '#e9edf2', 0, 0, 0, g, 8); B(1.8, .18, .18, '#e9edf2', -.8, 3.3, -.2, g).rotation.y = -.6;
  const cv = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 3.2, 0), new THREE.Vector3(-1, 3.3, -.9), new THREE.Vector3(-1.7, 2.7, -2.2), new THREE.Vector3(-2, 1.9, -3)]); put(new THREE.TubeGeometry(cv, 30, .1, 6), '#2b3550', 0, 0, 0, g);
  return U(g, 3.5, 12);
}
function globeStand() {                          // 지구본(인터버드: 세계 자료 수집)
  const g = new THREE.Group(); C(.6, .8, 1.0, '#c9d1db', 0, 0, 0, g, 16); const gl = G(g, 0, 3, 0); put(new THREE.SphereGeometry(1.9, 28, 18), '#3db6f2', 0, 0, 0, gl);
  for (let i = 0; i < 7; i++) { const a = i * .9, b = Math.sin(i * 2.1) * .8; const p = put(new THREE.BoxGeometry(.6, .4, .22), '#7fd36a', Math.cos(a) * 1.92 * Math.cos(b), Math.sin(b) * 1.92, Math.sin(a) * 1.92 * Math.cos(b), gl); p.lookAt(0, 0, 0); }
  addTick(g, (t, dt) => { gl.rotation.y += dt * .2; }); return g;
}
function collectorBot() {                         // 자료 수집 로봇(인터버드: 상자를 나름)
  const g = new THREE.Group(); B(.5, .42, .42, '#ffffff', 0, 0, 0, g); S(.2, '#ef7a32', 0, .58, 0, g, 12, 10); B(.3, .07, .04, glow('#1f2d4d'), 0, .565, .19, g);
  C(.02, .02, .3, '#555', 0, .71, 0, g, 5); S(.06, glow('#ffd36b'), 0, 1.02, 0, g, 8, 6); B(.32, .32, .32, '#9aa8bc', 0, .0, .38, g);
  return addTick(g, t => { g.position.y = Math.abs(Math.sin(t * 4)) * .04; });
}
function dataBelt() {                             // 데이터 가공 띠(인터버드: 자료가 흘러감)
  const g = new THREE.Group(); B(1.3, .8, 7.6, '#9b8ff5', 0, 0, 0, g); B(1.1, .06, 7.7, '#4b44a8', 0, .8, 0, g); const cb = [];
  for (let i = 0; i < 5; i++) cb.push(B(.4, .3, .4, ['#5fe0f5', '#ffd36b', '#7fe08a'][i % 3], 0, .86, 0, g));
  return addTick(g, t => cb.forEach((b, i) => { b.position.z = -3.6 + ((t * 1.2 + i * 1.5) % 7.2); }));
}
function dataChip() {                              // 데이터시트 칩(인터버드: 반도체 모형)
  const g = new THREE.Group(); B(3.2, .5, 3.2, '#1d222b', 0, .25, 0, g); B(1.8, .05, 1.8, '#3a4252', 0, .75, 0, g);
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { B(.16, .36, .22, '#c8ccd2', s * 1.68, 0, -1.3 + i * .325, g); B(.22, .36, .16, '#c8ccd2', -1.3 + i * .325, 0, s * 1.68, g); }
  const p = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ map: txtTx('DATASHEET', '#3a4252', '#9fe6ff', 256, 256) })); p.rotation.x = -PI / 2; p.position.y = .815; g.add(p); return g;
}
function tideGauge() {                              // 조위 막대(눈금 · 물결에 따라 오르내리는 띠)
  const g = new THREE.Group(); B(.18, 3.6, .18, '#ffffff', 0, 0, 0, g); for (let i = 0; i < 7; i++) B(.36, .05, .2, i % 2 ? '#1f2d4d' : '#d9434b', .12, .6 + i * .45, 0, g);
  const lv = B(.5, .04, .5, glow('#5fe0f5'), 0, 0, 0, g); return addTick(g, t => { lv.position.y = 1.4 + Math.sin(t * .4) * .9; });
}
function miniServer() {                              // 작은 서버(오오아이: 불빛 두 줄)
  const g = new THREE.Group(); B(.62, 1.15, .95, '#26303f', 0, 0, 0, g); const l = [0, 1].map(j => B(.42, .05, .02, glow('#5fe0f5'), 0, .78 + j * .16, .49, g));
  return addTick(g, t => l.forEach((m, j) => { m.visible = Math.sin(t * 5 + j * 2) > -.4; }));
}
function agentRobot(o = {}) {                         // AI 에이전트 로봇(오오아이: 육각 받침 · 몸통 · 색 머리 · 눈띠 · 고리)
  const g = new THREE.Group(), c = o.color || '#6c5ce7'; put(new THREE.CylinderGeometry(.9, .9, .12, 6), '#dfe5ec', 0, .06, 0, g);
  put(new THREE.CapsuleGeometry(.36, .5, 4, 10), '#f7f8fa', 0, .85, 0, g); const hd = S(.34, c, 0, 1.62, 0, g, 14, 10); B(.36, .08, .06, glow('#ffffff'), 0, 1.62, .31, g);
  const ring = put(new THREE.TorusGeometry(.62, .03, 6, 30), glow(c), 0, .2, 0, g); ring.rotation.x = PI / 2;
  return addTick(g, t => { hd.position.y = 1.62 + Math.sin(t * 2) * .04; ring.scale.setScalar(1 + Math.sin(t * 3) * .08); });
}
function knowledgeStore() { const g = new THREE.Group(); C(.9, .9, 1.2, '#c9d6ff', 0, 0, 0, g, 20); C(.92, .92, .1, '#6c5ce7', 0, 1.2, 0, g, 20); return g; }
function reportStack() {                               // 보고서 더미(종이가 차례로 쌓임)
  const g = new THREE.Group(); B(2.2, .3, 1.6, '#c8a27a', 0, 0, 0, g); const sh = [];
  for (let i = 0; i < 14; i++) sh.push(B(.9, .03, 1.2, '#ffffff', 0, .3 + i * .035, 0, g));
  return addTick(g, t => { const n = Math.floor((t * 2) % 16); sh.forEach((m, i) => { m.visible = i < n; }); });
}
function oxygenRing() {                                // 산소 공급 장치(물속 고리 · 올라가는 기포)
  const g = new THREE.Group(); const r = put(new THREE.TorusGeometry(3.5, .07, 6, 40), '#9aa3ad', 0, 0, 0, g); r.rotation.x = PI / 2; const rr = seeded(5), bub = [];
  for (let i = 0; i < 60; i++) { const a = rr() * 6.3; bub.push({ m: S(.08, new THREE.MeshBasicMaterial({ color: '#e8f6ff', transparent: true, opacity: .8 }), 0, 0, 0, g, 6, 5), a, o: rr() }); }
  return addTick(g, t => bub.forEach(q => { const k = (t * .25 + q.o) % 1; q.m.position.set(Math.cos(q.a) * 3.5, k * 6.5, Math.sin(q.a) * 3.5); q.m.material.opacity = .8 * (1 - k); }));
}
function deliveryDrone() { const d = droneRaw('#ffffff'); B(.6, .4, .5, '#5aa7d9', 0, -.55, 0, d); return fit(d, 2.5, 1.2, 0); }

/* ═════════════════ 시설 ═════════════════ */
function fishingStation() { const g = new THREE.Group(); B(3.4, 1.8, 2.2, '#ffffff', 0, 0, 0, g); B(3.7, .3, 2.5, '#2f9e9a', 0, 1.8, 0, g); B(.9, 1.1, .05, '#7fc4e8', -.6, 0, 1.11, g); B(.9, 1.1, .05, '#7fc4e8', .6, 0, 1.11, g); return U3(g, [3.7, 2.1, 2.5], [15, 4.5, 10]); }
function oldHouse() {                                  // 낡은 빈집(어두운 지붕 · 깨진 창)
  const g = new THREE.Group(); B(2.2, 1.5, 1.8, '#9a9488', 0, 0, 0, g); const r = put(new THREE.CylinderGeometry(1.2, 1.2, 2.5, 3), '#6b5f55', 0, 2, 0, g); r.rotation.set(-PI / 2, .25, PI / 2); r.scale.set(1, 1, .75);
  B(.5, .45, .05, '#2b2b2b', -.5, .6, .92, g); B(.6, .08, .05, '#6b5f55', -.5, .85, .94, g).rotation.z = .5; B(.5, .8, .05, '#4a3a2a', .4, 0, .92, g); return U3(g, [2.5, 2.7, 1.9], [9, 6, 7]);
}
function scaffold() {                                   // 공사 비계(빈집 재생)
  const g = new THREE.Group(); for (const [x, z] of [[-1.3, -1.1], [1.3, -1.1], [-1.3, 1.1], [1.3, 1.1]]) B(.07, 3.2, .07, '#f2c04b', x, 0, z, g);
  for (const y of [1, 2.1]) for (const z of [-1.1, 1.1]) B(2.7, .06, .06, '#f2c04b', 0, y, z, g); return U3(g, [2.7, 3.2, 2.3], [10, 7.5, 8.5]);
}
function abandonedPonds(o = {}) {                       // 폐양식장 세 칸(둑 · 수문). 블루카본 정원으로 바뀐 모습도 있음
  const g = new THREE.Group(), PX = [-3.4, 0, 3.4];
  PX.forEach(x => { B(3, .1, 2.4, o.garden ? '#86a9d0' : '#8d9096', x, 0, 0, g); for (const [dx, dz, w, d] of [[0, -1.3, 3.3, .3], [0, 1.3, 3.3, .3], [-1.65, 0, .3, 2.6], [1.65, 0, .3, 2.6]]) B(w, .45, d, '#a7a092', x + dx, -.05, dz, g);
    if (o.garden) for (let i = 0; i < 14; i++) put(new THREE.ConeGeometry(.15, 1.1, 4), i % 3 ? '#7fae3b' : '#a9b85e', x + Math.sin(i * 2.7) * 1.1, .55, Math.cos(i * 1.9) * .85, g, false); });
  const root = new THREE.Group(); g.scale.set(10, 4, 10); root.add(g); return root;
}
function solarRoofBuilding() { const g = new THREE.Group(); B(5, 2.4, 4, '#ffffff', 0, 0, 0, g); for (let i = 0; i < 2; i++) for (let k = 0; k < 3; k++) B(1.4, .08, 1.6, '#3f62b8', -1.6 + k * 1.6, 2.6, -.9 + i * 1.8, g).rotation.x = -.25; return U3(g, [5, 2.9, 4], [30, 10, 24]); }
function bioDataCenter() { const g = new THREE.Group(); B(3.6, 2.4, 2.4, '#eef1f7', 0, 0, 0, g); B(3.7, .2, 2.5, '#2f6fb8', 0, 2.4, 0, g); B(3.2, 1.7, .06, '#1a2440', 0, .35, 1.21, g); const l = []; for (let i = 0; i < 6; i++) l.push(B(.3, .06, .02, glow('#5fe0f5'), -1.2 + i * .48, 1.6, 1.25, g)); addTick(g, t => l.forEach((m, i) => { m.visible = Math.sin(t * 6 + i * 1.7) > -.3; })); return U3(g, [3.7, 2.6, 2.5], [30, 12, 20]); }
function harborOffice() {                               // 부두 관제소(코아이: 청록 지붕 · 화면 · 안테나)
  const g = new THREE.Group(); B(4.2, 2.2, 2.4, '#ffffff', 0, 0, 0, g); B(4.3, .2, 2.5, '#2f9e9a', 0, 2.2, 0, g); B(3.2, 1.1, .06, '#1a2440', 0, .7, 1.22, g); B(2.9, .85, .04, glow('#5fe0f5'), 0, .82, 1.26, g);
  C(.06, .06, 1.6, '#9aa3b0', 1.6, 2.4, 0, g, 6); const a = S(.16, glow('#7fe08a'), 1.6, 4, 0, g, 10, 8); addTick(g, t => { a.visible = Math.sin(t * 3) > 0; }); return U3(g, [4.3, 2.4, 2.5], [12, 4.2, 7]);
}
function controlHQ() { const g = new THREE.Group(); B(3.4, 2.2, 2.6, '#f4f6f9', 0, 0, 0, g); B(3.6, .2, 2.8, '#3b3a8f', 0, 2.2, 0, g); for (let i = 0; i < 3; i++) B(.7, .6, .05, '#7fd3f0', -1 + i, 1.1, 1.31, g); return U3(g, [3.6, 2.4, 2.8], [15, 5, 11]); }
function remoteRoom() {                                 // 자율하역 원격조종실(관제 화면 둘 · 원격 조종석 둘)
  const rp = PARTS3.find(q => q.id === 'fac.room'); const g = rp.make({ ...rp.variants[0].o, w: 11, d: 6, h: 3.2 });
  const tos = tex((x, w, h) => { x.fillStyle = '#0f1c3a'; x.fillRect(0, 0, w, h); x.fillStyle = '#5fe0f5'; x.font = 'bold 40px "Noto Sans KR",sans-serif'; x.fillText('AI TOS · 장비 관제', 22, 52);
    [['선석 AI 에이전트', '#7fe08a', .82], ['야드 AI 에이전트', '#5fe0f5', .68], ['이송 AI 에이전트', '#f2c04b', .9]].forEach(([n, c, v], i) => { const y = 100 + i * 62; x.fillStyle = '#ffffff'; x.font = 'bold 28px "Noto Sans KR",sans-serif'; x.fillText(n, 22, y + 22); x.fillStyle = '#1d2f58'; x.fillRect(270, y, 330, 26); x.fillStyle = c; x.fillRect(270, y, 330 * v, 26); }); }, 640, 320);
  const sc = new THREE.Mesh(new THREE.PlaneGeometry(5, 2.5), new THREE.MeshBasicMaterial({ map: tos })); sc.position.set(-2.4, 2, -2.8); g.add(sc);
  H.screen(g, 4.4, 2.6, 2.4, 2, -2.8);
  for (const x of [-2.4, 2.4]) { const d = make('office.workDesk', { color: '#f2c04b' }); d.position.set(x, .1, -.6); g.add(d); }
  return g;
}
function seafoodShop() { const g = new THREE.Group(); B(3, 2, 2.2, '#ffffff', 0, 0, 0, g); B(3.3, .3, 2.5, '#2f9e4a', 0, 2, 0, g); B(1.6, 1.1, .06, '#bfe6ff', 0, .4, 1.12, g); return U3(g, [3.3, 2.3, 2.5], [12, 4.5, 9]); }
function redLighthouse() {                              // 빨간 등대(인터버드)
  const g = new THREE.Group(); C(.42, .55, 2.6, '#d9434b', 0, 0, 0, g, 14); C(.48, .48, .5, '#ffffff', 0, 2.6, 0, g, 14); const l = S(.28, glow('#ffd36b'), 0, 3.25, 0, g, 12, 10);
  addTick(g, t => { l.visible = Math.sin(t * 2.5) > 0; }); return U(g, 3.53, 15);
}
function ceilingCrane() {                               // 천장 크레인(K-OceanX 연구개발 1실: 주황 주행 레일 · 거더 · 호이스트)
  const g = new THREE.Group(), L = 30, W = 17.8, Hh = 9, OR = '#ef7a32';
  for (const z of [-W / 2, W / 2]) B(L, .38, .45, OR, 0, Hh, z, g);
  for (const x of [-L / 2 + .2, L / 2 - .2]) for (const z of [-W / 2, W / 2]) B(.4, Hh, .4, '#c9d1dc', x, 0, z, g);
  const br = G(g); B(.8, .45, W, OR, 0, Hh + .38, 0, br); const hk = B(1.2, .6, 1, '#3a4150', 0, Hh - .5, 0, br);
  return addTick(g, t => { br.position.x = Math.sin(t * .2) * 10; hk.position.z = Math.sin(t * .35) * 6; });
}
function wavePillar() { const g = new THREE.Group(); B(.8, 3.6, .8, '#7fb4dc', 0, 0, 0, g); B(1.4, .5, 1.4, '#ffffff', 0, 1.0, 0, g); return g; }
function stepSeats(o = {}) {                            // 계단식 좌석(커뮤니티 스텝): 한쪽 계단 · 넓은 단 · 방석
  const g = new THREE.Group(), L = o.L || 13, R = o.rise || 4.4, N = 24, T = 8;
  for (let i = 0; i < N; i++) { const h = (i + 1) * R / N; B(L / N, h, 1.3, '#e6d2ad', -L / 2 + (i + .5) * L / N, 0, -1.35, g); }
  for (let i = 0; i < T; i++) { const h = (i + 1) * R / T, x = -L / 2 + (i + .5) * L / T; B(L / T, h, 3.4, '#d9b98c', x, 0, 1, g); if (i % 2 === 0) for (let j = 0; j < 2; j++) B(L / T - .4, .1, .8, j ? '#c9d3e0' : '#3b5b9a', x, h, .1 + j * 1.5, g); }
  return g;
}
function entranceCanopy(o = {}) {                       // 출입구 캐노피(흰 문틀 · 비스듬한 지붕 · 간판)
  const g = new THREE.Group(), FR = '#f4f5f2'; for (const x of [-2.4, 2.4]) B(.5, 3.6, 1, FR, x, 0, 0, g); B(5.3, .5, 1, FR, 0, 3.3, 0, g);
  const roof = B(9, .7, 6, '#9aa0a8', 0, 4.4, 1.5, g); roof.rotation.x = -.06;
  const s = new THREE.Mesh(new THREE.PlaneGeometry(4.4, .6), new THREE.MeshBasicMaterial({ map: txtTx(o.text || 'K-OceanX', '#ffffff', '#1f4f99', 640, 130, '900') })); s.position.set(0, 4.75, 4.53); g.add(s);
  const gl = B(4.2, 3.2, .08, new THREE.MeshLambertMaterial({ color: '#bfe3f2', transparent: true, opacity: .55 }), 0, 0, -.2, g); return g;
}
function solarArray(o = {}) {                            // 옥상 태양광 패널 줄(남쪽으로 기울인 모듈 · 받침)
  const g = new THREE.Group(), rows = o.rows || 4, cols = o.cols || 6, D = 1.1, TH = .35;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = (c - (cols - 1) / 2) * 2.05, z = (r - (rows - 1) / 2) * 2.6;
    const m = B(2.0, .05, D, '#1d3f8f', x, .35, z, g); m.rotation.x = TH; B(1.8, D * Math.sin(TH) + .3, .06, '#f4f5f2', x, 0, z - D / 2 * Math.cos(TH) + .1, g); }
  return g;
}
function outdoorUtility(o = {}) {                          // 바깥 설비: 분리수거장 · 한전패드 · ESS(층별 안내 실제 치수)
  const g = new THREE.Group(), k = o.kind || '분리수거장';
  if (k === '분리수거장') { B(6.8, 2.6, 3.5, '#c9ccc6', 0, 0, 0, g); B(6.6, 2.0, .15, '#9aa0a6', 0, .3, 1.8, g); }
  else if (k === '한전패드') { B(2.7, .3, 2.6, '#bfc3c7', 0, 0, 0, g); B(2.1, 1.6, 2.0, '#7f9a86', 0, .3, 0, g); }
  else { B(5.6, 2.6, 4.1, '#d6d9dc', 0, 0, 0, g); for (let i = 0; i < 4; i++) B(.9, 1.8, .04, '#b9bec4', -2 + i * 1.3, .4, 2.06, g); }
  return g;
}

/* ═════════════════ 목록(기존 묶음에 추가) ═════════════════ */
const A = s => '가정값: ' + s;
const P = (id, group, name, from, desc, make, variants, basis) => ({ id, group, name, from, desc, make, basis, variants: variants || [{ label: '기본', o: {} }] });
export const PARTS4 = [
  P('person.survivor', '사람', '조난자(구명조끼)', '미래상(AI 해양감시 상세)', '물에 떠서 팔을 흔듦', survivor, null, '사람 실제 크기(머리 기준)'),
  P('person.tube', '사람', '튜브 탄 수영객', '미래상(해양레저 상세)', '튜브 색 다섯 가지', tubeSwimmer, ['#ff7fa8', '#f2c04b', '#2f9e9a', '#e2484d', '#ffffff'].map((c, i) => ({ label: ['분홍', '노랑', '청록', '빨강', '흰색'][i], o: { color: c } })), A('튜브 지름 약 1.2m')),
  P('person.splash', '사람', '물장구치는 사람', '미래상(해양레저 상세)', '머리만 보이고 물결이 퍼짐', splasher, null, '사람 실제 크기'),
  P('person.lying', '사람', '돗자리에 누운 사람', '미래상(해양레저 상세)', '돗자리 색을 고름', lyingPerson, [{ label: '노랑', o: {} }, { label: '파랑', o: { towel: '#5aa7d9' } }, { label: '분홍', o: { towel: '#ff7fa8', color: '#2f9e9a' } }], A('돗자리 1.9 × 0.9m')),
  P('person.elder', '사람', '어르신', '미래상(어촌 상세)', '흰머리', elder, [{ label: '회색', o: {} }, { label: '갈색', o: { color: '#b98a6a' } }, { label: '하늘', o: { color: '#8a96a8' } }], '사람 실제 크기'),
  P('person.teacher', '사람', '강사(지시봉)', '입주기업 장면(오오아이)', '지시봉을 흔듦', teacher, null, '사람 실제 크기'),
  P('person.student', '사람', '노트북 실습 수강생', '입주기업 장면(오오아이)', '책상 · 의자 · 노트북 한 벌', laptopStudent, null, '원래 그림 치수(책상 1.7 × 0.9m)'),
  P('person.angler', '사람', '낚시하는 사람', '입주기업 장면(인터버드)', '던지기 · 찌 · 가끔 물고기', angler, null, A('낚싯대 2.8m')),
  P('nature.seabird', '자연', '바닷새', '미래상(습지 상세)', '날갯짓하며 떠 있음', seabird, null, A('날개 폭 약 1.1m')),
  P('ship.research', '선박', '전용조사선', '미래상(해양바이오 상세)', '흰 선체, 보라 띠', researchVessel, null, A('50 × 10m')),
  P('ship.usv', '선박', '무인관측선', '미래상(기후·해양 예측 상세)', '노란 작은 배', usv, null, A('8 × 2.6m')),
  P('ship.tourYacht', '선박', '투어 요트(승객 탑승)', '미래상(해양레저 상세)', '승객 셋이 앉음', tourYacht, null, A('12 × 4m')),
  P('ship.eYacht', '선박', '전기 추진 요트', '미래상(해양레저 상세)', '돛 없음, 초록 띠, 배터리함', eYacht, null, A('12 × 4m')),
  P('vehicle.bus', '차량', '셔틀버스', '미래상(크루즈 상세)', '흰 차체, 빨간 띠, 창', shuttleBus, null, A('11 × 2.5 × 3.3m')),
  P('vehicle.foodtruck', '차량', '푸드트럭', '미래상(해양레저 상세)', '주황 띠, 판매창, 차양', foodTruck, null, A('6 × 2.2 × 3m')),
  P('equip.deliveryDrone', '장비', '배송 드론', '미래상(섬 교통 상세)', '수산물 상자를 매달고 남', deliveryDrone, null, A('폭 1.2m')),
  P('equip.debris', '장비', '해양쓰레기', '미래상(해양쓰레기 수거)', '네 가지', debris, [{ label: '페트병', o: {} }, { label: '캔', o: { kind: '캔' } }, { label: '스티로폼 부표', o: { kind: '스티로폼' } }, { label: '폐어망', o: { kind: '폐어망' } }], A('페트병 0.3m · 캔 0.12m · 부표 0.6m · 폐어망 1.2m')),
  P('equip.volley', '장비', '비치발리볼 코트', '미래상(해양레저 상세)', '선수 넷과 공', volleyCourt, null, '코트 8 × 16m, 네트 높이 2.43m(경기 규격)'),
  P('equip.sandcastle', '장비', '모래성과 아이들', '미래상(해양레저 상세)', '탑 넷과 아이 둘', sandcastle, null, A('지름 약 1.2m')),
  P('equip.sensorGate', '장비', '센서 게이트·불량품 분리함', '미래상(수산물 상세)', '깜빡이는 빛, 빨간 분리함', sensorGate, null, A('게이트 폭 1.9m')),
  P('equip.loadingArm', '장비', '연료 선적 팔', '미래상(녹색해운항로)', '노란 기둥과 팔, 내려오는 호스', loadingArm, null, A('높이 10m')),
  P('equip.cableMast', '장비', '육상전원 케이블 기둥', '미래상(녹색해운항로)', '배로 내려가는 케이블', cableMast, null, A('높이 12m')),
  P('equip.globe', '장비', '지구본(자료 수집)', '입주기업 장면(인터버드)', '천천히 돎', globeStand, null, A('지름 약 3.8m(전시 모형)')),
  P('equip.collectorBot', '장비', '자료 수집 로봇', '입주기업 장면(인터버드)', '상자를 들고 통통 뜀', collectorBot, null, A('높이 약 1.1m')),
  P('equip.dataBelt', '장비', '데이터 가공 띠', '입주기업 장면(인터버드)', '색 상자가 흘러감', dataBelt, null, A('길이 7.6m')),
  P('equip.chip', '장비', '데이터시트 칩(모형)', '입주기업 장면(인터버드)', '반도체 칩 모형', dataChip, null, A('3.2m 전시 모형')),
  P('equip.tideGauge', '장비', '조위 막대', '입주기업 장면(인터버드)', '물높이 띠가 오르내림', tideGauge, null, A('높이 3.6m')),
  P('equip.miniServer', '장비', '작은 서버', '입주기업 장면(오오아이)', '불빛 두 줄', miniServer, null, A('높이 1.15m')),
  P('equip.agentRobot', '장비', 'AI 에이전트 로봇', '입주기업 장면(오오아이)', '육각 받침, 색 머리, 눈띠, 빛 고리', agentRobot, [{ label: '보라', o: {} }, { label: '청록', o: { color: '#1f8a99' } }, { label: '주황', o: { color: '#ef7a32' } }, { label: '분홍', o: { color: '#e2486d' } }], A('높이 약 2m')),
  P('equip.knowledge', '장비', '지식 저장소', '입주기업 장면(오오아이)', '보라 띠 원통', knowledgeStore, null, A('높이 1.3m')),
  P('equip.reports', '장비', '보고서 더미', '입주기업 장면(오오아이)', '종이가 차례로 쌓임', reportStack, null, A('받침 2.2 × 1.6m')),
  P('equip.oxygen', '장비', '산소 공급 장치', '입주기업 장면(아가비타)', '물속 고리에서 기포가 올라감', oxygenRing, null, A('고리 지름 7m')),
  P('fac.fishingStation', '시설', '어촌스테이션', '미래상(어촌 상세)', '청록 지붕, 큰 유리문', fishingStation, null, A('15 × 10m, 높이 4.5m(단층)')),
  P('fac.oldHouse', '시설', '낡은 빈집', '미래상(어촌 상세)', '어두운 지붕, 깨진 창', oldHouse, null, A('9 × 7m, 높이 6m(단층 지붕집)')),
  P('fac.scaffold', '시설', '공사 비계', '미래상(어촌 상세)', '집을 둘러싸는 노란 비계', scaffold, null, A('10 × 8.5m, 높이 7.5m')),
  P('fac.ponds', '시설', '폐양식장', '미래상(습지 상세)', '둑으로 막힌 세 칸. 블루카본 정원으로 바뀐 모습도 있음', abandonedPonds, [{ label: '폐양식장', o: {} }, { label: '블루카본 정원', o: { garden: true } }], A('한 칸 30 × 24m, 둑 높이 약 1.8m')),
  P('fac.solarBuilding', '시설', '지붕 태양광 건물', '미래상(녹색해운항로)', '지붕에 패널 여섯', solarRoofBuilding, null, A('30 × 24m, 높이 10m(2층)')),
  P('fac.bioDC', '시설', '해양바이오 데이터센터', '미래상(해양바이오 상세)', '어두운 화면과 깜빡이는 불빛', bioDataCenter, null, A('30 × 20m, 높이 12m')),
  P('fac.harborOffice', '시설', '부두 관제소', '입주기업 장면(코아이)', '청록 지붕, 화면, 안테나', harborOffice, null, A('12 × 7m, 높이 4.2m(단층), 안테나 별도')),
  P('fac.controlHQ', '시설', '육상 관제동', '입주기업 장면(아가비타)', '남색 지붕, 창 셋', controlHQ, null, A('15 × 11m, 높이 5m(단층)')),
  P('fac.remoteRoom', '시설', '원격조종실', '미래상(자율하역)', 'AI 관제 화면 둘, 원격 조종석 둘', remoteRoom, null, '실내 11 × 6m(단면 실내 부품)'),
  P('fac.shop', '시설', '수산물 매장', '미래상(수산물 상세)', '초록 지붕, 유리창', seafoodShop, null, A('12 × 9m, 높이 4.5m(단층)')),
  P('fac.redLighthouse', '시설', '빨간 등대', '입주기업 장면(인터버드)', '흰 띠, 깜빡이는 불', redLighthouse, null, A('높이 15m')),
  P('fac.ceilingCrane', '시설', '천장 크레인', '층별 안내(1층 연구개발 1실)', '거더와 호이스트가 움직임', ceilingCrane, null, '층별 안내 치수(레일 30m, 폭 17.8m), 높이는 가정값'),
  P('fac.wavePillar', '시설', '물결 무늬 기둥', '층별 안내(1층 로비)', '하늘색 기둥과 흰 띠', wavePillar, null, '층별 안내 치수(높이 3.6m)'),
  P('fac.stepSeats', '시설', '계단식 좌석', '층별 안내(커뮤니티 스텝)', '한쪽은 계단, 넓은 단에 방석', stepSeats, null, '층별 안내 치수(길이 13m, 높이 약 4.4m)'),
  P('fac.canopy', '시설', '출입구 캐노피', '층별 안내(정문)', '흰 문틀, 지붕, 간판', entranceCanopy, null, A('문틀 높이 3.6m, 지붕 9 × 6m')),
  P('fac.solarArray', '시설', '옥상 태양광 패널', '층별 안내(옥상)', '기울인 모듈 줄', solarArray, [{ label: '4줄 × 6칸', o: {} }, { label: '6줄 × 12칸', o: { rows: 6, cols: 12 } }], '층별 안내 치수(모듈 폭 약 2m)'),
  P('fac.utility', '시설', '바깥 설비', '층별 안내(건물 뒤)', '분리수거장 · 한전패드 · ESS', outdoorUtility, [{ label: '분리수거장', o: {} }, { label: '한전패드', o: { kind: '한전패드' } }, { label: 'ESS', o: { kind: 'ESS' } }], '층별 안내 치수')
];
