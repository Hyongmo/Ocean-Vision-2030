/* 해양 3D 부품 모음 12차 — 항만 크레인 일러스트형(「2030 해양수산 미래상」 화풍, 2026-12-12)
   - 안벽 크레인 · 장치장(야드) 크레인에 「그리는 방식」 값을 붙임: 실사형(ocean-parts-9.js, 기본) / 일러스트형(이 파일)
   - 그린 단위: 미래상 장면 단위 그대로(…Raw). 컨테이너는 2.05 × 0.86 × 1.12(미래상 컨테이너와 같은 크기)
   - 미래상처럼 장면이 트럭과 박자를 맞춰 직접 움직일 때는 o.auto=false로 만들고 userData.crane.set(...)으로 트롤리 · 스프레더를 움직임.
     o.auto를 주지 않으면 견본실에서 보듯 혼자 하역 주기를 돎
   - 실제 크기로 보일 때(견본실 「일러스트형」 보기): 안벽 크레인 7배(다리 높이 8 → 거더 높이 약 56m), 장치장 크레인 5배(높이 4.2 → 약 22m)
   - 장치장 크레인은 양쪽 캔틸레버 붐이 있는 형태(붐 아래 차로의 트럭에 직접 싣고 내림), 붐 길이는 o.cf · o.cb로 장면에 맞춤 */
import * as THREE from 'three';
import { H } from './ocean-parts.js';
import { strut, glow } from './ocean-parts-8.js';
const { put, B, C, S, G, addTick } = H;
const PI = Math.PI, V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const BL = '#2f5fb3', YL = '#f2c04b', DK = '#2b3550', WH = '#f4f6f9', NV = '#26375e';
const ez = k => k * k * (3 - 2 * k);

/* 줄 넷(위 끝 기준, 길이 1을 아래로 늘어뜨림 → scale.y가 곧 길이) */
function ropes(par, pts) { const g = G(par); for (const [x, z] of pts) { const m = put(new THREE.CylinderGeometry(.025, .025, 1, 4), '#3a4150', x, 0, z, g, false); m.geometry.translate(0, -.5, 0); } return g; }
/* 다리 아래 대차(바퀴 셋) */
function bogie(par, x, z, len = .9) { B(.5, .3, len, DK, x, 0, z, par); for (const dz of [-len / 3, 0, len / 3]) { const w = put(new THREE.CylinderGeometry(.11, .11, .52, 10), '#1d2230', x, .12, z + dz, par); w.rotation.z = PI / 2; } }
/* 미래상 크기 컨테이너 */
const boxGeo = () => new THREE.BoxGeometry(2.05, .86, 1.12);

/* ───────── 안벽 크레인(일러스트형): 바다 쪽이 -Z ─────────
   다리 넷(x ±1.4, z -1.5 · 2, 높이 8) · 대차 · 문형 보 · 거더 둘(z -8.4 ~ 3) · A자 틀과 당김줄 · 뒤쪽 기계실 · 노란 트롤리 · 운전실 · 줄 넷 · 스프레더 · 컨테이너.
   userData.crane: { tr, sp, box, set(z, yb) } — z: 트롤리 위치, yb: 컨테이너 중심 높이(줄 · 스프레더가 따라옴) */
