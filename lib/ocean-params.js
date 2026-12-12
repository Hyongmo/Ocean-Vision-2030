/* 해양 3D 부품 — 조절 항목(파라미터)
   부품마다 바꿀 수 있는 값을 적어 둔 목록과, 그 값으로 부품을 만드는 함수
   항목 종류: num(숫자 · 범위와 단위) · color(색) · text(글자) · pick(고르기) · bool(켜기·끄기)
   값 흐름: 항목 기본값 ← 보기 버튼 값 ← 사용자가 바꾼 값 (뒤가 앞을 덮음)
   공통 항목(_rot 방향 · _anim 움직임 · _speed 빠르기)은 모든 부품에 붙음
   크기: 실제 물체는 현실에 있는 범위 안에서만 바꿈(실제 크기 원칙). 범위는 basis에 적은 기준값 둘레의 가정값 */
import * as THREE from 'three';
import { COLORS, tick } from './ocean-parts.js';
import { CONTAINER_KINDS } from './ocean-parts-2.js';
const PI = Math.PI;

/* ───────── 공통 항목 ───────── */
export const COMMON = [
  { k: '_rot', n: '방향', t: 'num', min: 0, max: 345, step: 15, u: '도', d: 0 },
  { k: '_anim', n: '움직임', t: 'bool', d: true },
  { k: '_speed', n: '움직임 빠르기', t: 'num', min: .25, max: 3, step: .25, u: '배', d: 1 }
];

/* ───────── 고르기 목록 ───────── */
const HAIR = [['', '없음'], [COLORS.hairDark, '검은색'], [COLORS.hairBrown, '갈색'], ['#e9eef4', '흰머리'], ['#d9a441', '노란색']];
const HELMET = [['', '없음'], ['#ffffff', '흰색'], [COLORS.yellow, '노란색'], [COLORS.orange, '주황색'], [COLORS.blue, '파란색']];
const SWIM = [[1, '하의만'], [2, '전신']];

/* ───────── 사람 ───────── */
const clothes = d => ({ k: 'color', n: '옷 색', t: 'color', d });
const pants = { k: 'pants', n: '바지 색', t: 'color', d: COLORS.pants };
const hair = (d = '') => ({ k: 'hair', n: '머리카락', t: 'pick', o: HAIR, d });
const helmet = (d = '') => ({ k: 'helmet', n: '안전모', t: 'pick', o: HELMET, d });
const tablet = (d = false) => ({ k: 'tablet', n: '태블릿 들기', t: 'bool', d });
const height = { k: 'height', n: '키', t: 'num', min: 1.5, max: 1.95, step: .01, u: 'm', d: 1.7 };
const seat = { k: 'seat', n: '앉는 높이', t: 'num', min: .3, max: .65, step: .01, u: 'm', d: .45 };
const look = { k: 'look', n: '고개 돌리기', t: 'bool', d: false };
const CL = COLORS.clothes;
const armsP = { k: 'arms', n: '팔', t: 'bool', d: true };
const personSet = (c, more = []) => [clothes(c), pants, hair(), helmet(), tablet(), height, armsP, ...more];

/* ───────── 선박 ───────── */
/* 크기: 길이(L) · 폭(W). 높이는 폭과 같은 비율로 따라감(선박 비율 규칙과 같음) */
const sizeL = (d, min, max, step = 1) => ({ k: 'L', n: '길이', t: 'num', min, max, step, u: 'm', d });
const sizeW = (d, min, max, step = .5) => ({ k: 'W', n: '폭', t: 'num', min, max, step, u: 'm', d });
const recol = (k, n, from) => ({ k, n, t: 'color', d: from, from });
const shipName = { k: 'name', n: '배 이름(선체 옆)', t: 'text', d: '', max: 16 };
/* 부품이 스스로 받지 않는 크기는 만든 뒤 늘이고 줄임 */
const postSize = (L0, W0) => (g, v) => { const sl = (v.L ?? L0) / L0, sw = (v.W ?? W0) / W0; if (sl !== 1 || sw !== 1) g.scale.set(g.scale.x * sw, g.scale.y * sw, g.scale.z * sl); };
/* 그리는 방식: 실사형(실제 비율 · 세부 장비) / 일러스트형(「2030 해양수산 미래상」 화풍 · 짧고 통통한 선체 · 핵심 장비 과장) */
const lookP = { k: 'look', n: '그리는 방식', t: 'pick', o: [['실사', '실사형(실제 비율)'], ['일러스트', '일러스트형(미래상 화풍)']], d: '실사' };
const ship = (L, W, rL, rW, cols = [], o = {}) => ({ params: [sizeL(L, ...rL), sizeW(W, ...rW), ...cols, shipName], post: o.own ? null : postSize(L, W) });

