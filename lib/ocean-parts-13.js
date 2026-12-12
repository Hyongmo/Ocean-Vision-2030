/* 해양 3D 부품 모음 13차 — 해양과학기지(이어도 · 가거초 · 소청초 · 왕돌초)
   근거
   - 이어도: 수심 41m에 재킷을 세우고 말뚝을 박아 고정(자켓항타공법), 철 구조물 3,400톤, 해수면 위 높이 36m, 건축 연면적 1,345㎡, 무인 자동 운영, 헬기 착륙
             (해양수산부 2003 준공 자료 · 국토교통부 정책자료)
   - 가거초: 수심 15m, 말뚝천공공법, 건축 연면적 286㎡(국토교통부 정책자료)
   - 왕돌초(2026 준공): 수심 23m 암반에 말뚝 4개, 연면적 570㎡, 철골 928톤, 해저~꼭대기 53m(수면 위 약 30m), 중간갑판 웨트랩 · CTD(수심 약 20m까지),
             주갑판 관측제어실, 태양광 · 담수화로 자립(2026 언론 보도)
   - 소청초(2014 준공): 최대 40명 30일 체류(2026 언론 보도). 수심 · 크기는 확인하지 못해 가정값
   - 갑판 크기 · 층수 · 색 · 장비 배치는 연면적과 사진 설명을 바탕으로 한 가정값 */
import * as THREE from 'three';
import { H } from './ocean-parts.js';
import { strut, glow } from './ocean-parts-8.js';
const { put, B, C, S, G, addTick, tex, mat } = H;
const PI = Math.PI, V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const fx = m => { m.userData.fx = true; return m; };

/* 기지 종류별 값: 수심 · 다리 아래/위 벌림 · 갑판 크기 · 층 · 아래 갑판 높이 · 헬기갑판 · 수면 위 꼭대기 */
const KINDS = {
  이어도: { depth: 41, sb: 15, st: 9, dw: 22, dd: 20, floors: 2, cellar: 15, heli: true, top: 36, name: '이어도 종합해양과학기지' },
  가거초: { depth: 15, sb: 8, st: 6, dw: 13, dd: 12, floors: 1, cellar: 12, heli: false, top: 26, name: '가거초 해양과학기지' },
  소청초: { depth: 50, sb: 17, st: 10, dw: 26, dd: 22, floors: 2, cellar: 16, heli: true, top: 38, name: '소청초 해양과학기지' },
  왕돌초: { depth: 23, sb: 10, st: 7, dw: 17, dd: 15, floors: 2, cellar: 13, heli: false, top: 30, name: '왕돌초 해양과학기지' },
};
export const STATION_KINDS = KINDS;

/* 해양과학기지: 재킷 다리 넷(X자 가새) · 보트 접안대 · 아래 갑판(웨트랩 · CTD 윈치) · 주갑판 건물(관측제어실 · 창) · 지붕 헬기갑판 또는 태양광 ·
   기상 관측 탑(풍향풍속계 · 안테나) · 파랑 레이더 · 등명기 · 수중 CTD(오르내림) · 이름판. 수면 y=0, 앞이 +Z */