export function stsIlluRaw(o = {}) {
  const g = new THREE.Group(), bl = o.color || BL, TOP = 8;
  for (const x of [-1.4, 1.4]) for (const z of [-1.5, 2]) { B(.34, TOP, .34, bl, x, 0, z, g); bogie(g, x, z); }
  for (const z of [-1.5, 2]) { B(3.14, .4, .4, bl, 0, 3.2, z, g); B(3.14, .5, .5, bl, 0, TOP - .1, z, g); }   // 아래 · 위 문형 보
  for (const x of [-1.4, 1.4]) { B(.3, .34, 3.5, bl, x, 3.25, .25, g); strut(g, V3(x, 3.6, -1.5), V3(x, TOP - .2, 2), .2, bl); }   // 옆 보 · 가새
  for (const x of [-1.2, 1.2]) B(.46, .5, 11.4, bl, x, TOP, -2.7, g);                                       // 거더 둘(바다 쪽으로 뻗은 붐 포함)
  for (const z of [-8.1, 2.8]) B(2.4, .2, .3, bl, 0, TOP + .15, z, g);                                       // 거더 양 끝 이음보(가운데는 비워 위에서 트롤리 · 스프레더가 보이게 함)
  const AY = TOP + 2.8, AZ = 1.2;                                                                              // A자 틀 꼭대기
  for (const x of [-1.2, 1.2]) { const A = V3(x * .7, AY, AZ); strut(g, V3(x, TOP + .4, -1.5), A, .26, bl); strut(g, V3(x, TOP + .4, 2), A, .26, bl);
    strut(g, A, V3(x, TOP + .5, -8.2), .07, bl); strut(g, A, V3(x, TOP + .5, -4.2), .07, bl); strut(g, A, V3(x, TOP + .5, 2.9), .07, bl); }
  B(2, .3, .3, bl, 0, AY - .15, AZ, g); S(.12, glow('#ff3b3b'), 0, AY + .3, AZ, g, 6, 4);
  B(3, 1, 2.2, WH, 0, TOP + .5, 2.2, g); B(3.02, .28, 2.22, NV, 0, TOP + .95, 2.2, g); B(3.06, .08, 2.26, bl, 0, TOP + 1.5, 2.2, g);   // 기계실
  const tr = G(g, 0, 0, -.5); B(1.6, .5, 1.2, YL, 0, TOP - .4, 0, tr); B(1.62, .08, 1.22, DK, 0, TOP + .1, 0, tr);                     // 트롤리
  const cab = G(tr, -.95, TOP - 1.15, 0); B(.6, .6, .7, WH, 0, 0, 0, cab); B(.62, .22, .72, NV, 0, .3, 0, cab);                        // 운전실
  const sp = G(g); B(2.1, .12, .5, YL, 0, 0, 0, sp); for (const sx of [-1, 1]) B(.12, .14, 1.14, YL, sx * .98, -.02, 0, sp);           // 스프레더
  const box = put(boxGeo(), o.box || '#e2484d', 0, 0, 0, g); const rp = ropes(g, [[-.6, -.3], [.6, -.3], [-.6, .3], [.6, .3]]);
  const RT = TOP - .4;
  const set = (z, yb) => { tr.position.z = z; box.position.set(0, yb, z); sp.position.set(0, yb + .43, z); rp.position.set(0, RT, z); rp.scale.y = Math.max(.05, RT - (yb + .55)); };
  g.userData.crane = { tr, sp, box, set }; set(-.5, 6.6);
  if (o.auto !== false) {   // 혼자 도는 하역 주기: 차로 위에서 내려놓기 → 배로 가서 집기 → 차로로 복귀
    const ZL = -.5, ZS = -5.2, YT = 6.6, YL0 = .93, YS = 5.15;
    addTick(g, t => { const k = (t % 14) / 14; let z = ZL, y = YT, carry = true;
      if (k < .2) { y = YT + (YL0 - YT) * Math.sin(k / .2 * PI); carry = k < .1; }
      else if (k < .45) { z = ZL + (ZS - ZL) * ez((k - .2) / .25); carry = false; }
      else if (k < .65) { z = ZS; y = YT + (YS - YT) * Math.sin((k - .45) / .2 * PI); carry = k > .55; }
      else if (k < .9) z = ZS + (ZL - ZS) * ez((k - .65) / .25);
      set(z, y); box.visible = carry; });
  }
  return g;
}

/* ───────── 장치장(야드) 크레인(일러스트형, 캔틸레버형): 레일이 X 방향(크레인이 X로 다님), 트롤리가 Z로 다님 ─────────
   다리 넷(x ±1.3, z ±3.1, 높이 4.2) · 대차 · 아래 · 위 보 · 거더 둘 · 양쪽 캔틸레버 붐(다리 밖으로 뻗어 나간 거더 끝 · 아래 받침대 · 끝보 · 노란 끝 표시) ·
   전기실 · 케이블 릴 · 노란 트롤리 · 줄 넷 · 스프레더 · 컨테이너.
   o.cf: 앞쪽(-Z) 붐 길이, o.cb: 뒤쪽(+Z) 붐 길이(다리 선 밖으로 나간 길이, 기본 2). 붐 아래가 트럭 차로 — 트롤리가 붐 끝까지 나가 트럭에 싣고 내림.
   userData.crane: { tr, sp, box, set(z, drop), reel, reach:[앞 끝 z, 뒤 끝 z] } — drop: 트롤리 아래로 내려간 거리(컨테이너 윗면 = 4.3 - drop) */