/* ───────── 부품별 목록 ───────── */
export const SPECS = {
  /* 사람 */
  'person.stand': { params: personSet(CL[0], [look]) },
  'person.walk': { params: personSet(CL[0]) },
  'person.run': { params: personSet(CL[4]) },
  'person.sit': { params: [clothes(CL[0]), pants, hair(), helmet(), tablet(), height, seat] },
  'person.bow': { params: personSet(CL[2]) },
  'person.worker': { params: [clothes(COLORS.orange), pants, hair(), helmet('#ffffff'), tablet(), height] },
  'person.inspector': { params: [clothes(COLORS.navy), pants, hair(), helmet(COLORS.yellow), tablet(true), height] },
  'person.researcher': { params: personSet('#ffffff') },
  'person.swim': { params: [clothes(COLORS.red), { k: 'swim', n: '수영복', t: 'pick', o: SWIM, d: 1 }, hair(), height] },
  'person.surfer': { params: [{ k: 'color', n: '수영복 색', t: 'color', d: COLORS.blue }, { k: 'board', n: '보드 색', t: 'color', d: COLORS.yellow }] },
  'person.diver': { params: [{ k: 'color', n: '잠수복 색', t: 'color', d: '#2b3550' }] },
  'person.survivor': { params: [{ k: 'color', n: '구명조끼 색', t: 'color', d: '#ff7a1a' }] },
  'person.tube': { params: [{ k: 'color', n: '튜브 색', t: 'color', d: '#ff7fa8' }, { k: 'suit', n: '수영복 색', t: 'color', d: '#2f6fb8' }] },
  'person.splash': { params: [] },
  'person.lying': { params: [{ k: 'towel', n: '돗자리 색', t: 'color', d: '#f2c04b' }, { k: 'color', n: '수영복 색', t: 'color', d: '#e2484d' }, hair()] },
  'person.elder': { params: [clothes('#9aa3b0'), { ...pants, d: '#5a6170' }, hair('#e9eef4'), height] },
  'person.teacher': { params: [clothes('#2c3e8f'), pants, hair(COLORS.hairDark), height] },
  'person.student': { params: [clothes('#7fae3b'), hair(COLORS.hairBrown)] },
  'person.angler': { params: [clothes('#ef7a32'), pants, hair(), helmet(), height] },

  /* 선박 */
  'ship.container': { params: [
    { k: 'kind', n: '종류', t: 'pick', o: Object.keys(CONTAINER_KINDS).map(k => [k, k]), d: '초대형' },
    { ...sizeL(399.9, 150, 400), d: v => CONTAINER_KINDS[v.kind || '초대형'].L },
    { ...sizeW(61, 20, 62), d: v => CONTAINER_KINDS[v.kind || '초대형'].W },
    { k: 'hull', n: '선체 색', t: 'color', d: v => CONTAINER_KINDS[v.kind || '초대형'].c, from: v => CONTAINER_KINDS[v.kind || '초대형'].c },
    shipName], own: ['L', 'W', 'kind'] },
  'ship.cruise': ship(315.83, 43, [200, 362], [28, 50], [recol('band', '띠 색', '#2f6fb8'), recol('funnel', '굴뚝 색', '#d23b3b')]),
  'ship.icebreaker': ship(130, 24, [90, 150], [18, 28], [recol('hull', '선체 색', '#c8302f')]),
  'ship.bunker': ship(90, 15, [60, 120], [11, 20], [recol('hull', '선체 색', '#2f7d6a')]),
  'ship.eferry': { params: [sizeL(40, 20, 60), sizeW(11, 6, 15), recol('hull', '선체 색', '#2f6fb8'), recol('band', '띠 색', '#5fc25a'), shipName], own: ['L', 'W', 'big'] },
  'ship.patrol': ship(122.3, 15, [60, 150], [9, 18], [recol('band', '파란 띠 색', '#1f4fb0'), recol('band2', '빨간 띠 색', '#e2484d')]),
  'ship.patrolBoat': ship(42.3, 6.8, [30, 50], [5, 8], [recol('band', '파란 띠 색', '#1f4fb0'), recol('band2', '빨간 띠 색', '#e2484d')]),
  'ship.rescue': ship(15, 4.24, [10, 20], [3, 5], [recol('hull', '선체 색', '#ff7a1a')]),
  'ship.guidance': ship(68, 12.4, [40, 90], [8, 14], [recol('band', '띠 색', '#1f4fb0')]),
  'ship.seiner': ship(47, 9.34, [35, 70], [8, 12], [recol('hull', '선체 색', '#2f6fb8')]),
  'ship.fisher': ship(14.4, 4.2, [10, 25], [3, 6], [recol('hull', '선체 색', '#2f6fb8')]),
  'ship.small': { params: [sizeL(10, 6, 15), sizeW(3, 2, 4), { k: 'hull', n: '선체 색', t: 'color', d: '#2f6fb8' }, shipName], post: postSize(10, 3) },
  'ship.cargo': ship(80, 13, [50, 120], [9, 18], [recol('hull', '선체 색', '#2c3e8f'), recol('cargo', '창구 덮개 색', '#d9434b')]),
  'ship.wtiv': ship(148, 56, [120, 170], [40, 60], [recol('hull', '선체 색', '#f2c04b'), recol('crane', '크레인 색', '#e2484d')]),
  'ship.barge': ship(80, 24, [50, 120], [15, 35], [recol('hull', '선체 색', '#3b4f9a')]),
  'ship.feed': ship(30, 10, [20, 45], [7, 14], [recol('hull', '선체 색', '#2f6fb8'), recol('tank', '지붕 색', '#ef7a32'), { k: 'pipes', n: '사료관', t: 'bool', d: true }]),
  'ship.yacht': ship(12, 4, [8, 20], [3, 6], [{ k: 'band', n: '띠 색', t: 'color', d: '#2f6fb8' }, { k: 'sail', n: '돛', t: 'bool', d: true }]),
  'ship.banana': { params: [] },
  'ship.kayak': { params: [{ k: 'color', n: '카약 색', t: 'color', d: '#ef7a32' }] },
  'ship.research': ship(50, 10, [30, 80], [8, 15], [recol('band', '띠 색', '#a77bc9')]),
  'ship.usv': ship(8, 2.6, [4, 15], [1.5, 4], [recol('hull', '선체 색', '#f2c04b')]),
  'ship.tourYacht': { params: [recol('band', '띠 색', '#ef7a32')] },
  'ship.eYacht': ship(12, 4, [8, 20], [3, 6], [recol('band', '띠 색', '#2f9e4a')]),

  /* 썬컴 정밀 부품 */
  'ship.longliner': { params: [
    { k: 'mode', n: '조업 단계', t: 'pick', o: [['양승', '양승(끌어올림)'], ['투승', '투승(내보냄)'], ['정박', '멈춤']], d: '양승' },
    sizeL(54, 40, 65, .5), sizeW(8.7, 7, 10.5, .1),
    { k: 'hull', n: '선체 색(위)', t: 'color', d: '#f4f5f2' }, { k: 'bottom', n: '선체 색(아래)', t: 'color', d: '#b3262c' }, { k: 'bulwark', n: '현장벽 안쪽 색', t: 'color', d: '#3f8a55' },
    { k: 'cams', n: '카메라 보는 범위', t: 'bool', d: true }, { k: 'crew', n: '선원', t: 'bool', d: true }, shipName] },
  'equip.lineHauler': { params: [{ k: 'color', n: '드럼 색', t: 'color', d: '#2f6fb8' }, { k: 'speed', n: '드럼 빠르기', t: 'num', min: 0, max: 12, step: 1, u: '', d: 6 }] },
  'equip.lineShooter': { params: [{ k: 'run', n: '투승기 돌리기', t: 'bool', d: true }] },
  'equip.emCamera': { params: [{ k: 'kind', n: '종류', t: 'pick', o: [['고정형', '고정형'], ['줌', '줌(렌즈 와이퍼)'], ['광각', '광각(돔)']], d: '고정형' },
    { k: 'tilt', n: '아래로 기울기', t: 'num', min: 0, max: 90, step: 5, u: '도', d: 25 }, { k: 'cone', n: '보는 범위', t: 'bool', d: true },
    { k: 'len', n: '보는 거리', t: 'num', min: 1, max: 12, step: .5, u: 'm', d: 3 }, { k: 'color', n: '범위 색', t: 'color', d: '#5fe0f5' }] },
  'info.emScreen': { params: [{ k: 'mode', n: '조업 단계', t: 'pick', o: [['양승', '양승'], ['투승', '투승']], d: '양승' }, { k: 'vessel', n: '선박 이름', t: 'text', d: '제55 원양호', max: 12 },
    { k: 'w', n: '화면 폭', t: 'num', min: 1, max: 8, step: .1, u: 'm', d: 3.6 }, { k: 'y', n: '화면 아래 높이', t: 'num', min: 0, max: 4, step: .1, u: 'm', d: 1.1 }, { k: 'stand', n: '받침대', t: 'bool', d: true }] },
  'info.camFeed': { params: [{ k: 'scene', n: '장면', t: 'pick', o: [['양승 갑판', '양승 갑판'], ['저장', '저장 구역'], ['바다', '바다(어구 · 투승)']], d: '양승 갑판' },
    { k: 'title', n: '화면 제목', t: 'text', d: 'CAM 2 · 양승 갑판', max: 20 }, { k: 'detect', n: '탐지 상자', t: 'bool', d: true }, { k: 'label', n: '탐지 이름', t: 'text', d: '황다랑어 0.93 · 129cm', max: 22 },
    { k: 'w', n: '화면 폭', t: 'num', min: 1, max: 8, step: .1, u: 'm', d: 3.2 }, { k: 'y', n: '화면 아래 높이', t: 'num', min: 0, max: 4, step: .1, u: 'm', d: 1.2 }, { k: 'stand', n: '받침대', t: 'bool', d: true }] },
  'info.fmcPanel': { params: [{ k: 'kind', n: '화면 종류', t: 'pick', o: [['지도', '선박 위치 지도'], ['표', '선박 표'], ['경보', '경보 목록'], ['카메라', '선상 영상']], d: '지도' },
    { k: 'title', n: '화면 제목', t: 'text', d: '', max: 20 }, { k: 'w', n: '화면 폭', t: 'num', min: 1, max: 8, step: .1, u: 'm', d: 3.2 }, { k: 'y', n: '화면 아래 높이', t: 'num', min: 0, max: 4, step: .1, u: 'm', d: 1.2 }, { k: 'stand', n: '받침대', t: 'bool', d: true }] },
  'info.fmcWall': { params: [{ k: 'desk', n: '관제 책상 · 근무자', t: 'bool', d: true }] },

  /* 기업 장면 정밀 부품(2) */
  'ship.bulk': { params: [sizeL(199.98, 150, 230, .5), sizeW(32.24, 26, 38, .1), { k: 'draft', n: '흘수(잠긴 깊이)', t: 'num', min: 6, max: 13.5, step: .5, u: 'm', d: 11 },
    { k: 'hull', n: '선체 색(위)', t: 'color', d: '#1f2a44' }, { k: 'bottom', n: '선체 색(아래)', t: 'color', d: '#a3282d' }, { k: 'hatch', n: '창구 덮개 색', t: 'color', d: '#4f6b4a' }, { k: 'crane', n: '크레인 팔 색', t: 'color', d: '#f2c04b' },
    { k: 'funnel', n: '굴뚝 색', t: 'color', d: '#f4f5f2' }, { k: 'band', n: '굴뚝 띠 색', t: 'color', d: '#2f6fb8' },
    { k: 'highlight', n: '굴뚝 강조', t: 'bool', d: true }, { k: 'label', n: '강조 이름표', t: 'text', d: '굴뚝(연돌)', max: 14 }, { k: 'smoke', n: '연기', t: 'bool', d: true }, { k: 'name', n: '배 이름(선수 옆)', t: 'text', d: '', max: 16 }] },
  'ship.seaChest': { params: [{ k: 'fouling', n: '부착생물', t: 'bool', d: false }, { k: 'flow', n: '바닷물 흐름', t: 'bool', d: true }, { k: 'labels', n: '이름표', t: 'bool', d: true },
    { k: 'wl', n: '수선 높이', t: 'num', min: 3, max: 9.5, step: .5, u: 'm', d: 7 }, { k: 'hull', n: '선체 색(아래)', t: 'color', d: '#a3282d' }, { k: 'top', n: '선체 색(위)', t: 'color', d: '#1f2a44' }] },
  'ship.survey': { params: [sizeL(63.8, 40, 100, .2), sizeW(12, 9, 20, .1), { k: 'hull', n: '선체 색(위)', t: 'color', d: '#f4f5f2' }, { k: 'band', n: '띠 색', t: 'color', d: '#2c4f8a' }, { k: 'bottom', n: '선체 색(아래)', t: 'color', d: '#a3282d' },
    { k: 'winch', n: '윈치 색', t: 'color', d: '#2f6fb8' }, { k: 'sonar', n: '해저 스캔', t: 'bool', d: true }, { k: 'name', n: '배 이름(선수 옆)', t: 'text', d: '', max: 12 }] },
  'ship.usvSurvey': { params: [sizeL(8, 3.5, 12, .1), sizeW(2.2, 1.2, 3.5, .1), { k: 'hull', n: '선체 색', t: 'color', d: '#ff7a1a' }, { k: 'mast', n: '마스트 폄', t: 'bool', d: true }, { k: 'sonar', n: '해저 스캔', t: 'bool', d: true }] },
  'equip.rovFalcon': { params: [{ k: 'foam', n: '부력재 색', t: 'color', d: '#f2c04b' }, { k: 'frame', n: '틀 색', t: 'color', d: '#2b2f36' }, { k: 'lights', n: '조명', t: 'bool', d: true }, { k: 'tether', n: '케이블', t: 'bool', d: true }] },
  'equip.shipBlock': { params: [{ k: 'kind', n: '종류', t: 'pick', o: [['이중저', '이중저 블록'], ['곡블록', '곡블록']], d: '이중저' }, { k: 'l', n: '길이', t: 'num', min: 6, max: 30, step: .5, u: 'm', d: 20 },
    { k: 'w', n: '폭', t: 'num', min: 4, max: 30, step: .5, u: 'm', d: 16 }, { k: 'h', n: '높이(이중저)', t: 'num', min: 1.5, max: 4, step: .1, u: 'm', d: 2.5 }, { k: 'color', n: '도장 색', t: 'color', d: '#9c4a35' }, { k: 'label', n: '블록 번호', t: 'text', d: 'B21P', max: 8 }, { k: 'top', n: '내저판 절반 덮기', t: 'bool', d: true }] },
  'equip.goliath': { params: [{ k: 'span', n: '다리 사이 폭', t: 'num', min: 100, max: 230, step: 5, u: 'm', d: 180 }, { k: 'h', n: '높이', t: 'num', min: 60, max: 110, step: 1, u: 'm', d: 90 },
    { k: 'girder', n: '거더 색', t: 'color', d: '#f4f5f2' }, { k: 'leg', n: '다리 색', t: 'color', d: '#f2c04b' }, { k: 'stripe', n: '띠 색', t: 'color', d: '#2f6fb8' }, { k: 'load', n: '블록 인양', t: 'bool', d: true }, { k: 'label', n: '블록 번호', t: 'text', d: 'B21P', max: 8 }, { k: 'labels', n: '높이 표시', t: 'bool', d: true }] },
  'ship.training': { params: [sizeL(117.2, 100, 135, .1), sizeW(17.8, 15, 20, .1), { k: 'hull', n: '선체 색', t: 'color', d: '#1f3a6e' }, { k: 'funnel', n: '굴뚝 띠 색', t: 'color', d: '#2f6fb8' }, { k: 'name', n: '배 이름(선수 옆)', t: 'text', d: '', max: 12 }] },
  'vehicle.car': { params: [{ k: 'kind', n: '종류', t: 'pick', o: [['세단', '세단'], ['SUV', 'SUV']], d: '세단' }, { k: 'color', n: '몸체 색', t: 'color', d: '#ffffff' }] },
  'equip.weldRobot': { params: [{ k: 'color', n: '로봇 색', t: 'color', d: '#ef7a32' }, { k: 'weld', n: '용접 중', t: 'bool', d: true }, { k: 'plate', n: '용접할 판', t: 'bool', d: true }] }
};

