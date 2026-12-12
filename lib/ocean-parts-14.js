/* 해양 3D 부품 모음 14차 — 차량 다시 만듦(2026-12-12): 승용차 · 셔틀버스 · 컨테이너 트럭
   - 상자를 쌓은 모양에서, 옆모습 윤곽(보닛 · 기울어진 앞뒤 유리 · 둥근 지붕선)을 밀어 만든 몸체로 바꿈
   - 공통: 앞이 +Z · 바닥 0 · 1칸 = 1m. 바퀴집(바퀴 위 어두운 둥근 홈) · 앞뒤 등 · 사이드미러
   - 승용차는 장면에 수백 대가 들어가므로(K-OceanX 전경 584대) 다 만든 뒤 색별로 한 덩어리로 합침(화면 부담을 줄임).
     몸체 색 덩어리에는 userData.body = true를 남겨 장면에서 색을 바꿀 수 있게 함
   근거 자료(모두 일반 치수, 특정 차종이 아님)
   - 승용차: 국산 중형 세단 약 4.9 × 1.86 × 1.45m, 중형 SUV 약 4.8 × 1.9 × 1.7m
   - 셔틀버스: 중형 버스 약 11 × 2.5 × 3.3m(예전 부품과 같음)
   - 컨테이너 트럭: 앞이 납작한 트랙터 + 40피트 컨테이너 섀시, 전체 약 17m · 폭 2.5m · 컨테이너 윗면 약 4m. 컨테이너는 ISO 표준 치수 */
import * as THREE from 'three';
import { H, person } from './ocean-parts.js';
import { container } from './ocean-parts-2.js';
import { glow } from './ocean-parts-8.js';
const { put, B, C, S, G, addTick, tex } = H;
const PI = Math.PI;
const DK = '#23262d', TRIM = '#3a3f4a', GL = '#2b3550', CHR = '#c9ced6';

/* 옆모습 윤곽(z, y 점들)을 폭 W로 밀어 만든 몸체. 모서리는 bev만큼 둥글게. 가운데가 x = 0 */
function sideBody(pts, W, bev = .06) {
  const s = new THREE.Shape(); s.moveTo(...pts[0]); pts.slice(1).forEach(p => s.lineTo(...p)); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: Math.max(.01, W - 2 * bev), bevelEnabled: bev > 0, bevelThickness: bev, bevelSize: bev, bevelOffset: -bev, bevelSegments: 2, curveSegments: 6 });
  geo.rotateY(-PI / 2); geo.translate(W / 2 - bev, 0, 0); return geo;
}
/* 네 점으로 된 얇은 판(유리 · 띠) */
function quad(par, a, b, c, d, m) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c, ...a, ...c, ...d], 3)); g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, typeof m === 'string' ? new THREE.MeshLambertMaterial({ color: m, side: THREE.DoubleSide, flatShading: true }) : m); par.add(mesh); return mesh;
}
/* 옆 유리(z, y 다각형)를 x 위치에 붙임 */
function sideGlass(par, pts, x, m) {
  const s = new THREE.Shape(); s.moveTo(...pts[0]); pts.slice(1).forEach(p => s.lineTo(...p)); s.closePath();
  const g = new THREE.ShapeGeometry(s); g.rotateY(-PI / 2);
  const mesh = new THREE.Mesh(g, typeof m === 'string' ? new THREE.MeshLambertMaterial({ color: m, side: THREE.DoubleSide, flatShading: true }) : m); mesh.position.x = x; par.add(mesh); return mesh;
}
/* 바퀴: 타이어 · 휠 · 바퀴집(몸체 옆의 어두운 둥근 홈) */
function tire(par, r, w, x, y, z, rim = CHR) {
  const g = G(par, x, y, z); put(new THREE.CylinderGeometry(r, r, w, 16), DK, 0, 0, 0, g).rotation.z = PI / 2;
  put(new THREE.CylinderGeometry(r * .58, r * .58, w + .02, 12), rim, 0, 0, 0, g).rotation.z = PI / 2;
  put(new THREE.CylinderGeometry(r * .2, r * .2, w + .04, 8), '#6b7280', 0, 0, 0, g).rotation.z = PI / 2; return g;
}
function arch(par, r, W, y, z) { const m = put(new THREE.CylinderGeometry(r, r, W + .01, 16), '#15171c', 0, y, z, par, false); m.rotation.z = PI / 2; return m; }

