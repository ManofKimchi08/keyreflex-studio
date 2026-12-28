## 🌐 KeyReflex Studio v2.2.0 — SQL·Regex 6언어 확장 · 보안 트랙 240코스 · 단축키 리플렉스 · 데일리 3분 루틴 · 긴 글/약점 드릴

이번 **`v2.2.0`** 릴리즈는 CodeLab에 **SQL(Pyodide SQLite 3.39.0 WASM)** · **Regex(실시간 매치/캡처 하이라이터)** 2개 언어를 추가해 **6언어 · 8트랙 · 240코스** 체제로 확장하고, **보안·방어 코딩 트랙(+25코스)**, **IDE·터미널 단축키 리플렉스(32선)**, **데일리 3분 루틴 & 연속 스트릭**, **맞춤 약점 집중 드릴**, **긴 글(문단 호흡) 32편 & 짧은 글 221문장**, 그리고 **코드 스니펫 160선 한국어 1줄 플래시카드(`desc`)**까지 한 번에 추가한 대규모 콘텐츠 업데이트입니다.

- 🌐 **웹에서 바로 실행하기**: **[https://manofkimchi08.github.io/keyreflex-studio/](https://manofkimchi08.github.io/keyreflex-studio/)** (설치 불필요 · 최신 브라우저 즉시 실행)
- 💻 **Windows 무설치 앱**: 아래 Assets에서 [`KeyReflex-Studio.exe`](https://github.com/ManofKimchi08/keyreflex-studio/releases/download/v2.2.0/KeyReflex-Studio.exe) 다운로드 (`v2.2.0` 21개 리소스 내장 번들)

---

### ✨ 주요 하이라이트

#### 1. SQL (`20`코스) · Regex (`15`코스) 신규 언어 & 실시간 프리뷰 ([`js/curriculumSqlRegexPack.js`](https://github.com/ManofKimchi08/keyreflex-studio/blob/v2.2.0/js/curriculumSqlRegexPack.js), [`js/codeRunner.js`](https://github.com/ManofKimchi08/keyreflex-studio/blob/v2.2.0/js/codeRunner.js))
- **SQL (`20`코스 · `data_query` 트랙)**: Pyodide `sqlite3` `3.39.0` 인메모리 WASM 런타임을 연동해 테스트마다 깨끗한 스키마와 시드 데이터를 생성해 실행합니다. `CTE`, `ROW_NUMBER`, `DENSE_RANK`, `LAG`, `LEFT JOIN`/`EXISTS`, `HAVING` 등을 지원하며 우측 패널에 **실시간 스키마·샘플 데이터 테이블 카드**를 표시합니다.
- **Regex (`15`코스 · `data_query` 트랙)**: `test` / `matchAll` / `groups` / `replace` 4가지 모드를 검증하며, 우측 패널에 **실시간 매칭 하이라이트(`.regex-hit`) & 캡처 그룹(`$1`, `$2`) 배지**를 제공합니다.
- 빈칸(`Skeleton`) 모드에서도 미입력 빈칸에 대해 목표 매치/캡처를 미리 보여주며, 사용자가 입력을 시작하는 즉시 라이브 패턴으로 전환됩니다. `SpecEngine.isUnsafeRegexPattern` ReDoS 보안 가드는 엄격하게 유지합니다.

#### 2. 보안·방어 코딩 트랙 (`track: 'security'`, +25코스) → 6언어 · 8트랙 · 240코스 ([`js/curriculumSecurityPack.js`](https://github.com/ManofKimchi08/keyreflex-studio/blob/v2.2.0/js/curriculumSecurityPack.js))
- **언어별 추가**: `JavaScript +8` · `Python +8` · `C99 +6` · `Spec/ADR +3`
- **총 언어 분포 (240)**: `JavaScript 66` · `Python 60` · `C99 50` · `Spec/SVG 29` · `SQL 20` · `Regex 15`
- **난이도 분포 (240)**: `초급 76` · `중급 102` · `고급 62`
- **8대 트랙 분포 (240)**: `algorithm 66` · `data_query 35` · `spec 26` · `ai 25` · `security 25` · `system_design 23` · `architecture 22` · `refactoring 18`
- **주요 보안 주제**: 프로토타입 오염/오픈 리다이렉트/ORDER BY 화이트리스트/CSRF Origin/JWT `alg:none`/MCP 도구 정책 게이트(JS), 웹훅 HMAC-SHA256 & 리플레이 방어/XXE/ReDoS/시크릿 스캐너/멀티테넌트 RAG ACL(Python), 정수 덧셈·곱셈 오버플로/`strlcpy`/TLV Over-Read/링버퍼/스택 카나리(C99), 엄격 CSP/AI Agent 권한 스키마/mTLS 토큰 교환 시퀀스(Spec/ADR).

#### 3. IDE·터미널 단축키 리플렉스 32선 (`reflex_shortcut`) & 코드 스니펫 160선 플래시카드 ([`js/handRenderer.js`](https://github.com/ManofKimchi08/keyreflex-studio/blob/v2.2.0/js/handRenderer.js), [`js/sentenceContentPack.js`](https://github.com/ManofKimchi08/keyreflex-studio/blob/v2.2.0/js/sentenceContentPack.js))
- **단축키 리플렉스 (`32`선)**: `에디터 편집(12)` · `탐색·패널(10)` · `터미널·셸(10)` · `암기 모드` 지원. `setTargetCombo()`로 다중 키 코드(`Ctrl + P`, `Ctrl + Enter` 등)를 가상 키보드에 동시 점등하며, 브라우저 충돌 단축키(`Ctrl+W/T/N/R/L/Tab`, `Alt+F4`)를 제외하고 연습 중 전역 모달(`Ctrl+B/K`) 오동작을 차단합니다.
- **스니펫 160선 한국어 1줄 설명(`desc`) 플래시카드**: `code_snippets` 160선 전체의 원문 ASCII 타건 텍스트를 유지한 채 상단 배지에 한국어 1줄 요약 설명을 연결했습니다.

#### 4. 맞춤 약점 집중 드릴 (`practice_weakness`) & 데일리 3분 루틴 (`daily_routine`)
- **맞춤 약점 집중 드릴**: 누적 통계(`stats.symbols`, `stats.fingers`)를 분석해 `통합 약점` / `취약 기호` / `취약 손가락`을 적응형으로 출제하며, `setSubOption` 전환 시 한/영 모드를 자동으로 동기화합니다.
- **데일리 3분 루틴**: 1단계(순발력/리플렉스) → 2단계(취약 기호 스니펫 3개) → 3단계(CodeLab) 완주 흐름을 안내하고 `localStorage` 기반 연속 달성 스트릭 배지를 표시합니다.

#### 5. 짧은 글 221문장 확장 (`tech` 카테고리) & 긴 글(문단 호흡) 32편 (`practice_long`)
- **짧은 글 (`221`문장)**: 한국어 `117`문장 + 영어 `104`문장(순수 ASCII)으로 확장하고, 개발·실무 **`tech`** 카테고리 필터(`한 +30`, `영 +30`)를 추가했습니다.
- **긴 글 (`32`편)**: 한국어 `16`편 + 영어 `16`편(각 `문학` 8 + `테크 아티클` 8, 4줄 문단 구성). 선택형 `1분`/`3분` 타이머와 문단 완주 요약 바를 지원합니다.

---

### 📸 v2.2.0 신규 기능 미리보기

| SQL CodeLab (SQLite WASM · 스키마 테이블) | Regex CodeLab (실시간 매칭 · 캡처 배지) |
| :---: | :---: |
| ![SQL CodeLab v2.2.0](https://raw.githubusercontent.com/ManofKimchi08/keyreflex-studio/v2.2.0/docs/images/v220_sql_codelab.png) | ![Regex CodeLab v2.2.0](https://raw.githubusercontent.com/ManofKimchi08/keyreflex-studio/v2.2.0/docs/images/v220_regex_codelab.png) |

| IDE·터미널 단축키 리플렉스 32선 (`reflex_shortcut`) | 긴 글(문단 호흡) 32편 (`practice_long`) |
| :---: | :---: |
| ![단축키 리플렉스 v2.2.0](https://raw.githubusercontent.com/ManofKimchi08/keyreflex-studio/v2.2.0/docs/images/v220_shortcut_reflex.png) | ![긴 글 연습 v2.2.0](https://raw.githubusercontent.com/ManofKimchi08/keyreflex-studio/v2.2.0/docs/images/v220_long_passage.png) |

---

### ✅ 자동화 품질 검증 요약 (`v2.2.0`)
- **`audit_v220_all_contents.py`**: **ALL PASS** (`total_failures: 0` · 240/240 고유 ID 및 언어/트랙/난이도 분포, 240/240 정답 구현 PASS(SQLite WASM 20/20 · Regex 15/15 포함), 240/240 Audit 결함 코드 FAIL 확인, Skeleton 무손실 복원, 전 줄 `lineByLine` 일치, 160 스니펫 플래시카드, 221 문장 `tech` 필터, 32 긴 글 완주, 약점 드릴 진단·한/영 전환, 32 단축키 다중 키 하이라이트 및 모달 차단, 데일리 3분 루틴 1→2→3→완료 및 스트릭 증가, 6개 크롬 컨테이너 이모지 0건, 런타임 에러 0건)
- **`verify_workbench_and_theme.py`**: **ALL PASS** (`total_failures: 0` · 슬라이드 오버 사이드바 레이아웃 시프트 0, 인라인 모드 전환, 웜 라이트 4-Way 동기화·영구 저장·기본값 복원)
- **`verify_code_review_fixes.py`**: **ALL PASS** (`total_failures: 0` · `KeyReflex-Studio.exe` `v2.2.0` 21개 내장 리소스 추출, JS/C99/SpecEngine 보안 가드, rAF 유휴 0회 DOM 쓰기, 모달 ARIA 및 포커스 복원)