/* 해양과학기지 */
SPECS['equip.container'] = { params: [{ k: 'size', n: '크기', t: 'pick', o: [['20ft', '20피트(1TEU)'], ['40ft', '40피트(2TEU)']], d: '20ft' }, { k: 'color', n: '색', t: 'color', d: '#ef7a32' }] };
SPECS['vehicle.truck'] = { params: [{ k: 'load', n: '싣는 것', t: 'pick', o: [['40', '40피트 1개(2TEU)'], ['20x2', '20피트 2개(1TEU × 2)'], ['빈', '빈 섀시']], d: '40' }, { k: 'color', n: '트랙터 색', t: 'color', d: '#e2484d' }, { k: 'boxColor', n: '컨테이너 색(앞)', t: 'color', d: '#3b4f9a' }, { k: 'boxColor2', n: '컨테이너 색(뒤, 20피트 2개일 때)', t: 'color', d: '#2f9e9a' }] };
SPECS['fac.oceanStation'] = { params: [{ k: 'kind', n: '기지', t: 'pick', o: [['이어도', '이어도'], ['가거초', '가거초'], ['소청초', '소청초'], ['왕돌초', '왕돌초']], d: '이어도' }, { k: 'under', n: '물속 구조 보이기', t: 'bool', d: true }, recol('jacket', '다리 색', '#f2c04b')] };

