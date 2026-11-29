## KeyReflex Studio v2.0.0 — 미니멀리즘 UI v2.0 · 웜 라이트 테마 · 실전 스니펫 160선 · CodeLab 200코스(7트랙)

이번 **`v2.0.0`** 릴리즈는 UI를 테두리 없는 단일 캔버스 **미니멀리즘 v2.0**으로 전면 재구축하고(**스튜디오 다크 / 웜 라이트** 듀얼 테마 + 슬라이드 사이드바), **실전·기초 1줄 스니펫 160선 모드**와 **CodeLab 200코스(7대 트랙 · 보안·방어 트랙 신설)** 확장 및 전면 코드 리뷰 보안·성능 하드닝을 모두 담아낸 메이저 업그레이드입니다.

- 🌐 **웹에서 바로 실행하기**: **[https://manofkimchi08.github.io/keyreflex-studio/](https://manofkimchi08.github.io/keyreflex-studio/)** (설치 불필요 · 최신 브라우저 즉시 실행)
- 💻 **Windows 무설치 앱**: 아래 Assets에서 [`KeyReflex-Studio.exe`](https://github.com/ManofKimchi08/keyreflex-studio/releases/download/v2.0.0/KeyReflex-Studio.exe) 다운로드 (`v2.0.0` 16개 리소스 내장 번들)

---

### ✨ 주요 하이라이트

#### 1. 미니멀리즘 UI v2.0 전면 재구축 & 듀얼 테마 (`스튜디오 다크` / `웜 라이트`)
- **완벽 대칭 1줄 상단 헤더**: 좌측 **`● keyreflex`** — 정중앙 **`순발력 · 자리 · 단어 · 문장 · 스니펫 · 코드`** (6탭) — 우측 단일 **`설정`** 팝오버 버튼으로 상단 크롬을 최소화했습니다.
- **모노크롬 스포트라이트 가상 키보드 + 반투명 2D 손 가이드**: 평상시 키캡을 차분한 단색 톤으로 정돈하고, 타건해야 할 활성 키만 고대비 오렌지 + 백색 각인으로 스포트라이트 강조합니다(구역 컬러·히트맵·자판·테마·통계 시트·HW 진단은 `설정` 팝오버 및 `Ctrl+B` 슬라이드 사이드바에서 즉시 제어).
- **클린 2단 CodeLab 워크스페이스**: 인라인 1줄 툴바(`JS / Python / C / Spec`, 트랙/코스 드롭다운, `‹`/`›` 이동, `Flow / 빈칸 / 자유 / 리뷰`, `키보드 숨김`, `초기화`, `실행`)로 한 화면(`1440×920`) 안에 에디터·해설·테스트·키보드가 스크롤 넘침 없이 깔끔하게 배치됩니다.

#### 2. 실전 · 기초 1줄 스니펫 타자 모드 (`스니펫` 탭 · 총 160선)
[`snippetPack.js`](https://github.com/ManofKimchi08/keyreflex-studio/blob/v2.0.0/js/snippetPack.js)에 **100% 표준 출력 ASCII(`0x20~0x7E`) 1줄 코드·명령어·쿼리·정규식 160선**을 탑재했습니다.

- **6대 카테고리 (160선)**: `기초 구문(basics 32)` · `Git · CLI(cli 32)` · `SQL 쿼리(sql 28)` · `TS · 모던웹(ts_web 28)` · `Python · 서버/Go/Rust(py_sys 20)` · `보안 · 정규식(sec_regex 20)`
- **실전 훈련 UX**: 모드 진입 시 영문 자판(`EN`) 자동 고정 및 이탈 시 한/영 설정 복원, 한국어 핵심 역할 배지(`언어 · 설명`) 표시, 취약 기호(`{ } [ ] ; = & |`) 통계 연동 및 `Ctrl+K` 통합 검색 즉시 이동을 지원합니다.

#### 3. CodeLab `140 → 200`코스 확장 & `보안·방어(security)` 7번째 트랙 신설
기초(Foundations) 보강 팩 [`curriculumFoundationsPack.js`](https://github.com/ManofKimchi08/keyreflex-studio/blob/v2.0.0/js/curriculumFoundationsPack.js) (`+24` 초급)와 AI 시대 실무·보안·신뢰성 팩 [`curriculumPracticalEraPack.js`](https://github.com/ManofKimchi08/keyreflex-studio/blob/v2.0.0/js/curriculumPracticalEraPack.js) (`+36` 중/고급)를 추가했습니다.

- **언어 분포 (200)**: `JavaScript 64` · `Python 60` · `C99 48` · `Spec/DSL 28`
- **난이도 분포 (200)**: `초급 73` · `중급 73` · `고급 54`
- **7대 트랙 (200)**: `알고리즘 73` · `시스템 설계 26` · `AI·RAG 25` · `설계·아키텍처 21` · **`보안·방어 19`** · `스펙·다이어그램 19` · `리팩터링 17`
- **핵심 실무 주제**: Path Traversal·SSRF(`169.254.169.254`)·Prototype Pollution·상수 시간 HMAC/memeq·JWT 클레임·동적 SQL 화이트리스트·C99 정수 오버플로/Over-Read 방어, MCP `tools/call` 스키마·정책 게이트·에이전트 무한루프 차단·RAG 인용 환각 검증·LLM 비용/SLA 라우터, W3C `traceparent`·SLO Burn Rate·P95 슬라이딩·Tail 샘플링·Fencing Token·Transactional Outbox/DLQ·RFC-4180 CSV·`.env`·SemVer `^`·Cron·SLIP·Token Bucket.

#### 4. 샌드박스 보안 · 성능 · 접근성 코드 리뷰 하드닝
- **`codeRunner.js`**: JS 중괄호 없는 무한 루프(`while`/`for`/`do...while`) `__tick()` 가드 및 정규식 리터럴 토크나이저 보강, C99 가상 메모리 상한(`65,536`)·음수/초과 인덱스 `Segmentation Fault` 방어.
- **`specEngine.js` · `styles.css`**: 중첩 수량자 ReDoS 패턴 사전 차단 및 웜 라이트 시퀀스/플로우차트 SVG 고대비 CSS 변수 적용.
- **`handRenderer.js` · `sound.js` · `app.js`**: 유휴 시 rAF DOM 쓰기 `0`회 수렴 최적화, Web Audio 노드 정리, 비동기 Python 실행 시퀀스 토큰(`_execSeq`) 경쟁 상태 방지, 모달 포커스 트랩 및 ARIA 속성 강화, SHA-256 해시 캐시 태그 기반 `.exe` 런처 적용.

---

### 📸 미니멀리즘 UI v2.0 미리보기

| 스튜디오 다크 · CodeLab 200코스 | 웜 라이트 · CodeLab 200코스 |
| :---: | :---: |
| ![스튜디오 다크 CodeLab v2.0](https://raw.githubusercontent.com/ManofKimchi08/keyreflex-studio/v2.0.0/docs/images/minimal_v2_dark_codelab.png) | ![웜 라이트 CodeLab v2.0](https://raw.githubusercontent.com/ManofKimchi08/keyreflex-studio/v2.0.0/docs/images/minimal_v2_light_codelab.png) |

| 스튜디오 다크 · 실전 스니펫 160선 | 웜 라이트 · 실전 스니펫 160선 |
| :---: | :---: |
| ![스튜디오 다크 스니펫 v2.0](https://raw.githubusercontent.com/ManofKimchi08/keyreflex-studio/v2.0.0/docs/images/minimal_v2_dark_snippets.png) | ![웜 라이트 스니펫 v2.0](https://raw.githubusercontent.com/ManofKimchi08/keyreflex-studio/v2.0.0/docs/images/minimal_v2_light_snippets.png) |

---

### ✅ 자동화 품질 검증 요약 (`v2.0.0`)
- **`audit_all_200_lessons.py`**: **200/200 전수 PASS** (`total_failures: 0` · JS 64 / Pyodide 60 / C99 48 / Spec 28 정답 실행, Audit 결함 실패, Skeleton 복원, 비공백 전 줄 `lineByLine`, 복잡도 일치, 0 콘솔 에러)
- **`verify_minimal_ui_v2.py`**: **ALL PASS** (`total_failures: 0` · 6개 상단 탭 중앙 정렬, 160개 스니펫 전 문자 ASCII/`CHAR_TO_KEY` 매핑, 다크/웜라이트 전환, `1440×920` 뷰포트 무결성)
- **`verify_code_review_fixes.py`**: **19/19 PASS** (`total_failures: 0` · `KeyReflex-Studio.exe` 16개 리소스 추출, JS/C99/SpecEngine 보안 가드, rAF 유휴 0회 쓰기, 모달 포커스 복원)
