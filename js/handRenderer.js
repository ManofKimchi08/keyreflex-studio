/**
 * KeyReflex Studio - SVG 가상 키보드 & 2D 벡터 인간 손 렌더러
 * - 위키미디어 / 어도비 일러스트레이터 표준 정밀 인체 해부학적 타이핑 손 기반
 * - 자연스러운 손목 인입각, 입체적 지간 웹(Webbing), 자연스러운 손가락 관절 굴곡
 * - 정밀 역운동학(IK) 손가락 이동 및 타건 애니메이션 지원
 */

const CANONICAL_SEGMENTS = [{"cmd": "M", "p": [[111.59, 489.74]]}, {"cmd": "C", "p": [[123.13, 471.45], [149.05, 434.0], [151.44, 427.49]]}, {"cmd": "C", "p": [[153.8, 421.1], [159.04, 412.81], [158.5, 405.47]]}, {"cmd": "C", "p": [[156.1, 372.6], [158.42, 332.72], [159.01, 288.51]]}, {"cmd": "C", "p": [[156.07, 272.53], [151.45, 255.46], [150.73, 241.48]]}, {"cmd": "C", "p": [[149.96, 226.32], [151.25, 209.64], [155.45, 192.45]]}, {"cmd": "C", "p": [[162.36, 164.17], [188.2, 167.5], [183.69, 192.63]]}, {"cmd": "C", "p": [[182.1, 201.48], [178.75, 211.12], [180.87, 231.22]]}, {"cmd": "C", "p": [[181.97, 241.66], [188.81, 255.07], [191.48, 273.79]]}, {"cmd": "C", "p": [[200.31, 232.46], [195.59, 224.72], [201.98, 204.76]]}, {"cmd": "C", "p": [[204.28, 197.57], [218.87, 174.18], [221.74, 170.24]]}, {"cmd": "C", "p": [[232.13, 155.99], [258.66, 161.98], [255.72, 176.36]]}, {"cmd": "C", "p": [[254.71, 181.3], [240.42, 206.19], [239.62, 211.24]]}, {"cmd": "C", "p": [[237.66, 223.61], [232.47, 245.04], [230.72, 260.62]]}, {"cmd": "C", "p": [[230.09, 266.25], [231.18, 270.14], [233.11, 270.63]]}, {"cmd": "C", "p": [[235.01, 271.11], [239.34, 267.34], [241.51, 260.2]]}, {"cmd": "C", "p": [[243.6, 253.32], [255.86, 213.43], [264.27, 200.79]]}, {"cmd": "C", "p": [[267.6, 195.77], [286.7, 172.06], [291.76, 166.78]]}, {"cmd": "C", "p": [[297.51, 160.79], [302.7, 157.6], [311.18, 159.21]]}, {"cmd": "C", "p": [[319.09, 160.71], [325.49, 165.82], [324.01, 174.64]]}, {"cmd": "C", "p": [[322.11, 185.99], [307.2, 208.38], [306.43, 210.41]]}, {"cmd": "C", "p": [[301.0, 224.82], [286.32, 264.03], [281.85, 273.16]]}, {"cmd": "C", "p": [[279.24, 278.48], [280.0, 282.52], [282.38, 282.99]]}, {"cmd": "C", "p": [[284.99, 283.5], [289.04, 279.97], [293.33, 274.05]]}, {"cmd": "C", "p": [[299.99, 264.84], [318.67, 222.59], [323.95, 216.83]]}, {"cmd": "C", "p": [[331.4, 208.7], [342.34, 188.02], [351.14, 180.46]]}, {"cmd": "C", "p": [[356.66, 175.71], [362.95, 171.4], [371.89, 174.73]]}, {"cmd": "C", "p": [[380.72, 178.01], [380.92, 185.83], [379.84, 191.8]]}, {"cmd": "C", "p": [[378.7, 198.15], [367.73, 223.67], [363.37, 232.28]]}, {"cmd": "C", "p": [[356.34, 246.14], [346.03, 270.6], [340.71, 287.88]]}, {"cmd": "C", "p": [[337.64, 297.85], [330.88, 319.66], [330.88, 327.29]]}, {"cmd": "C", "p": [[330.88, 337.46], [333.69, 355.26], [344.92, 346.36]]}, {"cmd": "C", "p": [[347.1, 342.55], [369.92, 321.25], [374.41, 320.94]]}, {"cmd": "C", "p": [[389.86, 299.33], [405.41, 292.2], [417.94, 288.09]]}, {"cmd": "C", "p": [[427.64, 284.91], [438.68, 285.8], [447.43, 291.7]]}, {"cmd": "C", "p": [[442.8, 301.26], [423.87, 314.11], [418.13, 327.51]]}, {"cmd": "C", "p": [[415.13, 341.28], [385.14, 357.81], [379.65, 377.7]]}, {"cmd": "C", "p": [[376.64, 384.12], [367.8, 390.74], [362.39, 394.04]]}, {"cmd": "C", "p": [[331.3, 432.04], [311.46, 435.77], [286.18, 443.39]]}, {"cmd": "C", "p": [[275.16, 446.71], [257.13, 477.01], [237.47, 514.59]]}];
const FINGER_WEIGHTS = {"pinky": [0.0, 0.0, 0.0, 0.0, 0.4, 1.0, 1.0, 0.7, 0.25, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], "ring": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.25, 0.7, 1.0, 1.0, 0.8, 0.4, 0.25, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], "middle": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.25, 0.4, 0.7, 1.0, 1.0, 1.0, 0.7, 0.4, 0.25, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], "index": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.25, 0.4, 0.7, 1.0, 1.0, 1.0, 0.7, 0.4, 0.2, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], "thumb": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.15, 0.4, 0.75, 1.0, 1.0, 0.75, 0.3, 0.0, 0.0, 0.0]};

class KeyboardHandRenderer {
  constructor(svgElement) {
    this.svg = svgElement;
    this.NS = 'http://www.w3.org/2000/svg';

    // 기본 설정 상태
    this.lang = 'ko';
    this.showFingerZoneColors = false;
    this.handOpacity = 0.65;
    this.heatmapMode = false;
    this.theme = 'dark';

    // 키 레이아웃 상수 (viewBox: 0 0 980 445)
    this.UNIT = 58;
    this.GAP = 6;
    this.START_X = 24;
    this.START_Y = 20;
    this.ROW_H = 58;

    // 홈 키 물리 중심축 (A:165, S:229, D:293, F:357 / J:549, K:613, L:677, ;:741)
    this.CENTER_X = 453.0;
    this.MIRROR_SUM = 906.0;

    this.keyElements = {};
    this.fingerStates = {};
    this.activeTargetCodes = new Set();
    this._handsDirty = true;
    this._wasHidden = false;

    this.initLayout();
    this.initHands();
    this.startAnimationLoop();
  }