/* 일러스트형이 있는 선박(ocean-parts-10.js의 ILLU와 같은 목록)과 항만 크레인(ocean-parts-12.js)에 「그리는 방식」 값을 맨 앞에 붙임 */
for (const id of ['ship.eferry', 'ship.patrol', 'ship.patrolBoat', 'ship.rescue', 'ship.guidance', 'ship.seiner', 'ship.fisher', 'ship.small', 'ship.cargo', 'ship.wtiv', 'ship.barge', 'ship.feed',
  'ship.banana', 'ship.kayak', 'ship.research', 'ship.usv', 'ship.eYacht', 'ship.longliner', 'ship.bulk', 'ship.survey', 'ship.usvSurvey', 'ship.training',
  'equip.sts', 'equip.yard']) {   // 항만 크레인 일러스트형(ocean-parts-12.js)
  const sp = SPECS[id] || (SPECS[id] = { params: [] }); if (!sp.params.some(q => q.k === 'look')) sp.params.unshift(lookP); }

/* ───────── 값 다루기 ───────── */
const dv = (s, v) => typeof s.d === 'function' ? s.d(v) : s.d;
export function paramsOf(p) { return [...((SPECS[p.id] || {}).params || []), ...COMMON]; }
/* 화면에 보여 줄 값: 기본값 ← 보기 버튼 ← 바꾼 값 */
export function valuesOf(p, variantO = {}, edits = {}) {
  const v = { ...variantO, ...edits }, out = {};
  for (const s of paramsOf(p)) out[s.k] = s.k in v ? v[s.k] : dv(s, v);
  return out;
}
/* 기본값과 달라진 값만(배치 단계에 그대로 옮겨 쓸 한 줄) */
export function changedOf(p, variantO = {}, edits = {}) {
  const all = valuesOf(p, variantO, edits), base = valuesOf(p, {}, {}), out = {};
  for (const k in all) if (JSON.stringify(all[k]) !== JSON.stringify(base[k])) out[k] = all[k];
  return out;
}

