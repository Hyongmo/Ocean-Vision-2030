/* 해양 3D 부품 모음 5차 — 정보 표현
   물체가 아니라 장면 위에 겹쳐 보여 주는 표시(화면 · 이름표 · 흐름 · 범위 · 날씨 · 경보 등)
   크기: 실물이 없으므로 "표시용" 기본 크기. 장면에 놓을 때 크기를 다시 정함
   글자: 모두 바꿀 수 있음(text 옵션)
   출처: 2030 해양수산 미래상(상세 보기 장면들) · K-OceanX 입주기업 장면 코드에서 옮김 */
import * as THREE from 'three';
import { H } from './ocean-parts.js';
const { put, B, C, S, G, seeded, addTick, tex } = H;
const PI = Math.PI;
const basic = (c, op = 1, side = THREE.FrontSide) => new THREE.MeshBasicMaterial({ color: c, transparent: op < 1, opacity: op, depthWrite: op >= 1, side });
const FONT = '"Noto Sans KR",sans-serif';
function fitText(x, txt, maxW, size, weight = 'bold') { let fs = size; x.font = `${weight} ${fs}px ${FONT}`; const w = x.measureText(txt).width; if (w > maxW) { fs = Math.floor(fs * maxW / w); x.font = `${weight} ${fs}px ${FONT}`; } return fs; }
function rr(x, a, b, w, h, r) { x.beginPath(); x.roundRect(a, b, w, h, r); }