  /**
   * SVG Defs & 키보드 베젤 및 키캡 생성
   */
  initLayout() {
    this.svg.innerHTML = '';

    const defs = document.createElementNS(this.NS, 'defs');
    defs.innerHTML = `
      <!-- Minimal Monochrome: 매트 다크 보드 -->
      <linearGradient id="boardBgGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#181a20" />
        <stop offset="50%" stop-color="#15171c" />
        <stop offset="100%" stop-color="#13151a" />
      </linearGradient>

      <!-- 리세스 플레이트 -->
      <linearGradient id="plateRecessGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#111318" />
        <stop offset="100%" stop-color="#13161c" />
      </linearGradient>

      <!-- 매트 모노크롬 Alpha / Space 키캡 -->
      <linearGradient id="keyCapAlphaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#22252e" />
        <stop offset="100%" stop-color="#1e2129" />
      </linearGradient>

      <!-- Alpha 키캡 하단 스커트 -->
      <linearGradient id="keySkirtAlphaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#14161c" />
        <stop offset="100%" stop-color="#111318" />
      </linearGradient>

      <!-- 모노크롬 Modifier 키캡 -->
      <linearGradient id="keyCapModGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#1b1e26" />
        <stop offset="100%" stop-color="#181b22" />
      </linearGradient>

      <linearGradient id="keySkirtModGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#121419" />
        <stop offset="100%" stop-color="#0f1116" />
      </linearGradient>

      <!-- Enter 키도 유휴 시 모노크롬으로 통일 (스포트라이트 시에만 점등) -->
      <linearGradient id="keyCapAccentGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#1b1e26" />
        <stop offset="100%" stop-color="#181b22" />
      </linearGradient>

      <linearGradient id="keySkirtAccentGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#121419" />
        <stop offset="100%" stop-color="#0f1116" />
      </linearGradient>

      <!-- 반투명 뉴트럴 고스트 손 실루엣 -->
      <linearGradient id="refHandFill" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#e2e8f0" stop-opacity="0.22" />
        <stop offset="55%" stop-color="#cbd5e1" stop-opacity="0.18" />
        <stop offset="100%" stop-color="#94a3b8" stop-opacity="0.14" />
      </linearGradient>

      <!-- 활성(타겟) 스포트라이트 앰버 그라데이션 -->
      <linearGradient id="handActiveGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#f97316" stop-opacity="0.96" />
        <stop offset="100%" stop-color="#ea580c" stop-opacity="0.94" />
      </linearGradient>

      <!-- 발광 오라 필터 -->
      <filter id="glowFilter" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="4" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>

      <!-- 소프트 드롭 섀도우 -->
      <filter id="handShadow" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="0" dy="2" stdDeviation="4" flood-color="#09080C" flood-opacity="0.28" />
      </filter>
    `;
    this.svg.appendChild(defs);

    // 미니멀 프레임
    const frame = document.createElementNS(this.NS, 'rect');
    frame.setAttribute('x', '10');
    frame.setAttribute('y', '6');
    frame.setAttribute('width', '960');
    frame.setAttribute('height', '344');
    frame.setAttribute('rx', '14');
    frame.setAttribute('fill', 'url(#boardBgGrad)');
    frame.setAttribute('stroke', '#232730');
    frame.setAttribute('stroke-width', '1');
    this.svg.appendChild(frame);
    this.frameRect = frame;

    // 내부 리세스 플레이트
    const plate = document.createElementNS(this.NS, 'rect');
    plate.setAttribute('x', '19');
    plate.setAttribute('y', '15');
    plate.setAttribute('width', '942');
    plate.setAttribute('height', '326');
    plate.setAttribute('rx', '10');
    plate.setAttribute('fill', 'url(#plateRecessGrad)');
    plate.setAttribute('stroke', 'transparent');
    plate.setAttribute('stroke-width', '0');
    this.svg.appendChild(plate);
    this.plateRect = plate;

    // 코너 장식 나사는 미니멀 테마에서 비노출
    this.screwEls = [];
    [[16, 12], [964, 12], [16, 344], [964, 344]].forEach(([sx, sy]) => {
      const screw = document.createElementNS(this.NS, 'circle');
      screw.setAttribute('cx', String(sx));
      screw.setAttribute('cy', String(sy));
      screw.setAttribute('r', '2');
      screw.setAttribute('opacity', '0');
      this.svg.appendChild(screw);
      this.screwEls.push(screw);
    });

    // 키보드 레이어
    this.keyboardGroup = document.createElementNS(this.NS, 'g');
    this.keyboardGroup.setAttribute('id', 'keyboard-layer');
    this.svg.appendChild(this.keyboardGroup);

    // 3D 이중사출 PBT 키캡 생성
    window.KEYBOARD_ROWS.forEach((row, rIdx) => {
      let curX = this.START_X;
      const curY = this.START_Y + rIdx * (this.ROW_H + this.GAP);

      row.forEach((key) => {
        const kw = Math.round(key.w * this.UNIT + (key.w - 1) * this.GAP);
        const kh = this.ROW_H;
        key.cx = Math.round(curX + kw / 2);
        key.cy = Math.round(curY + (kh - 4) / 2);
        key.wPx = kw;
        key.hPx = kh;

        const isAccent = key.code === 'Enter';
        const isDarkMod = Boolean(key.isModifier) && !isAccent && key.code !== 'Space';
        const roleClass = isAccent ? 'key-role-accent' : (isDarkMod ? 'key-role-mod' : 'key-role-alpha');

        const g = document.createElementNS(this.NS, 'g');
        g.setAttribute('class', `key-unit key-group ${roleClass} key-${key.code}`);
        g.setAttribute('data-code', key.code);

        // 1) 3D 키캡 하단 스커트/베벨 립
        const skirt = document.createElementNS(this.NS, 'rect');
        skirt.setAttribute('class', 'key-skirt');
        skirt.setAttribute('x', curX);
        skirt.setAttribute('y', curY + 1);
        skirt.setAttribute('width', kw);
        skirt.setAttribute('height', kh - 1);
        skirt.setAttribute('rx', '8');
        skirt.setAttribute('fill', isAccent ? 'url(#keySkirtAccentGrad)' : (isDarkMod ? 'url(#keySkirtModGrad)' : 'url(#keySkirtAlphaGrad)'));
        skirt.setAttribute('stroke', isDarkMod ? '#111015' : (isAccent ? '#68210B' : '#6F685D'));
        skirt.setAttribute('stroke-width', '1');
        g.appendChild(skirt);

        // 2) 스컬프티드 상단 키 표면 (.key-cap)
        const dishW = kw - 6;
        const dishH = kh - 8;
        const dishX = curX + 3;
        const dishY = curY + 1.5;

        const rect = document.createElementNS(this.NS, 'rect');
        rect.setAttribute('class', 'key-cap');
        rect.setAttribute('x', dishX);
        rect.setAttribute('y', dishY);
        rect.setAttribute('width', dishW);
        rect.setAttribute('height', dishH);
        rect.setAttribute('rx', '6');
        rect.setAttribute('fill', isAccent ? 'url(#keyCapAccentGrad)' : (isDarkMod ? 'url(#keyCapModGrad)' : 'url(#keyCapAlphaGrad)'));
        rect.setAttribute('stroke', isAccent ? '#FDBA74' : (isDarkMod ? '#524E61' : '#FAF7F0'));
        rect.setAttribute('stroke-opacity', isDarkMod ? '0.45' : '0.8');
        rect.setAttribute('stroke-width', '1');
        g.appendChild(rect);

        // 3) 운지 구역 / 타겟 발광 오버레이 (.zone-tint)
        const zoneTint = document.createElementNS(this.NS, 'rect');
        zoneTint.setAttribute('x', dishX);
        zoneTint.setAttribute('y', dishY);
        zoneTint.setAttribute('width', dishW);
        zoneTint.setAttribute('height', dishH);
        zoneTint.setAttribute('rx', '6');
        zoneTint.setAttribute('class', 'zone-tint');
        const fInfo = window.FINGER_INFO[key.finger];
        zoneTint.setAttribute('fill', fInfo ? fInfo.color : 'transparent');
        zoneTint.setAttribute('fill-opacity', this.showFingerZoneColors && fInfo ? (isDarkMod ? '0.18' : '0.16') : '0');
        zoneTint.setAttribute('stroke', fInfo ? fInfo.color : 'transparent');
        zoneTint.setAttribute('stroke-width', '1.75');
        zoneTint.setAttribute('stroke-opacity', this.showFingerZoneColors && fInfo ? '0.68' : '0');
        g.appendChild(zoneTint);

        if (key.code === 'KeyF' || key.code === 'KeyJ') {
          const bump = document.createElementNS(this.NS, 'rect');
          bump.setAttribute('class', 'key-homing-bump');
          bump.setAttribute('x', key.cx - 7);
          bump.setAttribute('y', curY + dishH - 6);
          bump.setAttribute('width', 14);
          bump.setAttribute('height', 2);
          bump.setAttribute('rx', 1);
          bump.setAttribute('fill', '#525866');
          bump.setAttribute('opacity', '0.85');
          g.appendChild(bump);
        }

        const mainLabel = document.createElementNS(this.NS, 'text');
        mainLabel.setAttribute('class', 'key-label-main');
        mainLabel.setAttribute('x', key.cx);
        mainLabel.setAttribute('y', curY + Math.round(dishH / 2) + (key.isModifier || key.code === 'Space' ? 6 : 7));
        mainLabel.setAttribute('text-anchor', 'middle');
        mainLabel.setAttribute('fill', (isDarkMod || isAccent) ? '#9aa2b1' : '#e2e6ef');
        mainLabel.setAttribute('font-size', (key.isModifier || isAccent) ? '11px' : '14.5px');
        mainLabel.setAttribute('font-weight', '600');
        g.appendChild(mainLabel);

        const subLabel = document.createElementNS(this.NS, 'text');
        subLabel.setAttribute('class', 'key-label-sub');
        subLabel.setAttribute('x', dishX + 6);
        subLabel.setAttribute('y', dishY + 12);
        subLabel.setAttribute('fill', '#6b7280');
        subLabel.setAttribute('font-size', '9px');
        subLabel.setAttribute('font-weight', '500');
        g.appendChild(subLabel);

        const metricLabel = document.createElementNS(this.NS, 'text');
        metricLabel.setAttribute('class', 'key-metric-label');
        metricLabel.setAttribute('x', key.cx);
        metricLabel.setAttribute('y', curY + dishH - 2);
        metricLabel.setAttribute('text-anchor', 'middle');
        metricLabel.setAttribute('fill', '#2dd4bf');
        metricLabel.setAttribute('font-size', '9px');
        metricLabel.setAttribute('font-weight', '700');
        metricLabel.style.display = 'none';
        g.appendChild(metricLabel);

        this.keyboardGroup.appendChild(g);

        this.keyElements[key.code] = {
          data: key,
          group: g,
          skirt: skirt,
          cap: rect,
          zoneTint: zoneTint,
          mainLabel: mainLabel,
          subLabel: subLabel,
          metricLabel: metricLabel,
          isDarkMod,
          isAccent
        };

        curX += kw + this.GAP;
      });
    });

    this.updateKeyLabels();
    this.setShowZoneColors(this.showFingerZoneColors);
  }