/* 같은 색을 쓴 부분만 새 색으로(재질은 이 부품 몫으로 복사) */
const hex = c => new THREE.Color(c).getHexString();
function recolor(root, from, to) {
  if (!from || !to || hex(from) === hex(to)) return; const f = hex(from), done = new Map();
  root.traverse(m => { if (!m.isMesh || Array.isArray(m.material) || m.material.map || !m.material.color) return; if (m.material.color.getHexString() !== f) return;
    let nm = done.get(m.material); if (!nm) { nm = m.material.clone(); nm.color.set(to); done.set(m.material, nm); } m.material = nm; });
}
/* 배 이름: 선체 옆 갑판 아래에 붙이는 이름판(양쪽) — 갑판 높이는 위에서 쏜 광선으로 찾음 */
function nameOnHull(root, txt) {
  root.updateMatrixWorld(true); const box = new THREE.Box3().setFromObject(root), L = box.max.z - box.min.z, z = box.max.z - L * .3;
  const ray = new THREE.Raycaster(), meshes = []; root.traverse(m => { if (m.isMesh && !m.material.transparent) meshes.push(m); });
  const W = box.max.x - box.min.x; let deck = null, side = null;
  for (const f of [.47, .44, .4, .35]) { ray.set(new THREE.Vector3(box.min.x + W / 2 + W * f, box.max.y + 1, z), new THREE.Vector3(0, -1, 0)); const h = ray.intersectObjects(meshes, false)[0]; if (h && h.point.y > .05) { deck = h.point.y; side = W * f; break; } }
  if (deck == null) return; const hh = Math.min(deck * .45, L * .04), cv = document.createElement('canvas'); cv.width = 1024; cv.height = 160;
  const x = cv.getContext('2d'); x.font = 'bold 110px "Noto Sans KR",sans-serif'; const tw = Math.min(1000, x.measureText(txt).width + 40); cv.width = tw;
  x.font = 'bold 110px "Noto Sans KR",sans-serif'; x.fillStyle = '#ffffff'; x.strokeStyle = 'rgba(20,30,60,.85)'; x.lineWidth = 10; x.textAlign = 'center'; x.textBaseline = 'middle'; x.strokeText(txt, tw / 2, 84); x.fillText(txt, tw / 2, 84);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const w = hh * tw / 160;
  for (const s of [1, -1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, hh), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
    m.position.set(box.min.x + W / 2 + s * (side + W * .03), deck - hh * .7, z); m.rotation.y = s > 0 ? PI / 2 : -PI / 2; (root.children[0] || root).attach(m); }
}