/* 늘 카메라를 보는 글자판(스프라이트). 높이 h(m), 폭은 글자 길이에 맞춤 */
function textSprite(txt, { bg = '#ffffff', fg = '#1f2d4d', h = .7, round = true } = {}) {
  const PX = 160, cv0 = document.createElement('canvas').getContext('2d'); cv0.font = `bold ${PX * .56}px ${FONT}`; const tw = cv0.measureText(txt).width;
  const W = Math.ceil(tw + PX * .7), t = tex((x, w, hh) => { x.clearRect(0, 0, w, hh); x.fillStyle = bg; rr(x, 0, 0, w, hh, round ? hh * .32 : 0); x.fill();
    x.fillStyle = fg; x.font = `bold ${PX * .56}px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, w / 2, hh / 2 + 3); }, W, PX);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true })); s.scale.set(h * W / PX, h, 1); s.userData.w = h * W / PX; return s;
}
function plane(t, w, h, op = 1) { return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: op, side: THREE.DoubleSide, depthWrite: op >= 1 })); }
const live = (w, h, draw) => { const t = tex(() => {}, w, h); const cv = t.userData.canvas, x = cv.getContext('2d'); let last = null; return { t, upd(k) { if (k === last) return; last = k; draw(x, w, h, k); t.needsUpdate = true; } }; };

/* ═════════════════ 화면 · 판 ═════════════════ */
function infoScreen(o = {}) {                 // 화면 판(받침대 위). 막대 · 꺾은선 · 글자 목록
  const g = new THREE.Group(), W = o.w || 4, Hh = W * .6, kind = o.kind || '막대', title = o.text || '실시간 현황';
  const L = live(640, 384, (x, w, h, k) => { x.fillStyle = '#0f1c3a'; x.fillRect(0, 0, w, h); x.fillStyle = '#5fe0f5'; fitText(x, title, w - 40, 40); x.fillText(title, 22, 54);
    if (kind === '막대') { const v = [.55, .8, .4, .95, .65, .75]; v.forEach((a, i) => { const hv = (a * (.75 + .25 * Math.sin(k * .7 + i))) * 230; x.fillStyle = i % 2 ? '#7fe08a' : '#5fe0f5'; x.fillRect(40 + i * 96, 350 - hv, 60, hv); }); }
    else if (kind === '꺾은선') { x.strokeStyle = '#3a4d75'; x.lineWidth = 2; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(30, 120 + i * 70); x.lineTo(610, 120 + i * 70); x.stroke(); }
      x.strokeStyle = '#ffd36b'; x.lineWidth = 6; x.beginPath(); for (let i = 0; i <= 20; i++) { const yy = 250 - Math.sin(i * .6 + k * .5) * 70 - i * 4; i ? x.lineTo(30 + i * 29, yy) : x.moveTo(30, yy); } x.stroke(); }
    else { const R = o.rows || ['수질 정상', '장비 가동 98%', '경보 없음', '자료 수신 중']; x.font = `bold 34px ${FONT}`; R.forEach((r, i) => { const on = (Math.floor(k) % R.length) === i; x.fillStyle = on ? '#ffd36b' : '#cfe3ff'; x.fillText((on ? '● ' : '○ ') + r, 34, 130 + i * 62); }); }
  });
  const sc = plane(L.t, W, Hh); sc.position.y = 1.2 + Hh / 2; g.add(sc); B(W + .12, Hh + .12, .08, '#2b3550', 0, 1.2 - .06, -.05, g);
  if (o.stand !== false) { C(.06, .06, 1.2, '#9aa3b0', 0, 0, -.05, g, 8); C(.45, .45, .06, '#9aa3b0', 0, 0, -.05, g, 16); }
  return addTick(g, t => L.upd(Math.floor(t * 4) / 4));
}
function hologram(o = {}) {                    // 홀로그램 판(반투명 · 빛나는 테두리 · 떠 있음)
  const g = new THREE.Group(), W = o.w || 6, Hh = o.h || 3.6, c = o.color || '#5fe0f5'; const b = G(g, 0, 1.5 + Hh / 2, 0);
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(W, Hh), basic('#0f1c3a', .72, THREE.DoubleSide)); b.add(bg);
  const fr = new THREE.Mesh(new THREE.PlaneGeometry(W + .3, Hh + .3), basic(c, .5, THREE.DoubleSide)); fr.position.z = -.03; b.add(fr);
  const tt = plane(tex((x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = c; fitText(x, o.text || '해양데이터스페이스', w - 20, 70); x.textAlign = 'center'; x.fillText(o.text || '해양데이터스페이스', w / 2, 82); }, 640, 110), W * .85, W * .85 * 110 / 640); tt.position.set(0, Hh / 2 - .55, .02); b.add(tt);
  const nodes = []; for (let i = 0; i < 6; i++) nodes.push(S(.22, basic(i % 2 ? '#7fe08a' : c), -W * .35 + i * W * .14, -.3 + Math.sin(i * 1.7) * .6, .05, b, 10, 8));
  const ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints(nodes.map(n => n.position)), new THREE.LineBasicMaterial({ color: c })); b.add(ln);
  return addTick(g, t => { b.position.y = 1.5 + Hh / 2 + Math.sin(t * 1.2) * .12; nodes.forEach((n, i) => n.scale.setScalar(1 + .3 * Math.max(0, Math.sin(t * 3 - i)))); });
}
function floatMap(o = {}) {                    // 떠 있는 지도 판(바다 · 육지 · 지점 · 항로). 실제 지형이 아닌 그림
  const g = new THREE.Group(), W = o.w || 8, D = W * .65;
  const L = live(640, 416, (x, w, h, k) => { x.fillStyle = '#163a6b'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(127,211,255,.18)'; x.lineWidth = 1; for (let i = 0; i < w; i += 40) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } for (let i = 0; i < h; i += 40) { x.beginPath(); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); }
    x.fillStyle = '#4f8f5a'; x.beginPath(); x.moveTo(0, 0); x.lineTo(260, 0); x.bezierCurveTo(240, 80, 300, 120, 220, 200); x.bezierCurveTo(170, 260, 120, 300, 0, 320); x.fill();
    [[430, 120, 40], [520, 300, 26], [360, 350, 18]].forEach(([a, b2, r]) => { x.beginPath(); x.ellipse(a, b2, r * 1.4, r, .3, 0, 7); x.fill(); });
    x.strokeStyle = '#ffd36b'; x.lineWidth = 5; x.setLineDash([16, 10]); x.lineDashOffset = -k * 8; x.beginPath(); x.moveTo(230, 210); x.bezierCurveTo(320, 220, 380, 160, 430, 130); x.stroke(); x.beginPath(); x.moveTo(230, 210); x.bezierCurveTo(330, 260, 470, 260, 520, 295); x.stroke(); x.setLineDash([]);
    [[230, 210, '#ff5a4a'], [430, 128, '#5fe0f5'], [520, 296, '#5fe0f5']].forEach(([a, b2, c], i) => { x.fillStyle = c; x.beginPath(); x.arc(a, b2, 11 + (i === 0 ? 3 * Math.sin(k) : 0), 0, 7); x.fill(); });
  });
  const m = plane(L.t, W, D); m.rotation.x = -PI / 2 + .35; m.position.y = 2.2; g.add(m);
  const fr = new THREE.Mesh(new THREE.PlaneGeometry(W + .25, D + .25), basic('#5fe0f5', .45, THREE.DoubleSide)); fr.rotation.copy(m.rotation); fr.position.set(0, 2.17, -.03); g.add(fr);
  return addTick(g, t => { L.upd(Math.floor(t * 8) / 8 * 3); g.children[0].position.y = 2.2 + Math.sin(t) * .08; fr.position.y = 2.17 + Math.sin(t) * .08; });
}

/* ═════════════════ 글자 표시 ═════════════════ */
const LAB = { 흰색: ['#ffffff', '#1f2d4d'], 청록: ['#5fe0f5', '#0f1c3a'], 빨강: ['#e2484d', '#ffffff'], 노랑: ['#ffd36b', '#1f2d4d'], 초록: ['#43d17a', '#0f1c3a'], 남색: ['#2b3550', '#ffffff'] };
function nameTag(o = {}) {                      // 이름표(늘 화면 쪽을 봄 · 가는 줄로 땅에 연결)
  const g = new THREE.Group(), [bg, fg] = LAB[o.color || '흰색'], y = o.y || 2.4; const s = textSprite(o.text || '무인관측선', { bg, fg, h: o.h || .7 }); s.position.y = y; g.add(s);
  if (o.stem !== false) g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, y - .4, 0)]), new THREE.LineBasicMaterial({ color: bg === '#ffffff' ? '#9aa3b0' : bg })));
  return g;
}
function callout(o = {}) {                       // 설명 상자(제목 + 두 줄 설명 · 가리키는 점)
  const g = new THREE.Group(), y = o.y || 3.2, c = o.color || '#5fe0f5', T = o.text || '해저 스캔', L1 = o.line1 || '이상 물체 판정', L2 = o.line2 || '관측자료 1~2시간 이내 반영';
  const t = tex((x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = 'rgba(15,28,58,.88)'; rr(x, 0, 0, w, h, 26); x.fill(); x.fillStyle = c; x.fillRect(0, 0, 14, h);
    x.fillStyle = c; fitText(x, T, w - 70, 50); x.fillText(T, 40, 68); x.fillStyle = '#e8f0ff'; fitText(x, L1, w - 70, 34, '500'); x.fillText(L1, 40, 130); fitText(x, L2, w - 70, 34, '500'); x.fillText(L2, 40, 180); }, 640, 220);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true })); s.scale.set(3.6, 3.6 * 220 / 640, 1); s.position.y = y; g.add(s);
  g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, y - .6, 0)]), new THREE.LineBasicMaterial({ color: c })));
  const dot = S(.12, basic(c), 0, .05, 0, g, 10, 8); return addTick(g, tt => dot.scale.setScalar(1 + .35 * Math.sin(tt * 4)));
}
function stepBadges(o = {}) {                    // 단계 표시(①②③④가 차례로 켜짐)
  const g = new THREE.Group(), N = o.n || 4, names = o.names || ['데이터 연결', '온톨로지', '학습·추론', '서비스 실증'], c = o.color || '#5fe0f5', gap = 2.6;
  const items = []; for (let i = 0; i < N; i++) { const x = (i - (N - 1) / 2) * gap;
    const on = textSprite('①②③④⑤⑥'[i] + ' ' + names[i], { bg: c, fg: '#0f1c3a', h: .55 }), off = textSprite('①②③④⑤⑥'[i] + ' ' + names[i], { bg: '#2e3e5c', fg: '#9aa8c4', h: .55 }); [on, off].forEach(s => { s.position.set(x, 1.6, 0); g.add(s); }); items.push([on, off]);
    if (i < N - 1) { const a = B(gap - 1.9, .06, .06, basic(c), x + gap / 2, 1.57, 0, g); a.position.y = 1.6 - .03; } }
  return addTick(g, t => { const k = Math.floor(t / 1.5) % (N + 1); items.forEach(([on, off], i) => { on.visible = i < k; off.visible = !on.visible; }); });
}
function legend(o = {}) {                         // 범례(색 · 뜻)
  const R = o.rows || [['#ff5a4a', '공급 차질 보도'], ['#ff9a3c', '위험 요인 보도'], ['#43d17a', '이상 보도 없음'], ['#b197fc', '예측 구역']];
  const t = tex((x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = 'rgba(15,28,58,.82)'; rr(x, 0, 0, w, h, 24); x.fill(); x.font = `bold 34px ${FONT}`; R.forEach(([c, n], i) => { x.fillStyle = c; rr(x, 30, 30 + i * 62, 40, 40, 8); x.fill(); x.fillStyle = '#e8f0ff'; x.fillText(n, 90, 62 + i * 62); }); }, 512, 50 + R.length * 62);
  const g = new THREE.Group(), w = 3.2, s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true })); s.scale.set(w, w * (50 + R.length * 62) / 512, 1); s.position.y = 2 + s.scale.y / 2; g.add(s); return g;
}

/* ═════════════════ 흐름 · 범위 ═════════════════ */
function curveFor(o) { const L = o.len || 12, hgt = o.arc ?? 3; return new THREE.QuadraticBezierCurve3(new THREE.Vector3(-L / 2, .3, 0), new THREE.Vector3(0, .3 + hgt, 0), new THREE.Vector3(L / 2, .3, 0)); }
function dashFlow(o = {}) {                       // 점선 흐름(짧은 선이 한 방향으로 흘러감)
  const g = new THREE.Group(), cv = curveFor(o), c = o.color || '#ffd36b', N = 22, ds = [], P = new THREE.Vector3(), T = new THREE.Vector3();
  for (let i = 0; i < N; i++) { const m = put(new THREE.CylinderGeometry(.06, .06, .35, 6), basic(c), 0, 0, 0, g, false); ds.push(m); }
  const up = new THREE.Vector3(0, 1, 0);
  return addTick(g, t => ds.forEach((m, i) => { const u = ((i / N) + t * .08) % 1; cv.getPointAt(u, P); cv.getTangentAt(u, T); m.position.copy(P); m.quaternion.setFromUnitVectors(up, T); }));
}
function dotFlow(o = {}) {                        // 빛 점 흐름(빛나는 점이 A에서 B로 · 양 끝 표시)
  const g = new THREE.Group(), cv = curveFor(o), c = o.color || '#5fe0f5', P = new THREE.Vector3();
  g.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 40, .05, 5), basic(c, .35))); const end = [0, 1].map(u => { const m = S(.25, basic(c), 0, 0, 0, g, 12, 10); cv.getPointAt(u, m.position); return m; });
  const dots = Array.from({ length: 6 }, () => S(.16, basic('#ffffff'), 0, 0, 0, g, 8, 6));
  return addTick(g, t => { dots.forEach((m, i) => { const u = (t * .25 + i / 6) % 1; cv.getPointAt(u, P); m.position.copy(P); m.scale.setScalar(.7 + .5 * Math.sin(u * PI)); }); end[1].scale.setScalar(1 + .3 * Math.max(0, Math.sin(t * 5))); });
}
function ripple(o = {}) {                          // 퍼지는 고리(신호 · 발생 지점)
  const g = new THREE.Group(), c = o.color || '#5fe0f5', R = o.r || 3, rs = [];
  for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.RingGeometry(.86, 1, 48), basic(c, .8, THREE.DoubleSide)); m.rotation.x = -PI / 2; m.position.y = .05; g.add(m); rs.push(m); }
  S(.2, basic(c), 0, .2, 0, g, 10, 8);
  return addTick(g, t => rs.forEach((m, i) => { const k = (t * .5 + i / 3) % 1; m.scale.setScalar(.2 + k * R); m.material.opacity = .85 * (1 - k); }));
}
function viewCone(o = {}) {                         // 시야 원뿔(카메라 · 드론이 보는 범위, +Z 방향)
  const g = new THREE.Group(), L = o.len || 8, ang = o.angle || 30, c = o.color || '#bff2ff', r = L * Math.tan(ang * PI / 360);
  const geo = new THREE.ConeGeometry(r, L, 24, 1, true); geo.translate(0, -L / 2, 0); geo.rotateX(-PI / 2); const m = new THREE.Mesh(geo, basic(c, .28, THREE.DoubleSide)); m.position.y = o.y ?? 3; g.add(m);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(r, .04, 4, 32), basic(c, .8)); rim.position.set(0, m.position.y, L); g.add(rim);
  return addTick(g, t => { m.material.opacity = .2 + .12 * Math.max(0, Math.sin(t * 2.5)); const s = 1 + .06 * Math.sin(t * 2.5); rim.scale.set(s, s, 1); });
}
function scanSweep(o = {}) {                          // 스캔(바닥을 도는 부채꼴 · 테두리 고리)
  const g = new THREE.Group(), R = o.r || 6, c = o.color || '#7fe3ff';
  const ring = new THREE.Mesh(new THREE.RingGeometry(R - .08, R, 64), basic(c, .7, THREE.DoubleSide)); ring.rotation.x = -PI / 2; ring.position.y = .04; g.add(ring);
  const sw = new THREE.Mesh(new THREE.CircleGeometry(R, 32, 0, PI / 4), basic(c, .3, THREE.DoubleSide)); sw.rotation.x = -PI / 2; sw.position.y = .05; const sp = G(g); sp.add(sw);
  for (let i = 1; i < 3; i++) { const m = new THREE.Mesh(new THREE.RingGeometry(R * i / 3 - .03, R * i / 3, 48), basic(c, .35, THREE.DoubleSide)); m.rotation.x = -PI / 2; m.position.y = .04; g.add(m); }
  return addTick(g, (t, dt) => { sp.rotation.y -= dt * 1.4; });
}
function satFootprint(o = {}) {                       // 위성 관측 범위(높은 곳에서 바다로 내려오는 빛 · 훑는 띠)
  const g = new THREE.Group(), Hh = o.h || 14, R = o.r || 7, c = o.color || '#9fe6ff';
  const geo = new THREE.ConeGeometry(R, Hh, 32, 1, true); const cone = new THREE.Mesh(geo, basic(c, .16, THREE.DoubleSide)); cone.position.y = Hh / 2; g.add(cone);
  const foot = new THREE.Mesh(new THREE.CircleGeometry(R, 48), basic(c, .25, THREE.DoubleSide)); foot.rotation.x = -PI / 2; foot.position.y = .04; g.add(foot);
  const band = new THREE.Mesh(new THREE.PlaneGeometry(R * 2, .5), basic('#ffffff', .6, THREE.DoubleSide)); band.rotation.x = -PI / 2; band.position.y = .06; g.add(band);
  S(.35, basic('#ffffff'), 0, Hh, 0, g, 10, 8);
  return addTick(g, t => { const k = Math.sin(t * .9); band.position.z = k * R * .9; band.scale.x = Math.sqrt(Math.max(0, 1 - k * k * .81)); });
}
function hatchZone(o = {}) {                           // 위험 구역(빨간 빗금 · 테두리 · 이름)
  const g = new THREE.Group(), W = o.w || 12, D = o.d || 8, c = o.color || '#ff5a4a';
  const ht = tex((x, w, h) => { x.fillStyle = 'rgba(255,90,74,.18)'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,90,74,.85)'; x.lineWidth = 10; for (let i = -h; i < w; i += 34) { x.beginPath(); x.moveTo(i, h); x.lineTo(i + h, 0); x.stroke(); } }, 256, 256);
  ht.wrapS = ht.wrapT = THREE.RepeatWrapping; ht.repeat.set(W / 4, D / 4);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshBasicMaterial({ map: ht, transparent: true, depthWrite: false, side: THREE.DoubleSide })); m.rotation.x = -PI / 2; m.position.y = .05; g.add(m);
  g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]].map(([a, b]) => new THREE.Vector3(a * W / 2, .07, b * D / 2))), new THREE.LineBasicMaterial({ color: c })));
  if (o.text !== '') { const s = textSprite(o.text || '제외구역 · 항로', { bg: c, fg: '#ffffff', h: .7 }); s.position.set(0, 1.2, 0); g.add(s); }
  return g;
}
function predictZone(o = {}) {                         // 예측 해역(반투명 원 · 가장자리가 숨 쉬듯)
  const g = new THREE.Group(), c = o.color || '#e2484d', R = o.r || 5;
  const m = new THREE.Mesh(new THREE.CircleGeometry(R, 48), basic(c, .38, THREE.DoubleSide)); m.rotation.x = -PI / 2; m.position.y = .05; g.add(m);
  const e = new THREE.Mesh(new THREE.RingGeometry(R - .12, R, 64), basic(c, .9, THREE.DoubleSide)); e.rotation.x = -PI / 2; e.position.y = .06; g.add(e);
  if (o.text !== '') { const s = textSprite(o.text || 'AI 예측 · 고수온 해역', { bg: c, fg: '#ffffff', h: .7 }); s.position.y = 1.4; g.add(s); }
  return addTick(g, t => { const k = 1 + .04 * Math.sin(t * 1.6); m.scale.setScalar(k); e.scale.setScalar(k); });
}
function routeBand(o = {}) {                            // 추천 항로(초록 점선 · 움직이는 배 표시). 기존 항로(빨간 점선 · ✕)와 비교 가능
  const g = new THREE.Group(), L = o.len || 24, P = new THREE.Vector3();
  const nw = new THREE.CatmullRomCurve3([[-L / 2, 0], [-L * .3, .2], [-L * .15, 4], [L * .15, 4], [L * .3, .2], [L / 2, 0]].map(([x, z]) => new THREE.Vector3(x, .3, -z)));
  const dl = (pts, c) => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineDashedMaterial({ color: c, dashSize: .5, gapSize: .3 })); l.computeLineDistances(); g.add(l); return l; };
  if (o.compare !== false) { dl([new THREE.Vector3(-L / 2, .3, 0), new THREE.Vector3(L / 2, .3, 0)], '#e2484d'); const x = textSprite('✕ 기존 항로', { bg: '#e2484d', fg: '#ffffff', h: .6 }); x.position.set(0, 1, 1); g.add(x); }
  dl(nw.getPoints(80), '#43d17a'); const band = new THREE.Mesh(new THREE.TubeGeometry(nw, 80, .22, 4), basic('#43d17a', .25)); band.scale.y = .2; g.add(band);
  const s = textSprite(o.text || '추천 항로', { bg: '#43d17a', fg: '#ffffff', h: .6 }); s.position.set(0, 1.4, -4); g.add(s);
  const sh = G(g); B(1.4, .4, .5, '#3f62b8', 0, 0, 0, sh); B(.4, .4, .4, '#ffffff', -.4, .4, 0, sh); const T = new THREE.Vector3();
  return addTick(g, t => { const u = (t * .06) % 1; nw.getPointAt(u, P); nw.getTangentAt(u, T); sh.position.copy(P); sh.position.y = .2; sh.rotation.y = Math.atan2(-T.z, T.x); });
}
function seaPatch(g, w, d, x) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), basic('#7ea6d2')); m.rotation.x = -PI / 2; m.position.set(x, .02, 0); g.add(m); }  // 견본실에서 흰 표시가 보이도록 까는 바다
function wake(o = {}) {                                // 항적 거품(배 뒤에 생기는 흰 V자 물결) — 배는 -X에서 +X로 간다고 봄
  const g = new THREE.Group(), L = o.len || 14, W = o.w || 5, rnd = seeded(11), N = 70, fs = [];
  for (let i = 0; i < N; i++) fs.push({ m: S(.18, basic('#ffffff', .8), 0, .05, 0, g, 6, 4), o: rnd(), s: rnd() < .5 ? -1 : 1, j: rnd() });
  fs.forEach(f => { f.m.scale.y = .25; }); if (o.sea) seaPatch(g, L + 4, W + 6, -L / 2);
  return addTick(g, t => fs.forEach(f => { const k = (t * .25 + f.o) % 1; f.m.position.set(-k * L, .05, f.s * (k * W / 2 + (f.j - .5) * .4)); f.m.material.opacity = .85 * (1 - k); const sc = .6 + k * 1.6; f.m.scale.set(sc, .25, sc); }));
}
function windLines(o = {}) {                            // 바람 줄(흰 줄이 바람 방향 +X로 흘러감)
  const g = new THREE.Group(), L = o.len || 14, rnd = seeded(4), ls = [];
  if (o.sea) seaPatch(g, L + 2, 10, 0);
  for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .05), basic('#ffffff', .7, THREE.DoubleSide)); g.add(m); ls.push({ m, y: 1 + rnd() * 5, z: (rnd() - .5) * 6, o: rnd(), v: .7 + rnd() * .6 }); }
  return addTick(g, t => ls.forEach(l => { const k = (t * .12 * l.v + l.o) % 1; l.m.position.set(-L / 2 + k * L, l.y + Math.sin(k * 6 + l.o * 9) * .15, l.z); l.m.material.opacity = .75 * Math.sin(k * PI); }));
}

/* ═════════════════ 수치 · 아이콘 ═════════════════ */
function dayClock(o = {}) {                            // 하루 시계(해가 06시에서 21시로 · 시각 · 일정 글)
  const g = new THREE.Group(), EV = o.events || [[0, '아침 · 섬 주민 출도'], [.35, '육지 병원 · 시장 이용'], [.7, '저녁 · 같은 날 귀도'], [.9, '섬 도착 · 1일 생활권']];
  const L = live(640, 300, (x, w, h, k) => { x.clearRect(0, 0, w, h); x.fillStyle = 'rgba(15,28,58,.86)'; rr(x, 0, 0, w, h, 30); x.fill();
    x.strokeStyle = '#3a4d75'; x.lineWidth = 4; x.setLineDash([10, 10]); x.beginPath(); x.moveTo(40, 170); x.quadraticCurveTo(320, -40, 600, 170); x.stroke(); x.setLineDash([]);
    const u = k, px = 40 + 560 * u, py = 170 - Math.sin(u * PI) * 105; x.fillStyle = '#ffd36b'; x.beginPath(); x.arc(px, py, 20, 0, 7); x.fill();
    x.font = `bold 28px ${FONT}`; x.fillStyle = '#9aa8c4'; x.fillText('06시', 24, 212); x.fillText('21시', 560, 212);
    const hh = 6 + 15 * u; x.fillStyle = '#ffd36b'; x.font = `bold 44px ${FONT}`; x.textAlign = 'center'; x.fillText(String(Math.floor(hh)).padStart(2, '0') + ':' + String(Math.floor((hh % 1) * 6) * 10).padStart(2, '0'), w / 2, 220);
    const ev = EV.reduce((a, e) => u >= e[0] ? e[1] : a, ''); x.fillStyle = '#e8f0ff'; x.font = `bold 32px ${FONT}`; x.fillText(ev, w / 2, 272); x.textAlign = 'left'; });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: L.t, transparent: true })); s.scale.set(4, 4 * 300 / 640, 1); s.position.y = 2.5; g.add(s);
  return addTick(g, t => L.upd(Math.round(((t / 30) % 1) * 90) / 90));
}
function batteryGauge(o = {}) {                         // 배터리 게이지(운항 중 줄고 충전 중 다시 참)
  const g = new THREE.Group();
  const L = live(320, 110, (x, w, h, k) => { const [lv, chg] = k; x.clearRect(0, 0, w, h); x.fillStyle = '#0f1c3a'; rr(x, 0, 0, w, h, 18); x.fill();
    x.fillStyle = chg ? '#ffe34a' : '#7fe08a'; x.beginPath(); x.moveTo(52, 8); x.lineTo(22, 60); x.lineTo(44, 60); x.lineTo(32, 102); x.lineTo(74, 44); x.lineTo(52, 44); x.lineTo(64, 8); x.closePath(); x.fill();
    x.strokeStyle = '#cfe3ff'; x.lineWidth = 6; x.strokeRect(92, 24, 196, 62); x.fillStyle = '#cfe3ff'; x.fillRect(290, 42, 14, 26); x.fillStyle = lv < .35 ? '#ff9a3c' : '#43d17a'; x.fillRect(100, 32, 180 * lv, 46); });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: L.t, transparent: true })); s.scale.set(2.6, .9, 1); s.position.y = 2.2; g.add(s);
  let key = ''; return addTick(g, t => { const c = t % 12, chg = c >= 7, lv = chg ? .2 + .8 * (c - 7) / 5 : 1 - .8 * c / 7, q = Math.round(lv * 20) / 20; const k = q + '|' + chg; if (k !== key) { key = k; L.upd([q, chg]); } });
}
function co2Puffs(o = {}) {                              // CO₂ 표시(회색 동그라미가 올라가며 사라짐). 줄어듦은 초록 ↓
  const g = new THREE.Group(), down = o.kind === '줄어듦', rnd = seeded(9), ps = [];
  for (let i = 0; i < 8; i++) { const s = textSprite(down ? 'CO₂ ↓' : 'CO₂', { bg: down ? '#43d17a' : '#6b6f78', fg: '#ffffff', h: .6 }); s.material = s.material.clone(); g.add(s); ps.push({ s, x: (rnd() - .5) * 3, z: (rnd() - .5) * 2, o: rnd() }); }
  return addTick(g, t => ps.forEach(p => { const k = (t * .18 + p.o) % 1; p.s.position.set(p.x + Math.sin(k * 5 + p.o * 6) * .3, down ? 4 - k * 3.5 : .5 + k * 4, p.z); p.s.material.opacity = Math.sin(k * PI); }));
}
function coins(o = {}) {                                 // 동전(돌며 떠오름 · 비용 절감 · 수익 표시)
  const g = new THREE.Group(), cs = [], ft = tex((x, w, h) => { x.fillStyle = '#f2c04b'; x.fillRect(0, 0, w, h); x.fillStyle = '#b8860b'; x.font = `900 ${h * .62}px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(o.sign || '₩', w / 2, h / 2 + 4); }, 128, 128);
  const faceM = new THREE.MeshLambertMaterial({ map: ft }), sideM = new THREE.MeshLambertMaterial({ color: '#d9a52e' });
  for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, .1, 24), [sideM, faceM, faceM]); m.rotation.x = PI / 2; const p = G(g); p.add(m); cs.push({ p, o: i / 4, x: (i - 1.5) * .9 }); }
  return addTick(g, t => cs.forEach(c => { const k = (t * .25 + c.o) % 1; c.p.position.set(c.x, .6 + k * 3, 0); c.p.rotation.y = t * 3 + c.o * 6; c.p.scale.setScalar(Math.min(1, Math.sin(k * PI) * 2)); }));
}
function alertSign(o = {}) {                              // 경보 표시(⚠ 깜빡임)
  const g = new THREE.Group(), s = textSprite('⚠ ' + (o.text || '어업인·항만 경보 발송'), { bg: '#ffd36b', fg: '#1f2d4d', h: .75 }); s.position.y = 2.4; g.add(s);
  const r = new THREE.Mesh(new THREE.RingGeometry(.5, .62, 32), basic('#ffd36b', .8, THREE.DoubleSide)); r.rotation.x = -PI / 2; r.position.y = .05; g.add(r);
  return addTick(g, t => { const on = Math.sin(t * 5) > -.2; s.visible = on; const k = (t * .7) % 1; r.scale.setScalar(1 + k * 3); r.material.opacity = .8 * (1 - k); });
}
function judgeMark(o = {}) {                               // 판정 표시: 초록 고리(이상 없음) · 빨간 탐지 상자(손상 후보)
  const g = new THREE.Group(), bad = o.kind === '이상';
  if (!bad) { const m = new THREE.Mesh(new THREE.TorusGeometry(.75, .08, 6, 24), basic('#43d17a')); m.rotation.x = PI / 2; m.position.y = .1; g.add(m); const s = textSprite('✓ 이상 없음', { bg: '#43d17a', fg: '#ffffff', h: .45 }); s.position.y = 1; g.add(s); return addTick(g, t => m.scale.setScalar(1 + .06 * Math.sin(t * 3))); }
  const b = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.5, 1.3, 1.5)), new THREE.LineBasicMaterial({ color: '#ff5a4a' })); b.position.y = .65; g.add(b);
  const s = textSprite('손상 후보', { bg: '#ff5a4a', fg: '#ffffff', h: .45 }); s.position.y = 1.7; g.add(s); return addTick(g, t => { b.visible = Math.sin(t * 6) > -.3; });
}