  /**
   * 캐노니컬 인간 손 모델 및 손가락/손톱 초기화
   */
  initHands() {
    this.handsGroup = document.createElementNS(this.NS, 'g');
    this.handsGroup.setAttribute('id', 'hands-layer');
    this.handsGroup.setAttribute('filter', 'url(#handShadow)');
    this.handsGroup.style.opacity = this.handOpacity;
    this.svg.appendChild(this.handsGroup);

    this.fingerKinematics = {
      pinky:  { baseX: 173.0, baseY: 284.0, tipX: 169.6, tipY: 192.5, segs: [4, 5, 6, 7, 8], caps: [6], preCap: 5, maxDx: 18, maxUp: 26, maxDown: 12 },
      ring:   { baseX: 214.0, baseY: 272.0, tipX: 238.7, tipY: 173.3, segs: [9, 10, 11, 12, 13, 14], caps: [11], preCap: 10, maxDx: 20, maxUp: 28, maxDown: 13 },
      middle: { baseX: 258.0, baseY: 276.8, tipX: 301.5, tipY: 163.0, segs: [15, 16, 17, 18, 19, 20, 21, 22], caps: [18, 19], preCap: 17, maxDx: 22, maxUp: 30, maxDown: 14 },
      index:  { baseX: 310.0, baseY: 295.0, tipX: 361.5, tipY: 177.6, segs: [23, 24, 25, 26, 27, 28, 29, 30], caps: [26, 27], preCap: 25, maxDx: 22, maxUp: 30, maxDown: 14 },
      thumb:  { baseX: 355.2, baseY: 352.5, tipX: 418.0, tipY: 288.1, segs: [31, 32, 33, 34, 35, 36], caps: [34], preCap: 33, maxDx: 18, maxUp: 18, maxDown: 14 }
    };

    // 해부학적 손가락 좌표 (캐노니컬 베지어 손톱 중심 및 자연스러운 부채꼴 각도)
    const fingerDefs = {
      // 왼손
      L_PINKY:  { hand: 'left',  role: 'pinky',  homeX: 169.6, homeY: 192.5, nailRx: 6.0, nailRy: 9.5,  angle: -8 },
      L_RING:   { hand: 'left',  role: 'ring',   homeX: 238.7, homeY: 173.3, nailRx: 6.8, nailRy: 10.5, angle: -5 },
      L_MIDDLE: { hand: 'left',  role: 'middle', homeX: 301.5, homeY: 163.0, nailRx: 7.2, nailRy: 11.0, angle: -1 },
      L_INDEX:  { hand: 'left',  role: 'index',  homeX: 361.5, homeY: 177.6, nailRx: 6.8, nailRy: 10.5, angle: 6 },
      L_THUMB:  { hand: 'left',  role: 'thumb',  homeX: 418.0, homeY: 288.1, nailRx: 6.5, nailRy: 10.5, angle: 42, isThumb: true },

      // 오른손 (홈 로우 중심 453.0 기준 완벽 대칭 미러링: 906.0 - x)
      R_THUMB:  { hand: 'right', role: 'thumb',  homeX: 906.0 - 418.0, homeY: 288.1, nailRx: 6.5, nailRy: 10.5, angle: -42, isThumb: true },
      R_INDEX:  { hand: 'right', role: 'index',  homeX: 906.0 - 361.5, homeY: 177.6, nailRx: 6.8, nailRy: 10.5, angle: -6 },
      R_MIDDLE: { hand: 'right', role: 'middle', homeX: 906.0 - 301.5, homeY: 163.0, nailRx: 7.2, nailRy: 11.0, angle: 1 },
      R_RING:   { hand: 'right', role: 'ring',   homeX: 906.0 - 238.7, homeY: 173.3, nailRx: 6.8, nailRy: 10.5, angle: 5 },
      R_PINKY:  { hand: 'right', role: 'pinky',  homeX: 906.0 - 169.6, homeY: 192.5, nailRx: 6.0, nailRy: 9.5,  angle: 8 }
    };

    this.fingerStates = {};
    Object.keys(fingerDefs).forEach((fId) => {
      const def = fingerDefs[fId];
      this.fingerStates[fId] = {
        ...def,
        curX: def.homeX,
        curY: def.homeY,
        targetX: def.homeX,
        targetY: def.homeY,
        pressOffset: 0,
        isTarget: false,
        isHeld: false
      };
    });

    // 왼손 실루엣 Path
    this.leftHandPath = document.createElementNS(this.NS, 'path');
    this.leftHandPath.setAttribute('class', 'hand-silhouette left-hand');
    this.leftHandPath.setAttribute('fill', 'url(#refHandFill)');
    this.leftHandPath.setAttribute('stroke', '#94a3b8');
    this.leftHandPath.setAttribute('stroke-width', '1.2');
    this.leftHandPath.setAttribute('stroke-opacity', '0.45');
    this.leftHandPath.setAttribute('stroke-linejoin', 'round');
    this.handsGroup.appendChild(this.leftHandPath);

    // 오른손 실루엣 Path
    this.rightHandPath = document.createElementNS(this.NS, 'path');
    this.rightHandPath.setAttribute('class', 'hand-silhouette right-hand');
    this.rightHandPath.setAttribute('fill', 'url(#refHandFill)');
    this.rightHandPath.setAttribute('stroke', '#94a3b8');
    this.rightHandPath.setAttribute('stroke-width', '1.2');
    this.rightHandPath.setAttribute('stroke-opacity', '0.45');
    this.rightHandPath.setAttribute('stroke-linejoin', 'round');
    this.handsGroup.appendChild(this.rightHandPath);

    // 손톱 타원형 제거 (깔끔한 미니멀 실루엣)

    // 운지 텍스트 가이드 그룹
    this.labelsGroup = document.createElementNS(this.NS, 'g');
    this.labelsGroup.setAttribute('id', 'finger-labels');
    this.handsGroup.appendChild(this.labelsGroup);

    const fingerGuideLetters = {
      L_PINKY:  ['1', 'Q', 'A', 'Z'],
      L_RING:   ['2', 'W', 'S', 'X'],
      L_MIDDLE: ['3', 'E', 'D', 'C'],
      L_INDEX:  ['4', 'R', 'F', 'V'],
      L_THUMB:  ['SPACE'],
      R_THUMB:  ['SPACE'],
      R_INDEX:  ['7', 'U', 'J', 'M'],
      R_MIDDLE: ['8', 'I', 'K', ','],
      R_RING:   ['9', 'O', 'L', '.'],
      R_PINKY:  ['0', 'P', ';', '/']
    };

    this.fingerLabelElements = {};
    Object.keys(fingerDefs).forEach((fId) => {
      const def = fingerDefs[fId];
      const letters = fingerGuideLetters[fId] || [];
      const fInfo = window.FINGER_INFO[fId];
      const color = fInfo ? fInfo.color : '#64748b';

      const group = document.createElementNS(this.NS, 'g');
      group.setAttribute('class', `guide-group guide-${fId}`);
      group.setAttribute('opacity', this.showFingerZoneColors ? '0.85' : '0');

      if (def.isThumb) {
        const txt = document.createElementNS(this.NS, 'text');
        txt.textContent = 'SPACE';
        txt.setAttribute('text-anchor', 'middle');
        txt.setAttribute('font-family', '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif');
        txt.setAttribute('font-size', '9px');
        txt.setAttribute('font-weight', '700');
        txt.setAttribute('fill', color);
        group.appendChild(txt);
      } else {
        letters.forEach((ch) => {
          const txt = document.createElementNS(this.NS, 'text');
          txt.textContent = ch;
          txt.setAttribute('text-anchor', 'middle');
          txt.setAttribute('font-family', '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif');
          txt.setAttribute('font-size', '9px');
          txt.setAttribute('font-weight', '700');
          txt.setAttribute('fill', color);
          group.appendChild(txt);
        });
      }

      this.labelsGroup.appendChild(group);
      this.fingerLabelElements[fId] = group;
    });
  }

