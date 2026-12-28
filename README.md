# ⌨️ KeyReflex Studio (키리플렉스 스튜디오)

> **인체공학 2D 벡터 손 가이드 기반 키보드 반응속도 측정 & 한/영 타자 연습 스튜디오**  
> Ergonomic 2D Vector Hand Guide Typing Reflex & Latency Training Studio

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Live Web App](https://img.shields.io/badge/Live%20Web-GitHub%20Pages-14b8a6?logo=githubpages)](https://manofkimchi08.github.io/keyreflex-studio/)
[![Platform](https://img.shields.io/badge/Platform-Web%20%7C%20Windows-success.svg)](#)
[![Version](https://img.shields.io/badge/Release-v2.2.0-informational.svg)](https://github.com/ManofKimchi08/keyreflex-studio/releases)
[![UI Theme](https://img.shields.io/badge/Design-Tactile%20Mech%20Studio-f97316.svg)](#)
[![Pure Vanilla](https://img.shields.io/badge/Tech-HTML5%20%7C%20SVG%20%7C%20Pyodide%20WASM-orange.svg)](#)

### 👉 [🌐 웹 브라우저에서 바로 실행하기 — KeyReflex Studio Live](https://manofkimchi08.github.io/keyreflex-studio/)

<img src="docs/images/v220_sql_codelab.png" alt="KeyReflex Studio v2.2.0 SQL/Regex CodeLab 화면" width="950" />

</div>

---

## ✨ v2.2.0 주요 신기능 (SQL·Regex 6언어 · 보안 트랙 240코스 · 단축키 리플렉스 · 데일리 3분 · 긴 글/약점 드릴)

- **🗄️ SQL (`20`코스) · 🔍 Regex (`15`코스) 신규 언어 & 실시간 프리뷰**:
  - **SQL**: Pyodide `sqlite3` `3.39.0` 인메모리 WASM 런타임 + 우측 **실시간 스키마·샘플 데이터 테이블 카드** (`CTE`, `ROW_NUMBER`, `DENSE_RANK`, `LAG`, `JOIN`/`EXISTS`).
  - **Regex**: `test` / `matchAll` / `groups` / `replace` 채점 + **실시간 매칭 하이라이트(`.regex-hit`) · 캡처 그룹(`$1`, `$2`) 배지** 및 엄격한 ReDoS 보안 가드 유지.
- **🛡️ 보안·방어 코딩 트랙 (`track: 'security'`, +25코스) → 6언어 · 8트랙 · 240코스**:
  - [`js/curriculumSecurityPack.js`](js/curriculumSecurityPack.js) (`JS +8 · Python +8 · C99 +6 · Spec/ADR +3`) 추가 → `JavaScript 66` · `Python 60` · `C99 50` · `Spec/SVG 29` · `SQL 20` · `Regex 15` (**240/240** 정답 PASS · Audit 결함 FAIL 전수 검증).
- **⌨️ IDE·터미널 단축키 리플렉스 (`32`선) & 스니펫 160선 한국어 1줄 플래시카드**:
  - `reflex_shortcut`: `에디터 편집(12)` · `탐색·패널(10)` · `터미널·셸(10)` · `암기 모드`, 다중 키 코드 SVG 하이라이트(`setTargetCombo`), 브라우저 충돌 키 제외 및 모달 오동작 차단.
  - `code_snippets` 160선 전체에 원문 ASCII는 유지하고 한국어 1줄 요약 설명(`desc`) 플래시카드를 연결했습니다.
- **🎯 맞춤 약점 집중 드릴 (`practice_weakness`) & 🔥 데일리 3분 루틴 (`daily_routine`)**:
  - 누적 기호/손가락 통계 기반 적응형 출제(`통합 약점`/`취약 기호`/`취약 손가락`) 및 한/영 모드 자동 동기화, 3단계 일일 루틴 + `localStorage` 연속 스트릭 배지 지원.
- **📜 짧은 글 221문장 확장 (`tech` 카테고리) & 📖 긴 글(문단 호흡) 32편 (`practice_long`)**:
  - 한국어 `117`문장 + 영어 `104`문장(순수 ASCII, `tech` 필터 추가) 및 4줄 긴 글 **32편**(한 `16` + 영 `16`, 선택형 `1분`/`3분` 타이머 + 완주 요약 바).

<div align="center">

| 🗄️ SQL CodeLab (SQLite WASM · 스키마 테이블) | 🔍 Regex CodeLab (실시간 매칭 · 캡처 배지) |
| :---: | :---: |
| <img src="docs/images/v220_sql_codelab.png" alt="SQL CodeLab v2.2.0 화면" width="460" /> | <img src="docs/images/v220_regex_codelab.png" alt="Regex CodeLab v2.2.0 화면" width="460" /> |
| 인메모리 SQLite `3.39.0` 실행 · 우측 테이블 스키마/샘플 데이터 카드 | `.regex-hit` 매치 하이라이트 · `$1`/`$2` 캡처 그룹 실시간 프리뷰 |

| ⌨️ 단축키 리플렉스 32선 (`reflex_shortcut`) | 📖 긴 글(문단 호흡) 32편 (`practice_long`) |
| :---: | :---: |
| <img src="docs/images/v220_shortcut_reflex.png" alt="단축키 리플렉스 v2.2.0 화면" width="460" /> | <img src="docs/images/v220_long_passage.png" alt="긴 글 연습 v2.2.0 화면" width="460" /> |
| 다중 키 코드(`Ctrl + P` 등) 동시 점등 · 모달 오동작 차단 | 한 16 + 영 16 (4줄 문단) · `1분`/`3분` 측정 & 완주 요약 바 |

</div>

---

## ✨ v2.1.0 주요 신기능 (화면 정돈 UX · 5분할 CSS 디자인 시스템 · 스니펫 160선 · 실무 180코스)

- **✨ 화면 정돈 5대 UX 개선 & 스포트라이트 가상 키보드**:
  - **스포트라이트 키보드 기본값**: 평상시 무지개 구역 컬러·하단 범례를 숨기고 다음 목표 키 1개만 강조합니다(`설정`에서 손가락 구역 컬러 언제든 토글 가능).
  - **상단 CodeLab 코스 피커 (`‹` / `›`) & 1줄 패널**: 상단 헤더에서 코스 선택 모달(`Ctrl+K`)을 바로 열고 이전/다음 문제로 이동하며, 우측 패널 제목·티어·복잡도를 1줄로 압축했습니다.
  - **3열 풀폭 코스 브라우저 & 슬림 설정 시트**: 모달 우측 중복 설정 도크를 제거해 3열 풀폭 코스 탐색을 제공하고, 우측 상단 슬림 설정 팝오버 및 스테이지 상단 인라인 모드/범위 바(`.clean-stage-bar`)로 조작을 단순화했습니다.
  - **슬라이드 오버 사이드바 (`Ctrl+B`) & 듀얼 테마**: 화면 위를 덮는 사이드바와 **스튜디오 다크 / 웜 라이트** 듀얼 테마를 4-Way로 즉시 전환합니다.
- **🧱 번들러 없는 5분할 CSS 모듈 & 3계층 토큰 (`css/*.css`)**:
  - 단일 `styles.css`를 [`tokens.css`](css/tokens.css), [`primitives.css`](css/primitives.css), [`shell.css`](css/shell.css), [`practice.css`](css/practice.css), [`codelab.css`](css/codelab.css) 5개 모듈로 분리했습니다.
- **⌨️ 한 줄 실무 코드·CLI 160선 (`practice_snippets`) & 실무 CodeLab 180코스 (`140 → 180레슨`)**:
  - **한 줄 코드·CLI 160선**: `Git·Docker·CLI(36)` · `TS·React·JS(40)` · `Python·AI(36)` · `SQL·Rust·Go(48)` 원라이너 타건(영문 자동 고정·복귀 시 한/영 복원).
  - **실무 팩 +40코스 ([`js/curriculumPracticalPack.js`](js/curriculumPracticalPack.js))**: `JavaScript 58` · `Python 52` · `C99 44` · `Spec/SVG 26` (`초급 59 · 중급 73 · 고급 48`, 6대 트랙 **180/180** 전수 런타임 통과).
- **🛡️ 코드 리뷰 보안 · 성능 · 접근성 하드닝**: JS 브레이스리스 무한루프 가드, C99 65KB 메모리 경계 `Segmentation Fault`, Spec ReDoS 차단, HandRenderer 유휴 DOM 쓰기 0회, Web Audio 정리, 모달 포커스 트랩 적용.

<div align="center">

| 🌙 스튜디오 다크 · CodeLab 180코스 | ☀️ 웜 라이트 · CodeLab 180코스 |
| :---: | :---: |
| <img src="docs/images/v210_decluttered_dark_codelab.png" alt="스튜디오 다크 CodeLab v2.1.0 화면" width="460" /> | <img src="docs/images/v210_decluttered_light_codelab.png" alt="웜 라이트 CodeLab v2.1.0 화면" width="460" /> |
| 스포트라이트 키보드 · 상단 코스 피커 · 1줄 통합 우측 패널 헤더 | 웜 라이트 테마(알루미늄 키보드 섀시 · 고대비 키캡/SVG 다이어그램) |

| ⚡ 한 줄 실무 코드·CLI 160선 (`practice_snippets`) | 📚 3열 풀폭 180코스 브라우저 (`Ctrl+K`) |
| :---: | :---: |
| <img src="docs/images/v210_snippets_practice.png" alt="한 줄 코드 CLI 160선 화면" width="460" /> | <img src="docs/images/v210_course_browser_180.png" alt="3열 180코스 브라우저 화면" width="460" /> |
| 인라인 모드·카테고리 칩 · 영문 자동 전환 · 기호 순발력 훈련 | 중복 도크 제거 · 상단 가로 스코프 탭 · 3열 풀폭 코스 카드 그리드 |

</div>

---

## ✨ v1.6.0 주요 신기능 (140코스 확장 · 상단 리사이즈 텔레메트리 · 통합 메뉴)

- **📚 CodeLab 140코스 대규모 확장 (`47 → 140레슨` · 3대 자체 제작 팩 + 전수 런타임 검수)**:
  - **언어 (140)**: `JavaScript 46` · `Python 42` · `C99 34` · `Spec/DSL 18`
  - **난이도 (140)**: `초급 49` · `중급 53` · `고급 38` (`curriculumBeginnerPack.js` +30 · `curriculumIntermediatePack.js` +22 · `curriculumAdvancedPack.js` +24)
  - **6대 트랙 (140)**: `알고리즘 60` · `아키텍처 15` · `시스템 설계 15` · `리팩토링 15` · `AI 엔지니어링 17` · `스펙·다이어그램 18`
  - **140/140 전수 검증 완료**: JS 클로저, Pyodide WASM, C99 트랜스파일러, JSON Schema/Mermaid DSL 실행 정답, `Audit` 버그 코드 의도적 실패, 스켈레톤 복원, 비공백 전 줄 `lineByLine` 일치, 숨겨진 엣지 케이스까지 전부 통과했습니다.
- **📊 상단 접이식 · 자유 리사이즈 통합 텔레메트리 시트 (`Ctrl+I`)**:
  - 분리되어 있던 상단 메트릭 바 + 하단 10손가락 분석 패널을 **상단 1개 접이식 시트**로 통합하고, 기본 접힘 풀탭(`통계 ▾`)으로 작업 공간을 확보했습니다.
  - **대칭 2-Hand 10지 슬림 바 + 5대 KPI + 히트맵 토글**: 가장 느린 손가락(`보완 포인트`) 자동 강조와 히트맵 원클릭 전환을 제공합니다.
  - **자유 크기 조절 & 영구 저장**: 하단·우측·코너 핸들을 드래그해 박스 폭/높이를 조절하고(더블클릭 시 초기화), 상태와 크기를 `localStorage`에 저장합니다.
- **🎛️ 통합 메뉴 (`Ctrl+K`) & 상단 네비게이션 정리**:
  - 중복 메뉴 버튼을 정리해 좌측 **`메뉴 (Ctrl+K)`**와 우측 **`빠른 설정 (Ctrl+,)`**으로 일원화하고, 브레드크럼을 읽기 전용 표시로 정리했습니다.
  - 메뉴/상단바/텔레메트리/코스 제목의 불필요한 이모지를 제거하고 `운지법`을 `손가락 구역`으로 통일했으며, 실시간 검색과 3-Way 설정 동기화를 지원합니다.

<div align="center">

| 📋 140코스 통합 CodeLab 메뉴 (`Ctrl+K`) | 💻 v1.6 클린 CodeLab 스튜디오 |
| :---: | :---: |
| <img src="docs/images/codelab_140_menu.png" alt="140코스 통합 CodeLab 메뉴 화면" width="460" /> | <img src="docs/images/codelab_clean_v160.png" alt="v1.6 클린 CodeLab 스튜디오 화면" width="460" /> |
| 언어(46/42/34/18)·트랙(6대)·난이도(초/중/고) 필터 + 우측 빠른 설정 도크 | `v1.6` 슬림 헤더 · 읽기 전용 브레드크럼 · 기본 접힘 상단 `통계` 풀탭 |

| 📈 상단 통합 텔레메트리 시트 (`Ctrl+I`) | 📐 드래그 리사이즈 & 콤팩트 레이아웃 |
| :---: | :---: |
| <img src="docs/images/telemetry_expanded_top.png" alt="상단 통합 텔레메트리 시트 화면" width="460" /> | <img src="docs/images/telemetry_resized.png" alt="텔레메트리 드래그 리사이즈 화면" width="460" /> |
| 5대 KPI + 대칭 2-Hand 10지 반응속도·정확도 바 + 취약 손가락 강조 | 하단·우측·코너 드래그 크기 조절 · 더블클릭 초기화 · 상태 영구 저장 |

</div>

---

## ✨ v1.5.0 핵심 기능 (Hybrid UX & AI 시대 엔지니어링 트랙)

- **⚡ CodeLab 하이브리드 UX ("Studio Pro")**: 우측 단일 통합 3-탭(`문제 개요` · `라인별 해설` · `테스트·콘솔`), `넓게 보기` 2.1× 풀높이 전환(`725px`), 에디터 ↔ 해설 양방향 라인 동기화, 코드 합자 비활성화.
- **🤖 AI 실무 훈련 도구**: **`AI 코드 리뷰 (Audit)`** 모드(결함 줄 최소 타건 수정), `실시간 Mermaid → SVG` 아키텍처 프리뷰, `시스템 설계 판단 (ADR)`, `Before` 레거시 코드 비교 카드.
- **🖐️ 2D 벡터 손가락 IK 왜곡 수정 (`handRenderer.js`)**: 외곽 키 도달 시 소지 S-루프 왜곡 해결.

| ⚡ 하이브리드 상태 1 · 단일 통합 탭 | 📖 하이브리드 상태 2 · 넓게 보기 (2.1×) |
| :---: | :---: |
| <img src="docs/images/codelab_hybrid_state1.png" alt="CodeLab 하이브리드 상태 1 화면" width="460" /> | <img src="docs/images/codelab_hybrid_wide.png" alt="CodeLab 넓게 보기 2.1배 확장 화면" width="460" /> |

| 🔍 AI 코드 리뷰 (`Audit`) & `Before` 비교 | 📜 스펙·아키텍처 실시간 `SVG` 다이어그램 & `ADR` |
| :---: | :---: |
| <img src="docs/images/codelab_ai_audit.png" alt="AI 코드 리뷰 모드 화면" width="460" /> | <img src="docs/images/codelab_spec_diagram_adr.png" alt="실시간 SVG 다이어그램 및 ADR 화면" width="460" /> |

---

## 🌟 주요 특징 (Key Features)

### 1. ⌨️ Tactile Mech Studio & 2D 벡터 손 가이드 (`v1.4.0`~`v1.5.0`)
- **3D 이중사출(Double-Shot) PBT 키캡 & 아노다이징 섀시**: 웜 매트 차콜(`#151419`) 스튜디오 섀시 위에 오프화이트 알파열, 다크 차콜 모디파이어, 엠버 오렌지(`#F97316`) 엔터 액센트 및 리세스 스위치 플레이트/육각 나사를 입체 SVG로 구현.
- **리세스드 OLED 계기판 UI & 4-Tier 컬러 위계**: 고대비 OLED 지표 카드와 초급(`Tier 1`) · 중급(`Tier 2~3`) · 고급(`Tier 4`) 난이도 시각 위계 적용.
- **자연스러운 2D 벡터 캐노니컬 손 가이드**: 축방향 제어점 가중치 보간 기반 베지에 곡선과 이징 역운동학(IK)으로 외곽 키 도달 시에도 자연스러운 손가락 곡선 유지, 자모 라벨(`ㅁㄴㅇㄹ / ㅓㅏㅣ;`), 투명도 슬라이더, 손가락별 컬러 구역 힌트 제공.

<div align="center">
<img src="docs/images/keyreflex_main.png" alt="KeyReflex Studio 메인 화면" width="460" />
<img src="docs/images/hand_guide_comparison.png" alt="손 가이드 개선 비교" width="460" />
</div>

---

### 2. ⚡ 사람 순발력 & 키보드 하드웨어 반응속도 정밀 측정
- **사람 순발력 반응속도 (Reaction Time)**: 신호 점등 순간부터 첫 타건까지의 반응 시간(ms)을 5회 측정하여 평균/최고 기록 산출.
- **키보드 하드웨어/스위치 반응속도 (HW Latency)**: 브라우저 입력 파이프라인 지연 및 스위치 물리 접점 지연, 키 홀드 체공 시간(Dwell Time) 실시간 정밀 트래킹.
- **10개 손가락별 반응속도 & 정확도 분석**: 좌/우 소지, 약지, 중지, 검지, 엄지별 평균 반응속도(ms) 및 정확도 리포트 실시간 제공.
- **키보드 반응속도 히트맵 (Heatmap)**: 키별 속도 분포를 시각화하여 취약 키(Slow Keys) 즉시 파악.

---

### 3. 💻 KeyReflex CodeLab: 6대 언어(JavaScript, Python, C99, SQL, Regex, Spec/DSL) 실시간 실행 · 240코스 스튜디오
단순한 텍스트 입력을 넘어 **실제 동작하는 프로그래밍 언어·쿼리·정규식·시스템 설계 스펙의 구문 감각, 240개 실전 알고리즘/실무/보안 문제, 그리고 브라우저 내 즉시 실행 및 테스트 케이스 자동 채점**을 하나로 통합한 인터랙티브 코드 훈련 환경입니다.

<div align="center">
<img src="docs/images/codelab_main.png" alt="KeyReflex CodeLab 실행 화면" width="950" />
</div>

- **6-Engine 인브라우저 샌드박스 (Zero Configuration)**:
  - **🟡 JavaScript (ES6+)**: Function 클로저 샌드박스 및 콘솔 가로채기로 즉시 채점
  - **🐍 Python 3**: Pyodide WebAssembly(WASM) 기반 완전한 인브라우저 파이썬 인터프리터 구동
  - **🔷 C 언어**: 브라우저 내장 경량 C99 가상머신으로 포인터 연산(`*a = *b`), 배열 순회, 문자열 조작 즉시 실행
  - **🗄️ SQL (SQLite 3.39.0)**: Pyodide `sqlite3` 인메모리 DB로 테스트별 DDL/시드 초기화, 윈도우 함수·CTE 실행 및 스키마 테이블 카드 표시
  - **🔍 Regex**: `test` / `matchAll` / `groups` / `replace` 채점, 실시간 매칭 하이라이트·캡처 그룹 프리뷰 및 ReDoS 패턴 차단
  - **📜 Spec/DSL**: JSON Schema 검증 및 Mermaid `flowchart`/`sequenceDiagram` 실시간 SVG 렌더링·ADR 평가
- **듀얼 타건 훈련 시스템 (Dual Practice Mode)**:
  - **🌊 전체 타건 (Flow Mode)**: 실제 IDE와 동일하게 줄바꿈(Enter) 및 들여쓰기(Tab / 4칸 공백 스킵)를 지원하며 구문 구조 전체를 손가락 근육 기억에 각인
  - **🧩 빈칸 인출 (Skeleton Mode)**: 핵심 조건문이나 알고리즘 로직을 `____` 빈칸으로 처리하여 머릿속에서 직접 논리를 인출해 타이핑
  - **🛠️ 자유 수정 (Sandbox Mode)**: Flow/Skeleton 완료 후(또는 언제든) 코드를 자유롭게 변형·리팩터링(`Tab` 4칸 들여쓰기 · `원본 복원`)하고 즉시 재채점
  - **🐍 Pyodide 상태 배지 & 🎯 취약 코딩 기호 Top 5**: Python WASM 런타임 상태 실시간 표시 및 잦은 오타·지연 기호(`{ } [ ] ; = & |`) 자동 추적
- **실시간 테스트 케이스 자동 채점 (`Ctrl + Enter`)**:
  - 작성된 코드를 즉시 실행하여 여러 개의 테스트 케이스(Input / Expected)를 대조하고 일치 여부를 실시간 검증
  - 실행 시간(ms), 타건 속도(KPM), 정확도 종합 리포트 및 상세 콘솔 로그 제공
- **오프라인 시맨틱 구문 강조 & 확장 스플릿 에디터 (`v1.4.0`)**:
  - **🎨 전 모드 구문 강조 (Semantic Highlighting)**: 외부 CDN 없이 동작하는 자체 토크나이저로 Flow(미타건 반투명 · 완료 고대비), Skeleton, Sandbox(실시간 백드롭 동기화), 라인별 해설, F1 모달 전체에 키워드·타입·함수·문자열 컬러 적용
  - **📐 드래그 스플릿 리사이저 & 1-Line OLED 바**: 에디터/해설 비율을 자유롭게 드래그 조절(더블클릭 58% 초기화 · `localStorage` 영구 저장), 슬림 OLED 텔레메트리 바로 에디터 가용 높이 확대(한 화면 내 키보드 동시 표시), 우측 문제 개요 + 테스트 + 콘솔 + 취약 기호 동시 가시성 및 접기 토글 지원
- **8대 트랙 · 3단계 난이도 · 240개 체계적 실전 커리큘럼 (총 240개 실습 문제: JS 66 · Python 60 · C 50 · Spec 29 · SQL 20 · Regex 15)**:
  - **난이도**: 초급(**76**) · 중급(**102**) · 고급(**62**) — 기초 문법부터 분산 캐시·일관된 해싱·CQRS/멀티에이전트·프로토콜 파서·보안 방어·SQL 윈도우 함수·정규식 캡처·시스템 설계까지 단계별 확장
  - **8개 트랙**: 알고리즘(**66**) · 데이터·쿼리(**35**) · 스펙·다이어그램(**26**) · AI·RAG(**25**) · 보안·방어 코딩(**25**) · 시스템 설계(**23**) · 설계·아키텍처(**22**) · 리팩토링(**18**)
  - **4대 실습 모드**: 전체 타건(`Flow`) · 빈칸 인출(`Skeleton`) · 자유 수정(`Sandbox`) · AI 코드 리뷰(`Audit` — 결함 코드 디버깅)
- **💡 라인별 코드 상세 해설 & 핵심 원리 (Deep-Dive Explanation)**:
  - **라인별 정밀 분석**: 코드의 각 줄이 수행하는 역할, 문법적 의미, 함수 반환값 해설 제공
  - **실시간 라인 힌트 바**: 타이핑 중인 현재 라인 번호와 코드의 상세 해설이 에디터 하단에 실시간으로 연동되어 "내가 지금 치는 코드가 무엇을 하는지" 직관적으로 이해
  - **복잡도 도출 근거 (Complexity Analysis)**: 시간/공간 복잡도의 구조적 이유 서술
  - **실무 꿀팁 & 주의사항 (Pro-Tips & Pitfalls)**: 정수 오버플로우 방지, 널 종단 문자, 얕은 복사/클로저 상태 관리 등 주의점 제시
  - **전체 해설 모달 다이얼로그 (`단축키: F1`)**: 소스 코드 전문과 라인별 해설, 핵심 개념 칩을 전체 화면에서 정독 가능

<div align="center">

| 🖥️ 메인 스튜디오 (Tactile Mech Studio · `v1.4.0`) | 🌊 JS CodeLab Flow (미타건 반투명 · 완료 고대비 구문 강조) |
| :---: | :---: |
| <img src="docs/images/keyreflex_main.png" alt="KeyReflex Studio 메인 화면" width="460" /> | <img src="docs/images/codelab_main.png" alt="CodeLab Flow 구문 강조 화면" width="460" /> |
| **3D 이중사출 PBT 키캡 & 캐노니컬 2D 손 가이드** · 리세스 OLED 계기판과 4-Tier 컬러 위계가 한 화면에 배치됩니다. | 1-Line 슬림 OLED 바 · **오프라인 시맨틱 구문 강조**(미타건 `0.50` vs 완료 `1.0`) · 드래그 스플릿 리사이저를 제공합니다. |

| 🐍 Python Pyodide WASM & 실시간 채점 | 🧩 빈칸 인출 모드 (`Skeleton` + `F2` 힌트) |
| :---: | :---: |
| <img src="docs/images/codelab_python.png" alt="Python Pyodide 실행 화면" width="460" /> | <img src="docs/images/codelab_skeleton.png" alt="빈칸 인출 Skeleton 모드" width="460" /> |
| 우측 **Pyodide 상태 배지(`준비됨`)**, `collections.deque` 슬라이딩/회전 테스트 통과, 확장된 스플릿 뷰에서도 하단 키보드가 뷰포트 내에 온전히 유지됩니다. | 알고리즘 핵심 조건문을 `____` 빈칸 슬롯으로 인출 연습하며 **`F2` 고스트 힌트 토글**, `Tab`/`Enter` 빈칸 점프, 4-Tier(Tier 3 Purple) 배지를 지원합니다. |

| 🔷 C99 포인터·비트마스크 가상머신 | 💡 라인별 상세 해설 탭 & 우측 패널 구성 |
| :---: | :---: |
| <img src="docs/images/codelab_c.png" alt="C99 포인터 VM 실행 화면" width="460" /> | <img src="docs/images/codelab_explanation_tab.png" alt="상세 해설 탭" width="460" /> |
| 컴파일러 설치 없이 브라우저 내 C99 VM이 포인터 스왑(`*a = *b`), 배열 순회, 문자열 길이를 직접 실행하고 결과를 자동 채점합니다. | 우측 패널을 **개요/해설 + 테스트 케이스 + 실행 콘솔 + 취약 기호**로 계층화해 스크롤 없이 동시 확인하며, `▾` 버튼으로 해설 영역을 접고 펼 수 있습니다. |

| 🛠️ 자유 수정 `Sandbox` (실시간 하이라이팅 & C 비트마스크) | 📖 전체 화면 코드·알고리즘 해설 모달 (`F1`) |
| :---: | :---: |
| <img src="docs/images/codelab_sandbox.png" alt="자유 수정 Sandbox 모드" width="460" /> | <img src="docs/images/codelab_modal_view.png" alt="전체 해설 모달" width="460" /> |
| 백드롭 `<pre>` 동기화로 **`<textarea>` 실시간 구문 강조**, `Tab`/`Shift+Tab` 4칸 들여쓰기, `원본 복원`, C99 비트 연산(`|=`, `&= ~`, `^=`) 채점을 제공합니다. | **`F1` 키**로 소스 코드 전문(시맨틱 컬러 적용), 줄별 정밀 해설(`L1`..`Ln`), 시간/공간 복잡도 근거, 실무 주의점을 한눈에 정독할 수 있습니다. |

</div>

---

### ⌨️ 단축키 & 인터페이스 컨트롤 가이드 (Shortcuts & Controls)

| 단축키 / 컨트롤 | 적용 영역 | 동작 설명 |
| :---: | :---: | :--- |
| **`Ctrl + B`** | 전역 스튜디오 | 화면 위 슬라이드 오버 워크벤치 사이드바 열기·접기 |
| **`Ctrl + K`** | 전역 스튜디오 | 통합 메뉴(모드/240코스/설정) 열기·닫기 및 실시간 검색 포커스 |
| **`Ctrl + ,`** | 전역 스튜디오 | 통합 메뉴 내 상세 설정 탭 즉시 열기 |
| **`Ctrl + I`** | 전역 스튜디오 | 상단 통합 텔레메트리 시트(5대 KPI + 10지 바) 접기/펼치기 |
| **`Ctrl + Enter`** | CodeLab 전체 | 현재 코드 실행 및 테스트 케이스 전체 채점 |
| **`F1`** | CodeLab 전체 | 소스 코드 + 라인별 해설 + 복잡도 전체 모달 열기/닫기(`ESC`) |
| **`F2`** | Skeleton 모드 | 빈칸 정답 고스트 힌트 표시/숨김 토글 |
| **`Tab` / `Shift + Tab`** | Flow · Skeleton · Sandbox | 4칸 들여쓰기 자동 스킵 / 다음 빈칸 이동 / Sandbox 4칸 들여쓰기·내어쓰기 |
| **텔레메트리 핸들 드래그 / 더블클릭** | 상단 텔레메트리 시트 | 하단·우측·코너 핸들 드래그로 폭/높이 자유 조절 및 저장 / **더블클릭 시 기본 크기 초기화** |
| **스플릿 리사이저 드래그 / 더블클릭** | CodeLab 스플릿 바 (`⋮`) | 좌측 에디터·우측 패널 비율(`42%`~`74%`) 조절 및 `localStorage` 저장 / **더블클릭 시 58% 초기화** |
| **우측 상단 `넓게 보기` / `키보드 접기`** | CodeLab 패널 & 하단 키보드 | 키보드 도킹 2.1× 풀높이 보기 또는 하단 가상 키보드 패널 표시/숨김 토글 |

---

### 4. 🎯 체계적인 12가지 연습 모드
1. **⚡ 순발력 측정 (5회)**: 무작위 점등 키를 가장 빠른 반응속도로 타건하는 정밀 리플렉스 테스트.
2. **🔥 30초 연속 리플렉스**: 30초 동안 콤보를 유지하며 최고 반응속도와 정타율을 측정하는 챌린지.
3. **⌨️ 단축키 리플렉스 (32선)**: VS Code 편집·탐색·터미널/셸 브라우저 안전 조합의 다중 키 코드 동시 점등 & 암기 모드 훈련.
4. **🌟 데일리 3분 루틴**: 1단계(리플렉스) → 2단계(취약 기호 스니펫) → 3단계(CodeLab) 완주 및 `localStorage` 연속 스트릭 추적.
5. **🔧 키보드 HW 반응 측정**: 스위치 작동점 및 소프트웨어 인풋 랙을 심층 분석하는 하드웨어 벤치마크.
6. **🎯 자리 연습**: 홈 로우(기본자리), 윗자리(상단열), 아랫자리(하단열), 소지·약지 집중 훈련 선택 연습.
7. **📝 낱말 연습**: 개발자 필수 영단어, 일상 빈출 영단어 등 테마별 단어 타자 연습.
8. **📜 짧은 글 연습 (221문장)**: 한국어 `117`문장 + 영어 `104`문장(문학 명구절 + 개발·실무 `tech` 카테고리).
9. **📖 긴 글 연습 (32편)**: 한국어 `16`편 + 영어 `16`편(4줄 문단, 선택형 `1분`/`3분` 타이머 + 완주 요약 바).
10. **💻 한 줄 코드·CLI (160선)**: `Git·Docker·CLI`, `TS·React·JS`, `Python·AI`, `SQL·Rust·Go` 원라이너 타건 및 한국어 1줄 설명 플래시카드.
11. **🎯 맞춤 약점 집중 드릴**: 누적 통계 기반 취약 기호·취약 손가락 적응형 집중 출제(`통합 약점`/`취약 기호`/`취약 손가락`).
12. **💻 코드 연습 (CodeLab)**: JavaScript, Python, C99, SQL, Regex, Spec/DSL **240코스** 실시간 타자(`Flow` / `빈칸` / `자유` / `AI 리뷰`) 및 자동 채점.

---

### 5. 🔊 실감나는 기계식 / 무접점 타건음 피드백
- **Web Audio API 합성 사운드 엔진**: 외부 음원 파일 의존 없이 웹 브라우저 네이티브 사운드로 즉각 반응.
- **타건음 프리셋**:
  - 묵직한 도각도각 (무접점 Thock)
  - 쫀득한 2단 걸림 (갈축 Tactile)
  - 정숙하고 부드러운 (적축 Linear)
  - 경쾌한 찰칵 (청축 Clicky)
  - 무음 모드

---

### 6. 💻 원클릭 무설치 독립 데스크톱 앱 (`KeyReflex-Studio.exe`)
- **단일 실행 파일 (Single Executable)**: 별도 설치나 Python, Node.js 환경 없이 더블 클릭 한 번으로 실행.
- **네이티브 데스크톱 앱 창 모드**: 브라우저 주소창이나 탭 없이 깔끔한 전용 윈도우 창으로 실행.
- **핵심 기능 오프라인 작동**: 타자 연습·반응속도·단축키·JavaScript·C99·Regex 모드는 네트워크 없이 로컬에서 100% 즉시 실행 (Python·SQL 모드는 Pyodide WASM 로드를 위해 최초 실행 시 네트워크 필요).

---

## 🚀 빠른 시작 (Quick Start)

### 방법 1. 웹에서 즉시 실행 (설치 불필요 · 권장)
- 👉 **[https://manofkimchi08.github.io/keyreflex-studio/](https://manofkimchi08.github.io/keyreflex-studio/)** 에 접속하면 설치 없이 브라우저에서 즉시 모든 기능을 사용할 수 있습니다.

### 방법 2. Windows 무설치 단일 실행 파일
1. [GitHub Releases](https://github.com/ManofKimchi08/keyreflex-studio/releases)에서 `KeyReflex-Studio.exe`를 다운로드합니다.
2. 다운로드한 `KeyReflex-Studio.exe`를 더블 클릭하여 전용 앱 창 모드로 실행합니다.

### 방법 3. 로컬 저장소 직접 실행
1. 저장소를 클론하거나 ZIP으로 다운로드합니다:
   ```bash
   git clone https://github.com/ManofKimchi08/keyreflex-studio.git
   ```
2. `index.html` 파일을 아무 최신 브라우저(Edge, Chrome, Whale, Safari 등)에서 엽니다.

---

## 📂 프로젝트 구조 (Architecture)

```text
keyreflex-studio/
├── .nojekyll                      # GitHub Pages 정적 자산 고속 서빙 설정
├── docs/
│   ├── RELEASE_v2.2.0.md          # v2.2.0 릴리즈 노트 & 신규 기능 스크린샷 문서
│   ├── RELEASE_v2.1.0.md          # v2.1.0 릴리즈 노트 & 정돈 UX 스크린샷 문서
│   ├── RELEASE_v1.6.0.md          # v1.6.0 릴리즈 노트 & 스크린샷 문서
│   ├── RELEASE_v1.5.0.md          # v1.5.0 릴리즈 노트 & 스크린샷 문서
│   ├── RELEASE_v1.4.0.md          # v1.4.0 릴리즈 노트
│   └── images/                    # README 및 릴리즈 문서용 고해상도 스크린샷
├── css/
│   ├── tokens.css                 # 3계층 시맨틱 디자인 토큰 (스튜디오 다크 / 웜 라이트)
│   ├── primitives.css             # 기본 리셋 & 공용 UI 프리미티브 (.ui-btn, .ui-seg, .ui-badge)
│   ├── shell.css                  # 상단 헤더, 코스 피커, 슬림 설정, 사이드바, 3열 코스 모달
│   ├── practice.css               # 스테이지 인라인 바, 스니펫/긴글/약점/단축키 & 키보드 스타일
│   └── codelab.css                # 3구역 CodeLab 툴바, 스플릿 에디터, SQL/Regex 프리뷰 & 탭
├── js/
│   ├── app.js                     # 핵심 훈련 모드 상태 머신, 루틴/약점/단축키/긴글 & CodeLab
│   ├── data.js                    # ANSI/두벌식 레이아웃, 자모 데이터 & 한 줄 코드·CLI 160선
│   ├── sentenceContentPack.js     # 짧은 글 221문장(tech 포함)·긴 글 32편·단축키 32선·스니펫 설명
│   ├── handRenderer.js            # 3D 이중사출 PBT 키캡(다크/웜라이트) · 다중 키 & 2D 손 IK 렌더러
│   ├── sound.js                   # Web Audio API 기반 기계식/무접점 타건 합성음 엔진
│   ├── codeCurriculum.js          # 기본 알고리즘 커리큘럼 (JS, Python, C)
│   ├── codeCurriculumExtras.js    # AI 시대 6대 트랙 · 기본 64레슨 확장 & ADR/Audit 데이터
│   ├── curriculumBeginnerPack.js  # 자체 제작 초급 모듈 팩 (+30레슨)
│   ├── curriculumIntermediatePack.js # 자체 제작 중급 모듈 팩 (+22레슨)
│   ├── curriculumAdvancedPack.js  # 자체 제작 고급 모듈 팩 (+24레슨)
│   ├── curriculumPracticalPack.js # 자체 제작 실무·프로토콜·시스템 설계 팩 (+40레슨)
│   ├── curriculumSqlRegexPack.js  # 자체 제작 SQL 20 + Regex 15 데이터·쿼리 팩 (+35레슨)
│   ├── curriculumSecurityPack.js  # 자체 제작 보안·방어 코딩 트랙 팩 (+25레슨)
│   ├── specEngine.js              # 실시간 Mermaid → SVG 다이어그램 렌더러 & JSON 스키마 검증기
│   └── codeRunner.js              # 인브라우저 6언어(JS, Pyodide, SQLite, C99, Regex, Spec) 샌드박스
├── index.html                     # 메인 인터페이스 (v2.2 & 5분할 CSS 로드)
├── KeyReflex-Studio.exe           # 원클릭 무설치 단일 독립 데스크톱 실행 파일 (v2.2.0 · 21리소스)
├── LICENSE                        # MIT 라이선스
└── README.md                      # 종합 프로젝트 문서
```

---

## 🛠️ 기술 스택 (Tech Stack)

- **UI & Visualization**: Pure HTML5, Tactile Mech Studio SVG (3D Double-Shot PBT Keycaps + Canonical 2D Vector Hands), Dynamic Flowchart SVG, CSS3 Variables
- **Interaction & Physics**: Vanilla JavaScript (ES6+), Axial Control-Point IK, RequestAnimationFrame (60fps)
- **Execution Engines**: JS Closure Sandbox, Pyodide 0.26.4 WebAssembly (Python 3 + SQLite 3.39.0), Built-in C99 Transpiler/VM, Regex Match/Capture Grader, JSON Schema & Diagram DSL Grader
- **Audio & Hosting**: HTML5 Web Audio API, GitHub Pages Static Hosting, C# (.NET Framework) App-Mode Launcher

---

## 📋 업데이트 히스토리 (Changelog)

### `v2.2.0` — SQL·Regex 6언어 · 보안 트랙 240코스 · 단축키 리플렉스 · 데일리 3분 · 긴 글/약점 드릴
- **🗄️ SQL(`20`코스) · 🔍 Regex(`15`코스) 추가**: Pyodide SQLite `3.39.0` 인메모리 WASM 실행기 + 스키마 테이블 카드, Regex `test`/`matchAll`/`groups`/`replace` 검증기 + 실시간 매칭·캡처 그룹 프리뷰(`curriculumSqlRegexPack.js`).
- **🛡️ 보안·방어 코딩 트랙 (`+25`코스) → 총 `240`코스**: `curriculumSecurityPack.js` (`JS +8 · Python +8 · C99 +6 · Spec/ADR +3`) 추가 및 6언어·8트랙 **240/240** 전수 E2E 통과.
- **⌨️ 단축키 리플렉스(`32`선) & 스니펫 `160`선 한국어 플래시카드**: `setTargetCombo` 다중 키 하이라이트, 브라우저 충돌 키 제외/모달 오동작 차단 및 원라이너 `desc` 설명 연결(`sentenceContentPack.js`).
- **🎯 맞춤 약점 집중 드릴 & 데일리 3분 루틴**: 기호/손가락 통계 기반 적응형 출제(한/영 자동 동기화) 및 3단계 루틴/`localStorage` 연속 스트릭 지원.
- **📜 짧은 글 `221`문장(`tech` 포함) & 긴 글 `32`편**: 한 `117` + 영 `104`문장, 4줄 문단 `32`편(`1분`/`3분` 타이머 + 완주 요약 바) 및 [`KeyReflex-Studio.exe`](KeyReflex-Studio.exe) `v2.2.0` (21리소스) 재빌드.

### `v2.1.0` — 화면 정돈 UX 리팩토링 · 5분할 CSS 모듈 · 스니펫 160선 · 실무 CodeLab 180코스
- **✨ 화면 정돈 5대 UX 개선 & 슬라이드 사이드바(`Ctrl+B`) / 웜 라이트 테마**: 스포트라이트 3D 가상 키보드 기본값(구역 컬러·범례 기본 숨김), 상단 CodeLab 코스 피커 & `‹`/`›` 이동, 3열 풀폭 180코스 브라우저(`Ctrl+K`), 우측 상단 슬림 설정 시트, 인라인 연습 모드/범위 바(`.clean-stage-bar`), 장식 이모지 제거 & 1줄 패널 헤더·언더라인 탭 적용.
- **🧱 5분할 CSS 디자인 시스템 (`css/*.css`)**: `tokens.css`, `primitives.css`, `shell.css`, `practice.css`, `codelab.css`로 모듈화 및 3계층 시맨틱 토큰/UI 프리미티브 정립.
- **⌨️ 한 줄 실무 코드·CLI 160선 & 실무 CodeLab +40코스(`140 → 180`)**: `practice_snippets` 모드(`Git·Docker·CLI`, `TS·React·JS`, `Python·AI`, `SQL·Rust·Go`)와 `curriculumPracticalPack.js`(+40코스: JS 58 · Python 52 · C99 44 · Spec 26) 추가 및 **180/180** 전수 E2E 통과.
- **🛡️ 코드 리뷰 보안·성능 하드닝 & `v2.1.0` 빌드**: JS/C99/SpecEngine 샌드박스 안전성, rAF 유휴 0회 DOM 쓰기, 모달 포커스 트랩 강화 및 [`KeyReflex-Studio.exe`](KeyReflex-Studio.exe) `v2.1.0` 재빌드.

### `v1.6.0` — 140코스 CodeLab 확장 · 상단 리사이즈 텔레메트리 · 통합 메뉴 정리
- **📚 CodeLab 140코스 확장 및 전수 검증**: 자체 제작 3대 모듈 팩(`curriculumBeginnerPack.js` +30, `curriculumIntermediatePack.js` +22, `curriculumAdvancedPack.js` +24) 및 기존 커리큘럼 균형화로 총 **140레슨**(`JS 46 · Python 42 · C 34 · Spec 18`, `초급 49 · 중급 53 · 고급 38`, 6대 트랙) 구축, 전 문항 정답·버그 코드·스켈레톤·라인해설·복잡도·엣지 케이스 140/140 통과.
- **📊 상단 접이식 · 자유 리사이즈 통합 텔레메트리 시트 (`Ctrl+I`)**: 상단 KPI 바 + 하단 10손가락 분석을 상단 단일 시트로 통합하고, 대칭 10지 바·취약 손가락 강조·히트맵 토글·드래그 크기 조절/더블클릭 초기화·`localStorage` 저장 지원.
- **🎛️ 통합 메뉴 (`Ctrl+K`) & 상단 네비게이션 정리**: 중복 메뉴 버튼 제거, 읽기 전용 브레드크럼, 이모지 제거 및 `손가락 구역` 용어 통일, 3-Way 설정 동기화, `KeyReflex-Studio.exe` `v1.6.0` 재빌드.

### `v1.5.0` — CodeLab 하이브리드 UX · AI 시대 6대 트랙(47레슨) · 손가락 IK 수정 · 웹 배포
- **🌐 GitHub Pages 공식 웹 배포**: `.nojekyll`, SVG 파비콘, OpenGraph 메타를 추가해 [웹 라이브 버전](https://manofkimchi08.github.io/keyreflex-studio/)으로 즉시 실행 가능.
- **⚡ CodeLab 하이브리드 UX ("Studio Pro")**: 상단 비관련 크롬 슬림화(`⚙️ 손·타건음` 토글) + 우측 단일 3-탭(`문제 개요` · `라인별 해설` · `테스트·콘솔`)으로 3중 스크롤바 제거 + `📖 넓게 보기` 2.1× 풀높이 확장(개요+해설 동시 표시) + 에디터↔해설 양방향 라인 동기화 + 합자 비활성화.
- **🤖 AI 시대 커리큘럼 대규모 확장 (총 47레슨 · 6대 트랙 · 초/중/고급 난이도 필터)**: `JS 17 · Python 15 · C 11 · 📜 스펙·설계 4`, `🔍 AI 코드 리뷰(Audit)` 모드, `⚖️ 시스템 설계 판단(ADR)`, `🔄 Before` 레거시 비교 카드, `🗺️ 실시간 SVG 다이어그램` 탑재.
- **🖐️ 2D 손가락 IK 왜곡 전면 수정 (`handRenderer.js?v=12.0`)**: 외곽 키 도달 시 소지·손가락 S-루프 뒤틀림 해결(120포즈 정밀 검증).
- **✅ 자동화 검증**: 하이브리드 UX E2E `11/11 PASS` · v1.5.0 전체 47레슨 E2E `13/13 PASS` 및 `KeyReflex-Studio.exe` 재빌드.

### `v1.4.0` — Tactile Mech Studio (Option B) UI/UX 전면 개편 & CodeLab Tri-Engine 통합 업그레이드
- **🎨 Tactile Mech Studio 테마**: 웜 매트 차콜(`#151419`) 스튜디오 섀시, 리세스드 OLED 메트릭 카드(`#100F14`), 엠버 오렌지(`#F97316`) · 스튜디오 틸(`#14B8A6`) 포인트 컬러 적용
- **⌨️ 3D 이중사출 PBT 키캡 & 아노다이징 섀시**: 오프화이트 알파열, 차콜 모디파이어, 엠버 오렌지 Enter 액센트, 리세스 스위치 플레이트 & 4코너 육각 나사 렌더링(캐노니컬 2D 벡터 손 기하 구조 100% 보존)
- **🌈 전 모드 오프라인 시맨틱 구문 강조**: Flow(`0.50` 미타건 vs `1.0` 완료 대비), Skeleton, Sandbox 실시간 백드롭(`<pre>`), 라인 해설 및 F1 모달 전역 컬러링
- **📐 CodeLab 슬림 바 & 드래그 스플릿 리사이저**: 1-Line 슬림 OLED 계기판으로 에디터 뷰포트 높이 확장(하단 키보드 동시 표시 유지), 좌우 스플릿 드래그 리사이저(`42%~74%` 저장 · 더블클릭 `58%`), 우측 패널 동시 가시성 + 접기(`▾`) 지원, 4-Tier 컬러 위계(`Teal/Blue/Purple/Amber`)
- **⚡ Tri-Engine & 커리큘럼 대규모 확장(25문제)**:
  - JavaScript 8문제 · Python 9문제 · C 8문제(Tier 1~4 각 최소 2문제 균형 배치)
  - C99 가상머신 비트마스크/시프트(`<<`, `>>`, `&`, `|`, `^`, `~`, 복합 대입), 쉼표 연산자, 역순·링버퍼 실행 지원
  - **자유 수정(Sandbox)** 모드 (`Tab`/`Shift+Tab` 4칸, `원본 복원`), **취약 코딩 기호 TOP 5** 통계 배지, **Pyodide WASM 상태 배지**, **갈축(Tactile)/적축(Linear)** 타건음 추가
  - 독립 실행형 [`KeyReflex-Studio.exe`](KeyReflex-Studio.exe) `v1.4.0` 재빌드 (`188개 CDP 자동 검증 통과`)

### `v1.1.1` — CodeLab 라인별 상세 해설 & 실시간 라인 힌트 바
- 전 과정 라인별 코드 정밀 분석(`L1..Ln`), 에디터 하단 실시간 라인 힌트 바, 복잡도 도출 근거, 실무 주의사항, `F1` 전체 해설 모달 탑재

### `v1.1.0` — KeyReflex CodeLab 3대 언어(JS, Python, C) 실시간 실행 환경
- JS 클로저, Pyodide WASM, 경량 C99 가상머신 탑재 및 Flow / Skeleton 듀얼 타이핑 + 실시간 테스트 자동 채점 구현

### `v1.0.0` — 최초 정식 릴리즈
- 2D 캐노니컬 벡터 손 가이드, 반응속도 & HW 입력 지연 측정, 10손가락 분석/히트맵, Web Audio 타건음, 단일 EXE 출시

---

## 📜 라이선스 (License)

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.