/* 값으로 부품 만들기. 돌려받는 것: 바깥 묶음(방향 · 움직임 정보) 안에 부품 */
export function makePart(p, variantO = {}, edits = {}) {
  const sp = SPECS[p.id] || {}, prm = paramsOf(p), all = valuesOf(p, variantO, edits), given = { ...variantO, ...edits }, o = {};
  for (const s of prm) {
    if (s.k.startsWith('_') || s.k === 'name') continue;
    if (s.from !== undefined && !(sp.own || []).includes(s.k)) continue;   // 색 바꾸기 항목은 만든 뒤 처리
    if (s.post) continue;
    if ((s.k === 'L' || s.k === 'W') && sp.post) continue;                 // 부품이 받지 않는 크기는 만든 뒤 처리
    if (s.k in given) o[s.k] = given[s.k];
  }
  for (const k in given) if (!prm.some(s => s.k === k)) o[k] = given[k];   // 목록에 없는 보기 버튼 값(예: big)도 그대로 넘김
  const inner = p.make(o);
  for (const s of prm) if (s.from !== undefined && !(sp.own || []).includes(s.k)) recolor(inner, typeof s.from === 'function' ? s.from(all) : s.from, all[s.k]);
  if (sp.post) sp.post(inner, all);
  if (all.name) nameOnHull(inner, String(all.name).slice(0, 16));
  const outer = new THREE.Group(); outer.add(inner); outer.rotation.y = (all._rot || 0) * PI / 180;
  outer.userData.part = { id: p.id, anim: all._anim !== false, speed: all._speed || 1, t: 0 };
  return outer;
}
/* 움직임: 부품마다 자기 시간(빠르기 반영). 움직임을 끄면 멈춘 그대로 */
export function tickParts(root, dt) {
  root.traverse(g => { const u = g.userData.part; if (!u) return; if (!u.anim) return; const d = dt * u.speed; u.t += d; tick(g.children[0], u.t, d); });
}