  /**
   * 뼈대 축 방향 투영을 통한 연속 제어점 가중치 계산 (S-루프/뒤틀림 방지)
   */
  getControlPointAxialWeight(role, sIdx, ptIdx, px, py) {
    const pv = this.fingerKinematics && this.fingerKinematics[role];
    if (!pv || !pv.segs.includes(sIdx)) return 0;
    if (pv.caps.includes(sIdx) || (sIdx === pv.preCap && ptIdx === 2)) return 1.0;

    const vx = pv.tipX - pv.baseX;
    const vy = pv.tipY - pv.baseY;
    const l2 = vx * vx + vy * vy;
    if (l2 <= 0) return 0;

    const u = ((px - pv.baseX) * vx + (py - pv.baseY) * vy) / l2;
    const t = Math.max(0, Math.min(1, u / 0.92));
    return t * t * (3 - 2 * t);
  }

  /**
   * 전체 손목/손바닥 이동(Glide) + 해부학적 한계 내 로컬 손가락 변위 분해
   */
  computeHandKinematics(isRight) {
    const prefix = isRight ? 'R_' : 'L_';
    const roles = ['pinky', 'ring', 'middle', 'index', 'thumb'];
    const nonThumbRoles = ['pinky', 'ring', 'middle', 'index'];

    const raw = {};
    roles.forEach((r) => {
      const fId = `${prefix}${r.toUpperCase()}`;
      const f = this.fingerStates[fId];
      if (f) {
        const rawDx = f.curX - f.homeX;
        const dx = isRight ? -rawDx : rawDx;
        const dy = (f.curY + f.pressOffset * 3.5) - f.homeY;
        raw[r] = { dx, dy };
      } else {
        raw[r] = { dx: 0, dy: 0 };
      }
    });

    // 가장 크게 뻗는 비-엄지 손가락을 기준으로 손바닥 이동량을 산출
    let primaryRole = 'pinky';
    let maxDist = 0;
    nonThumbRoles.forEach((r) => {
      const d = Math.hypot(raw[r].dx, raw[r].dy);
      if (d > maxDist) {
        maxDist = d;
        primaryRole = r;
      }
    });

    const pPv = this.fingerKinematics[primaryRole];
    const pRaw = raw[primaryRole];
    const locDx = maxDist > 0
      ? Math.max(-pPv.maxDx, Math.min(pPv.maxDx, pRaw.dx * 0.45))
      : 0;
    const locDy = maxDist > 0
      ? (pRaw.dy < 0
        ? Math.max(-pPv.maxUp, Math.min(0, pRaw.dy * 0.50))
        : Math.max(0, Math.min(pPv.maxDown, pRaw.dy * 0.28)))
      : 0;

    const handDx = pRaw.dx - locDx;
    const handDy = pRaw.dy - locDy;

    const local = {};
    const pIdx = nonThumbRoles.indexOf(primaryRole);
    const couplingTable = [1.0, 0.24, 0.08, 0.02];

    nonThumbRoles.forEach((r, rIdx) => {
      const dist = Math.hypot(raw[r].dx, raw[r].dy);
      if (dist > 0.5) {
        local[r] = {
          dx: raw[r].dx - handDx,
          dy: raw[r].dy - handDy
        };
      } else {
        const c = couplingTable[Math.abs(rIdx - pIdx)] || 0;
        local[r] = {
          dx: locDx * c,
          dy: locDy * c * 0.8
        };
      }
    });

    // 손바닥이 크게 이동할 때 엄지는 스페이스바 부근에서 자연스럽게 추종 완화
    local.thumb = {
      dx: raw.thumb.dx - handDx * 0.55,
      dy: raw.thumb.dy - handDy * 0.65
    };

    return { handDx, handDy, local };
  }