/* 색(재질)별로 한 덩어리로 합침 — 수백 대를 놓아도 화면이 가볍게 */
function bake(g) {
  g.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(g.matrixWorld).invert(), groups = new Map();
  g.traverse(o => { if (!o.isMesh) return; const k = o.material; if (!groups.has(k)) groups.set(k, { list: [], body: false }); const e = groups.get(k); e.list.push(o); if (o.userData.body) e.body = true; });
  const out = new THREE.Group();
  for (const [m, e] of groups) {
    const P = [], N = []; let n = 0;
    for (const o of e.list) { let geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); geo.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld)); if (!geo.attributes.normal) geo.computeVertexNormals(); P.push(geo.attributes.position.array); N.push(geo.attributes.normal.array); n += geo.attributes.position.count; }
    const pa = new Float32Array(n * 3), na = new Float32Array(n * 3); let off = 0; for (let i = 0; i < P.length; i++) { pa.set(P[i], off); na.set(N[i], off); off += P[i].length; }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pa, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(na, 3));
    const mesh = new THREE.Mesh(geo, m); mesh.castShadow = mesh.receiveShadow = !m.isMeshBasicMaterial; if (e.body) mesh.userData.body = true; out.add(mesh);
  }
  return out;
}

/* ───────── 승용차(세단 · SUV): 앞 +Z · 바닥 0 ───────── */
export function carPrecise(o = {}) {
  const suv = o.kind === 'SUV', L = suv ? 4.8 : 4.9, W = suv ? 1.9 : 1.86, Hh = suv ? 1.7 : 1.45, c = o.color || '#ffffff';
  const g = new THREE.Group(), body = new THREE.MeshLambertMaterial({ color: c, flatShading: true }), gl = new THREE.MeshLambertMaterial({ color: o.glass || GL, side: THREE.DoubleSide, flatShading: true });
  const zf = L / 2, zr = -L / 2, cl = suv ? .2 : .16, belt = suv ? 1.02 : .86, r = suv ? .37 : .33, zw1 = zf - (suv ? 1.0 : 1.05), zw2 = zr + (suv ? 1.05 : 1.15);
  /* 아래 몸체: 앞 범퍼 → 보닛 → (유리 밑) → 트렁크 → 뒤 범퍼 */
  const low = suv
    ? [[zf, cl + .12], [zf + .02, belt - .25], [zf - .12, belt - .05], [zf - .95, belt + .04], [zr + .25, belt + .06], [zr, belt - .05], [zr - .02, cl + .12]]
    : [[zf, cl + .1], [zf + .02, belt - .26], [zf - .15, belt - .1], [zf - 1.25, belt + .05], [zr + .75, belt + .07], [zr + .12, belt + .02], [zr, belt - .18], [zr - .02, cl + .1]];
  const lb = new THREE.Mesh(sideBody(low, W, .07), body); lb.userData.body = true; g.add(lb);
  /* 위 몸체(객실): 앞유리 아래 → 지붕 앞 → 지붕 뒤 → 뒤 유리 아래. 위로 갈수록 좁아짐 */
  const zA = suv ? zf - .95 : zf - 1.25, zB = suv ? zf - 1.8 : zf - 2.05, zC = suv ? zr + .35 : zr + 1.35, zD = suv ? zr + .2 : zr + .75;
  const cab = [[zA, belt], [zB, Hh - .03], [zC, Hh - .03], [zD, belt]], Wc = W - .14;
  const ub = new THREE.Mesh(sideBody(cab, Wc, .08), body); ub.userData.body = true; g.add(ub);
  /* 유리: 앞 · 뒤(기운 면), 옆(앞문 · 뒷문, 가운데 기둥으로 나뉨) */
  const hw = Wc / 2 - .05, yb = belt + .06, yt = Hh - .1, lerp = (a, b, t) => a + (b - a) * t;
  const fA = [lerp(zA, zB, .06), lerp(belt, Hh, .06)], fB = [lerp(zA, zB, .9), lerp(belt, Hh, .9)];
  quad(g, [-hw, fA[1] + .01, fA[0] + .025], [hw, fA[1] + .01, fA[0] + .025], [hw - .08, fB[1] + .01, fB[0] + .025], [-hw + .08, fB[1] + .01, fB[0] + .025], gl);
  const rA = [lerp(zD, zC, .1), lerp(belt, Hh, .1)], rB = [lerp(zD, zC, .86), lerp(belt, Hh, .86)];
  quad(g, [-hw, rA[1] + .01, rA[0] - .025], [hw, rA[1] + .01, rA[0] - .025], [hw - .08, rB[1] + .01, rB[0] - .025], [-hw + .08, rB[1] + .01, rB[0] - .025], gl);
  const zbp = (zB + zC) / 2 + (suv ? .25 : .1), xs = Wc / 2 + .01;
  for (const sg of [1, -1]) {
    sideGlass(g, [[lerp(zA, zB, .18), yb + .02], [lerp(zA, zB, .9) - .05, yt], [zbp + .06, yt], [zbp + .06, yb]], sg * xs, gl);
    sideGlass(g, suv ? [[zbp - .06, yb], [zbp - .06, yt], [zC + .1, yt], [zC + .05, yb]] : [[zbp - .06, yb], [zbp - .06, yt], [zC - .05, yt], [lerp(zD, zC, .25), yb + .02]], sg * xs, gl);
    B(.06, .1, .16, body, sg * (W / 2 + .05), belt - .02, zA - .08, g).userData.body = true;                   // 사이드미러
    B(.02, .04, .2, TRIM, sg * (W / 2 + .005), belt - .22, zbp + .55, g); B(.02, .04, .2, TRIM, sg * (W / 2 + .005), belt - .22, zbp - .55, g);   // 문손잡이
    S(.1, glow('#fff4d6'), sg * (W / 2 - .3), belt - .2, zf + .005, g, 8, 6).scale.set(1.4, .55, .3);             // 전조등
    B(.36, .1, .04, glow('#e2484d'), sg * (W / 2 - .26), belt - .18 + (suv ? 0 : .05), zr - .02, g);             // 미등
  }
  B(W * .42, .14, .04, TRIM, 0, cl + .32, zf + .02, g); B(W - .1, .14, .06, TRIM, 0, cl + .08, zf - .02, g); B(W - .1, .14, .06, TRIM, 0, cl + .08, zr + .02, g);   // 그릴 · 범퍼 아래
  B(.5, .12, .02, '#f4f6f9', 0, cl + .35, zr - .02, g);                                                         // 번호판
  if (suv) for (const sg of [1, -1]) { B(.05, .04, L * .45, '#9aa3ad', sg * (Wc / 2 - .2), Hh - .03, zr + L * .45, g); for (const dz of [-.95, .95]) B(.05, .05, .08, '#9aa3ad', sg * (Wc / 2 - .2), Hh - .07, zr + L * .45 + dz, g); }   // 지붕 짐받이(다리 둘)
  for (const [x, z] of [[1, zw1], [-1, zw1], [1, zw2], [-1, zw2]]) { arch(g, r + .06, W, r, z); tire(g, r, .24, x * (W / 2 - .11), r, z); }
  return bake(g);
}