/* ═════════════════ 날씨 · 바다 상태 · 밤 ═════════════════ */
function warmLayer(o = {}) {                              // 고수온층(바다 겉층의 붉은 두께가 두꺼워졌다 얇아짐)
  const g = new THREE.Group(), W = o.w || 14, D = o.d || 10; const m = new THREE.Mesh(new THREE.BoxGeometry(W, 1, D), basic('#e2484d', .38)); g.add(m);
  const top = new THREE.Mesh(new THREE.PlaneGeometry(W, D), basic('#ff8a6a', .25, THREE.DoubleSide)); top.rotation.x = -PI / 2; top.position.y = -.01; g.add(top);
  const s = textSprite(o.text || '고수온층 두꺼워짐', { bg: '#e2484d', fg: '#ffffff', h: .7 }); s.position.set(-W / 2 + 2.4, .9, D / 2); g.add(s);
  return addTick(g, t => { const th = 1 + 1.2 * (.5 + .5 * Math.sin(t * .5)); m.scale.y = th; m.position.y = -th / 2; });
}
function typhoon(o = {}) {                                  // 태풍(도는 구름 소용돌이 · 눈 · 주황 바람 화살표)
  const g = new THREE.Group(), R = o.r || 7, y = o.y || 8, sp = G(g, 0, y, 0), rnd = seeded(3);
  for (let arm = 0; arm < 3; arm++) for (let i = 0; i < 22; i++) { const u = i / 22, a = arm * PI * 2 / 3 + u * 4.2, r = 1.2 + u * R; const c = S(.6 + u * 1.1, basic(u < .2 ? '#ffffff' : '#e3e8ef', .9), Math.cos(a) * r, (rnd() - .5) * .5, Math.sin(a) * r, sp, 8, 6); c.scale.y = .45; }
  const eye = new THREE.Mesh(new THREE.CircleGeometry(1, 24), basic('#2b3550', .7, THREE.DoubleSide)); eye.rotation.x = -PI / 2; eye.position.y = .3; sp.add(eye);
  const ar = Array.from({ length: 14 }, (_, i) => ({ m: put(new THREE.ConeGeometry(.3, .8, 6), basic('#ffb04a'), 0, 0, 0, g, false), a: i / 14 * PI * 2 }));
  return addTick(g, (t, dt) => { sp.rotation.y += dt * .5; ar.forEach(q => { const a = q.a + t * .9, r = R * .75; q.m.position.set(Math.cos(a) * r, y - 1.4, Math.sin(a) * r); q.m.rotation.set(0, 0, 0); q.m.rotation.x = PI / 2; q.m.rotation.z = -a; }); });
}
function stormCloud(o = {}) {                                // 먹구름 · 번개 · 비
  const g = new THREE.Group(), y = o.y || 7, cl = G(g, 0, y, 0), rnd = seeded(8);
  for (let i = 0; i < 9; i++) S(1 + rnd() * .9, '#5b6478', (rnd() - .5) * 6, (rnd() - .5) * .8, (rnd() - .5) * 3, cl, 8, 6);
  const bolt = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([[0, 0], [-.6, -2.2], [.1, -2.1], [-.5, -4.6], [.9, -1.6], [.1, -1.7], [.6, 0]].map(([a, b]) => new THREE.Vector2(a, b)))), basic('#ffe34a', 1, THREE.DoubleSide)); bolt.position.set(.5, y - .8, .8); g.add(bolt);
  const rain = []; for (let i = 0; i < 40; i++) { const m = B(.03, .5, .03, basic('#9fd0f0', .7), (rnd() - .5) * 6, 0, (rnd() - .5) * 3, g); rain.push({ m, o: rnd() }); }
  return addTick(g, t => { const k = t % 3.2; bolt.visible = (k > 2.6 && k < 2.72) || (k > 2.85 && k < 2.95); rain.forEach(r => { r.m.position.y = (y - 1.2) * (1 - (t * .9 + r.o) % 1); }); });
}
function windowLights(o = {}) {                               // 창문 불빛(밤이 되면 창이 하나씩 켜짐 · 낮이면 꺼짐)
  const g = new THREE.Group(), cols = o.cols || 6, rows = o.rows || 4, ws = [], rnd = seeded(6);
  B(cols * 1.4 + .6, rows * 1.6 + .6, .3, '#2b3550', 0, 0, -.2, g);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const m = B(.9, 1, .05, basic('#ffe58a'), (c - (cols - 1) / 2) * 1.4, .4 + r * 1.6, 0, g); ws.push({ m, o: rnd() }); }
  const off = new THREE.Color('#3a4d75'), on = new THREE.Color('#ffe58a');
  return addTick(g, t => { const k = (Math.sin(t * .4) + 1) / 2; ws.forEach(w => w.m.material.color.copy(w.o < k ? on : off)); });
}
function moonStars(o = {}) {                                   // 달과 별(밤 장면 하늘)
  const g = new THREE.Group(), rnd = seeded(12); S(1.2, basic('#fff4c2'), 0, 14, 0, g, 16, 12);
  const halo = new THREE.Mesh(new THREE.CircleGeometry(2.2, 32), basic('#fff4c2', .18, THREE.DoubleSide)); halo.position.set(0, 14, -.3); g.add(halo);
  const st = []; for (let i = 0; i < 40; i++) st.push({ m: S(.07 + rnd() * .06, basic('#ffffff'), (rnd() - .5) * 30, 9 + rnd() * 9, -2 - rnd() * 4, g, 4, 3), o: rnd() * 6 });
  return addTick(g, t => st.forEach(s => s.m.visible = Math.sin(t * 2 + s.o) > -.6));
}