  /**
   * 넓은 모디파이어 키(Shift, Enter, Ctrl 등)의 인체공학적 안쪽 타점 산출
   */
  getErgonomicKeyTarget(keyData, fingerState) {
    let tx = keyData.cx;
    const ty = keyData.cy + 2;
    if (keyData.w > 1.2 && !fingerState.isThumb) {
      const dir = Math.sign(fingerState.homeX - keyData.cx);
      const maxShift = Math.max(0, (keyData.wPx - 48) * 0.42);
      const shift = Math.min(Math.abs(fingerState.homeX - keyData.cx) * 0.35, maxShift);
      tx = keyData.cx + dir * shift;
    }
    return { x: tx, y: ty };
  }

  /**
   * 동적 손 실루엣 Path 생성 (캐노니컬 인체 해부학적 베지어 변형)
   */
  computeHandD(isRight) {
    const roles = ['pinky', 'ring', 'middle', 'index', 'thumb'];
    const { handDx, handDy, local } = this.computeHandKinematics(isRight);

    const dParts = [];
    const N = CANONICAL_SEGMENTS.length;

    for (let sIdx = 0; sIdx < N; sIdx++) {
      const seg = CANONICAL_SEGMENTS[sIdx];
      const cmd = seg.cmd;
      const pts = seg.p;

      const shiftedPts = pts.map(([px, py], ptIdx) => {
        const wristT = Math.max(0, Math.min(1, (py - 405) / 80));
        const baseDx = handDx * (1 - 0.35 * wristT);
        const baseDy = handDy < 0
          ? handDy * (1 - 0.75 * wristT)
          : handDy * (1 - 0.45 * wristT);

        let totLocalDx = 0;
        let totLocalDy = 0;
        for (let rIdx = 0; rIdx < roles.length; rIdx++) {
          const r = roles[rIdx];
          const w = this.getControlPointAxialWeight(r, sIdx, ptIdx, px, py);
          if (w > 0) {
            totLocalDx += local[r].dx * w;
            totLocalDy += local[r].dy * w;
          }
        }

        // 바깥 손날(seg 3)과 소지 뿌리 사이 부드러운 이행
        if (sIdx === 3 && ptIdx >= 1) {
          const outerMetaW = 0.08 * (ptIdx === 2 ? 1 : 0.5);
          totLocalDx += local.pinky.dx * outerMetaW;
          totLocalDy += local.pinky.dy * outerMetaW;
        }

        let sx = px + baseDx + totLocalDx;
        const sy = py + baseDy + totLocalDy;
        if (isRight) {
          sx = 906.0 - sx;
        }
        return `${sx.toFixed(1)},${sy.toFixed(1)}`;
      });

      if (cmd === 'M') {
        dParts.push(`M ${shiftedPts[0]}`);
      } else if (cmd === 'C') {
        dParts.push(`C ${shiftedPts[0]} ${shiftedPts[1]} ${shiftedPts[2]}`);
      }
    }

    dParts.push('Z');
    return dParts.join(' ');
  }