/* ───────── 셔틀버스(11 × 2.5 × 3.3m): 앞 +Z · 바닥 0 · 문은 오른쪽(-X) ───────── */
export function busPrecise(o = {}) {
  const L = o.L || 11, W = 2.5, Hh = 3.3, cl = .3, c = o.color || '#ffffff', st = o.stripe || '#e2484d', zf = L / 2, zr = -L / 2;
  const g = new THREE.Group(), gl = new THREE.MeshLambertMaterial({ color: '#2b3550', side: THREE.DoubleSide, flatShading: true });
  g.add(new THREE.Mesh(sideBody([[zf - .05, cl], [zf, 1.2], [zf - .12, Hh - .25], [zf - .4, Hh - .02], [zr + .3, Hh - .02], [zr + .05, Hh - .3], [zr, cl]], W, .1), H.mat(c)));
  /* 앞유리(조금 기움) · 뒤유리 · 옆 창 띠 */
  quad(g, [-1.1, 1.2, zf + .015], [1.1, 1.2, zf + .015], [1.05, Hh - .4, zf - .11], [-1.05, Hh - .4, zf - .11], gl);
  quad(g, [-1.0, 1.9, zr - .02], [1.0, 1.9, zr - .02], [1.0, Hh - .45, zr + .02], [-1.0, Hh - .45, zr + .02], gl);
  const xs = W / 2 + .005, zd = zf - 1.35;                                                                 // 앞문 위치
  for (const sg of [1, -1]) {
    sideGlass(g, sg < 0 ? [[zd - .65, 1.55], [zd - .65, Hh - .45], [zr + .5, Hh - .45], [zr + .5, 1.55]] : [[zf - .45, 1.55], [zf - .45, Hh - .45], [zr + .5, Hh - .45], [zr + .5, 1.55]], sg * xs, gl);
    for (let k = 1; k < 7; k++) { const z = zr + .5 + k * (L - 1.6) / 7; if (sg > 0 || z < zd - .7) B(.02, Hh - 2.0, .08, c, sg * (xs + .005), 1.55, z, g); }   // 창 기둥
    B(.02, .32, L - .4, st, sg * (xs + .002), 1.05, 0, g);                                                  // 빨간 띠
    B(.04, .14, .14, '#2b2f36', sg * (W / 2 + .12), Hh - .7, zf - .05, g); C(.012, .012, .4, '#2b2f36', sg * (W / 2 + .06), Hh - .7, zf - .1, g, 4);   // 거울
    S(.12, glow('#fff4d6'), sg * (W / 2 - .3), .75, zf + .01, g, 8, 6).scale.set(1.3, .7, .3); B(.2, .5, .04, glow('#e2484d'), sg * (W / 2 - .2), .8, zr - .015, g);
  }
  sideGlass(g, [[zd + .55, .5], [zd + .55, Hh - .45], [zd - .55, Hh - .45], [zd - .55, .5]], -(xs + .004), gl); B(.02, Hh - .95, .04, '#9aa3ad', -(xs + .01), .5, zd, g);   // 오른쪽 앞문(유리 두 짝)
  B(W - .3, .3, .03, '#1d2230', 0, Hh - .38, zf - .1, g);                                                     // 행선지 표시판 틀
  const sign = tex((x, w, h) => { x.fillStyle = '#10141c'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffb347'; x.font = `700 ${h * .62}px "Noto Sans KR",sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(o.sign || '크루즈 셔틀', w / 2, h / 2 + 2); }, 512, 64);
  const sm = new THREE.Mesh(new THREE.PlaneGeometry(W - .4, .26), new THREE.MeshBasicMaterial({ map: sign })); sm.position.set(0, Hh - .38 + .15, zf - .08); sm.rotation.x = -.35; g.add(sm);
  B(W - .2, .25, .1, TRIM, 0, cl, zf - .02, g); B(W - .2, .25, .1, TRIM, 0, cl, zr + .02, g);                 // 범퍼
  B(1.4, .3, 2.2, '#e3e6ea', 0, Hh - .02, zr + 3, g);                                                          // 지붕 냉방기
  const r = .5; for (const z of [zf - 2.2, zr + 2.6]) for (const sg of [1, -1]) { arch(g, r + .08, W, r, z); tire(g, r, .3, sg * (W / 2 - .14), r, z); }
  return g;
}

/* ───────── 컨테이너 트럭(트랙터 + 40피트 섀시): 앞 +Z · 바닥 0 ───────── */
export function truckPrecise(o = {}) {
  const c = o.color || '#e2484d', g = new THREE.Group(), gl = new THREE.MeshLambertMaterial({ color: '#2b3550', side: THREE.DoubleSide, flatShading: true });
  const W = 2.5, zf = 8.35, cabL = 2.2, zc = zf - cabL / 2, ych = 1.05, rf = .52, rr = .5;
  /* 트랙터 차대 · 연료통 · 배기관 · 오륜(연결판) */
  B(1.0, .3, 6.4, '#2b2f36', 0, .75, zf - 3.3, g);
  for (const sg of [1, -1]) { const ft = put(new THREE.CylinderGeometry(.3, .3, 1.2, 12), CHR, sg * .85, .75, zf - 3.0, g); ft.rotation.x = PI / 2; B(.45, .1, .5, '#5a6170', sg * 1.0, .32, zf - 2.0, g); }   // 연료통 · 발판
  C(.07, .07, 1.6, CHR, -1.12, 2.0, zf - cabL - .15, g, 8);                                                    // 배기관
  B(1.3, .12, 1.3, '#3a3f4a', 0, 1.1, zf - 5.2, g);
  /* 앞이 납작한 운전실: 살짝 둥근 앞면, 지붕 바람막이 */
  const cab = new THREE.Mesh(sideBody([[zf, ych], [zf + .02, ych + 1.5], [zf - .1, ych + 2.05], [zf - cabL, ych + 2.05], [zf - cabL, ych]], W, .1), H.mat(c)); g.add(cab);
  const df = new THREE.Mesh(sideBody([[zf - .3, ych + 2.05], [zf - cabL + .1, ych + 2.7], [zf - cabL, ych + 2.7], [zf - cabL, ych + 2.05]], W - .2, .06), H.mat(c)); g.add(df);   // 바람막이
  quad(g, [-1.1, ych + 1.05, zf + .03], [1.1, ych + 1.05, zf + .03], [1.08, ych + 1.85, zf - .06], [-1.08, ych + 1.85, zf - .06], gl);
  B(W - .1, .14, .25, '#1d2230', 0, ych + 1.92, zf - .05, g);                                                  // 햇빛 가리개
  for (const sg of [1, -1]) {
    sideGlass(g, [[zf - .25, ych + 1.05], [zf - .25, ych + 1.85], [zf - 1.15, ych + 1.85], [zf - 1.15, ych + 1.05]], sg * (W / 2 + .005), gl);
    B(.02, .9, .02, TRIM, sg * (W / 2 + .01), ych + .1, zf - 1.2, g);                                          // 문 이음선
    B(.05, .38, .14, '#2b2f36', sg * (W / 2 + .3), ych + 1.3, zf - .2, g); B(.3, .03, .03, '#2b2f36', sg * (W / 2 + .15), ych + 1.5, zf - .2, g);   // 거울
    S(.13, glow('#fff4d6'), sg * (W / 2 - .3), ych + .25, zf + .03, g, 8, 6).scale.set(1.5, .7, .3);;
  }
  B(1.3, .55, .04, TRIM, 0, ych + .35, zf + .03, g); for (let k = 0; k < 4; k++) B(1.2, .04, .05, '#5a6170', 0, ych + .42 + k * .12, zf + .04, g);   // 그릴
  B(W, .35, .2, TRIM, 0, .7, zf + .02, g);                                                                     // 앞 범퍼
  /* 운전자 */
  const d = person({ pose: 'sit', color: '#3b4f9a' }); d.position.set(.55, ych + .25, zf - .9); g.add(d);
  /* 섀시(트레일러): 긴 보 둘 · 가로보 · 받침다리 · 세 축 · 뒤 등 — 트랙터와 따로 꺾이도록 한 묶음(tl)에 모음 */
  const tl = new THREE.Group();
  /* o.chassis: 섀시 길이(m, 기본 12.4 = 40피트용). 장면의 컨테이너가 실제 비율보다 짧을 때 그 길이에 맞춰 줄임(예: 미래상 10) */
  const CL = o.chassis || 12.4, zt0 = zf - 4.3, zt1 = zt0 - CL, yd = 1.4;
  for (const sg of [1, -1]) B(.16, .32, CL, '#2b2f36', sg * .5, yd - .32, (zt0 + zt1) / 2, tl);
  for (let k = 0; k <= 8; k++) B(2.4, .12, .14, '#3a3f4a', 0, yd - .12, zt1 + .2 + k * (CL - .8) / 8, tl);
  for (const sg of [1, -1]) { B(.1, yd - .4, .1, '#5a6170', sg * .9, .1, zt0 - 2.6, tl); B(.3, .08, .3, '#5a6170', sg * .9, .05, zt0 - 2.6, tl); }   // 받침다리
  B(W, .2, .1, TRIM, 0, .55, zt1 - .05, tl); for (const sg of [1, -1]) B(.35, .12, .04, glow('#e2484d'), sg * .9, .7, zt1 - .11, tl);
  for (let k = 0; k < 3; k++) for (const sg of [1, -1]) tire(tl, rr, .45, sg * (W / 2 - .3), rr, zt1 + 1.2 + k * 1.3);
  for (const sg of [1, -1]) B(.5, .04, 4.3, '#2b2f36', sg * (W / 2 - .3), rr * 2 + .08, zt1 + 2.5, tl);           // 흙받이
  /* 트랙터 바퀴: 앞 한 축 · 뒤 두 축(복륜) */
  for (const sg of [1, -1]) { tire(g, rf, .32, sg * (W / 2 - .2), rf, zf - 1.1); for (const z of [zf - 4.6, zf - 5.9]) tire(g, rf, .5, sg * (W / 2 - .3), rf, z); }
  /* 싣는 것: 40피트 1개(2TEU) · 20피트 2개(1TEU씩, 앞뒤로 나란히) · 빈 섀시 */
  const load = o.box === false ? '빈' : (o.load || '40'), zm = (zt0 + zt1) / 2;
  if (load === '40') { const ct = container({ size: '40ft', color: o.boxColor || '#3b4f9a' }); ct.position.set(0, yd, zm); tl.add(ct); }
  if (load === '20x2') for (const [sg, col] of [[1, o.boxColor || '#3b4f9a'], [-1, o.boxColor2 || '#2f9e9a']]) { const ct = container({ size: '20ft', color: col }); ct.position.set(0, yd, zm + sg * (6.058 / 2 + .038)); tl.add(ct); }
  /* 트레일러를 오륜(연결판, 트랙터 뒤 zf - 5.2)에서 돌게 함: 묶음의 기준점을 오륜으로 옮김.
     userData.trailer.rotation.y로 꺾는 각도를 줌(장면이 길을 따라 직접 계산). o.swing을 끄지 않으면 견본실에서 좌우로 살짝 꺾였다 펴짐 */
  const zk = zf - 5.2; for (const ch of tl.children) ch.position.z -= zk; tl.position.z = zk; g.add(tl);
  g.userData.trailer = tl; g.userData.kingpin = zk;
  if (o.swing !== false) addTick(g, t => { tl.rotation.y = Math.sin(t * .6) * .35; });
  return g;
}

const A = s => '가정값: ' + s;
const PAL = ['#ef7a32', '#2f9e9a', '#3b4f9a', '#f2c04b', '#7fae3b', '#c94c6a', '#5aa7d9'];
export const REMAKE3 = {
  'equip.container': { desc: '표준 치수. 20피트(1TEU) · 40피트(2TEU) 중 고름. 색 일곱 가지',
    variants: [{ label: '20피트(1TEU)', o: {} }, { label: '40피트(2TEU)', o: { size: '40ft', color: PAL[2] } }, ...PAL.slice(1).map((c, i) => ({ label: ['청록', '남색', '노랑', '연두', '자주', '하늘'][i], o: { color: c } }))] },
  'vehicle.bus': { make: busPrecise, desc: '다시 만듦(2026-12-12) · 둥근 앞뒤 모서리 · 기울어진 앞유리 · 옆 창 띠와 창 기둥 · 오른쪽 앞문 · 빨간 띠 · 행선지 표시판 · 지붕 냉방기 · 거울 · 바퀴집', basis: A('11 × 2.5 × 3.3m(중형 버스 기준, 지붕 냉방기 포함 약 3.7m · 거울 포함 폭 약 2.8m)') },
  'vehicle.truck': { make: truckPrecise, desc: '다시 만듦(2026-12-12) · 앞이 납작한 트랙터(운전실 · 지붕 바람막이 · 햇빛 가리개 · 연료통 · 배기관 · 복륜) · 40피트 섀시(받침다리 · 세 축) · 운전자. 싣는 것: 40피트 1개 · 20피트 2개 · 빈 섀시. 섀시 길이 값(chassis)으로 짧게 줄일 수 있음(미래상은 짧은 컨테이너에 맞춰 10m). 트레일러는 오륜에서 따로 꺾임(견본실에서는 좌우로 살짝 꺾였다 펴짐)',
    variants: [{ label: '40피트 1개', o: {} }, { label: '20피트 2개', o: { load: '20x2' } }, { label: '주황 · 40피트', o: { color: '#ef7a32', boxColor: '#f2c04b' } }, { label: '청록 · 20피트 2개', o: { color: '#2f9e9a', load: '20x2', boxColor: '#ef7a32', boxColor2: '#3b4f9a' } }, { label: '빈 섀시', o: { load: '빈' } }, { label: '짧은 섀시(10m) · 미래상', o: { load: '빈', chassis: 10 } }], basis: A('전체 약 17m · 폭 2.5m(거울 포함 약 3.2m) · 운전실 높이 약 3.1m · 컨테이너 윗면 약 4.0m. 컨테이너는 ISO 표준(12.19 × 2.44 × 2.59m)') }
};
