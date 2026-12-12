/* 해양 3D 부품 모음 7차 — 입주기업 장면용 정밀 부품(2)
   대형 상선(벌크선 · 굴뚝 강조) · 선체 단면(시체스트 · 해수 취입구) · 해양조사선 · 무인 조사선(USV) · ROV · 조선소 블록 · 골리앗 크레인 · 용접 로봇
   근거 자료(크기)
   - 울트라막스 벌크선: 전장 199.98m · 폭 32.24m · 형깊이 19.3m · 화물창 5개 · 30톤 데크 크레인 4대(창구 사이 중심선) · 접이식 창구 덮개,
     용골에서 마스트 끝까지 46.7m(Baird Maritime · 선박 등록 자료)
   - 해양조사선: 한국해양과학기술원 온누리호 전장 63.8m · 폭 12.0m · 총톤수 1,422톤
   - 무인 조사선: Kongsberg 사운더 USV 길이 8m · 폭 2.2m · 높이 2.3m(마스트 접음)/4.4m(폄) · 흘수 0.7m, 선체에 음향 장비(문풀)
   - ROV: Saab Seaeye Falcon 길이 1.0m · 폭 0.6m · 높이 0.5m · 수평 추진기 4개 · 틸트 LED 조명
   - 골리앗 크레인: 대우조선해양 900톤급 폭 180m · 높이 90m · 최고 인양 높이 78m
   - 시체스트: 수선 아래 선체에 만든 오목한 해수 흡입 공간. 바깥은 격자로 막고, 안쪽으로 밸브 · 여과기 · 펌프로 이어짐(일반 구조)
   그 밖의 치수는 가정값 */
