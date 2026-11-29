# ⌨️ KeyReflex Studio (키리플렉스 스튜디오)

> **인체공학 2D 벡터 손 가이드 기반 키보드 반응속도 측정 & 한/영 타자 연습 스튜디오**  
> Ergonomic 2D Vector Hand Guide Typing Reflex & Latency Training Studio

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Live Web App](https://img.shields.io/badge/Live%20Web-GitHub%20Pages-14b8a6?logo=githubpages)](https://manofkimchi08.github.io/keyreflex-studio/)
[![Platform](https://img.shields.io/badge/Platform-Web%20%7C%20Windows-success.svg)](#)
[![Version](https://img.shields.io/badge/Release-v2.0.0-informational.svg)](https://github.com/ManofKimchi08/keyreflex-studio/releases)
[![UI Theme](https://img.shields.io/badge/Design-Minimal%20Studio%20v2.0%20(Dark%20%26%20Warm%20Light)-f97316.svg)](#)
[![Pure Vanilla](https://img.shields.io/badge/Tech-HTML5%20%7C%20SVG%20%7C%20Pyodide%20WASM-orange.svg)](#)

### 👉 [🌐 웹 브라우저에서 바로 실행하기 — KeyReflex Studio Live](https://manofkimchi08.github.io/keyreflex-studio/)

<img src="docs/images/minimal_v2_dark_codelab.png" alt="KeyReflex Studio v2.0.0 Minimal CodeLab 화면" width="950" />

</div>

---

## ✨ v2.0.0 주요 신기능 (미니멀리즘 UI v2.0 · 웜 라이트 · 스니펫 160선 · CodeLab 200코스)

- **🎨 미니멀리즘 UI v2.0 전면 재구축 & 듀얼 테마 (`스튜디오 다크` / `웜 라이트`)**:
  - **완벽 대칭 1줄 헤더**: 좌측 `● keyreflex` — 정중앙 **`순발력 · 자리 · 단어 · 문장 · 스니펫 · 코드`** — 우측 단일 **`설정`** 팝오버로 집중력을 방해하는 테두리와 장식을 제거했습니다.
  - **모노크롬 스포트라이트 가상 키보드 + 슬라이드 사이드바 (`Ctrl+B`)**: 활성 목표 키만 고대비 오렌지 + 백색 각인으로 스포트라이트 강조하며, `설정` 팝오버·사이드바에서 테마·손가락 구역·히트맵·자판·통계 시트·HW 진단을 즉시 제어할 수 있습니다.
- **⚡ 실전 · 기초 1줄 스니펫 타자 모드 (`스니펫` 탭 · `160`선 · [`snippetPack.js`](js/snippetPack.js))**:
  - `기초 구문(32)` · `Git · CLI(32)` · `SQL 쿼리(28)` · `TS · 모던웹(28)` · `Python · 서버/Go/Rust(20)` · `보안 · 정규식(20)` 6개 카테고리로 매일 입력하는 실무 1줄 문법·명령어를 영문 자판 자동 고정 상태로 훈련합니다.
- **📚 CodeLab `140 → 200`코스 확장 & `보안·방어(security)` 7번째 트랙 신설 (`+60`레슨)**:
  - **신규 팩 2종**: 기초 탄탄 보강 팩 [`curriculumFoundationsPack.js`](js/curriculumFoundationsPack.js) (`+24` 초급) · AI 시대 실무/보안/관측성 팩 [`curriculumPracticalEraPack.js`](js/curriculumPracticalEraPack.js) (`+36` 중/고급)
  - **언어 (200)**: `JavaScript 64` · `Python 60` · `C99 48` · `Spec/DSL 28`
  - **난이도 (200)**: `초급 73` · `중급 73` · `고급 54`
  - **7대 트랙 (200)**: `알고리즘 73` · `시스템 설계 26` · `AI·RAG 25` · `설계·아키텍처 21` · **`보안·방어 19`** · `스펙·다이어그램 19` · `리팩터링 17`
- **🛡️ 코드 리뷰 보안 · 성능 · 접근성 하드닝**:
  - JS 무중괄호 무한루프 `__tick()` 가드 & 정규식 리터럴 파서, C99 가상 메모리 경계(`Segmentation Fault`), `SpecEngine` ReDoS 패턴 차단, `HandRenderer` rAF 유휴 시 DOM 쓰기 `0`회 최적화, 모달 포커스 트랩 및 ARIA 적용 (`audit_all_200_lessons.py` **200/200 PASS** · `verify_code_review_fixes.py` **19/19 PASS**).

<div align="center">

| 🌑 스튜디오 다크 · CodeLab 200코스 | ☀️ 웜 라이트 · CodeLab 200코스 |
| :---: | :---: |
| <img src="docs/images/minimal_v2_dark_codelab.png" alt="스튜디오 다크 CodeLab v2.0 화면" width="460" /> | <img src="docs/images/minimal_v2_light_codelab.png" alt="웜 라이트 CodeLab v2.0 화면" width="460" /> |
| 보더리스 단일 캔버스 · 인라인 1줄 툴바 · 7대 트랙(보안·방어 포함) & 200코스 | 웜 페이퍼 세라믹 라이트 테마 · 모노크롬 키보드 & 고대비 시맨틱 하이라이팅 |

| 💻 스튜디오 다크 · 실전 스니펫 160선 | ☀️ 웜 라이트 · 실전 스니펫 160선 |
| :---: | :---: |
| <img src="docs/images/minimal_v2_dark_snippets.png" alt="스튜디오 다크 스니펫 모드 화면" width="460" /> | <img src="docs/images/minimal_v2_light_snippets.png" alt="웜 라이트 스니펫 모드 화면" width="460" /> |
| 6개 실전/기초 카테고리 필터 · 한국어 역할 배지 · 영문 자동 고정 & 취약 기호 연동 | 웜 라이트 캔버스 위 고정폭 코드 스니펫 타자 & 오렌지 스포트라이트 손 가이드 |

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

### 3. 💻 KeyReflex CodeLab: 4대 언어(JavaScript, Python, C99, Spec/DSL) 실시간 실행 · 200코스 스튜디오
단순한 텍스트 입력을 넘어 **실제 동작하는 프로그래밍 언어·시스템 설계 스펙의 구문 감각, 200개 실전 알고리즘/보안/AI·실무 문제, 그리고 브라우저 내 즉시 실행 및 테스트 케이스 자동 채점**을 하나로 통합한 인터랙티브 코드 훈련 환경입니다.

<div align="center">
<img src="docs/images/codelab_main.png" alt="KeyReflex CodeLab 실행 화면" width="950" />
</div>

- **Tri-Engine 인브라우저 샌드박스 (Zero Configuration)**:
  - **🟡 JavaScript (ES6+)**: Function 클로저 샌드박스 및 콘솔 가로채기로 즉시 채점
  - **🐍 Python 3**: Pyodide WebAssembly(WASM) 기반 완전한 인브라우저 파이썬 인터프리터 구동
  - **🔷 C 언어**: 브라우저 내장 경량 C99 가상머신으로 포인터 연산(`*a = *b`), 배열 순회, 문자열 조작 즉시 실행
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
- **7대 트랙 · 3단계 난이도 · 200개 체계적 실전 커리큘럼 (총 200개 실습 문제: JS 64 · Python 60 · C 48 · Spec 28)**:
  - **난이도**: 초급(**73**) · 중급(**73**) · 고급(**54**) — 기초 안전 파싱/비트 연산부터 SSRF/펜싱 토큰/멀티에이전트 아키텍처까지 단계별 확장
  - **7개 트랙**: 알고리즘(**73**) · 시스템 설계(**26**) · AI·RAG(**25**) · 설계·아키텍처(**21**) · **보안·방어(**19**)** · 스펙·다이어그램(**19**) · 리팩터링(**17**)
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
| **`Ctrl + B`** | 전역 스튜디오 | 슬라이드 오버 탐색 사이드바 열기·접기 |
| **`Ctrl + K`** | 전역 스튜디오 | 통합 메뉴(모드/200코스/160스니펫/설정) 열기·닫기 및 실시간 검색 포커스 |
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

### 4. 🎯 체계적인 8가지 연습 모드
1. **⚡ 순발력 측정 (5회)**: 무작위 점등 키를 가장 빠른 반응속도로 타건하는 정밀 리플렉스 테스트.
2. **🔥 30초 연속 리플렉스**: 30초 동안 콤보를 유지하며 최고 반응속도와 정타율을 측정하는 챌린지.
3. **🔧 키보드 HW 반응 측정**: 스위치 작동점 및 소프트웨어 인풋 랙을 심층 분석하는 하드웨어 벤치마크.
4. **🎯 자리 연습**: 홈 로우(기본자리), 윗자리(상단열), 아랫자리(하단열), 소지·약지 집중 훈련 선택 연습.
5. **📝 낱말 연습**: 개발자 필수 영단어, 일상 빈출 영단어 등 테마별 단어 타자 연습.
6. **📜 짧은 글 연습**: 소나기, 메밀꽃 필 무렵, 윤동주 시 등 한국 대표 문학 명작 타이핑.
7. **🧾 스니펫 연습 (160선)**: 기초 구문(JS/Python/C/CSS), Git·Docker·K8s·Shell CLI, SQL 윈도우/인덱스, TypeScript·React 훅, Python 서버/Go/Rust, 보안 헤더·정규식 1줄 집중 훈련.
8. **💻 코드 연습 (CodeLab)**: JavaScript, Python, C99, Spec/DSL 200코스(7대 트랙) 실시간 타자(Flow / 빈칸 Skeleton / 자유 수정 Sandbox / AI 리뷰 Audit) 및 자동 채점.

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
- **핵심 기능 오프라인 작동**: 타자 연습·반응속도·JavaScript·C99 모드는 네트워크 없이 로컬에서 100% 즉시 실행 (Python 모드는 Pyodide WASM 로드를 위해 최초 실행 시 네트워크 필요).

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
├── .nojekyll                           # GitHub Pages 정적 자산 고속 서빙 설정
├── docs/
│   ├── RELEASE_v2.0.0.md               # v2.0.0 릴리즈 노트 & 스크린샷 문서
│   ├── RELEASE_v1.6.0.md               # v1.6.0 릴리즈 노트 & 스크린샷 문서
│   ├── RELEASE_v1.5.0.md               # v1.5.0 릴리즈 노트 & 스크린샷 문서
│   ├── RELEASE_v1.4.0.md               # v1.4.0 릴리즈 노트
│   └── images/                         # README 및 릴리즈 문서용 고해상도 스크린샷
├── js/
│   ├── app.js                          # 핵심 훈련 모드 상태 머신, 스니펫/CodeLab 엔진, 통합 메뉴 & 텔레메트리
│   ├── data.js                         # ANSI 쿼티 & 두벌식 키보드 레이아웃, 한글 자모 데이터셋
│   ├── snippetPack.js                  # 실전·기초 1줄 스니펫 160선 (6개 카테고리)
│   ├── handRenderer.js                 # 모노크롬 스포트라이트 3D 키캡 SVG & 반투명 2D 손 IK 렌더러
│   ├── sound.js                        # Web Audio API 기반 기계식/무접점 타건 합성음 엔진
│   ├── codeCurriculum.js               # 기본 알고리즘 커리큘럼 (JS, Python, C)
│   ├── codeCurriculumExtras.js         # AI 시대 트랙 · 기본 64레슨 확장 & ADR/Audit 데이터
│   ├── curriculumBeginnerPack.js       # 자체 제작 초급 모듈 팩 (+30레슨)
│   ├── curriculumIntermediatePack.js   # 자체 제작 중급 모듈 팩 (+22레슨)
│   ├── curriculumAdvancedPack.js       # 자체 제작 고급 모듈 팩 (+24레슨)
│   ├── curriculumFoundationsPack.js    # 기초 탄탄 보강 팩 (+24 초급 레슨)
│   ├── curriculumPracticalEraPack.js   # AI 시대 실무·보안·신뢰성 팩 (+36 중/고급 레슨)
│   ├── specEngine.js                   # 실시간 Mermaid → SVG 다이어그램 렌더러 & JSON 스키마 검증기
│   └── codeRunner.js                   # 인브라우저 4언어(JS, Pyodide WASM, C99, Spec) 실행 샌드박스
├── index.html                          # 메인 인터페이스 (Minimal Studio v2.0 · 6탭 헤더 · 설정 팝오버)
├── styles.css                          # Minimal Studio v2.0 · 스튜디오 다크 & 웜 라이트 테마 스타일시트
├── KeyReflex-Studio.exe                # 원클릭 무설치 단일 독립 데스크톱 실행 파일 (v2.0.0)
├── LICENSE                             # MIT 라이선스
└── README.md                           # 종합 프로젝트 문서
```

---

## 🛠️ 기술 스택 (Tech Stack)

- **UI & Visualization**: Pure HTML5, Tactile Mech Studio SVG (3D Double-Shot PBT Keycaps + Canonical 2D Vector Hands), Dynamic Flowchart SVG, CSS3 Variables
- **Interaction & Physics**: Vanilla JavaScript (ES6+), Axial Control-Point IK, RequestAnimationFrame (60fps)
- **Execution Engines**: JS Closure Sandbox, Pyodide 0.26.4 WebAssembly (Python 3), Built-in C99 Transpiler/VM, JSON Schema & Diagram DSL Grader
- **Audio & Hosting**: HTML5 Web Audio API, GitHub Pages Static Hosting, C# (.NET Framework) App-Mode Launcher

---

## 📋 업데이트 히스토리 (Changelog)

### `v2.0.0` — 미니멀리즘 UI v2.0 전면 재구축 · 웜 라이트 테마 · 스니펫 160선 · CodeLab 200코스
- **🎨 미니멀리즘 UI v2.0 & 듀얼 테마(`스튜디오 다크` / `웜 라이트`)**: 완벽 대칭 1줄 헤더(`● keyreflex` · 6탭 · 단일 `설정` 팝오버), 모노크롬 스포트라이트 가상 키보드 + 반투명 2D 손 가이드, `Ctrl+B` 슬라이드 사이드바, 클린 2단 CodeLab 워크스페이스 적용.
- **⚡ 실전 · 기초 1줄 스니펫 160선 (`스니펫` 탭)**: [`snippetPack.js`](js/snippetPack.js) 기반 6개 카테고리(`basics`, `cli`, `sql`, `ts_web`, `py_sys`, `sec_regex`), 영문 자판 자동 고정·복원, 한국어 요약 배지, `Ctrl+K` 통합 검색 지원.
- **📚 CodeLab `140 → 200`코스 확장 & `보안·방어(security)` 7번째 트랙 신설**: [`curriculumFoundationsPack.js`](js/curriculumFoundationsPack.js)(+24 초급) · [`curriculumPracticalEraPack.js`](js/curriculumPracticalEraPack.js)(+36 중/고급) 추가 (`JS 64 · Python 60 · C99 48 · Spec 28`, 7트랙, `200/200` 전수 실행·버그·스켈레톤·라인해설 검증 완료).
- **🛡️ 코드 리뷰 하드닝 & `.exe` `v2.0.0` 재빌드**: JS 무중괄호 루프/정규식 리터럴 토크나이저, C99 가상 메모리 경계(`Segmentation Fault`), `SpecEngine` ReDoS 차단, `HandRenderer` rAF 유휴 쓰기 0회 최적화, 모달 포커스 트랩/ARIA 및 SHA-256 캐시 태그 기반 16개 리소스 내장 `KeyReflex-Studio.exe` 재빌드.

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
