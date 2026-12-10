## 🌐 KeyReflex Studio v2.1.0 — 화면 정돈 UX 리팩토링 · 5분할 CSS 디자인 시스템 · 한 줄 코드/CLI 160선 · 실무 CodeLab 180코스

이번 **`v2.1.0`** 릴리즈는 복잡한 상단·패널·모달 크롬을 덜어내는 **화면 정돈 5대 UX 리팩토링**과 **번들러 없는 5분할 CSS 디자인 시스템**, **스포트라이트 3D 가상 키보드 기본값**, **한 줄 실무 코드·CLI 160선 모드(`practice_snippets`)**, 그리고 **실무형 CodeLab +40코스 확장(`140 → 180코스`)** 및 샌드박스 보안·성능 하드닝까지 한 번에 담은 메이저 업데이트입니다.

- 🌐 **웹에서 바로 실행하기**: **[https://manofkimchi08.github.io/keyreflex-studio/](https://manofkimchi08.github.io/keyreflex-studio/)** (설치 불필요 · 최신 브라우저 즉시 실행)
- 💻 **Windows 무설치 앱**: 아래 Assets에서 [`KeyReflex-Studio.exe`](https://github.com/ManofKimchi08/keyreflex-studio/releases/download/v2.1.0/KeyReflex-Studio.exe) 다운로드 (`v2.1.0` 18개 리소스 내장 번들)

---

### ✨ 주요 하이라이트

#### 1. 화면 정돈 5대 UX 개선 & 슬라이드 오버 워크벤치 (`Ctrl+B`) + 듀얼 테마 (`스튜디오 다크` / `웜 라이트`)
- **스포트라이트 3D 가상 키보드 기본값**: 기본 상태에서 알록달록한 10지 구역 컬러와 하단 범례(`keyboard-legend-row`)를 숨기고(`body.zones-off`), **다음 입력할 목표 키 1개만 집중 조명**합니다(우측 상단 `설정` 팝오버에서 언제든 `손가락 구역 컬러` ON/OFF 전환 가능).
- **상단 CodeLab 코스 피커 & `‹` / `›` 이전·다음 이동**: `practice_code` 모드에서 상단 헤더에 `[언어 / 코스 제목 · 난이도 1/58 ▾]` 코스 피커와 `‹` / `›` 즉시 이동 버튼을 배치해 클릭 한 번으로 이전/다음 코스를 오갑니다.
- **3열 풀폭 코스 브라우저 (`Ctrl+K`) & 슬림 설정 시트**: 모달 우측의 중복 퀵 설정 도크를 걷어내고 상단 가로 스코프 탭 + **3열 풀폭 코스 그리드**로 개편했으며, 빠른 설정은 우측 상단 슬림 설정 팝오버로 일원화했습니다.
- **일반 연습 인라인 모드·범위 전환 바**: 사이드바를 열지 않고도 스테이지 상단 `.clean-stage-bar`에서 `순발력 / 30초 리플렉스 / HW 진단` 및 `자리 / 낱말 / 문학 짧은 글 / 한 줄 코드·CLI`와 하위 범위 칩을 즉시 전환합니다.
- **장식 이모지 제거 & 1줄 우측 패널 헤더/언더라인 탭**: 툴바·탭·상태 배지의 이모지를 정리하고, 우측 패널 제목·티어/복잡도를 **1줄 통합 헤더**로 압축했으며, 탭은 깔끔한 언더라인 스타일로 통일했습니다. `Ctrl+B`로 언제든 화면 위를 덮는 슬라이드 오버 워크벤치 사이드바와 `스튜디오 다크` / `웜 라이트` 테마를 전환할 수 있습니다.

#### 2. 번들러 없는 5분할 CSS 모듈 & 3계층 시맨틱 토큰 아키텍처 (`css/*.css`)
단일 4,000+줄 `styles.css`를 역할별 5개 모듈로 분리하고 `:root`(스튜디오 다크)와 `body.theme-warm-light`(웜 라이트) 3계층 시맨틱 토큰 및 공용 UI 프리미티브(`.ui-btn`, `.ui-seg`, `.ui-badge`)로 정비했습니다.
- [`css/tokens.css`](https://github.com/ManofKimchi08/keyreflex-studio/blob/v2.1.0/css/tokens.css) · [`css/primitives.css`](https://github.com/ManofKimchi08/keyreflex-studio/blob/v2.1.0/css/primitives.css) · [`css/shell.css`](https://github.com/ManofKimchi08/keyreflex-studio/blob/v2.1.0/css/shell.css) · [`css/practice.css`](https://github.com/ManofKimchi08/keyreflex-studio/blob/v2.1.0/css/practice.css) · [`css/codelab.css`](https://github.com/ManofKimchi08/keyreflex-studio/blob/v2.1.0/css/codelab.css)

#### 3. 한 줄 실무 코드·CLI 160선 (`practice_snippets`) & 실무 CodeLab 180코스 (`+40레슨`)
- **한 줄 실무 코드·CLI 160선** ([`js/data.js`](https://github.com/ManofKimchi08/keyreflex-studio/blob/v2.1.0/js/data.js)):
  - 100% 표준 출력 ASCII(`0x20~0x7E`) 기반 1줄 명령어/코드 **160선**을 4대 카테고리(`Git·Docker·CLI 36` · `TS·React·JS 40` · `Python·AI 36` · `SQL·Rust·Go 48`)로 탑재했습니다.
  - 진입 시 영문 자판(`EN`) 자동 고정 및 다른 모드 복귀 시 기존 한/영 설정 자동 복원을 지원합니다.
- **실무 CodeLab +40코스 확장 (`140 → 180코스`)** ([`js/curriculumPracticalPack.js`](https://github.com/ManofKimchi08/keyreflex-studio/blob/v2.1.0/js/curriculumPracticalPack.js)):
  - **언어 분포 (180)**: `JavaScript 58`(+12) · `Python 52`(+10) · `C99 44`(+10) · `Spec/SVG 26`(+8)
  - **난이도 분포 (180)**: `초급 59` · `중급 73` · `고급 48`
  - **6대 트랙 (180)**: `알고리즘 66` · `AI·RAG 25` · `시스템 설계 23` · `아키텍처 22` · `리팩토링 18` · `스펙·다이어그램 26`
  - **주요 실무 주제**: XSS HTML 이스케이퍼, `.env` 파서, PII 로그 마스킹, QueryString/SemVer/RFC-4180 CSV 파서, 상수 시간 비교(`memeq`), JWT 클레임·Scope 가드, SSE 델타 병합기, LLM 컨텍스트 예산 트리머·코사인 Top-K·웹훅 리플레이 가드·Cron 확장기·Smooth Weighted Round-Robin, C99 RGB888→RGB565 비트 패커·UART XOR·CRC-16/CCITT-FALSE·8바이트 정렬 Arena 할당기, RFC 7807 / OAuth 2.0 PKCE / Saga 보상 / Transactional Outbox / AI 게이트웨이 페일오버 Live SVG & ADR.

#### 4. 샌드박스 보안 · 성능 · 접근성 코드 리뷰 하드닝
- **`js/codeRunner.js`**: JS 중괄호 없는 `while`/`for`/`do...while` 무한 루프 `__tick()` 가드 및 정규식 리터럴 토크나이저 보강, C99 가상 메모리 상한(`65,536`) 및 음수/범위 초과 인덱스 `Segmentation Fault` 방어.
- **`js/specEngine.js`**: 중첩 수량자 ReDoS 패턴 사전 차단 및 웜 라이트 시퀀스/플로우차트 SVG 고대비 CSS 변수(`.spec-svg-msg-text` 등) 적용.
- **`js/handRenderer.js` · `js/sound.js` · `js/app.js`**: 유휴 시 rAF DOM 쓰기 `0`회 수렴 최적화, Web Audio 노드 `onended` 정리, 비동기 실행 시퀀스 토큰(`_execSeq`) 경쟁 상태 방지, `escapeHtml()` XSS 방어, 모달 `aria-modal` & 포커스 트랩/복원, SHA-256 해시 태그 기반 [`KeyReflex-Studio.exe`](https://github.com/ManofKimchi08/keyreflex-studio/releases/download/v2.1.0/KeyReflex-Studio.exe) 런처 적용.

---

### 📸 화면 정돈 UX v2.1.0 미리보기

| 스튜디오 다크 · CodeLab 180코스 | 웜 라이트 · CodeLab 180코스 |
| :---: | :---: |
| ![스튜디오 다크 CodeLab v2.1.0](https://raw.githubusercontent.com/ManofKimchi08/keyreflex-studio/v2.1.0/docs/images/v210_decluttered_dark_codelab.png) | ![웜 라이트 CodeLab v2.1.0](https://raw.githubusercontent.com/ManofKimchi08/keyreflex-studio/v2.1.0/docs/images/v210_decluttered_light_codelab.png) |

| 한 줄 실무 코드·CLI 160선 (`practice_snippets`) | 3열 풀폭 180코스 브라우저 (`Ctrl+K`) |
| :---: | :---: |
| ![한 줄 코드 CLI 160선 v2.1.0](https://raw.githubusercontent.com/ManofKimchi08/keyreflex-studio/v2.1.0/docs/images/v210_snippets_practice.png) | ![3열 180코스 브라우저 v2.1.0](https://raw.githubusercontent.com/ManofKimchi08/keyreflex-studio/v2.1.0/docs/images/v210_course_browser_180.png) |

---

### ✅ 자동화 품질 검증 요약 (`v2.1.0`)
- **`audit_all_180_lessons.py`**: **180/180 전수 PASS** (`total_failures: 0` · JS 58 / Pyodide WASM 52 / C99 44 / Spec 26 정답 실행, Audit 버그 결함 재현, Skeleton 무손실 복원, 비공백 전 줄 `lineByLine` 1:1 일치, 복잡도 일치, 160개 순수 ASCII 스니펫 전환·완료·한글 복원, 5개 CSS 모듈 로드, 스포트라이트 키보드 기본값 및 3열 브라우저 검증)
- **`verify_workbench_and_theme.py`**: **ALL PASS** (`total_failures: 0` · 슬라이드 오버 사이드바 레이아웃 시프트 0, 인라인 4모드 전환, 웜 라이트 4-Way 동기화·영구 저장·기본값 복원, 이모지 0건)
- **`verify_code_review_fixes.py`**: **19/19 PASS** (`total_failures: 0` · `KeyReflex-Studio.exe` 18개 내장 리소스 추출, JS/C99/SpecEngine 보안 가드, rAF 유휴 0회 DOM 쓰기, 모달 ARIA 및 포커스 복원)