  /**
   * 애니메이션 렌더 루프 (유휴/숨김 시 DOM 쓰기 스킵)
   */
  startAnimationLoop() {
    const loop = () => {
      const isHidden = (typeof document !== 'undefined') && (
        document.hidden ||
        (document.body && (
          document.body.classList.contains('codelab-kbd-hidden') ||
          document.body.classList.contains('general-kbd-hidden')
        ))
      );

      if (isHidden) {
        this._wasHidden = true;
        requestAnimationFrame(loop);
        return;
      }
      if (this._wasHidden) {
        this._wasHidden = false;
        this._handsDirty = true;
      }

      // 1. 손가락 좌표 물리 보간 (Eased IK) + 변위 감지
      let hasMotion = false;
      Object.keys(this.fingerStates).forEach((fId) => {
        const f = this.fingerStates[fId];
        const dx = f.targetX - f.curX;
        const dy = f.targetY - f.curY;
        if (Math.abs(dx) > 0.04 || Math.abs(dy) > 0.04) {
          f.curX += dx * 0.25;
          f.curY += dy * 0.25;
          hasMotion = true;
        } else if (dx !== 0 || dy !== 0) {
          f.curX = f.targetX;
          f.curY = f.targetY;
          hasMotion = true;
        }

        if (f.pressOffset > 0) {
          f.pressOffset = Math.max(0, f.pressOffset - 0.16);
          hasMotion = true;
        }
      });

      if (!hasMotion && !this._handsDirty) {
        requestAnimationFrame(loop);
        return;
      }
      this._handsDirty = false;

      // 2. 캐노니컬 양손 실루엣 갱신 (453.0 기준 완전 대칭)
      this.leftHandPath.setAttribute('d', this.computeHandD(false));
      this.rightHandPath.setAttribute('d', this.computeHandD(true));

      const leftKin = this.computeHandKinematics(false);
      const rightKin = this.computeHandKinematics(true);

      // 3. 실제 렌더링된 손가락 뼈대(Tip -> Knuckle) 축에 맞춰 가이드 라벨 정렬
      Object.keys(this.fingerStates).forEach((fId) => {
        const f = this.fingerStates[fId];
        const labelGroup = this.fingerLabelElements[fId];
        if (!labelGroup) return;

        const children = labelGroup.children;
        const isRight = f.hand === 'right';
        const kin = isRight ? rightKin : leftKin;
        const pv = this.fingerKinematics[f.role];
        const loc = kin.local[f.role];

        const tipCx = pv.tipX + kin.handDx + loc.dx;
        const tipY = pv.tipY + kin.handDy + loc.dy;
        const tipX = isRight ? 906.0 - tipCx : tipCx;

        if (f.isThumb) {
          if (children[0]) {
            const tx = isRight ? (tipX + 42) : (tipX - 42);
            const tyPos = tipY + 36;
            const rotAngle = isRight ? -40 : 40;
            children[0].setAttribute('x', tx.toFixed(1));
            children[0].setAttribute('y', tyPos.toFixed(1));
            children[0].setAttribute('transform', `rotate(${rotAngle} ${tx.toFixed(1)} ${tyPos.toFixed(1)})`);
          }
          return;
        }

        const baseCx = pv.baseX + kin.handDx;
        const baseY = pv.baseY + kin.handDy;
        const baseX = isRight ? 906.0 - baseCx : baseCx;

        const vx = baseX - tipX;
        const vy = baseY - tipY;
        const len = Math.hypot(vx, vy) || 1;
        const ux = vx / len;
        const uy = vy / len;

        const l0 = Math.hypot(pv.baseX - pv.tipX, pv.baseY - pv.tipY);
        const s = Math.max(0.76, Math.min(1.08, len / l0));

        for (let cIdx = 0; cIdx < children.length; cIdx++) {
          const textNode = children[cIdx];
          const dist = (18 + cIdx * 13) * s;
          const lx = tipX + ux * dist;
          const ly = tipY + uy * dist;
          textNode.setAttribute('x', lx.toFixed(1));
          textNode.setAttribute('y', ly.toFixed(1));
        }
      });

      requestAnimationFrame(loop);
    };

    requestAnimationFrame(loop);
  }

  /**
   * 목표 키 설정 및 담당 손가락 이동
   */
  setTargetKey(keyCode, needShift = false) {
    this.clearTargets();
    if (!keyCode || !window.KEY_MAP[keyCode]) return;

    const targetKey = window.KEY_MAP[keyCode];
    const mainFingerId = targetKey.finger;

    this.highlightKeyAndMoveFinger(keyCode, mainFingerId, true);

    if (needShift) {
      const mainHand = window.FINGER_INFO[mainFingerId].hand;
      const shiftCode = mainHand === 'left' ? 'ShiftRight' : 'ShiftLeft';
      const shiftFingerId = window.KEY_MAP[shiftCode].finger;
      this.highlightKeyAndMoveFinger(shiftCode, shiftFingerId, true);
    }
  }