/* ═════════════════ 목록 ═════════════════ */
const D = s => '표시용: ' + s + ' — 장면에서 크기를 다시 정함';
const P = (id, name, from, desc, make, variants, basis) => ({ id, group: '정보 표현', name, from, desc, make, basis, variants: variants || [{ label: '기본', o: {} }] });
const colorV = Object.keys(LAB).map(k => ({ label: k, o: { color: k } }));
export const GROUPS5 = ['정보 표현'];
export const PARTS5 = [
  P('info.screen', '화면 판', '미래상 · 입주기업 장면', '받침대 위 화면. 글자는 바꿀 수 있음', infoScreen, [{ label: '막대 그래프', o: {} }, { label: '꺾은선', o: { kind: '꺾은선', text: '수온 변화' } }, { label: '글자 목록', o: { kind: '목록', text: '관제 현황' } }], D('화면 폭 4m')),
  P('info.hologram', '홀로그램 판', '미래상(해양데이터스페이스)', '반투명 판 · 빛나는 테두리 · 떠 있음', hologram, [{ label: '청록', o: {} }, { label: '초록', o: { color: '#7fe08a', text: '해양·항만 AX 실증센터' } }], D('6 × 3.6m')),
  P('info.map', '떠 있는 지도', '미래상(손상 지도 · 항로)', '육지 · 섬 · 지점 · 움직이는 점선 항로. 실제 지형이 아닌 그림', floatMap, null, D('폭 8m')),
  P('info.label', '이름표', '미래상(전 장면)', '늘 화면 쪽을 봄. 땅까지 가는 줄', nameTag, colorV, D('글자 높이 0.7m')),
  P('info.callout', '설명 상자', '미래상(기후·해양 예측)', '제목과 두 줄 설명, 가리키는 점', callout, [{ label: '청록', o: {} }, { label: '노랑', o: { color: '#ffd36b', text: '예측 기반 경보', line1: '어선 · 위험 해역 회피', line2: '양식장 · 고수온 대비 출하' } }], D('폭 3.6m')),
  P('info.steps', '단계 표시', '미래상(실증센터 4단계)', '①②③④가 차례로 켜짐', stepBadges, null, D('단계 간격 2.6m')),
  P('info.legend', '범례', '미래상(공급망 · 계획입지)', '색과 뜻. 줄을 바꿀 수 있음', legend, null, D('폭 3.2m')),
  P('info.dashFlow', '점선 흐름', '미래상(환류 · 항로)', '짧은 선이 한 방향으로 흐름', dashFlow, [{ label: '노랑', o: {} }, { label: '청록', o: { color: '#5fe0f5' } }, { label: '빨강', o: { color: '#ff5a4a' } }], D('길이 12m, 높이 3m')),
  P('info.dotFlow', '빛 점 흐름', '미래상 · 입주기업 장면', '빛 점이 A에서 B로 · 도착 지점이 깜빡임', dotFlow, [{ label: '청록', o: {} }, { label: '초록', o: { color: '#7fe08a' } }, { label: '노랑', o: { color: '#ffd36b' } }], D('길이 12m, 높이 3m')),
  P('info.ripple', '퍼지는 고리', '미래상(신호 · 발생 지점)', '고리 셋이 차례로 퍼짐', ripple, [{ label: '청록', o: {} }, { label: '빨강', o: { color: '#ff5a4a' } }, { label: '노랑', o: { color: '#ffd36b' } }], D('반지름 3m')),
  P('info.viewCone', '시야 원뿔', '미래상(CCTV · 드론)', '카메라가 보는 범위. 앞쪽(+Z)을 향함', viewCone, [{ label: '30도', o: {} }, { label: '60도', o: { angle: 60, len: 6 } }], D('길이 8m')),
  P('info.scan', '스캔', '미래상(무인관측선 · 레이더)', '바닥을 도는 부채꼴과 고리', scanSweep, null, D('반지름 6m')),
  P('info.satFootprint', '위성 관측 범위', '미래상(기후·해양 예측)', '높은 곳에서 내려오는 빛 · 바다를 훑는 띠', satFootprint, null, D('높이 14m, 반지름 7m')),
  P('info.hatch', '위험 구역 빗금', '미래상(계획입지 제외구역)', '빨간 빗금 · 테두리 · 이름', hatchZone, [{ label: '항로', o: {} }, { label: '군 작전', o: { text: '제외구역 · 군 작전' } }, { label: '어장', o: { text: '제외구역 · 어장' } }], D('12 × 8m')),
  P('info.zone', '예측 해역', '미래상(기후·해양 예측)', '반투명 원 · 가장자리', predictZone, [{ label: '고수온', o: {} }, { label: '높은 파도', o: { color: '#7a5cff', text: 'AI 예측 · 높은 파도' } }, { label: '안전 해역', o: { color: '#43d17a', text: '안전 해역' } }], D('반지름 5m')),
  P('info.route', '추천 항로', '미래상(예측이 바꾸는 바다)', '초록 점선 위로 배 표시가 감. 기존 항로와 비교', routeBand, [{ label: '기존 항로와 비교', o: {} }, { label: '추천 항로만', o: { compare: false } }], D('길이 24m')),
  P('info.wake', '항적 거품', '입주기업 장면(아가비타·코아이)', '배 뒤로 퍼지는 흰 V자 물결. 배는 +X로 간다고 봄', wake, [{ label: '바다 바탕과 함께', o: { sea: true } }, { label: '거품만', o: {} }], D('길이 14m')),
  P('info.wind', '바람 줄', '입주기업 장면(인터버드)', '흰 줄이 +X 방향으로 흐름', windLines, [{ label: '바다 바탕과 함께', o: { sea: true } }, { label: '줄만', o: {} }], D('길이 14m')),
  P('info.clock', '하루 시계', '미래상(섬 생활교통)', '해가 06시에서 21시로 · 시각 · 일정 글', dayClock, null, D('폭 4m')),
  P('info.battery', '배터리 게이지', '미래상(전기 여객선)', '운항 중 줄고 충전 중 다시 참', batteryGauge, null, D('폭 2.6m')),
  P('info.co2', 'CO₂ 표시', '미래상(블루카본)', '회색 표시가 올라가며 사라짐. 줄어듦은 초록 ↓', co2Puffs, [{ label: '나옴', o: {} }, { label: '줄어듦', o: { kind: '줄어듦' } }], D('높이 4m 안')),
  P('info.coins', '동전', '대조표(비용 · 수익 표시)', '돌며 떠오름', coins, [{ label: '원(₩)', o: {} }, { label: '달러($)', o: { sign: '$' } }], D('지름 0.9m')),
  P('info.alert', '경보 표시', '미래상(기후·해양 예측)', '⚠ 깜빡임과 퍼지는 고리', alertSign, null, D('글자 높이 0.75m')),
  P('info.judge', '판정 표시', '미래상(해상풍력 유지관리)', '초록 고리(이상 없음) · 빨간 탐지 상자(손상 후보)', judgeMark, [{ label: '이상 없음', o: {} }, { label: '손상 후보', o: { kind: '이상' } }], D('폭 1.5m')),
  P('info.warmLayer', '고수온층', '미래상(기후·해양 예측)', '바다 겉층의 붉은 두께가 바뀜(수면 아래)', warmLayer, null, D('14 × 10m, 두께 1~2.2m')),
  P('info.typhoon', '태풍', '미래상(기후·해양 예측)', '도는 구름 소용돌이 · 눈 · 바람 화살표', typhoon, null, D('반지름 7m, 높이 8m')),
  P('info.storm', '먹구름·번개', '대조표(날씨 표현)', '먹구름 · 가끔 번개 · 비', stormCloud, null, D('폭 6m, 높이 7m')),
  P('info.windows', '창문 불빛', '미래상(크루즈 오버나이트)', '밤이 되면 창이 하나씩 켜짐. 건물 벽에 붙여 씀', windowLights, null, D('6칸 × 4줄')),
  P('info.night', '달과 별', '미래상(크루즈 오버나이트)', '밤 하늘. 장면 전체를 어둡게 하는 것은 장면 설정에서 함', moonStars, null, D('높이 9~18m'))
];