export function yardIlluRaw(o = {}) {
  const g = new THREE.Group(), bl = o.color || BL, HT = 3.9, cf = o.cf ?? 2, cb = o.cb ?? 2, z0 = -3.1 - cf, z1 = 3.1 + cb;
  for (const x of [-1.3, 1.3]) for (const z of [-3.1, 3.1]) { B(.3, HT + .3, .3, bl, x, 0, z, g); }
  for (const z of [-3.1, 3.1]) { B(2.9, .3, .4, bl, 0, .15, z, g); for (const x of [-1.3, 1.3]) bogie(g, x, z, .7); B(2.9, .4, .4, bl, 0, HT, z, g);
    for (const x of [-1.3, 1.3]) strut(g, V3(x, .5, z), V3(0, HT, z), .14, bl); }                              // 아래 · 위 보와 가새
  for (const x of [-1.3, 1.3]) B(.3, .4, z1 - z0, bl, x, HT, (z0 + z1) / 2, g);                                // 거더 둘(양쪽 붐까지 한 줄)
  for (const [zl, ze] of [[-3.1, z0], [3.1, z1]]) { if (Math.abs(ze - zl) < .3) continue; const sg = Math.sign(ze - zl);
    for (const x of [-1.3, 1.3]) strut(g, V3(x, HT - 1.3, zl), V3(x, HT, ze - sg * .3), .16, bl);              // 붐 아래 받침대(다리에서 붐 끝 쪽으로)
    B(2.9, .3, .3, bl, 0, HT + .05, ze - sg * .15, g); B(2.94, .1, .1, YL, 0, HT + .38, ze - sg * .15, g); }     // 끝보와 노란 끝 표시
  B(1.1, .7, .9, WH, -1.75, .45, -3.1, g); B(1.12, .2, .92, NV, -1.75, .85, -3.1, g);                       // 전기실(다리 옆)
  const reel = G(g, 1.75, .9, 3.1); put(new THREE.CylinderGeometry(.5, .5, .14, 16), DK, 0, 0, 0, reel).rotation.z = PI / 2;   // 케이블 릴
  const tr = G(g); B(1.9, .45, 1.2, YL, 0, HT + .4, 0, tr); B(1.92, .08, 1.22, DK, 0, HT + .85, 0, tr); S(.06, glow('#ffb03b'), .7, HT + .97, 0, tr, 6, 4);
  const sp = G(g); B(2.1, .12, .5, YL, 0, 0, 0, sp); for (const sx of [-1, 1]) B(.12, .14, 1.14, YL, sx * .98, -.02, 0, sp);
  const box = put(boxGeo(), o.box || '#2f9e9a', 0, 0, 0, g); const rp = ropes(g, [[-.6, -.3], [.6, -.3], [-.6, .3], [.6, .3]]);
  const RT = HT + .4;
  const set = (z, drop) => { tr.position.z = z; const yt = RT - drop; box.position.set(0, yt - .43, z); sp.position.set(0, yt, z); rp.position.set(0, RT, z); rp.scale.y = Math.max(.05, drop - .12); };
  g.userData.crane = { tr, sp, box, set, reel, reach: [z0 + .5, z1 - .5] }; set(0, .4);
  if (o.auto !== false) {   // 혼자 도는 주기: 한쪽에서 내려 집기 → 들어 옮기기 → 다른 쪽에 내려놓기
    const za = cf > .8 ? z0 + .8 : -2, zb = 1.5;   // 붐이 있으면 붐 아래 차로에서 집어 블록에 내려놓음
    addTick(g, t => { const k = (t % 11) / 11; let z, d = .4, carry = true;
      if (k < .2) { z = za; d = .4 + 2.9 * Math.sin(k / .2 * PI); carry = k > .1; }
      else if (k < .45) z = za + (zb - za) * ez((k - .2) / .25);
      else if (k < .65) { z = zb; d = .4 + 2.5 * Math.sin((k - .45) / .2 * PI); carry = k < .55; }
      else { z = zb + (za - zb) * ez((k - .65) / .35); carry = false; }
      set(z, d); box.visible = carry; reel.rotation.x = t * .4; });
  }
  return g;
}

/* ───────── 견본실 연결: 안벽 크레인 · 장치장 크레인에 「일러스트형」 보기를 붙임(실제 크기로 키워 보임) ───────── */
const ILLU12 = { 'equip.sts': [stsIlluRaw, 7, PI], 'equip.yard': [yardIlluRaw, 5, 0] };
export function applyIllu12(PARTS) {
  for (const p of PARTS) { const e = ILLU12[p.id]; if (!e || p._illu12) continue; const m0 = p.make; p._illu12 = true;
    p.make = o => { if (!(o && o.look === '일러스트')) return m0(o); const root = new THREE.Group(), w = G(root, 0, 0, 0, e[2], e[1]); w.add(e[0](o)); root.userData.illu = w.children[0]; return root; };
    p.variants = [...(p.variants && p.variants.length ? p.variants : [{ label: '기본', o: {} }]), { label: '일러스트형', o: { look: '일러스트' } }]; }
}