export function oceanStation(o = {}) {
  const k = KINDS[o.kind || '이어도'] || KINDS['이어도'], root = new THREE.Group(), g = G(root);
  const jc = o.jacket || '#f2c04b', wh = '#f4f6f8', nv = '#26375e', dk = '#9aa3b0', D = k.depth, top0 = k.cellar - 1.2;
  const P = (i, y) => { const s = k.sb + (k.st - k.sb) * (y + D) / (top0 + D), sx = (i === 0 || i === 3) ? -1 : 1, sz = i < 2 ? -1 : 1; return V3(sx * s / 2, y, sz * s / 2); };
  const y0 = o.under === false ? -1.5 : -D, jk = G(g);                                                       // 「수면 위만」이면 물속 부분을 그리지 않음
  for (let i = 0; i < 4; i++) strut(jk, P(i, y0), P(i, top0), 1.3, jc);
  const lv = [y0]; for (let y = -D; y < top0 - 1; y += Math.max(7, (top0 + D) / Math.ceil((top0 + D) / 11))) if (y > y0 + 1) lv.push(y); lv.push(top0);
  for (let l = 0; l < lv.length; l++) for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; strut(jk, P(i, lv[l]), P(j, lv[l]), .55, jc); if (l < lv.length - 1) { strut(jk, P(i, lv[l]), P(j, lv[l + 1]), .45, jc); strut(jk, P(j, lv[l]), P(i, lv[l + 1]), .45, jc); } }
  if (o.under !== false) for (let i = 0; i < 4; i++) { const p = P(i, -D); C(1.4, 1.6, 2, '#6b7380', p.x, -D - 1, p.z, jk, 10); }   // 말뚝 머리
  const bl = G(g, 0, 0, P(2, 0).z + 1.2); const bb = Math.max(y0, -3); for (const dx of [-1.3, 1.3]) B(.3, 3.5 - bb, .3, jc, dx, bb, 0, bl); for (const y of [-2, 0, 2]) if (y > bb) B(2.9, .3, .3, jc, 0, y, 0, bl);   // 보트 접안대
  /* 아래 갑판(셀라 데크): 격자 바닥 · 웨트랩 · CTD 윈치 */
  const y1 = k.cellar; B(k.dw, .5, k.dd, dk, 0, y1 - .5, 0, g); for (let i = 0; i < 4; i++) { const p = P(i, top0); C(.7, .7, 1.4, jc, p.x, top0, p.z, g, 10); }
  B(k.dw * .45, 3, k.dd * .5, wh, -k.dw * .2, y1, -k.dd * .15, g); B(k.dw * .45 - .2, .8, .05, nv, -k.dw * .2, y1 + 1.6, -k.dd * .15 + k.dd * .25 + .01, g);
  const wx = k.dw * .3, wz = k.dd * .3; B(1.6, 1.2, 1.2, '#2f6fb8', wx, y1, wz, g); const wd = put(new THREE.CylinderGeometry(.45, .45, 1.3, 12), '#3a4150', wx, y1 + 1.6, wz, g); wd.rotation.z = PI / 2;
  const ctd = G(g, wx + 1.2, 0, wz); const ctdBody = C(.3, .3, 1.2, '#f2c04b', 0, -.6, 0, ctd, 10); const ctdRope = put(new THREE.CylinderGeometry(.03, .03, 1, 4), '#3a4150', 0, 0, 0, ctd); ctd.visible = o.under !== false;
  /* 주갑판 건물(층수만큼) · 창 띠 · 출입문 */
  const fh = 3.6; let y = y1 + 3.6; B(k.dw + .6, .5, k.dd + .6, dk, 0, y - .5, 0, g);
  for (let f = 0; f < k.floors; f++) { const sh = f * 1.2; B(k.dw - 2 - sh, fh, k.dd - 2 - sh, wh, 0, y, 0, g); B(k.dw - 1.9 - sh, .9, k.dd - 1.9 - sh, nv, 0, y + 1.6, 0, g); B(k.dw - 1.8 - sh, .25, k.dd - 1.8 - sh, '#2f6fb8', 0, y + fh - .25, 0, g); y += fh; }
  B(1.4, 2.3, .1, '#4a5160', -k.dw * .2, y1 + 3.6, (k.dd - 2) / 2 + .02, g);
  for (const sz of [-1, 1]) { const rl = []; for (let x = -k.dw / 2; x <= k.dw / 2 + .01; x += 2) B(.08, 1.1, .08, '#f2c04b', x, y1 + 3.6, sz * (k.dd / 2 + .2), g); B(k.dw + .3, .08, .08, '#f2c04b', 0, y1 + 4.7, sz * (k.dd / 2 + .2), g); }
  /* 지붕: 헬기갑판(H · 테) 또는 태양광 */
  const ry = y; B(k.dw - 2 - (k.floors - 1) * 1.2 + .3, .3, k.dd - 2 - (k.floors - 1) * 1.2 + .3, '#dfe3ea', 0, ry, 0, g);
  if (k.heli) { const hr = Math.min(k.dw, k.dd) * .62; const hd = G(g, 0, ry + 1.6, 0); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) B(.5, 1.6, .5, dk, x * hr * .5, -1.6, z * hr * .5, hd);
    { const hg = new THREE.CylinderGeometry(hr, hr, .4, 8); hg.rotateY(PI / 8); put(hg, '#4f6b5a', 0, 0, 0, hd); } const ring = new THREE.Mesh(new THREE.RingGeometry(hr * .55, hr * .62, 32), glow('#f2c04b')); ring.rotation.x = -PI / 2; ring.position.y = .22; hd.add(ring);
    const ht = tex((c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#ffffff'; c.font = `900 ${h * .8}px "Noto Sans KR",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('H', w / 2, h / 2 + 6); }, 128, 128);
    const hm = new THREE.Mesh(new THREE.PlaneGeometry(hr * .8, hr * .8), new THREE.MeshBasicMaterial({ map: ht, transparent: true, depthWrite: false })); hm.rotation.x = -PI / 2; hm.position.y = .23; hd.add(hm);
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + PI / 8; S(.15, glow('#7fe08a'), Math.cos(a) * hr * .92, .25, Math.sin(a) * hr * .92, hd, 6, 4); } }
  else { const sw = k.dw - 4, sd = k.dd - 4; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const p = B(sw / 4 - .3, .1, sd / 3 - .3, '#2c4f8a', -sw / 2 + (i + .5) * sw / 4, ry + .8, -sd / 2 + (j + .5) * sd / 3, g); p.rotation.x = -.2; }
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) B(.15, .8, .15, dk, x * (sw / 2 - .5), ry + .3, z * (sd / 2 - .5), g); }
  /* 기상 관측 탑: 격자 기둥 · 풍향풍속계 · 안테나 · 등명기(깜빡임) — 수면 위 꼭대기 높이에 맞춤 */
  const mx = k.dw / 2 - 1.2, mz = -k.dd / 2 + 1.2, mb = k.heli ? ry : ry + .3, mh = Math.max(4, k.top - mb); const mg = G(g, mx, mb, mz);
  for (const [x, z] of [[-.45, -.45], [.45, -.45], [.45, .45], [-.45, .45]]) B(.12, mh, .12, '#dfe3ea', x, 0, z, mg); for (let h = 1.5; h < mh; h += 1.5) B(1.02, .08, 1.02, '#dfe3ea', 0, h, 0, mg);
  const an = G(mg, 0, mh, 0); B(2.4, .08, .08, '#dfe3ea', 0, 0, 0, an); for (const sx of [-1, 1]) { const cup = G(an, sx * 1.2, .3, 0); for (let i = 0; i < 3; i++) { const a = i / 3 * PI * 2; S(.12, '#3a4150', Math.cos(a) * .25, 0, Math.sin(a) * .25, cup, 6, 4); } C(.03, .03, .3, '#3a4150', 0, -.3, 0, cup, 4); }
  C(.05, .05, 2.2, '#dfe3ea', 0, mh, .4, mg, 4); const lamp = S(.3, glow('#ffd34a'), 0, mh + .5, -.4, mg, 8, 6);
  const wr = G(g, -k.dw / 2 + 1.5, ry + .3, k.dd / 2 - 1.5); C(.15, .15, 1.6, '#9aa3ad', 0, 0, 0, wr, 6); const wrd = G(wr, 0, 1.8, 0); B(2.2, .25, .4, '#2b3550', 0, 0, 0, wrd);   // 파랑 레이더
  S(.6, '#f4f6f8', -k.dw / 2 + 3.5, ry + .9, k.dd / 2 - 1.5, g, 10, 8);                                                                 // 위성 통신 돔
  /* 이름판 */
  const nm = tex((c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#1f3f8f'; c.font = `900 ${h * .5}px "Noto Sans KR",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(k.name, w / 2, h / 2 + 2); }, 1024, 96);
  const np = new THREE.Mesh(new THREE.PlaneGeometry(k.dw * .75, k.dw * .75 * 96 / 1024), new THREE.MeshBasicMaterial({ map: nm })); np.position.set(0, y1 + 3.6 + fh * k.floors - .9, (k.dd - 2 - (k.floors - 1) * 1.2) / 2 + .03); g.add(np);
  return addTick(root, t => { an.rotation.y = t * .3; an.children.forEach(c => { if (c.children.length) c.rotation.y = t * 6; }); wrd.rotation.y = t * 1.5; lamp.visible = (t % 3) < .5;
    const d = 2 + (Math.sin(t * .25) + 1) / 2 * 18; ctdBody.position.y = -d - .6; ctdRope.scale.y = y1 + d; ctdRope.position.y = (y1 - d) / 2; });
}

const P = (id, group, name, from, desc, make, variants, basis) => ({ id, group, name, from, desc, make, basis, variants: variants || [{ label: '기본', o: {} }] });
export const PARTS13 = [
  P('fac.oceanStation', '시설', '해양과학기지', '새로 만듦(2026-12-12)', '재킷 다리 넷과 X자 가새 · 보트 접안대 · 아래 갑판(웨트랩 · CTD 윈치, CTD가 물속을 오르내림) · 주갑판 건물 · 헬기갑판 또는 태양광 지붕 · 기상 관측 탑(풍향풍속계 · 등명기) · 파랑 레이더 · 위성 통신 돔 · 이름판',
    oceanStation,
    [{ label: '이어도', o: {} }, { label: '가거초', o: { kind: '가거초' } }, { label: '소청초', o: { kind: '소청초' } }, { label: '왕돌초', o: { kind: '왕돌초' } }, { label: '이어도 · 수면 위만', o: { under: false } }],
    '이어도: 수심 41m · 철 구조물 3,400톤 · 해수면 위 36m · 연면적 1,345㎡ · 헬기 착륙(해양수산부 · 국토교통부 자료). 가거초: 수심 15m · 연면적 286㎡. 왕돌초: 수심 23m · 말뚝 4개 · 연면적 570㎡ · 928톤 · 전체 53m(수면 위 약 30m). 소청초: 수심 · 크기 가정값. 갑판 크기 · 층수 · 색 · 장비 배치는 모두 가정값')
];