  /**
   * 기본 운지 구역 오버레이 스타일 복원 (공용 헬퍼)
   */
  applyIdleZoneAppearance(keyEl) {
    if (!keyEl) return;
    const fInfo = window.FINGER_INFO[keyEl.data.finger];
    if (this.showFingerZoneColors && fInfo) {
      keyEl.zoneTint.setAttribute('fill', fInfo.color);
      keyEl.zoneTint.setAttribute('fill-opacity', keyEl.isDarkMod ? '0.18' : '0.16');
      keyEl.zoneTint.setAttribute('stroke', fInfo.color);
      keyEl.zoneTint.setAttribute('stroke-opacity', '0.68');
    } else {
      keyEl.zoneTint.setAttribute('fill', 'transparent');
      keyEl.zoneTint.setAttribute('fill-opacity', '0');
      keyEl.zoneTint.setAttribute('stroke', 'transparent');
      keyEl.zoneTint.setAttribute('stroke-opacity', '0');
    }
  }

  highlightKeyAndMoveFinger(code, fingerId, isTarget = true) {
    const keyEl = this.keyElements[code];
    if (keyEl) {
      this.activeTargetCodes.add(code);
      keyEl.group.classList.add('key-target', 'is-target');
      keyEl.zoneTint.setAttribute('fill', 'url(#handActiveGrad)');
      keyEl.zoneTint.setAttribute('fill-opacity', '0.96');
      keyEl.zoneTint.setAttribute('stroke', '#FED7AA');
      keyEl.zoneTint.setAttribute('stroke-opacity', '0.95');
    }

    const f = this.fingerStates[fingerId];
    if (f && keyEl) {
      f.isTarget = isTarget;
      if (f.isThumb) {
        f.targetX = f.hand === 'left' ? 418.0 : (906.0 - 418.0);
        f.targetY = 288.1;
      } else {
        // 넓은 모디파이어 키는 안쪽 타점으로, 일반 키는 중심으로 손가락 끝 이동
        const targetPos = this.getErgonomicKeyTarget(keyEl.data, f);
        f.targetX = targetPos.x;
        f.targetY = targetPos.y;
      }
      this._handsDirty = true;
    }
  }

  /**
   * 모든 타겟 강조 해제 및 손가락 홈 복귀
   */
  clearTargets() {
    this.activeTargetCodes.forEach((code) => {
      const keyEl = this.keyElements[code];
      if (keyEl) {
        keyEl.group.classList.remove('key-target', 'is-target');
        this.applyIdleZoneAppearance(keyEl);
      }
    });
    this.activeTargetCodes.clear();

    Object.keys(this.fingerStates).forEach((fId) => {
      const f = this.fingerStates[fId];
      f.isTarget = false;
      f.isHeld = false;
      f.targetX = f.homeX;
      f.targetY = f.homeY;
    });
    this._handsDirty = true;
  }

  /**
   * 키 입력 피드백 탭 모션
   */
  triggerKeyPress(keyCode, isCorrect = true) {
    const keyEl = this.keyElements[keyCode];
    if (!keyEl) return;

    const fingerId = keyEl.data.finger;
    const fState = this.fingerStates[fingerId];

    keyEl.group.classList.remove('pressed-ok', 'pressed-err');
    void keyEl.group.offsetWidth;
    keyEl.group.classList.add(isCorrect ? 'pressed-ok' : 'pressed-err');

    if (fState) {
      fState.pressOffset = 1.0;
      this._handsDirty = true;
    }

    clearTimeout(keyEl._pressTimer);
    keyEl._pressTimer = setTimeout(() => {
      keyEl.group.classList.remove('pressed-ok', 'pressed-err');
    }, 180);
  }

  /**
   * 키 홀드 상태 처리
   */
  setKeyHoldState(keyCode, isHeld, dwellMsText = '') {
    const keyEl = this.keyElements[keyCode];
    if (!keyEl) return;

    const fingerId = keyEl.data.finger;
    const fState = this.fingerStates[fingerId];

    if (isHeld) {
      clearTimeout(keyEl._pressTimer);
      keyEl.group.classList.remove('pressed-err');
      keyEl.group.classList.add('pressed-ok');
      if (fState) {
        fState.isHeld = true;
        fState.pressOffset = 0.8;
      }
      if (dwellMsText) {
        keyEl.metricLabel.textContent = dwellMsText;
        keyEl.metricLabel.style.display = 'block';
      }
    } else {
      keyEl.group.classList.remove('pressed-ok');
      if (fState) {
        fState.isHeld = false;
        fState.pressOffset = 0;
      }
      if (!this.heatmapMode) {
        keyEl.metricLabel.style.display = 'none';
      }
    }
  }

  /**
   * 언어 전환
   */
  setLanguage(lang) {
    this.lang = lang;
    this.updateKeyLabels();
  }

  updateKeyLabels() {
    Object.values(this.keyElements).forEach(({ data, mainLabel, subLabel }) => {
      if (data.isModifier || data.code === 'Space') {
        mainLabel.textContent = this.lang === 'ko' ? data.ko : data.en;
        subLabel.textContent = '';
        return;
      }

      if (this.lang === 'ko') {
        mainLabel.textContent = data.ko || '';
        subLabel.textContent = data.en || '';
      } else {
        mainLabel.textContent = data.en || '';
        subLabel.textContent = data.ko || '';
      }
    });
  }

  /**
   * 손 투명도 조절
   */
  setHandOpacity(opacity) {
    this.handOpacity = opacity;
    if (this.handsGroup) {
      this.handsGroup.style.opacity = opacity;
    }
  }

  /**
   * 운지법 구역 색상 토글
   */
  setShowZoneColors(show) {
    this.showFingerZoneColors = show;
    Object.values(this.keyElements).forEach((keyEl) => {
      if (this.activeTargetCodes.has(keyEl.data.code)) return;
      this.applyIdleZoneAppearance(keyEl);
    });

    if (this.fingerLabelElements) {
      Object.values(this.fingerLabelElements).forEach((group) => {
        group.setAttribute('opacity', show ? '0.85' : '0');
      });
    }
  }

  /**
   * 히트맵 상태 명시적 설정
   */
  setHeatmap(enabled, keyStats = {}) {
    this.heatmapMode = Boolean(enabled);
    Object.values(this.keyElements).forEach((keyEl) => {
      const { data, group, zoneTint, metricLabel } = keyEl;
      if (!this.heatmapMode) {
        group.classList.remove('is-heatmap');
        metricLabel.style.display = 'none';
        this.applyIdleZoneAppearance(keyEl);
        return;
      }

      group.classList.add('is-heatmap');
      const stat = keyStats[data.code];
      if (stat && stat.count > 0) {
        const ms = Math.round(stat.totalMs / stat.count);
        metricLabel.textContent = `${ms}ms`;
        metricLabel.style.display = 'block';

        let color = '#14B8A6';
        if (ms > 350) color = '#E11D48';
        else if (ms > 220) color = '#F97316';
        else if (ms > 150) color = '#0284C7';

        zoneTint.setAttribute('fill', color);
        zoneTint.setAttribute('fill-opacity', '0.42');
        zoneTint.setAttribute('stroke', color);
        zoneTint.setAttribute('stroke-opacity', '0.9');
      } else {
        metricLabel.style.display = 'none';
        zoneTint.setAttribute('fill', 'transparent');
        zoneTint.setAttribute('fill-opacity', '0');
      }
    });
    return this.heatmapMode;
  }