import * as THREE from 'three';
import { H, person } from './ocean-parts.js';
import { loftHull, bulwark, camLabel } from './ocean-parts-6.js';
const { put, B, C, S, G, seeded, addTick, tex, mat } = H;
const PI = Math.PI;
const glow = (c, op = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: op < 1, opacity: op, depthWrite: op >= 1, side: THREE.DoubleSide });
const cyl = (r, h, c, x, y, z, par, ax = 'y', seg = 16) => { const m = put(new THREE.CylinderGeometry(r, r, h, seg), c, x, y, z, par); if (ax === 'x') m.rotation.z = PI / 2; if (ax === 'z') m.rotation.x = PI / 2; return m; };
function nameBand(par, txt, w, h, x, y, z, ry, bg = 'rgba(0,0,0,0)', fg = '#ffffff') {
  const t = tex((c, W, Hh) => { c.clearRect(0, 0, W, Hh); c.fillStyle = bg; c.fillRect(0, 0, W, Hh); c.fillStyle = fg; c.font = `bold ${Hh * .7}px "Noto Sans KR",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, W / 2, Hh / 2 + 2); }, 512, 96);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide })); m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m;
}
function plume(par, x, y, z, k = 1, c = '#8a8f98') {              // 굴뚝 연기(회색 덩어리가 올라가며 퍼짐)
  const g = G(par, x, y, z), ps = []; g.userData.fx = true; for (let i = 0; i < 10; i++) { const m = S(1, new THREE.MeshLambertMaterial({ color: c, transparent: true, opacity: .5, depthWrite: false }), 0, 0, 0, g, 8, 6); m.castShadow = false; ps.push({ m, o: i / 10 }); }
  addTick(g, t => ps.forEach(p => { const u = (t * .12 + p.o) % 1; p.m.position.set(-u * 6 * k, u * 14 * k, -u * 10 * k); p.m.scale.setScalar((1.2 + u * 4) * k); p.m.material.opacity = .45 * (1 - u); })); return g;
}

/* ═════════════════ 대형 상선: 울트라막스 벌크선 ═════════════════ */
export function bulkCarrier(o = {}) {
  const L = o.L || 199.98, Bm = o.W || 32.24, D = 19.3, T = o.draft ?? 11, fb = D - T;
  const hw = s => { const b = Bm / 2; if (s < .05) return b * (.8 + .2 * s / .05); if (s <= .82) return b; const u = (s - .82) / .18; return b * Math.pow(Math.max(0, 1 - u * u), .75); };
  const deck = s => fb + (s > .93 ? 2.6 : 0) + .8 * Math.pow(Math.max(0, (s - .7) / .3), 2);
  const Z = s => -L / 2 + s * L, root = new THREE.Group(), sh = G(root);
  sh.add(loftHull({ L, Bm, T, deck, hw, top: o.hull || '#1f2a44', bottom: o.bottom || '#a3282d', deckC: '#7a4e3e', rake: 6, extra: [.93 - 1e-4, .93] }));
  bulwark(sh, { L, hw, deck, s0: .93, s1: .995, h: 1.2, out: o.hull || '#1f2a44', inn: '#dfe3e8', step: .01 });
  /* 화물창 덮개 5개(접이식, 높이 약 2m 코밍) */
  const holds = []; const s0 = .2, s1 = .9, n = 5, hl = (s1 - s0) * L / n; for (let i = 0; i < n; i++) { const zc = Z(s0) + hl * (i + .5);
    B(Bm * .62, 1.6, hl - 6, '#2f3a33', 0, fb, zc, sh); const cv = B(Bm * .6, .9, hl - 6.4, o.hatch || '#4f6b4a', 0, fb + 1.6, zc, sh); holds.push(cv);
    for (let k = -2; k <= 2; k++) B(Bm * .6, .12, .25, '#3f5a3b', 0, fb + 2.5, zc + k * (hl - 7) / 4, sh); }
  /* 데크 크레인 4대(창구 사이 중심선, 30톤 · 반경 약 28m) */
  const cranes = []; for (let i = 0; i < 4; i++) { const zc = Z(s0) + hl * (i + 1); const cr = G(sh, 0, fb, zc);
    cyl(1.4, 8, '#f4f5f2', 0, 4, 0, cr); const hs = G(cr, 0, 8, 0); B(4.2, 4, 4.4, '#f4f5f2', 0, 0, 0, hs); B(1.6, 1.2, .1, '#26375e', 1.0, 2.2, 2.25, hs);
    const jb = G(hs, 0, 1.5, 1.6); const jm = B(1.2, 1.2, 28, o.crane || '#f2c04b', 0, -.6, 14, jb); jb.rotation.x = -.18; cranes.push({ hs, jb });
    const rope = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 28), new THREE.Vector3(0, -6, 28)]), new THREE.LineBasicMaterial({ color: '#333' })); jb.add(rope); }
  /* 선미 거주구 · 선교 · 굴뚝 · 마스트(용골~마스트 끝 46.7m) */
  const zA = Z(.03), zF = Z(.15), ah = 2.8, nd = 6, ww = Bm - 5;
  for (let d = 0; d < nd; d++) { const w = ww - d * .4; B(w, ah, zF - zA - d * .3, '#f4f5f2', 0, fb + d * ah, (zA + zF) / 2 + d * .15, sh);
    for (const sg of [1, -1]) B(.05, .9, zF - zA - 3, '#26375e', sg * (w / 2 + .02), fb + d * ah + 1.2, (zA + zF) / 2, sh);
    B(w - 1, .9, .05, '#26375e', 0, fb + d * ah + 1.2, zF + d * .15 - d * .3 / 2 + .02, sh); }
  const bY = fb + nd * ah; B(Bm, 3.2, 9, '#f4f5f2', 0, bY, zF - 4.5, sh); B(Bm - 1, 1.3, .06, '#26375e', 0, bY + 1.4, zF + .02, sh); B(Bm + .4, .3, 9.4, '#e3e6ea', 0, bY + 3.2, zF - 4.5, sh);
  const fZ = zA + 5, fBase = bY, fH = 8.5, fc = o.funnel || '#f4f5f2';
  const fun = G(sh, 0, fBase, fZ); B(7, fH, 8, fc, 0, 0, 0, fun); B(7.05, 1.6, 8.05, o.band || '#2f6fb8', 0, fH - 3.2, 0, fun); B(7.1, 1.2, 8.1, '#1d2230', 0, fH, 0, fun);
  for (const dx of [-1.6, 1.6]) cyl(.7, 3, '#3a4150', dx, fH + 1.2 + 1.5, -.5, fun);
  C(.25, .3, 12, '#f4f5f2', 0, bY + 3.5, zF - 3, sh, 8); B(6, .25, .25, '#f4f5f2', 0, bY + 11, zF - 3, sh); const rad = G(sh, 0, bY + 12.2, zF - 3); B(4, .3, .5, '#2b3550', 0, 0, 0, rad);
  /* 굴뚝 강조: 빛나는 테두리 · 이름표 · 연기 */
  const hi = G(sh); hi.userData.fx = true; hi.visible = o.highlight !== false; const ed = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(7.8, fH + 5.5, 8.8)), new THREE.LineBasicMaterial({ color: '#ffd23f' })); ed.position.set(0, fBase + (fH + 5.5) / 2, fZ); hi.add(ed);
  const lb = camLabel(o.label || '굴뚝(연돌)', '#ffd23f'); lb.scale.set(14, 4, 1); lb.position.set(0, fBase + fH + 10, fZ); hi.add(lb);
  const sm = plume(sh, 0, fBase + fH + 4, fZ - .5, 1.4); sm.visible = o.smoke !== false;
  root.userData.funnel = G(sh, 0, fBase + fH, fZ);   // 굴뚝 꼭대기 자리(장면에서 연기 · 추적선을 붙일 때 씀)
  if (o.name) { for (const sg of [1, -1]) nameBand(sh, o.name, 34, 4, sg * (Bm / 2 + .05), fb - 3, Z(.86), sg * PI / 2); }
  addTick(root, t => { sh.position.y = Math.sin(t * .4) * .15; sh.rotation.z = Math.sin(t * .3) * .006; ed.material.color.setHSL(.13, 1, .5 + .2 * Math.sin(t * 4)); rad.rotation.y = t * 1.5; });
  return root;
}

/* ═════════════════ 선체 단면: 시체스트 · 해수 취입구 ═════════════════ */
/* 기관실 옆 선체를 길이 12m만큼 잘라 낸 모습. 바깥 판 · 빌지 곡면 · 이중저(높이 1.8m) · 아래 시체스트 · 옆 시체스트 · 밸브 · 여과기 · 냉각수 펌프 */
export function seaChestSection(o = {}) {
  const g = new THREE.Group(), Lz = 12, half = 9, Dp = 10, db = 1.8, R = 2.4, shell = o.hull || '#a3282d', topC = o.top || '#1f2a44', inC = '#c9ced6';
  /* 바깥 판(단면): 선저(y=0) → 빌지 곡면 → 옆판(x=half) */
  const pts = []; for (let i = 0; i <= 10; i++) pts.push(new THREE.Vector2(i / 10 * (half - R), 0)); for (let i = 1; i <= 10; i++) { const a = -PI / 2 + i / 10 * PI / 2; pts.push(new THREE.Vector2(half - R + Math.cos(a) * R, R + Math.sin(a) * R)); } pts.push(new THREE.Vector2(half, Dp));
  const sh = new THREE.Shape(); sh.moveTo(0, -.25); pts.forEach((p, i) => { const n = i < 10 ? [0, -1] : i < 21 ? [Math.cos(-PI / 2 + (i - 10) / 10 * PI / 2), Math.sin(-PI / 2 + (i - 10) / 10 * PI / 2)] : [1, 0]; sh.lineTo(p.x + n[0] * .25, p.y + n[1] * .25); }); for (let i = pts.length - 1; i >= 0; i--) sh.lineTo(pts[i].x, pts[i].y); sh.closePath();
  const sg = new THREE.ExtrudeGeometry(sh, { depth: Lz, bevelEnabled: false }); sg.translate(0, 0, -Lz / 2); const shellM = put(sg, mat(shell, { side: THREE.DoubleSide }), 0, 0, 0, g);
  const wl = o.wl ?? 7; const wlb = new THREE.Mesh(new THREE.PlaneGeometry(Lz, .5), glow('#1d2230')); wlb.rotation.y = PI / 2; wlb.position.set(half + .26, wl, 0); g.add(wlb);
  B(.26, Dp - wl, Lz, topC, half + .12, wl, 0, g);                         // 수선 위 옆판 색
  /* 이중저 · 늑판 · 내저판 · 기관실 바닥 */
  B(half - .3, .15, Lz / 2, inC, (half - .3) / 2, db, Lz / 4, g);   // 내저판: 앞쪽 절반은 걷어 내 이중저 안 시체스트가 보이게 for (let k = -2; k <= 2; k++) B(half - R, db, .15, '#9aa3ad', (half - R) / 2, 0, k * 2.8, g);
  for (let k = 0; k < 4; k++) B(.15, db, Lz, '#9aa3ad', 1.5 + k * 1.8, 0, 0, g);
  B(half - 1, .08, 4, '#7f8a96', (half - 1) / 2, db + 1.2, Lz / 2 - 2, g);           // 기관실 격자 바닥(뒤쪽 일부만, 장비가 보이게)
  /* 아래 시체스트(선저 빌지 근처) · 옆 시체스트(옆판) */
  const chest = (pos, w, h, d, ax) => { const c = G(g, ...pos); const wallC = '#8e979f';
    if (ax === 'y') { for (const [dx, dz, W, Dd] of [[-w / 2, 0, .15, d], [w / 2, 0, .15, d], [0, -d / 2, w, .15], [0, d / 2, w, .15]]) B(W, h, Dd, wallC, dx, 0, dz, c); B(w, .15, d, wallC, 0, h, 0, c); }
    else { for (const [dy, dz, Hh, Dd] of [[0, -d / 2, h, .15], [0, d / 2, h, .15]]) B(w, Hh, Dd, wallC, 0, dy, dz, c); B(w, .15, d, wallC, 0, 0, 0, c); B(w, .15, d, wallC, 0, h, 0, c); B(.15, h, d, wallC, -w / 2, 0, 0, c); }
    return c; };
  const low = chest([5.0, 0, -2.4], 2.4, db - .1, 2.0, 'y'); const hiC = chest([half - 1.1, 2.6, 2.8], 2.0, 1.4, 2.2, 'x');
  /* 바깥 격자(구멍을 막는 쇠살) */
  const grid = (par, w, d, rot) => { const gg = G(par); for (let i = 0; i <= 8; i++) B(.06, .08, d, '#5a6170', -w / 2 + i * w / 8, 0, 0, gg); gg.rotation.copy(rot); return gg; };
  const g1 = grid(g, 2.4, 2.0, new THREE.Euler(0, 0, 0)); g1.position.set(5.0, -.3, -2.4);
  const g2 = grid(g, 1.4, 2.2, new THREE.Euler(0, 0, PI / 2)); g2.position.set(half + .32, 2.6 + .7, 2.8);
  /* 해수관 · 밸브(손잡이 바퀴) · 여과기 · 냉각수 펌프 */
  const pipeC = '#2f8f6a', pp = new THREE.CatmullRomCurve3([new THREE.Vector3(5.0, db - .1, -2.4), new THREE.Vector3(5.0, db + 1.0, -2.4), new THREE.Vector3(5.0, db + 2.0, -1.2), new THREE.Vector3(4.2, db + 2.2, 0), new THREE.Vector3(3.0, db + 2.2, .6)]);
  put(new THREE.TubeGeometry(pp, 30, .22, 10), pipeC, 0, 0, 0, g); const pp2 = new THREE.CatmullRomCurve3([new THREE.Vector3(half - 1.1, 3.3, 2.8), new THREE.Vector3(6.5, 3.3, 2.0), new THREE.Vector3(4.2, db + 2.2, .8), new THREE.Vector3(3.0, db + 2.2, .6)]); put(new THREE.TubeGeometry(pp2, 30, .18, 10), pipeC, 0, 0, 0, g);
  const valve = (x, y, z) => { cyl(.32, .5, '#3a4150', x, y, z, g, 'x'); cyl(.05, .6, '#c9ced6', x, y + .4, z, g); const wh = put(new THREE.TorusGeometry(.28, .04, 6, 20), '#e2484d', x, y + .72, z, g); wh.rotation.x = PI / 2; };
  valve(5.0, db + .9, -2.4); valve(7.6, 3.3, 2.6);
  cyl(.55, 1.4, '#4a6b8a', 3.0, db + 1.6, .6, g); cyl(.6, .15, '#2b3550', 3.0, db + 2.35, .6, g);          // 여과기
  const pm = G(g, 1.3, db + .1, 1.6); B(1.2, .9, 1.0, '#2f6fb8', 0, 0, 0, pm); cyl(.38, 1.0, '#2b3550', 0, 1.4, 0, pm); put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(3.0, db + 1.0, .6), new THREE.Vector3(2.0, db + .5, 1.2), new THREE.Vector3(1.3, db + .5, 1.6)]), 12, .16, 8), pipeC, 0, 0, 0, g);
  /* 부착생물(따개비 · 물때) */
  const fo = G(g); fo.visible = !!o.fouling; const rnd = seeded(5); for (let i = 0; i < 70; i++) { const inLow = i < 40, x = inLow ? 5.0 + (rnd() - .5) * 2.2 : half - .2, y = inLow ? .1 + rnd() * (db - .3) : 2.7 + rnd() * 1.2, z = inLow ? -2.4 + (rnd() - .5) * 1.8 : 2.8 + (rnd() - .5) * 2;
    const b = put(new THREE.ConeGeometry(.07 + rnd() * .06, .1, 6), rnd() < .5 ? '#d8cfb8' : '#7f9a5a', x, y, z, fo); b.rotation.set(rnd() * 3, rnd() * 3, 0); }
  /* 바닷물 흐름(격자 → 관) */
  const fl = G(g); fl.userData.fx = true; fl.visible = o.flow !== false; const dots = []; for (let i = 0; i < 18; i++) { const m = S(.09, glow('#5fe0f5'), 0, 0, 0, fl, 8, 6); m.castShadow = false; dots.push({ m, o: i / 18, c: i % 2 ? pp2 : pp }); }
  const ext = [new THREE.Vector3(5.0, -1.6, -2.4), new THREE.Vector3(half + 1.6, 3.3, 2.8)]; const P = new THREE.Vector3();
  addTick(fl, t => dots.forEach(d => { const u = (t * .25 + d.o) % 1; if (u < .3) { const a = ext[d.c === pp ? 0 : 1], b = d.c.getPointAt(0); P.lerpVectors(a, b, u / .3); } else d.c.getPointAt((u - .3) / .7, P); d.m.position.copy(P); }));
  /* 이름표 */
  const lb = G(g); lb.userData.fx = true; lb.visible = o.labels !== false; [['아래 시체스트', 5.0, -2.2, -2.4], ['옆 시체스트', half + 2.2, 4.6, 2.8], ['해수 밸브', 5.0, db + 1.9, -3.6], ['여과기', 3.0, db + 3.0, .6], ['냉각수 펌프', 1.3, db + 2.8, 1.6]].forEach(([t, x, y, z]) => { const s = camLabel(t, '#5fe0f5'); s.scale.set(2.6, .75, 1); s.position.set(x, y, z); lb.add(s); });
  /* 좌우를 뒤집어 바깥 판이 -X, 안쪽 장비가 +X 쪽(비스듬히 볼 때 안이 보이게) */
  const root = new THREE.Group(); g.rotation.y = PI; g.position.x = half / 2; root.add(g); return root;
}

/* ═════════════════ 해양조사선(온누리호 크기) ═════════════════ */
export function surveyVessel(o = {}) {
  const L = o.L || 63.8, Bm = o.W || 12.0, T = 4.5, D0 = 2.4, sF = .62;
  const hw = s => { const b = Bm / 2; if (s < .05) return b * (.9 + .1 * s / .05); if (s <= .6) return b; const u = (s - .6) / .4; return b * Math.pow(Math.max(0, 1 - u * u), .8); };
  const deck = s => s < sF ? D0 : D0 + 2.6 + .5 * Math.pow((s - sF) / (1 - sF), 2);
  const Z = s => -L / 2 + s * L, root = new THREE.Group(), sh = G(root), top = o.hull || '#f4f5f2', bc = o.band || '#2c4f8a';
  sh.add(loftHull({ L, Bm, T, deck, hw, top, bottom: o.bottom || '#a3282d', deckC: '#8a9096', rake: 4, extra: [sF - 1e-4, sF] }));
  bulwark(sh, { L, hw, deck, s0: .004, s1: sF, h: 1.0, out: top, inn: '#dfe3e8', step: .03 });
  for (const sg of [1, -1]) { const b = []; for (let i = 0; i <= 30; i++) { const s = i / 30; b.push(new THREE.Vector3(sg * (hw(s) + .02), D0 - .9, Z(s))); } put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(b), 40, .35, 4), bc, 0, 0, 0, sh); }   // 선체 띠
  /* 앞쪽 상부구조 3층 + 조타실 */
  const zA = Z(.5), zF = Z(.8); for (let d = 0; d < 3; d++) { const w = Bm - 1.6 - d * .8, a = zA + d * 1.5; B(w, 2.6, zF - a - d * .5, '#f7f7f3', 0, deck(.7) + d * 2.6 - (d ? 0 : 2.6) , (a + zF - d * .5) / 2, sh); }
  const wY = deck(.7) + 2 * 2.6; B(Bm - 3, 2.4, 6, '#f7f7f3', 0, wY, zF - 4, sh); B(Bm - 3.1, .9, .05, '#26375e', 0, wY + 1.2, zF - 1 + .02, sh); for (const sg of [1, -1]) B(.05, .9, 5, '#26375e', sg * ((Bm - 3) / 2 + .02), wY + 1.2, zF - 4, sh);
  C(.15, .2, 7, '#f4f5f2', 0, wY + 2.4, zF - 4.5, sh, 8); B(3, .15, .15, '#f4f5f2', 0, wY + 6.5, zF - 4.5, sh); S(.6, '#ffffff', -1.2, wY + 7.2, zF - 4.5, sh, 12, 8); S(.6, '#ffffff', 1.2, wY + 7.2, zF - 4.5, sh, 12, 8);
  const rad = G(sh, 0, wY + 8.6, zF - 4.5); B(3, .2, .3, '#2b3550', 0, 0, 0, rad);
  B(2.2, 3.5, 2.5, '#f7f7f3', 0, wY, zA + 1.5, sh); B(2.25, .6, 2.55, '#1d2230', 0, wY + 3.5, zA + 1.5, sh);   // 굴뚝
  /* 뒤 작업 갑판: 선미 A프레임 · 우현 측면 갠트리 · 윈치 · 연구 컨테이너 · 크레인 · CTD 채수기 */
  const af = G(sh, 0, D0, Z(.02)); const legL = 8; for (const sg of [1, -1]) { const lg = B(.5, legL, .5, '#ef7a32', sg * 3.2, 0, 0, af); }
  B(6.9, .6, .6, '#ef7a32', 0, legL, 0, af); af.rotation.x = -.35; const blk = S(.35, '#26303f', 0, legL - .5, 0, af, 8, 6);
  const sb = -1, sx = sb * (Bm / 2 - .8), zG = Z(.36); const sg = G(sh, sx, D0, zG); B(.4, 5, .4, '#ef7a32', 0, 0, -1, sg); B(.4, 5, .4, '#ef7a32', 0, 0, 1, sg); B(2.8, .4, 2.4, '#ef7a32', sb * 1.0, 5, 0, sg); sg.rotation.z = sb * .15;
  const ctd = G(sh, sx + sb * 2.6, D0 + 2.2, zG); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; cyl(.09, .9, '#9aa3ad', Math.cos(a) * .55, .45, Math.sin(a) * .55, ctd); } put(new THREE.TorusGeometry(.65, .05, 6, 20), '#5a6170', 0, 0, 0, ctd).rotation.x = PI / 2; put(new THREE.TorusGeometry(.65, .05, 6, 20), '#5a6170', 0, 1.0, 0, ctd).rotation.x = PI / 2; cyl(.15, .5, '#e2484d', 0, .1, 0, ctd);
  const cl = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(sx + sb * 2.6, D0 + 5.2, zG), new THREE.Vector3(sx + sb * 2.6, D0 + 3.2, zG)]), new THREE.LineBasicMaterial({ color: '#333' })); sh.add(cl);
  for (const [x, z] of [[1.6, Z(.22)], [-1.0, Z(.12)]]) { const w = G(sh, x, D0, z); B(1.8, 1.2, 1.4, '#3a4150', 0, 0, 0, w); cyl(.6, 1.6, o.winch || '#2f6fb8', 0, 1.6, 0, w, 'x'); }
  B(2.44, 2.59, 6.06, '#f4f5f2', 3.2, D0, Z(.3), sh); B(2.44, .4, 6.06, '#2c4f8a', 3.2, D0 + 2.2, Z(.3), sh); nameBand(sh, '실험실', 2.2, .6, 3.2 + 1.23, D0 + 1.5, Z(.3), PI / 2, '#2c4f8a');
  const cr = G(sh, 3.5, D0, Z(.45)); cyl(.5, 3, '#f4f5f2', 0, 1.5, 0, cr); const cb = B(.5, .5, 9, '#ef7a32', 0, 3, 4.5, cr); cb.rotation.x = -.35;
  /* 선저 다중빔 음향 장비(곤돌라) · 해저 스캔 부채꼴 */
  B(1.2, .8, 4, '#5a6170', 0, -T - .8, Z(.62), sh); const sw = G(sh); sw.userData.fx = true; sw.visible = o.sonar !== false;
  const fan = new THREE.Mesh(new THREE.CylinderGeometry(0, 25, 30, 32, 1, true, -PI / 3, PI * 2 / 3), glow('#5fe0f5', .12)); fan.rotation.x = PI; fan.rotation.y = PI / 2; fan.position.set(0, -T - 16, Z(.62)); fan.scale.z = .08; sw.add(fan);
  if (o.name) for (const sgn of [1, -1]) nameBand(sh, o.name, 14, 1.8, sgn * (Bm / 2 + .05), D0 - 2.4, Z(.85), sgn * PI / 2);
  addTick(root, t => { sh.position.y = Math.sin(t * .7) * .1; sh.rotation.z = Math.sin(t * .5) * .015; rad.rotation.y = t * 2; ctd.position.y = D0 + 2.2 - (Math.sin(t * .3) > .5 ? 2.5 : 0); fan.material.opacity = .08 + .08 * Math.max(0, Math.sin(t * 3)); });
  return root;
}

/* ═════════════════ 무인 조사선(USV) ═════════════════ */
export function surveyUSV(o = {}) {
  const L = o.L || 8, Bm = o.W || 2.2, T = .7, D0 = .9;
  const hw = s => { const b = Bm / 2; if (s < .05) return b * .92; if (s <= .55) return b; const u = (s - .55) / .45; return b * Math.pow(Math.max(0, 1 - u * u), .8); };
  const deck = s => D0 + .25 * Math.pow(Math.max(0, (s - .5) / .5), 2);
  const root = new THREE.Group(), sh = G(root), Z = s => -L / 2 + s * L, hc = o.hull || '#ff7a1a';
  sh.add(loftHull({ L, Bm, T, deck, hw, top: hc, bottom: '#2b3550', deckC: '#e9edf2', rake: .8, N: 30 }));
  B(Bm - .5, .35, L * .45, '#f4f5f2', 0, D0, Z(.42), sh); for (let k = 0; k < 3; k++) B(.6, .04, .5, '#9aa3ad', -.4 + (k % 2) * .8, D0 + .35, Z(.3 + k * .1), sh);   // 덮개 · 점검구
  const up = o.mast !== false, mz = Z(.62), m = G(sh, 0, D0 + .35, mz); m.rotation.x = up ? 0 : -1.35;
  B(.12, 2.2, .12, '#f4f5f2', -.35, 0, 0, m); B(.12, 2.2, .12, '#f4f5f2', .35, 0, 0, m); B(.9, .1, .3, '#f4f5f2', 0, 2.2, 0, m);
  S(.12, '#ffffff', -.35, 2.4, 0, m, 10, 8); S(.12, '#ffffff', .35, 2.4, 0, m, 10, 8); B(.9, .12, .2, '#2b3550', 0, 1.8, 0, m);    // GNSS 안테나 둘 · 레이더
  const lt = S(.06, glow('#ffffff'), 0, 2.55, 0, m, 6, 4); C(.15, .15, .2, '#26303f', 0, 1.4, .18, m, 10);                         // 등 · 카메라
  B(.5, .3, .5, '#26303f', 0, -T - .25, Z(.5), sh);                                                                                 // 선저 다중빔
  const fan = new THREE.Mesh(new THREE.CylinderGeometry(0, 8, 10, 24, 1, true, -PI / 3, PI * 2 / 3), glow('#5fe0f5', .14)); fan.rotation.x = PI; fan.rotation.y = PI / 2; fan.position.set(0, -T - 5.4, Z(.5)); fan.scale.z = .08; const sw = G(sh); sw.userData.fx = true; sw.add(fan); sw.visible = o.sonar !== false;
  for (const sg of [1, -1]) cyl(.18, .5, '#26303f', sg * .5, -.35, Z(0) - .1, sh, 'z');                                            // 추진기
  addTick(root, t => { sh.position.y = Math.sin(t * 1.3) * .05; sh.rotation.z = Math.sin(t * 1.1) * .03; lt.visible = Math.sin(t * 3) > 0; fan.material.opacity = .08 + .1 * Math.max(0, Math.sin(t * 4)); });
  return root;
}

/* ═════════════════ ROV(Saab Seaeye Falcon 크기) ═════════════════ */
export function rovFalcon(o = {}) {
  const g = new THREE.Group(), b = G(g, 0, .25, 0), frame = o.frame || '#2b2f36', foam = o.foam || '#f2c04b';
  for (const x of [-.28, .28]) { B(.04, .04, 1.0, frame, x, -.25, 0, b); B(.04, .04, 1.0, frame, x, .08, 0, b); for (const z of [-.48, .48]) B(.04, .37, .04, frame, x, -.25, z, b); }
  for (const z of [-.48, .48, 0]) B(.6, .04, .04, frame, 0, -.25, z, b);
  B(.6, .17, .92, foam, 0, .1, 0, b); B(.4, .02, .4, '#ffffff', 0, .27, -.1, b);                                                    // 부력재(노란 덮개)
  cyl(.11, .55, '#9aa3ad', 0, -.08, -.05, b, 'z'); const dome = put(new THREE.SphereGeometry(.1, 16, 10, 0, PI * 2, 0, PI / 2), new THREE.MeshLambertMaterial({ color: '#1d2a44', transparent: true, opacity: .8 }), 0, -.08, .23, b); dome.rotation.x = PI / 2;   // 전자함 · 카메라 돔
  const lamp = G(b, 0, .05, .44); cyl(.05, .08, '#dfe3e8', -.18, 0, 0, lamp, 'z'); cyl(.05, .08, '#dfe3e8', .18, 0, 0, lamp, 'z'); const beam = new THREE.Mesh(new THREE.ConeGeometry(.9, 3, 20, 1, true), glow('#fff6d8', .12)); beam.rotation.x = -PI / 2; beam.position.set(0, 0, 1.55); beam.userData.fx = true; lamp.add(beam); beam.visible = o.lights !== false;
  const props = []; for (const [x, z, ry] of [[-.33, .36, -PI / 4], [.33, .36, PI / 4], [-.33, -.36, PI / 4], [.33, -.36, -PI / 4]]) { const t = G(b, x, -.08, z, ry); cyl(.07, .16, '#26303f', 0, 0, 0, t, 'z'); const pr = B(.13, .01, .03, '#9aa3ad', 0, 0, .09, t); props.push(pr); }
  const vt = G(b, 0, -.06, -.2); cyl(.07, .14, '#26303f', 0, 0, 0, vt); const vp = B(.13, .01, .03, '#9aa3ad', 0, .08, 0, vt); props.push(vp);
  if (o.tether !== false) (put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, .3, -.4), new THREE.Vector3(0, .9, -1.0), new THREE.Vector3(0, 1.8, -1.4), new THREE.Vector3(0, 3.0, -1.6)]), 20, .015, 6), '#ffcc33', 0, .25, 0, g)).userData.fx = true;
  return addTick(g, (t, dt) => { b.position.y = .25 + Math.sin(t * 1.4) * .04; props.forEach((p, i) => { if (i < 4) p.rotation.z += dt * 25; else p.rotation.y += dt * 25; }); });
}

/* ═════════════════ 조선소 블록 ═════════════════ */
/* 이중저 블록(바닥판 · 거더 · 늑판 · 종보강재 · 인양 고리) / 곡블록(빌지 곡면 외판). 크기는 가정값 */
export function shipBlock(o = {}) {
  const g = new THREE.Group(), k = o.kind || '이중저', W = o.w || 16, Lb = o.l || 20, Hh = o.h || 2.5, c = o.color || '#9c4a35', st = '#8a3f2d';
  if (k === '이중저') {
    B(W, .2, Lb, c, 0, 0, 0, g); for (let i = 0; i <= 5; i++) B(.18, Hh, Lb, st, -W / 2 + .1 + i * (W - .2) / 5, .2, 0, g);   // 거더
    for (let j = 0; j <= 6; j++) { const z = -Lb / 2 + .1 + j * (Lb - .2) / 6; B(W, Hh, .16, c, 0, .2, z, g); for (let i = 0; i < 5; i++) put(new THREE.CylinderGeometry(.45, .45, .2, 14), '#5a2a1e', -W / 2 + (i + .5) * W / 5, .2 + Hh / 2, z, g).rotation.x = PI / 2; }   // 늑판 · 통행 구멍
    for (let i = 0; i < 14; i++) B(.12, .35, Lb, '#7a3626', -W / 2 + .6 + i * (W - 1.2) / 13, .2, 0, g);                          // 종보강재
    if (o.top !== false) B(W, .18, Lb * .5, c, 0, .2 + Hh, -Lb / 4, g);                                                      // 내저판(절반만 덮음)
  } else {
    const R = W * .7, sh = new THREE.Shape(); sh.moveTo(0, 0); sh.absarc(0, R, R, -PI / 2, 0, false); sh.lineTo(R + .2, R); sh.absarc(0, R, R + .2, 0, -PI / 2, true); sh.closePath();
    const geo = new THREE.ExtrudeGeometry(sh, { depth: Lb, bevelEnabled: false }); geo.translate(-R / 2, 0, -Lb / 2); put(geo, c, 0, 0, 0, g);
    for (let j = 0; j <= 5; j++) { const z = -Lb / 2 + j * Lb / 5, fr = new THREE.Shape(); fr.absarc(0, R, R - .05, -PI / 2, 0, false); fr.absarc(0, R, R - .9, 0, -PI / 2, true); const fg = new THREE.ExtrudeGeometry(fr, { depth: .15, bevelEnabled: false }); fg.translate(-R / 2, 0, z); put(fg, st, 0, 0, 0, g); }
  }
  for (const [x, z] of [[-W / 3, -Lb / 3], [W / 3, -Lb / 3], [-W / 3, Lb / 3], [W / 3, Lb / 3]]) { const lug = put(new THREE.TorusGeometry(.25, .08, 6, 14, PI), '#e2b34a', x, (k === '이중저' ? Hh + .4 : W * .7 + .25), z, g); }
  if (o.label !== '') nameBand(g, o.label || 'B21P', 3.6, 1.1, 0, k === '이중저' ? 1.3 : W * .35, Lb / 2 + .2, 0, '#ffffff', '#1d2230');
  return g;
}

/* ═════════════════ 골리앗 크레인(900톤급: 폭 180m · 높이 90m) ═════════════════ */
function strut(par, a, b, th, c) { const d = new THREE.Vector3().subVectors(b, a), m = put(new THREE.BoxGeometry(th, d.length(), th), c, 0, 0, 0, par); m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return m; }
export function goliathCrane(o = {}) {
  const g = new THREE.Group(), span = o.span || 180, Hh = o.h || 90, gc = o.girder || '#f4f5f2', lc = o.leg || '#f2c04b', gw = 12, gd = 10;
  const gY = Hh - gd;
  for (const z of [-gw / 2 + 1.5, gw / 2 - 1.5]) B(span + 20, gd, 3, gc, 0, gY, z, g); for (let i = 0; i <= 20; i++) B(1, 1, gw - 2, gc, -span / 2 - 10 + i * (span + 20) / 20, gY + gd - 1, 0, g);
  B(span + 20, 1.4, gw, o.stripe || '#2f6fb8', 0, gY + gd * .45, 0, g);
  /* 고정 다리(A자) · 유연 다리 */
  for (const [x, flex] of [[-span / 2, false], [span / 2, true]]) { const lg = G(g, x, 0, 0);
    for (const sz of [-1, 1]) strut(lg, new THREE.Vector3(0, 3, sz * 12), new THREE.Vector3(0, gY, sz * (gw / 2 - 1.5)), flex ? 2.8 : 4.2, lc);
    B(6, 4, 26, '#5a6170', 0, 0, 0, lg); for (const z of [-11, -6, 6, 11]) cyl(1.2, 3, '#2b2f36', 0, 1.2, z, lg, 'x');
    if (!flex) { B(5, 6, 5, lc, 0, gY - 6, 0, lg); B(4, 3, 3, '#f4f5f2', 2.5, 18, 0, lg); } }
  /* 트롤리 둘(위) · 인양 블록 */
  const trs = [-30, 25].map(x => { const t = G(g, x, gY + gd, 0); B(14, 4, gw + 2, '#e3e6ea', 0, 0, 0, t); B(4, 3, 4, '#2f6fb8', -4, 4, 0, t); return t; });
  const hook = G(g); const hb = B(4, 2.5, 3, '#e2484d', 0, 0, 0, hook); const ropes = [0, 1, 2, 3].map(() => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: '#333' })); g.add(l); return l; });
  const load = shipBlock({ kind: '이중저', w: 14, l: 18, h: 2.5, label: o.label || 'B21P' }); load.visible = o.load !== false; g.add(load);
  const lab = camLabel('최고 인양 높이 78m', '#ffd23f'); lab.scale.set(24, 7, 1); lab.position.set(span / 2 - 20, Hh + 12, 0); lab.visible = o.labels !== false; lab.userData.fx = true; g.add(lab);
  return addTick(g, t => { const x = Math.sin(t * .08) * 50, y = 30 + Math.sin(t * .15) * 25; trs[0].position.x = x - 8; trs[1].position.x = x + 8; hook.position.set(x, y, 0); load.position.set(x, y - 9, 0);
    ropes.forEach((r, i) => { const dx = i < 2 ? -8 : 8, dz = i % 2 ? 2 : -2; r.geometry.setFromPoints([new THREE.Vector3(x + dx, gY + gd, dz), new THREE.Vector3(x + dx * .2, y + 2.5, dz * .5)]); });
  });
}

/* ═════════════════ 용접 로봇(이동식 6축 · 레일 대차) ═════════════════ */
export function weldRobot(o = {}) {
  const g = new THREE.Group(), c = o.color || '#ef7a32';
  B(3.0, .08, .3, '#5a6170', 0, 0, -.25, g); B(3.0, .08, .3, '#5a6170', 0, 0, .25, g);                                   // 레일
  const cart = G(g); B(.7, .25, .7, '#3a4150', 0, .08, 0, cart); for (const [x, z] of [[-.25, -.25], [.25, -.25], [-.25, .25], [.25, .25]]) cyl(.06, .05, '#1d2230', x, .12, z, cart, 'z');
  const base = G(cart, 0, .33, 0); cyl(.17, .18, c, 0, .09, 0, base); const s1 = G(base, 0, .2, 0); B(.2, .2, .2, c, 0, 0, 0, s1);
  const s2 = G(s1, 0, .15, 0); B(.12, .55, .14, c, 0, 0, 0, s2); const s3 = G(s2, 0, .55, 0); S(.08, '#3a4150', 0, 0, 0, s3, 10, 8); B(.1, .1, .5, c, 0, 0, .25, s3);
  const s4 = G(s3, 0, 0, .5); S(.06, '#3a4150', 0, 0, 0, s4, 10, 8); const torch = G(s4); cyl(.025, .28, '#c9ced6', 0, -.1, .08, torch).rotation.x = .9;
  const tipP = new THREE.Vector3(0, -.2, .2); const arc = S(.05, glow('#e8f6ff'), tipP.x, tipP.y, tipP.z, torch, 8, 6); const halo = S(.22, glow('#9fd8ff', .35), tipP.x, tipP.y, tipP.z, torch, 10, 8);
  const sp = []; for (let i = 0; i < 14; i++) { const m = S(.012, glow('#ffd36b'), 0, 0, 0, g, 4, 3); sp.push({ m, o: i / 14, a: i * 2.4 }); }
  B(.4, .45, .3, '#26303f', -.9, .08, .45, g); const wire = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-.9, .5, .45), new THREE.Vector3(-.3, .7, .2), new THREE.Vector3(0, .9, 0)]), new THREE.LineBasicMaterial({ color: '#1d2230' })); g.add(wire);
  if (o.plate !== false) { B(1.6, .02, .8, '#9c4a35', .9, 0, .85, g); B(1.6, .5, .02, '#9c4a35', .9, .02, .5, g); }   // 용접할 판(T자 이음)
  const W = new THREE.Vector3();
  return addTick(g, t => { const on = o.weld !== false && Math.sin(t * .6) > -.3; cart.position.x = Math.sin(t * .2) * .8; s1.rotation.y = .6 + Math.sin(t * .5) * .2; s2.rotation.x = .35 + Math.sin(t * .7) * .1; s3.rotation.x = .6 + Math.sin(t * .7 + 1) * .15;
    arc.visible = halo.visible = on; const fl = .7 + Math.random() * .6; halo.scale.setScalar(fl); torch.updateMatrixWorld(); arc.getWorldPosition(W); g.worldToLocal(W);
    sp.forEach(s => { s.m.visible = on; const u = (t * 2 + s.o) % 1; s.m.position.set(W.x + Math.cos(s.a) * u * .35, W.y + u * .15 - u * u * .6, W.z + Math.sin(s.a) * u * .35); }); });
}

/* ═════════════════ 목록 ═════════════════ */
const P = (id, group, name, from, desc, make, variants, basis) => ({ id, group, name, from, desc, make, basis, variants: variants || [{ label: '기본', o: {} }] });
export const PARTS7 = [
  P('ship.bulk', '선박', '벌크선(울트라막스) · 굴뚝 강조', '입주기업 장면(마린소프트 · 데이터플레어)', '화물창 덮개 5개 · 데크 크레인 4대 · 선미 거주구 · 굴뚝(빛나는 테두리 · 이름표 · 연기)', bulkCarrier,
    [{ label: '굴뚝 강조', o: {} }, { label: '강조 끄기', o: { highlight: false } }, { label: '연기 끄기', o: { smoke: false } }],
    '전장 199.98m · 폭 32.24m · 형깊이 19.3m · 화물창 5 · 30톤 크레인 4대 · 용골~마스트 끝 46.7m(울트라막스 벌크선 공개 제원). 흘수 11m · 거주구 층수 · 굴뚝 크기는 가정값'),
  P('ship.seaChest', '선박', '선체 단면(시체스트 · 해수 취입구)', '입주기업 장면(프록시헬스케어)', '선체를 길이 12m만큼 잘라 낸 단면. 아래 · 옆 시체스트와 격자, 해수 밸브 · 여과기 · 냉각수 펌프, 바닷물 흐름', seaChestSection,
    [{ label: '깨끗한 상태', o: {} }, { label: '부착생물 낌', o: { fouling: true } }, { label: '이름표 끄기', o: { labels: false } }], '가정값: 단면 반폭 9m · 높이 10m · 이중저 1.8m · 시체스트 약 2.4 × 2.0m(일반 구조를 따른 그림)'),
  P('ship.survey', '선박', '해양조사선(온누리호 크기)', '입주기업 장면(유에스티21)', '앞쪽 상부구조 · 선미 A프레임 · 우현 측면 갠트리와 CTD 채수기 · 윈치 · 실험실 컨테이너 · 선저 다중빔과 해저 스캔', surveyVessel,
    [{ label: '기본', o: {} }, { label: '해저 스캔 끄기', o: { sonar: false } }], '전장 63.8m · 폭 12.0m(한국해양과학기술원 온누리호). 장비 배치 · 상부구조 크기는 가정값'),
  P('ship.usvSurvey', '선박', '무인 조사선(USV)', '입주기업 장면(유에스티21)', '선실 없는 선체 · 접는 마스트(GNSS 안테나 · 레이더 · 카메라 · 등) · 선저 다중빔 · 해저 스캔', surveyUSV,
    [{ label: '마스트 폄', o: {} }, { label: '마스트 접음', o: { mast: false } }], '길이 8m · 폭 2.2m · 높이 2.3/4.4m · 흘수 0.7m(Kongsberg 사운더 USV)'),
  P('equip.rovFalcon', '장비', 'ROV(소형 관측급)', '입주기업 장면(유에스티21)', '틀 · 노란 부력재 · 카메라 돔 · 조명 · 수평 추진기 4개와 수직 추진기 · 케이블', rovFalcon,
    [{ label: '기본', o: {} }, { label: '조명 끄기', o: { lights: false } }], '길이 1.0m · 폭 0.6m · 높이 0.5m(Saab Seaeye Falcon)'),
  P('equip.shipBlock', '장비', '조선소 블록', '입주기업 장면(늘푸른정보기술)', '이중저 블록(거더 · 늑판 · 보강재 · 인양 고리 · 블록 번호) / 곡블록(빌지 곡면)', shipBlock,
    [{ label: '이중저 블록', o: {} }, { label: '곡블록', o: { kind: '곡블록', w: 8, l: 14 } }], '가정값: 이중저 블록 20 × 16 × 2.5m'),
  P('equip.goliath', '장비', '골리앗 크레인', '입주기업 장면(늘푸른정보기술)', '주 거더 · 고정 다리와 유연 다리 · 트롤리 둘 · 블록을 들어 옮김', goliathCrane,
    [{ label: '블록 인양', o: {} }, { label: '크레인만', o: { load: false } }], '폭 180m · 높이 90m · 최고 인양 높이 78m(대우조선해양 900톤급). 거더 단면 · 다리 형태는 가정값'),
  P('equip.weldRobot', '장비', '용접 로봇(이동식 6축)', '입주기업 장면(늘푸른정보기술)', '레일 대차 위 6축 팔 · 용접 토치와 아크 빛 · 불티 · 용접할 판', weldRobot, null, '가정값: 팔 길이 약 1m · 레일 3m')
];