  /**
   * 히트맵 모드 토글 (하위 호환 래퍼)
   */
  renderHeatmap(keyStats = {}) {
    return this.setHeatmap(!this.heatmapMode, keyStats);
  }

  /**
   * SVG 키보드 및 2D 손 일러스트 테마 전환 ('dark' | 'light')
   */
  setTheme(theme) {
    this.theme = theme === 'light' ? 'light' : 'dark';
    this._handsDirty = true;
    this.applyThemeToSvg();
  }

  applyThemeToSvg() {
    if (!this.svg) return;
    const isLight = this.theme === 'light';
    const setGrad = (id, stops) => {
      const g = this.svg.querySelector(`#${id}`);
      if (!g) return;
      const children = g.querySelectorAll('stop');
      stops.forEach((st, idx) => {
        if (!children[idx]) return;
        children[idx].setAttribute('stop-color', st[0]);
        if (st[1] !== undefined) children[idx].setAttribute('stop-opacity', String(st[1]));
      });
    };

    if (isLight) {
      setGrad('boardBgGrad', [['#efede8'], ['#ebe8e1'], ['#e6e2da']]);
      setGrad('plateRecessGrad', [['#e5e1d8'], ['#eae6dd']]);
      setGrad('keyCapAlphaGrad', [['#ffffff'], ['#faf9f6']]);
      setGrad('keySkirtAlphaGrad', [['#dbd7ce'], ['#cfcac0']]);
      setGrad('keyCapModGrad', [['#f2f0ea'], ['#ece9e1']]);
      setGrad('keySkirtModGrad', [['#d5d0c6'], ['#c8c2b7']]);
      setGrad('keyCapAccentGrad', [['#f2f0ea'], ['#ece9e1']]);
      setGrad('keySkirtAccentGrad', [['#d5d0c6'], ['#c8c2b7']]);
      setGrad('refHandFill', [['#334155', 0.16], ['#475569', 0.13], ['#64748b', 0.10]]);
      if (this.frameRect) this.frameRect.setAttribute('stroke', '#dcd8cf');
      if (this.plateRect) this.plateRect.setAttribute('stroke', 'transparent');
      if (this.leftHandPath) {
        this.leftHandPath.setAttribute('stroke', '#475569');
        this.leftHandPath.setAttribute('stroke-width', '1.2');
        this.leftHandPath.setAttribute('stroke-opacity', '0.38');
      }
      if (this.rightHandPath) {
        this.rightHandPath.setAttribute('stroke', '#475569');
        this.rightHandPath.setAttribute('stroke-width', '1.2');
        this.rightHandPath.setAttribute('stroke-opacity', '0.38');
      }
    } else {
      setGrad('boardBgGrad', [['#181a20'], ['#15171c'], ['#13151a']]);
      setGrad('plateRecessGrad', [['#111318'], ['#13161c']]);
      setGrad('keyCapAlphaGrad', [['#22252e'], ['#1e2129']]);
      setGrad('keySkirtAlphaGrad', [['#14161c'], ['#111318']]);
      setGrad('keyCapModGrad', [['#1b1e26'], ['#181b22']]);
      setGrad('keySkirtModGrad', [['#121419'], ['#0f1116']]);
      setGrad('keyCapAccentGrad', [['#1b1e26'], ['#181b22']]);
      setGrad('keySkirtAccentGrad', [['#121419'], ['#0f1116']]);
      setGrad('refHandFill', [['#e2e8f0', 0.22], ['#cbd5e1', 0.18], ['#94a3b8', 0.14]]);
      if (this.frameRect) this.frameRect.setAttribute('stroke', '#232730');
      if (this.plateRect) this.plateRect.setAttribute('stroke', 'transparent');
      if (this.leftHandPath) {
        this.leftHandPath.setAttribute('stroke', '#94a3b8');
        this.leftHandPath.setAttribute('stroke-width', '1.2');
        this.leftHandPath.setAttribute('stroke-opacity', '0.45');
      }
      if (this.rightHandPath) {
        this.rightHandPath.setAttribute('stroke', '#94a3b8');
        this.rightHandPath.setAttribute('stroke-width', '1.2');
        this.rightHandPath.setAttribute('stroke-opacity', '0.45');
      }
    }

    Object.values(this.keyElements).forEach((keyEl) => {
      const { skirt, cap, mainLabel, subLabel, metricLabel, isDarkMod, isAccent, data } = keyEl;
      const isModLike = isDarkMod || isAccent;
      if (isLight) {
        if (skirt) skirt.setAttribute('stroke', isModLike ? '#d2cdc2' : '#d8d3c9');
        if (cap) {
          cap.setAttribute('stroke', isModLike ? '#dedad0' : '#ebe7df');
          cap.setAttribute('stroke-opacity', '0.9');
        }
        if (mainLabel) mainLabel.setAttribute('fill', isModLike ? '#78716c' : '#27272a');
        if (subLabel) subLabel.setAttribute('fill', '#9ca3af');
        if (metricLabel) metricLabel.setAttribute('fill', '#0d9488');
      } else {
        if (skirt) skirt.setAttribute('stroke', '#101218');
        if (cap) {
          cap.setAttribute('stroke', isModLike ? '#252934' : '#2d313d');
          cap.setAttribute('stroke-opacity', '0.75');
        }
        if (mainLabel) mainLabel.setAttribute('fill', isModLike ? '#9aa2b1' : '#e2e6ef');
        if (subLabel) subLabel.setAttribute('fill', '#6b7280');
        if (metricLabel) metricLabel.setAttribute('fill', '#2dd4bf');
      }
      if (!this.heatmapMode && !this.activeTargetCodes.has(data.code)) {
        this.applyIdleZoneAppearance(keyEl);
      }
    });
  }
}

window.KeyboardHandRenderer = KeyboardHandRenderer;
