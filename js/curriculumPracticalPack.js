/**
 * KeyReflex CodeLab - Pack 4: 실무 보안 · 파서 · AI 에이전트 · 임베디드 C99 · 아키텍처 스펙 확장팩
 * - 총 40문제 추가 (140 -> 180코스): JS +12, Python +10, C99 +10, Spec +8
 * - 전 문항 100% 런타임 테스트 · Skeleton 무손실 왕복 · AI 리뷰 결함 코드 · 줄별 1:1 해설 검수
 */
(function (global) {
  'use strict';

  const curr = global.CODE_CURRICULUM;
  if (!curr) return;

  curr.javascript.push(...[
  {
    "id": "js_prac_escape_html_xss",
    "title": "XSS 방어 HTML 엔티티 이스케이퍼 (escapeHtmlSafe)",
    "tier": 1,
    "level": "beginner",
    "track": "architecture",
    "category": "Web Security",
    "complexity": {
      "time": "O(N)",
      "space": "O(N)"
    },
    "description": "사용자 입력을 DOM에 렌더링하기 전 &, <, >, \", ' 5대 특수문자를 안전한 HTML 엔티티로 변환합니다.",
    "explanation": {
      "summary": "&를 가장 먼저 치환하거나 단일 패스 문자 매핑으로 이중 이스케이프 없이 XSS 스크립트 삽입을 원천 차단합니다.",
      "keyConcepts": [
        "XSS Defense",
        "HTML Entity Encoding",
        "단일 패스 매핑",
        "null 안전 문자열화"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "function escapeHtmlSafe(raw) {",
          "explain": "원본 입력값 raw를 인자로 받습니다."
        },
        {
          "line": 2,
          "code": "const str = String(raw ?? '');",
          "explain": "null 또는 undefined 입력을 빈 문자열로 안전하게 정규화합니다."
        },
        {
          "line": 3,
          "code": "const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', \"'\": '&#39;' };",
          "explain": "5대 HTML 메타문자에 대응하는 표준 엔티티 테이블을 정의합니다."
        },
        {
          "line": 4,
          "code": "let out = '';",
          "explain": "치환 결과를 누적할 문자열을 초기화합니다."
        },
        {
          "line": 5,
          "code": "for (const ch of str) {",
          "explain": "입력 문자열을 한 글자씩 단일 패스로 순회합니다."
        },
        {
          "line": 6,
          "code": "out += Object.prototype.hasOwnProperty.call(map, ch) ? map[ch] : ch;",
          "explain": "매핑 대상이면 엔티티로 바꾸고 일반 문자는 그대로 이어 붙입니다."
        },
        {
          "line": 7,
          "code": "}",
          "explain": "문자 순회를 종료합니다."
        },
        {
          "line": 8,
          "code": "return out;",
          "explain": "안전하게 이스케이프된 문자열을 반환합니다."
        },
        {
          "line": 9,
          "code": "}",
          "explain": "함수를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "입력 문자열 길이 N을 한 번 순회하며 위험 문자를 매핑합니다.",
        "space": "O(N)",
        "spaceWhy": "치환된 결과 문자열을 담을 O(N) 버퍼를 사용합니다."
      },
      "pitfalls": [
        "<를 &lt;로 바꾼 뒤 &를 다시 &amp;로 치환하면 &amp;lt;로 깨지므로 단일 패스로 처리해야 합니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 &, \", ' 이스케이프를 누락해 HTML 속성 컨텍스트 XSS(예: onload=\"...\")에 취약합니다.",
      "checklist": [
        "&, \", ' 포함 5대 특수문자 모두 변환 확인",
        "null 입력 시 빈 문자열 반환 확인"
      ],
      "focusLine": 3,
      "buggyCode": "function escapeHtmlSafe(raw) {\n    const str = String(raw ?? '');\n    const map = { '<': '&lt;', '>': '&gt;' };\n    let out = '';\n    for (const ch of str) {\n        out += Object.prototype.hasOwnProperty.call(map, ch) ? map[ch] : ch;\n    }\n    return out;\n}"
    },
    "entryPoint": "escapeHtmlSafe",
    "code": "function escapeHtmlSafe(raw) {\n    const str = String(raw ?? '');\n    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', \"'\": '&#39;' };\n    let out = '';\n    for (const ch of str) {\n        out += Object.prototype.hasOwnProperty.call(map, ch) ? map[ch] : ch;\n    }\n    return out;\n}",
    "skeleton": "function escapeHtmlSafe(raw) {\n    const str = ____;\n    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', \"'\": '&#39;' };\n    let out = '';\n    for (const ch of str) {\n        out += Object.prototype.hasOwnProperty.call(map, ch) ? ____;\n    }\n    return out;\n}",
    "tests": [
      {
        "input": [
          "<script>alert('xss')</script>"
        ],
        "expected": "&lt;script&gt;alert(&#39;xss&#39;)&lt;/script&gt;",
        "name": "스크립트 태그 및 작은따옴표 무력화"
      },
      {
        "input": [
          "a & b \"quote\""
        ],
        "expected": "a &amp; b &quot;quote&quot;",
        "name": "앰퍼샌드와 큰따옴표 변환"
      },
      {
        "input": [
          null
        ],
        "expected": "",
        "name": "null 입력 안전 처리"
      }
    ]
  },
  {
    "id": "js_prac_parse_dotenv",
    "title": ".env 환경변수 설정 텍스트 파서 (parseDotEnv)",
    "tier": 1,
    "level": "beginner",
    "track": "refactoring",
    "category": "Config Parser",
    "complexity": {
      "time": "O(N)",
      "space": "O(K)"
    },
    "description": "주석(#)과 빈 줄을 건너뛰고 첫 '=' 기준으로 키와 값을 분리하며 감싸진 따옴표를 제거해 설정 객체를 반환합니다.",
    "explanation": {
      "summary": "값 내부에 '='(예: DB 연결 문자열)가 포함될 수 있으므로 split('=') 대신 indexOf('=')로 첫 등호만 분리하는 것이 핵심입니다.",
      "keyConcepts": [
        "indexOf 첫 구분자 분리",
        "주석/빈 줄 필터링",
        "따옴표 언래핑",
        "불변 설정 객체"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "function parseDotEnv(text) {",
          "explain": ".env 원본 문자열 text를 입력받습니다."
        },
        {
          "line": 2,
          "code": "const env = {};",
          "explain": "환경변수 키-값을 담을 결과 객체를 생성합니다."
        },
        {
          "line": 3,
          "code": "for (const rawLine of String(text || '').split('\\n')) {",
          "explain": "줄바꿈 기준으로 각 라인을 순회합니다."
        },
        {
          "line": 4,
          "code": "const line = rawLine.trim();",
          "explain": "앞뒤 공백과 CR 문자를 제거합니다."
        },
        {
          "line": 5,
          "code": "if (!line || line.startsWith('#')) continue;",
          "explain": "빈 줄이나 #으로 시작하는 주석 줄은 건너뜁니다."
        },
        {
          "line": 6,
          "code": "const eqIdx = line.indexOf('=');",
          "explain": "첫 번째 '=' 기호의 위치를 찾습니다."
        },
        {
          "line": 7,
          "code": "if (eqIdx <= 0) continue;",
          "explain": "키 이름이 없거나 등호가 없는 잘못된 줄은 무시합니다."
        },
        {
          "line": 8,
          "code": "const key = line.slice(0, eqIdx).trim();",
          "explain": "등호 앞부분에서 환경변수 키 이름을 추출합니다."
        },
        {
          "line": 9,
          "code": "let val = line.slice(eqIdx + 1).trim();",
          "explain": "등호 뒷부분 전체를 값으로 보존해 추출합니다."
        },
        {
          "line": 10,
          "code": "if ((val.startsWith('\"') && val.endsWith('\"')) || (val.startsWith(\"'\") && val.endsWith(\"'\"))) {",
          "explain": "값이 쌍따옴표나 홑따옴표 쌍으로 감싸져 있는지 확인합니다."
        },
        {
          "line": 11,
          "code": "val = val.slice(1, -1);",
          "explain": "감싸고 있는 양끝 따옴표 한 겹을 제거합니다."
        },
        {
          "line": 12,
          "code": "}",
          "explain": "따옴표 제거 조건문을 닫습니다."
        },
        {
          "line": 13,
          "code": "env[key] = val;",
          "explain": "정제된 키와 값을 설정 객체에 기록합니다."
        },
        {
          "line": 14,
          "code": "}",
          "explain": "모든 줄 파싱을 마칩니다."
        },
        {
          "line": 15,
          "code": "return env;",
          "explain": "완성된 환경변수 맵을 반환합니다."
        },
        {
          "line": 16,
          "code": "}",
          "explain": "함수를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "전체 텍스트 길이 N을 줄 단위로 한 번 스캔합니다.",
        "space": "O(K)",
        "spaceWhy": "파싱된 환경변수 키-값 쌍 K개를 객체에 저장합니다."
      },
      "pitfalls": [
        "line.split('=')을 쓰면 DATABASE_URL=postgres://u:p@h/db?sslmode=require 에서 뒷부분이 잘려 나갑니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 split('=')으로 첫 조각만 취하고 따옴표 제거를 누락해 쿼리 파라미터(= 포함)와 따옴표 감싼 값이 깨집니다.",
      "checklist": [
        "indexOf('=')로 값 내부 등호 보존 확인",
        "양끝 따옴표 제거 확인"
      ],
      "focusLine": 6,
      "buggyCode": "function parseDotEnv(text) {\n    const env = {};\n    for (const rawLine of String(text || '').split('\\n')) {\n        const line = rawLine.trim();\n        if (!line || line.startsWith('#')) continue;\n        const parts = line.split('=');\n        if (parts.length < 2) continue;\n        env[parts[0].trim()] = parts[1].trim();\n    }\n    return env;\n}"
    },
    "entryPoint": "parseDotEnv",
    "code": "function parseDotEnv(text) {\n    const env = {};\n    for (const rawLine of String(text || '').split('\\n')) {\n        const line = rawLine.trim();\n        if (!line || line.startsWith('#')) continue;\n        const eqIdx = line.indexOf('=');\n        if (eqIdx <= 0) continue;\n        const key = line.slice(0, eqIdx).trim();\n        let val = line.slice(eqIdx + 1).trim();\n        if ((val.startsWith('\"') && val.endsWith('\"')) || (val.startsWith(\"'\") && val.endsWith(\"'\"))) {\n            val = val.slice(1, -1);\n        }\n        env[key] = val;\n    }\n    return env;\n}",
    "skeleton": "function parseDotEnv(text) {\n    const env = {};\n    for (const rawLine of String(text || '').split('\\n')) {\n        const line = rawLine.trim();\n        if (!line || line.startsWith('#')) continue;\n        const eqIdx = ____;\n        if (eqIdx <= 0) continue;\n        const key = line.slice(0, eqIdx).trim();\n        let val = line.slice(eqIdx + 1).trim();\n        if ((val.startsWith('\"') && val.endsWith('\"')) || (val.startsWith(\"'\") && val.endsWith(\"'\"))) {\n            val = ____;\n        }\n        env[key] = val;\n    }\n    return env;\n}",
    "tests": [
      {
        "input": [
          "# Prod config\nPORT=8080\nAPP_NAME=\"KeyReflex Studio\"\nDSN=postgres://db?ssl=true"
        ],
        "expected": {
          "PORT": "8080",
          "APP_NAME": "KeyReflex Studio",
          "DSN": "postgres://db?ssl=true"
        },
        "name": "주석 무시 · 따옴표 제거 · 값 내부 = 보존"
      },
      {
        "input": [
          "\n# comment only\n"
        ],
        "expected": {},
        "name": "주석과 공백만 있는 입력"
      }
    ]
  },
  {
    "id": "js_prac_mask_pii_log",
    "title": "운영 로그 이메일 & 시크릿 키 PII 마스킹 (maskSensitiveLog)",
    "tier": 1,
    "level": "beginner",
    "track": "ai",
    "category": "Observability & Guardrail",
    "complexity": {
      "time": "O(N)",
      "space": "O(N)"
    },
    "description": "로그 문자열에 포함된 sk- 형식 API 시크릿 토큰과 이메일 주소의 로컬 계정을 비식별화해 유출을 방지합니다.",
    "explanation": {
      "summary": "운영 로그나 LLM 프롬프트 감사 로그 저장 전 시크릿 키(sk-[REDACTED])와 이메일 첫 글자 외 마스킹(u***@domain)을 수행합니다.",
      "keyConcepts": [
        "PII Redaction",
        "Secret Token Masking",
        "정규식 캡처 그룹",
        "로그 비식별화"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "function maskSensitiveLog(logLine) {",
          "explain": "원본 로그 한 줄 문자열을 입력받습니다."
        },
        {
          "line": 2,
          "code": "const step1 = String(logLine || '').replace(/\\bsk-[A-Za-z0-9_-]{6,}\\b/g, 'sk-[REDACTED]');",
          "explain": "sk-로 시작하는 6자 이상의 시크릿 키를 전역 치환으로 가립니다."
        },
        {
          "line": 3,
          "code": "return step1.replace(/\\b([A-Za-z0-9])[A-Za-z0-9._%+-]*@([A-Za-z0-9.-]+\\.[A-Za-z]{2,})\\b/g, '$1***@$2');",
          "explain": "이메일 계정 첫 글자와 도메인만 남기고 로컬 파트를 ***로 마스킹합니다."
        },
        {
          "line": 4,
          "code": "}",
          "explain": "비식별화된 로그 문자열을 반환하며 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "로그 문자열 길이 N에 대해 정규식 스캔 2회를 수행합니다.",
        "space": "O(N)",
        "spaceWhy": "마스킹된 새 로그 문자열을 생성해 반환합니다."
      },
      "pitfalls": [
        "전역 플래그(/g)를 빼먹으면 한 줄에 이메일이나 토큰이 두 번 등장할 때 두 번째 민감정보가 그대로 노출됩니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 정규식 전역(/g) 플래그를 빠뜨려 한 로그 줄에 여러 이메일·토큰이 있을 때 첫 항목 이후가 평문 노출됩니다.",
      "checklist": [
        "두 정규식 모두 /g 전역 플래그 적용 확인",
        "이메일 첫 글자 보존 $1***@$2 형식 확인"
      ],
      "focusLine": 2,
      "buggyCode": "function maskSensitiveLog(logLine) {\n    const step1 = String(logLine || '').replace(/\\bsk-[A-Za-z0-9_-]{6,}\\b/, 'sk-[REDACTED]');\n    return step1.replace(/\\b([A-Za-z0-9])[A-Za-z0-9._%+-]*@([A-Za-z0-9.-]+\\.[A-Za-z]{2,})\\b/, '$1***@$2');\n}"
    },
    "entryPoint": "maskSensitiveLog",
    "code": "function maskSensitiveLog(logLine) {\n    const step1 = String(logLine || '').replace(/\\bsk-[A-Za-z0-9_-]{6,}\\b/g, 'sk-[REDACTED]');\n    return step1.replace(/\\b([A-Za-z0-9])[A-Za-z0-9._%+-]*@([A-Za-z0-9.-]+\\.[A-Za-z]{2,})\\b/g, '$1***@$2');\n}",
    "skeleton": "function maskSensitiveLog(logLine) {\n    const step1 = String(logLine || '').replace(/\\bsk-[A-Za-z0-9_-]{6,}\\b/g, ____);\n    return step1.replace(/\\b([A-Za-z0-9])[A-Za-z0-9._%+-]*@([A-Za-z0-9.-]+\\.[A-Za-z]{2,})\\b/g, ____);\n}",
    "tests": [
      {
        "input": [
          "user=alice@corp.io backup=bob@corp.io key=sk-live987654"
        ],
        "expected": "user=a***@corp.io backup=b***@corp.io key=sk-[REDACTED]",
        "name": "복수 이메일 및 시크릿 키 동시 마스킹"
      },
      {
        "input": [
          "status=200 ok"
        ],
        "expected": "status=200 ok",
        "name": "민감정보 없는 일반 로그 유지"
      }
    ]
  },
  {
    "id": "js_prac_parse_query_params",
    "title": "URL QueryString 파서 & 중복 키 배열 승격 (parseQueryString)",
    "tier": 2,
    "level": "intermediate",
    "track": "algorithm",
    "category": "Web Protocol",
    "complexity": {
      "time": "O(N)",
      "space": "O(K)"
    },
    "description": "'?q=hello+world&tag=js&tag=ai' 형태의 쿼리스트링을 디코딩하고 동일 키가 여러 번 나오면 배열로 자동 병합합니다.",
    "explanation": {
      "summary": "선행 '?' 제거와 '+' 공백 치환 후 decodeURIComponent를 적용하며, 동일 키 재등장 시 단일 값을 배열로 승격합니다.",
      "keyConcepts": [
        "URL Query Decoding",
        "+ 공백 정규화",
        "중복 키 배열 승격",
        "프로토타입 오염 방어"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "function parseQueryString(query) {",
          "explain": "쿼리 문자열(선행 ? 포함 가능)을 입력받습니다."
        },
        {
          "line": 2,
          "code": "const clean = String(query || '').replace(/^\\?/, '').trim();",
          "explain": "맨 앞의 '?' 기호와 양끝 공백을 제거합니다."
        },
        {
          "line": 3,
          "code": "if (!clean) return {};",
          "explain": "빈 쿼리 문자열이면 즉시 빈 객체를 반환합니다."
        },
        {
          "line": 4,
          "code": "const out = {};",
          "explain": "파라미터를 저장할 결과 객체를 초기화합니다."
        },
        {
          "line": 5,
          "code": "for (const part of clean.split('&')) {",
          "explain": "'&'로 구분된 각 key=value 토큰을 순회합니다."
        },
        {
          "line": 6,
          "code": "if (!part) continue;",
          "explain": "연속된 '&&'로 생긴 빈 토큰은 건너뜁니다."
        },
        {
          "line": 7,
          "code": "const eq = part.indexOf('=');",
          "explain": "키와 값을 가르는 첫 '=' 위치를 찾습니다."
        },
        {
          "line": 8,
          "code": "const rawK = eq === -1 ? part : part.slice(0, eq);",
          "explain": "등호가 없으면 전체를 키로, 있으면 앞부분을 키로 취합니다."
        },
        {
          "line": 9,
          "code": "const rawV = eq === -1 ? '' : part.slice(eq + 1);",
          "explain": "등호가 없으면 빈 문자열, 있으면 뒷부분을 값으로 취합니다."
        },
        {
          "line": 10,
          "code": "const k = decodeURIComponent(rawK.replace(/\\+/g, ' '));",
          "explain": "'+'를 공백으로 바꾼 뒤 키를 URL 디코딩합니다."
        },
        {
          "line": 11,
          "code": "const v = decodeURIComponent(rawV.replace(/\\+/g, ' '));",
          "explain": "'+'를 공백으로 바꾼 뒤 값을 URL 디코딩합니다."
        },
        {
          "line": 12,
          "code": "if (Object.prototype.hasOwnProperty.call(out, k)) {",
          "explain": "이미 같은 키가 등록되어 있는지 안전하게 확인합니다."
        },
        {
          "line": 13,
          "code": "out[k] = Array.isArray(out[k]) ? [...out[k], v] : [out[k], v];",
          "explain": "기존 값이 배열이면 이어 붙이고 단일 값이면 2원소 배열로 승격합니다."
        },
        {
          "line": 14,
          "code": "} else {",
          "explain": "처음 등장한 키인 경우"
        },
        {
          "line": 15,
          "code": "out[k] = v;",
          "explain": "단일 문자열 값으로 저장합니다."
        },
        {
          "line": 16,
          "code": "}",
          "explain": "중복 키 처리 분기를 마칩니다."
        },
        {
          "line": 17,
          "code": "}",
          "explain": "모든 쿼리 토큰 순회를 종료합니다."
        },
        {
          "line": 18,
          "code": "return out;",
          "explain": "파싱된 쿼리 파라미터 객체를 반환합니다."
        },
        {
          "line": 19,
          "code": "}",
          "explain": "함수를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "쿼리 문자열 길이 N을 '&' 단위로 한 번 순회하며 디코딩합니다.",
        "space": "O(K)",
        "spaceWhy": "파싱된 파라미터 K개를 결과 객체에 보관합니다."
      },
      "pitfalls": [
        "Object.create(null) 또는 hasOwnProperty 없이 out[key]를 조회하면 key가 'toString'일 때 프로토타입 함수와 충돌합니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 중복 키를 마지막 값으로 덮어쓰고 '+' 공백 변환을 생략해 다중 태그 필터와 공백 검색어가 깨집니다.",
      "checklist": [
        "'+' → 공백 치환 후 디코딩 확인",
        "동일 키 반복 시 배열 병합 확인"
      ],
      "focusLine": 13,
      "buggyCode": "function parseQueryString(query) {\n    const clean = String(query || '').replace(/^\\?/, '').trim();\n    if (!clean) return {};\n    const out = {};\n    for (const part of clean.split('&')) {\n        if (!part) continue;\n        const [k, v = ''] = part.split('=');\n        out[decodeURIComponent(k)] = decodeURIComponent(v);\n    }\n    return out;\n}"
    },
    "entryPoint": "parseQueryString",
    "code": "function parseQueryString(query) {\n    const clean = String(query || '').replace(/^\\?/, '').trim();\n    if (!clean) return {};\n    const out = {};\n    for (const part of clean.split('&')) {\n        if (!part) continue;\n        const eq = part.indexOf('=');\n        const rawK = eq === -1 ? part : part.slice(0, eq);\n        const rawV = eq === -1 ? '' : part.slice(eq + 1);\n        const k = decodeURIComponent(rawK.replace(/\\+/g, ' '));\n        const v = decodeURIComponent(rawV.replace(/\\+/g, ' '));\n        if (Object.prototype.hasOwnProperty.call(out, k)) {\n            out[k] = Array.isArray(out[k]) ? [...out[k], v] : [out[k], v];\n        } else {\n            out[k] = v;\n        }\n    }\n    return out;\n}",
    "skeleton": "function parseQueryString(query) {\n    const clean = String(query || '').replace(/^\\?/, '').trim();\n    if (!clean) return {};\n    const out = {};\n    for (const part of clean.split('&')) {\n        if (!part) continue;\n        const eq = part.indexOf('=');\n        const rawK = eq === -1 ? part : part.slice(0, eq);\n        const rawV = eq === -1 ? '' : part.slice(eq + 1);\n        const k = decodeURIComponent(____);\n        const v = decodeURIComponent(rawV.replace(/\\+/g, ' '));\n        if (Object.prototype.hasOwnProperty.call(out, k)) {\n            out[k] = ____;\n        } else {\n            out[k] = v;\n        }\n    }\n    return out;\n}",
    "tests": [
      {
        "input": [
          "?q=key+reflex&tag=js&tag=ai"
        ],
        "expected": {
          "q": "key reflex",
          "tag": [
            "js",
            "ai"
          ]
        },
        "name": "공백(+) 디코딩 및 중복 키 배열화"
      },
      {
        "input": [
          "?"
        ],
        "expected": {},
        "name": "빈 물음표 안전 처리"
      }
    ]
  },
  {
    "id": "js_prac_compare_semver",
    "title": "시맨틱 버전(SemVer) 대소 비교기 (compareSemver)",
    "tier": 2,
    "level": "intermediate",
    "track": "system_design",
    "category": "Release Engineering",
    "complexity": {
      "time": "O(1)",
      "space": "O(1)"
    },
    "description": "'v1.10.2'와 '1.2.9' 같은 두 버전 문자열을 수치 기준으로 비교해 a > b면 1, a < b면 -1, 같으면 0을 반환합니다.",
    "explanation": {
      "summary": "사전순 문자열 비교에서는 '1.10.0' < '1.2.0'으로 오판되므로 반드시 각 세그먼트를 정수로 파싱해 비교해야 합니다.",
      "keyConcepts": [
        "Semantic Versioning",
        "정수 세그먼트 비교",
        "v 접두사 정규화",
        "사전순 함정 회피"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "function compareSemver(verA, verB) {",
          "explain": "비교할 두 시맨틱 버전 문자열을 입력받습니다."
        },
        {
          "line": 2,
          "code": "const parse = (v) => String(v).trim().replace(/^v/i, '').split('-')[0].split('.').map(n => parseInt(n, 10) || 0);",
          "explain": "선행 v와 프리릴리즈 꼬리를 떼고 [major, minor, patch] 정수 배열로 변환합니다."
        },
        {
          "line": 3,
          "code": "const a = parse(verA);",
          "explain": "첫 번째 버전을 정수 세그먼트 배열로 변환합니다."
        },
        {
          "line": 4,
          "code": "const b = parse(verB);",
          "explain": "두 번째 버전을 정수 세그먼트 배열로 변환합니다."
        },
        {
          "line": 5,
          "code": "for (let i = 0; i < 3; i++) {",
          "explain": "Major(0), Minor(1), Patch(2) 순서대로 대소를 비교합니다."
        },
        {
          "line": 6,
          "code": "const x = a[i] || 0;",
          "explain": "누락된 하위 버전 자리는 0으로 보정합니다."
        },
        {
          "line": 7,
          "code": "const y = b[i] || 0;",
          "explain": "비교 대상 버전 자리도 0으로 보정합니다."
        },
        {
          "line": 8,
          "code": "if (x > y) return 1;",
          "explain": "verA가 더 최신 버전이면 1을 반환합니다."
        },
        {
          "line": 9,
          "code": "if (x < y) return -1;",
          "explain": "verB가 더 최신 버전이면 -1을 반환합니다."
        },
        {
          "line": 10,
          "code": "}",
          "explain": "3자리 비교 루프를 마칩니다."
        },
        {
          "line": 11,
          "code": "return 0;",
          "explain": "모든 자리가 동일하면 0을 반환합니다."
        },
        {
          "line": 12,
          "code": "}",
          "explain": "함수를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(1)",
        "timeWhy": "고정된 3개 버전 세그먼트(Major, Minor, Patch)만 정수 비교합니다.",
        "space": "O(1)",
        "spaceWhy": "상수 크기의 숫자 배열 두 개만 사용합니다."
      },
      "pitfalls": [
        "문자열끼리 직접 a > b 비교하면 '1.10.0'이 '1.2.0'보다 작다고 판정되는 대표적 배포 버그가 발생합니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 문자열 사전순 비교(a > b)를 사용해 'v1.10.0'을 'v1.2.0'보다 구버전(-1)으로 잘못 판정합니다.",
      "checklist": [
        "두 자리 숫자 세그먼트(1.10.0 > 1.2.0) 정수 비교 확인",
        "v 접두사 유무 무관 동일 판정 확인"
      ],
      "focusLine": 2,
      "buggyCode": "function compareSemver(verA, verB) {\n    const a = String(verA).replace(/^v/i, '');\n    const b = String(verB).replace(/^v/i, '');\n    if (a > b) return 1;\n    if (a < b) return -1;\n    return 0;\n}"
    },
    "entryPoint": "compareSemver",
    "code": "function compareSemver(verA, verB) {\n    const parse = (v) => String(v).trim().replace(/^v/i, '').split('-')[0].split('.').map(n => parseInt(n, 10) || 0);\n    const a = parse(verA);\n    const b = parse(verB);\n    for (let i = 0; i < 3; i++) {\n        const x = a[i] || 0;\n        const y = b[i] || 0;\n        if (x > y) return 1;\n        if (x < y) return -1;\n    }\n    return 0;\n}",
    "skeleton": "function compareSemver(verA, verB) {\n    const parse = (v) => String(v).trim().replace(/^v/i, '').split('-')[0].split('.').map(n => ____);\n    const a = parse(verA);\n    const b = parse(verB);\n    for (let i = 0; i < 3; i++) {\n        const x = a[i] || 0;\n        const y = b[i] || 0;\n        ____\n        if (x < y) return -1;\n    }\n    return 0;\n}",
    "tests": [
      {
        "input": [
          "v1.10.0",
          "1.2.9"
        ],
        "expected": 1,
        "name": "1.10.0 > 1.2.9 두 자리 마이너 버전 비교"
      },
      {
        "input": [
          "2.0.0",
          "v2.0"
        ],
        "expected": 0,
        "name": "생략된 패치 버전 0 동치 처리"
      },
      {
        "input": [
          "1.4.2",
          "1.4.5"
        ],
        "expected": -1,
        "name": "패치 버전 하위 판정"
      }
    ]
  },
  {
    "id": "js_prac_csv_quoted_row",
    "title": "따옴표 이스케이프 지원 CSV 행 파서 (parseCsvRow)",
    "tier": 2,
    "level": "intermediate",
    "track": "algorithm",
    "category": "Text State Machine",
    "complexity": {
      "time": "O(N)",
      "space": "O(N)"
    },
    "description": "RFC 4180 규칙에 따라 큰따옴표 안의 쉼표(,)는 구분자로 쪼개지 않고 연속 따옴표(\"\")는 리터럴 \" 하나로 복원합니다.",
    "explanation": {
      "summary": "inQuotes 불리언 상태를 유지하며 따옴표 내부의 이중 따옴표(\"\") 이스케이프와 셀 구분 쉼표를 구분하는 유한 상태 파서입니다.",
      "keyConcepts": [
        "RFC 4180 CSV",
        "inQuotes 상태 토글",
        "이중 따옴표(\"\") 이스케이프",
        "단일 패스 스캐너"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "function parseCsvRow(line) {",
          "explain": "파싱할 CSV 한 행 문자열을 입력받습니다."
        },
        {
          "line": 2,
          "code": "const cells = [];",
          "explain": "추출된 컬럼 값들을 담을 배열입니다."
        },
        {
          "line": 3,
          "code": "let cur = '';",
          "explain": "현재 조립 중인 셀 문자열 버퍼입니다."
        },
        {
          "line": 4,
          "code": "let inQuotes = false;",
          "explain": "현재 큰따옴표 영역 내부인지 나타내는 상태 플래그입니다."
        },
        {
          "line": 5,
          "code": "for (let i = 0; i < line.length; i++) {",
          "explain": "문자열을 인덱스 i로 순차 스캔합니다."
        },
        {
          "line": 6,
          "code": "const ch = line[i];",
          "explain": "현재 위치의 문자를 읽습니다."
        },
        {
          "line": 7,
          "code": "if (inQuotes) {",
          "explain": "큰따옴표 내부 상태일 때"
        },
        {
          "line": 8,
          "code": "if (ch === '\"' && line[i + 1] === '\"') {",
          "explain": "연속된 두 큰따옴표(\"\")는 이스케이프된 따옴표 리터럴입니다."
        },
        {
          "line": 9,
          "code": "cur += '\"';",
          "explain": "셀 버퍼에 큰따옴표 1개를 추가하고"
        },
        {
          "line": 10,
          "code": "i++;",
          "explain": "다음 따옴표 인덱스를 건너뜁니다."
        },
        {
          "line": 11,
          "code": "} else if (ch === '\"') {",
          "explain": "단독 닫는 큰따옴표를 만나면"
        },
        {
          "line": 12,
          "code": "inQuotes = false;",
          "explain": "따옴표 내부 상태를 해제합니다."
        },
        {
          "line": 13,
          "code": "} else {",
          "explain": "따옴표 안의 쉼표 등 일반 문자는"
        },
        {
          "line": 14,
          "code": "cur += ch;",
          "explain": "구분자로 쪼개지 않고 그대로 누적합니다."
        },
        {
          "line": 15,
          "code": "}",
          "explain": "따옴표 내부 분기를 닫습니다."
        },
        {
          "line": 16,
          "code": "} else if (ch === '\"') {",
          "explain": "따옴표 밖에서 여는 큰따옴표를 만나면"
        },
        {
          "line": 17,
          "code": "inQuotes = true;",
          "explain": "따옴표 내부 상태로 진입합니다."
        },
        {
          "line": 18,
          "code": "} else if (ch === ',') {",
          "explain": "따옴표 밖에서 쉼표를 만나면 셀 경계이므로"
        },
        {
          "line": 19,
          "code": "cells.push(cur);",
          "explain": "현재 셀을 확정해 배열에 넣고"
        },
        {
          "line": 20,
          "code": "cur = '';",
          "explain": "다음 셀을 위해 버퍼를 비웁니다."
        },
        {
          "line": 21,
          "code": "} else {",
          "explain": "그 외 일반 문자는"
        },
        {
          "line": 22,
          "code": "cur += ch;",
          "explain": "현재 셀 버퍼에 이어 붙입니다."
        },
        {
          "line": 23,
          "code": "}",
          "explain": "문자 분기를 닫습니다."
        },
        {
          "line": 24,
          "code": "}",
          "explain": "전체 문자 스캔을 마칩니다."
        },
        {
          "line": 25,
          "code": "cells.push(cur);",
          "explain": "마지막 쉼표 뒤(또는 마지막 컬럼)의 셀을 배열에 추가합니다."
        },
        {
          "line": 26,
          "code": "return cells;",
          "explain": "완성된 셀 배열을 반환합니다."
        },
        {
          "line": 27,
          "code": "}",
          "explain": "함수를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "한 줄 길이 N을 인덱스 포인터로 정확히 한 번 스캔합니다.",
        "space": "O(N)",
        "spaceWhy": "분리된 셀 문자열 배열을 담을 O(N) 공간을 사용합니다."
      },
      "pitfalls": [
        "단순 line.split(',')은 \"Seoul, Korea\"처럼 값 안에 쉼표가 들어 있는 컬럼을 두 조각으로 깨뜨립니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 단순 split(',')을 사용해 따옴표 내부의 쉼표(\"Seoul, KR\")가 쪼개지고 \"\" 이스케이프가 복원되지 않습니다.",
      "checklist": [
        "따옴표 내부 쉼표 보존 확인",
        "\"\" → \" 리터럴 복원 확인"
      ],
      "focusLine": 8,
      "buggyCode": "function parseCsvRow(line) {\n    return String(line).split(',').map(s => s.replace(/^\"|\"$/g, ''));\n}"
    },
    "entryPoint": "parseCsvRow",
    "code": "function parseCsvRow(line) {\n    const cells = [];\n    let cur = '';\n    let inQuotes = false;\n    for (let i = 0; i < line.length; i++) {\n        const ch = line[i];\n        if (inQuotes) {\n            if (ch === '\"' && line[i + 1] === '\"') {\n                cur += '\"';\n                i++;\n            } else if (ch === '\"') {\n                inQuotes = false;\n            } else {\n                cur += ch;\n            }\n        } else if (ch === '\"') {\n            inQuotes = true;\n        } else if (ch === ',') {\n            cells.push(cur);\n            cur = '';\n        } else {\n            cur += ch;\n        }\n    }\n    cells.push(cur);\n    return cells;\n}",
    "skeleton": "function parseCsvRow(line) {\n    const cells = [];\n    let cur = '';\n    let inQuotes = false;\n    for (let i = 0; i < line.length; i++) {\n        const ch = line[i];\n        if (inQuotes) {\n            if (____) {\n                cur += '\"';\n                i++;\n            } else if (ch === '\"') {\n                inQuotes = false;\n            } else {\n                cur += ch;\n            }\n        } else if (ch === '\"') {\n            inQuotes = true;\n        } else if (ch === ',') {\n            ____\n            cur = '';\n        } else {\n            cur += ch;\n        }\n    }\n    cells.push(cur);\n    return cells;\n}",
    "tests": [
      {
        "input": [
          "101,\"Kim, Jisoo\",\"Says \"\"Hi\"\"\",active"
        ],
        "expected": [
          "101",
          "Kim, Jisoo",
          "Says \"Hi\"",
          "active"
        ],
        "name": "내부 쉼표 및 이중 따옴표 완벽 파싱"
      },
      {
        "input": [
          "a,,c"
        ],
        "expected": [
          "a",
          "",
          "c"
        ],
        "name": "빈 중간 컬럼 보존"
      }
    ]
  },
  {
    "id": "js_prac_constant_time_eq",
    "title": "타이밍 공격 방어 상수 시간 토큰 비교 (timingSafeEqualStr)",
    "tier": 2,
    "level": "intermediate",
    "track": "architecture",
    "category": "Cryptography & Auth",
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "description": "웹훅 HMAC 서명이나 API 토큰을 비교할 때 첫 불일치 바이트에서 조기 종료하지 않고 상수 시간에 동일 여부를 판정합니다.",
    "explanation": {
      "summary": "일반 === 비교는 앞글자가 틀릴수록 더 빨리 반환되어 공격자가 응답 시간 차이로 시크릿을 한 글자씩 추측할 수 있습니다.",
      "keyConcepts": [
        "Timing Side-Channel 방어",
        "Bitwise XOR (^) 누적",
        "Bitwise OR (|) 결합",
        "조기 반환 금지"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "function timingSafeEqualStr(expected, actual) {",
          "explain": "서버 기대 서명 expected와 수신 서명 actual을 받습니다."
        },
        {
          "line": 2,
          "code": "if (typeof expected !== 'string' || typeof actual !== 'string') return false;",
          "explain": "문자열이 아닌 비정상 입력은 즉시 거부합니다."
        },
        {
          "line": 3,
          "code": "const maxLen = Math.max(expected.length, actual.length);",
          "explain": "두 문자열 중 더 긴 길이를 순회 횟수로 고정합니다."
        },
        {
          "line": 4,
          "code": "let diff = expected.length ^ actual.length;",
          "explain": "길이가 다르면 처음부터 diff 비트가 0이 아니도록 초기화합니다."
        },
        {
          "line": 5,
          "code": "for (let i = 0; i < maxLen; i++) {",
          "explain": "불일치 여부와 무관하게 끝까지 동일 횟수를 순회합니다."
        },
        {
          "line": 6,
          "code": "const ca = i < expected.length ? expected.charCodeAt(i) : 0;",
          "explain": "범위 내 문자 코드(초과 시 0)를 읽습니다."
        },
        {
          "line": 7,
          "code": "const cb = i < actual.length ? actual.charCodeAt(i) : 0;",
          "explain": "비교 대상의 문자 코드(초과 시 0)를 읽습니다."
        },
        {
          "line": 8,
          "code": "diff |= (ca ^ cb);",
          "explain": "두 코드가 다르면 XOR 비트가 켜져 diff에 영구 누적됩니다."
        },
        {
          "line": 9,
          "code": "}",
          "explain": "상수 시간 루프를 마칩니다."
        },
        {
          "line": 10,
          "code": "return maxLen > 0 && diff === 0;",
          "explain": "빈 토큰이 아니면서 모든 문자와 길이가 일치(diff === 0)할 때만 true입니다."
        },
        {
          "line": 11,
          "code": "}",
          "explain": "함수를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "불일치 위치와 무관하게 항상 N글자 전체를 끝까지 XOR 연산합니다.",
        "space": "O(1)",
        "spaceWhy": "정수 누적 변수 diff 하나만 사용합니다."
      },
      "pitfalls": [
        "루프 안에서 if (a[i] !== b[i]) return false로 조기 반환하면 상수 시간 보장이 완전히 깨집니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 길이 차이(expected.length ^ actual.length)와 빈 문자열을 검사하지 않아 접두사만 같은 짧은 토큰이나 빈 토큰이 통과됩니다.",
      "checklist": [
        "길이 차이 XOR 반영 확인",
        "빈 문자열('') 거부 확인"
      ],
      "focusLine": 4,
      "buggyCode": "function timingSafeEqualStr(expected, actual) {\n    if (typeof expected !== 'string' || typeof actual !== 'string') return false;\n    let diff = 0;\n    const minLen = Math.min(expected.length, actual.length);\n    for (let i = 0; i < minLen; i++) {\n        diff |= (expected.charCodeAt(i) ^ actual.charCodeAt(i));\n    }\n    return diff === 0;\n}"
    },
    "entryPoint": "timingSafeEqualStr",
    "code": "function timingSafeEqualStr(expected, actual) {\n    if (typeof expected !== 'string' || typeof actual !== 'string') return false;\n    const maxLen = Math.max(expected.length, actual.length);\n    let diff = expected.length ^ actual.length;\n    for (let i = 0; i < maxLen; i++) {\n        const ca = i < expected.length ? expected.charCodeAt(i) : 0;\n        const cb = i < actual.length ? actual.charCodeAt(i) : 0;\n        diff |= (ca ^ cb);\n    }\n    return maxLen > 0 && diff === 0;\n}",
    "skeleton": "function timingSafeEqualStr(expected, actual) {\n    if (typeof expected !== 'string' || typeof actual !== 'string') return false;\n    const maxLen = Math.max(expected.length, actual.length);\n    let diff = ____;\n    for (let i = 0; i < maxLen; i++) {\n        const ca = i < expected.length ? expected.charCodeAt(i) : 0;\n        const cb = i < actual.length ? actual.charCodeAt(i) : 0;\n        ____\n    }\n    return maxLen > 0 && diff === 0;\n}",
    "tests": [
      {
        "input": [
          "sha256=9f86d081884c",
          "sha256=9f86d081884c"
        ],
        "expected": true,
        "name": "정확히 일치하는 서명 통과"
      },
      {
        "input": [
          "sha256=9f86d081884c",
          "sha256=9f86d0"
        ],
        "expected": false,
        "name": "접두사만 일치하는 짧은 토큰 거부"
      },
      {
        "input": [
          "",
          ""
        ],
        "expected": false,
        "name": "빈 토큰 거부"
      }
    ]
  },
  {
    "id": "js_prac_jwt_claims_guard",
    "title": "JWT 클레임 만료(exp) · 활성(nbf) · 스코프 검증기 (verifyJwtClaims)",
    "tier": 3,
    "level": "intermediate",
    "track": "architecture",
    "category": "Auth Guard",
    "complexity": {
      "time": "O(S)",
      "space": "O(S)"
    },
    "description": "디코딩된 JWT 페이로드의 exp(만료), nbf(활성 시작), 클럭 스큐(skewSec), 필수 scope 포함 여부를 종합 검증합니다.",
    "explanation": {
      "summary": "분산 서버 간 수 초의 시계 오차(Clock Skew)를 감안해 exp + skew 및 nbf - skew 경계로 검증하고 사유 코드를 명확히 반환합니다.",
      "keyConcepts": [
        "JWT exp / nbf 검증",
        "Clock Skew 허용 오차",
        "OAuth Scope 인가",
        "명시적 거부 사유"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "function verifyJwtClaims(claims, nowSec, requiredScope, skewSec = 30) {",
          "explain": "JWT 클레임 객체, 현재 초 시각, 필수 스코프, 시계 오차를 받습니다."
        },
        {
          "line": 2,
          "code": "if (!claims || typeof claims.exp !== 'number') return { ok: false, reason: 'MISSING_EXP' };",
          "explain": "필수 만료 시각(exp)이 없는 토큰은 즉시 거부합니다."
        },
        {
          "line": 3,
          "code": "if (nowSec >= claims.exp + skewSec) return { ok: false, reason: 'TOKEN_EXPIRED' };",
          "explain": "스큐 유예를 더해도 만료 시각을 지났으면 만료로 판정합니다."
        },
        {
          "line": 4,
          "code": "if (typeof claims.nbf === 'number' && nowSec + skewSec < claims.nbf) {",
          "explain": "활성 시작 시각(nbf)이 아직 도래하지 않았는지 스큐를 반영해 확인합니다."
        },
        {
          "line": 5,
          "code": "return { ok: false, reason: 'TOKEN_NOT_ACTIVE' };",
          "explain": "아직 유효 시작 전인 토큰을 거부합니다."
        },
        {
          "line": 6,
          "code": "}",
          "explain": "nbf 검증 블록을 닫습니다."
        },
        {
          "line": 7,
          "code": "const scopes = new Set(String(claims.scope || '').split(/\\s+/).filter(Boolean));",
          "explain": "공백 구분 scope 문자열을 Set으로 변환합니다."
        },
        {
          "line": 8,
          "code": "if (requiredScope && !scopes.has(requiredScope)) return { ok: false, reason: 'INSUFFICIENT_SCOPE' };",
          "explain": "요구된 권한 스코프가 없으면 인가 실패를 반환합니다."
        },
        {
          "line": 9,
          "code": "return { ok: true, reason: 'VALID' };",
          "explain": "모든 시간 및 권한 검증을 통과하면 성공을 반환합니다."
        },
        {
          "line": 10,
          "code": "}",
          "explain": "함수를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(S)",
        "timeWhy": "토큰 보유 스코프 S개를 Set으로 구성해 필수 권한을 O(1)씩 조회합니다.",
        "space": "O(S)",
        "spaceWhy": "스코프 Set 저장에 O(S) 메모리를 사용합니다."
      },
      "pitfalls": [
        "exp 비교에서 클럭 스큐 방향을 반대로 빼면 오히려 정상 토큰이 조기 만료 처리됩니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 스큐 부호를 반대로 빼고 String.includes로 스코프를 검사해 'read:user_profile'이 'read:user' 권한 검사를 우회 통과합니다.",
      "checklist": [
        "exp + skewSec 유예 방향 및 nbf 검증 확인",
        "단어 단위 Set 스코프 매칭으로 부분문자열 우회 차단"
      ],
      "focusLine": 8,
      "buggyCode": "function verifyJwtClaims(claims, nowSec, requiredScope, skewSec = 30) {\n    if (!claims || typeof claims.exp !== 'number') return { ok: false, reason: 'MISSING_EXP' };\n    if (nowSec > claims.exp - skewSec) return { ok: false, reason: 'TOKEN_EXPIRED' };\n    if (requiredScope && !String(claims.scope || '').includes(requiredScope)) {\n        return { ok: false, reason: 'INSUFFICIENT_SCOPE' };\n    }\n    return { ok: true, reason: 'VALID' };\n}"
    },
    "entryPoint": "verifyJwtClaims",
    "code": "function verifyJwtClaims(claims, nowSec, requiredScope, skewSec = 30) {\n    if (!claims || typeof claims.exp !== 'number') return { ok: false, reason: 'MISSING_EXP' };\n    if (nowSec >= claims.exp + skewSec) return { ok: false, reason: 'TOKEN_EXPIRED' };\n    if (typeof claims.nbf === 'number' && nowSec + skewSec < claims.nbf) {\n        return { ok: false, reason: 'TOKEN_NOT_ACTIVE' };\n    }\n    const scopes = new Set(String(claims.scope || '').split(/\\s+/).filter(Boolean));\n    if (requiredScope && !scopes.has(requiredScope)) return { ok: false, reason: 'INSUFFICIENT_SCOPE' };\n    return { ok: true, reason: 'VALID' };\n}",
    "skeleton": "function verifyJwtClaims(claims, nowSec, requiredScope, skewSec = 30) {\n    if (!claims || typeof claims.exp !== 'number') return { ok: false, reason: 'MISSING_EXP' };\n    if (____) return { ok: false, reason: 'TOKEN_EXPIRED' };\n    if (typeof claims.nbf === 'number' && nowSec + skewSec < claims.nbf) {\n        return { ok: false, reason: 'TOKEN_NOT_ACTIVE' };\n    }\n    const scopes = new Set(String(claims.scope || '').split(/\\s+/).filter(Boolean));\n    if (requiredScope && ____) return { ok: false, reason: 'INSUFFICIENT_SCOPE' };\n    return { ok: true, reason: 'VALID' };\n}",
    "tests": [
      {
        "input": [
          {
            "exp": 1000,
            "nbf": 900,
            "scope": "read:user write:post"
          },
          1015,
          "read:user",
          30
        ],
        "expected": {
          "ok": true,
          "reason": "VALID"
        },
        "name": "30초 클럭 스큐 내 정상 통과"
      },
      {
        "input": [
          {
            "exp": 2000,
            "scope": "read:user_avatar"
          },
          1500,
          "read:user",
          30
        ],
        "expected": {
          "ok": false,
          "reason": "INSUFFICIENT_SCOPE"
        },
        "name": "부분문자열 스코프 우회 차단"
      },
      {
        "input": [
          {
            "exp": 2000,
            "nbf": 1800,
            "scope": "admin"
          },
          1700,
          "admin",
          30
        ],
        "expected": {
          "ok": false,
          "reason": "TOKEN_NOT_ACTIVE"
        },
        "name": "nbf 이전 토큰 차단"
      }
    ]
  },
  {
    "id": "js_prac_sse_chunk_merger",
    "title": "LLM SSE 스트리밍 델타 청크 재조립기 (mergeSseDeltaChunks)",
    "tier": 3,
    "level": "intermediate",
    "track": "ai",
    "category": "LLM Streaming",
    "complexity": {
      "time": "O(N)",
      "space": "O(N)"
    },
    "description": "Server-Sent Events(SSE) 스트림에서 'data: {\"delta\":\"...\"}' 라인들의 텍스트를 합치고 'data: [DONE]' 이후는 중단합니다.",
    "explanation": {
      "summary": "OpenAI/Anthropic 호환 스트리밍 응답 파서의 핵심 루프로, keep-alive 주석(: ping)을 무시하고 [DONE] 종료 마커를 정확히 처리합니다.",
      "keyConcepts": [
        "Server-Sent Events (SSE)",
        "data: 프리픽스 파싱",
        "[DONE] 센티넬 종료",
        "스트리밍 델타 병합"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "function mergeSseDeltaChunks(rawStream) {",
          "explain": "수신된 SSE 원시 텍스트 스트림을 입력받습니다."
        },
        {
          "line": 2,
          "code": "let text = '';",
          "explain": "누적할 어시스턴트 응답 문자열입니다."
        },
        {
          "line": 3,
          "code": "let finished = false;",
          "explain": "[DONE] 정상 종료 마커 수신 여부입니다."
        },
        {
          "line": 4,
          "code": "for (const raw of String(rawStream || '').split('\\n')) {",
          "explain": "스트림을 줄 단위로 순회합니다."
        },
        {
          "line": 5,
          "code": "const line = raw.trim();",
          "explain": "양끝 공백을 제거합니다."
        },
        {
          "line": 6,
          "code": "if (!line.startsWith('data:')) continue;",
          "explain": "빈 줄이나 ': keep-alive' 주석, event 헤더는 건너뜁니다."
        },
        {
          "line": 7,
          "code": "const payload = line.slice(5).trim();",
          "explain": "'data:' 뒤의 실제 페이로드 문자열을 추출합니다."
        },
        {
          "line": 8,
          "code": "if (payload === '[DONE]') {",
          "explain": "스트림 완료 센티넬을 만나면"
        },
        {
          "line": 9,
          "code": "finished = true;",
          "explain": "정상 종료 플래그를 켜고"
        },
        {
          "line": 10,
          "code": "break;",
          "explain": "즉시 파싱 루프를 종료합니다."
        },
        {
          "line": 11,
          "code": "}",
          "explain": "[DONE] 분기를 닫습니다."
        },
        {
          "line": 12,
          "code": "const parsed = JSON.parse(payload);",
          "explain": "JSON 청크 객체를 파싱합니다."
        },
        {
          "line": 13,
          "code": "if (typeof parsed.delta === 'string') text += parsed.delta;",
          "explain": "delta 문자열 조각이 있으면 누적 텍스트에 이어 붙입니다."
        },
        {
          "line": 14,
          "code": "}",
          "explain": "줄 순회를 마칩니다."
        },
        {
          "line": 15,
          "code": "return { text, finished };",
          "explain": "조립된 전체 텍스트와 완료 여부를 함께 반환합니다."
        },
        {
          "line": 16,
          "code": "}",
          "explain": "함수를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "수신된 SSE 라인들을 한 번 순회하며 JSON 델타 텍스트를 이어 붙입니다.",
        "space": "O(N)",
        "spaceWhy": "최종 합쳐진 응답 텍스트 길이만큼 메모리를 사용합니다."
      },
      "pitfalls": [
        "data: [DONE]을 JSON.parse에 그대로 넘기면 SyntaxError가 발생해 지금까지 조립한 응답 전체가 날아갑니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 [DONE] 종료 마커를 분기하지 않고 곧바로 JSON.parse를 호출해 스트림 마지막 줄에서 예외가 터집니다.",
      "checklist": [
        "payload === '[DONE]' 시 JSON.parse 전 루프 종료 확인",
        "미완료 스트림 finished: false 판정 확인"
      ],
      "focusLine": 8,
      "buggyCode": "function mergeSseDeltaChunks(rawStream) {\n    let text = '';\n    for (const raw of String(rawStream || '').split('\\n')) {\n        const line = raw.trim();\n        if (!line.startsWith('data:')) continue;\n        const parsed = JSON.parse(line.slice(5).trim());\n        text += parsed.delta || '';\n    }\n    return { text, finished: true };\n}"
    },
    "entryPoint": "mergeSseDeltaChunks",
    "code": "function mergeSseDeltaChunks(rawStream) {\n    let text = '';\n    let finished = false;\n    for (const raw of String(rawStream || '').split('\\n')) {\n        const line = raw.trim();\n        if (!line.startsWith('data:')) continue;\n        const payload = line.slice(5).trim();\n        if (payload === '[DONE]') {\n            finished = true;\n            break;\n        }\n        const parsed = JSON.parse(payload);\n        if (typeof parsed.delta === 'string') text += parsed.delta;\n    }\n    return { text, finished };\n}",
    "skeleton": "function mergeSseDeltaChunks(rawStream) {\n    let text = '';\n    let finished = false;\n    for (const raw of String(rawStream || '').split('\\n')) {\n        const line = raw.trim();\n        if (!line.startsWith('data:')) continue;\n        const payload = line.slice(5).trim();\n        if (____) {\n            finished = true;\n            break;\n        }\n        const parsed = JSON.parse(payload);\n        if (typeof parsed.delta === 'string') ____;\n    }\n    return { text, finished };\n}",
    "tests": [
      {
        "input": [
          ": ping\ndata: {\"delta\":\"Hello\"}\ndata: {\"delta\":\" AI\"}\ndata: [DONE]\ndata: {\"delta\":\"ignored\"}"
        ],
        "expected": {
          "text": "Hello AI",
          "finished": true
        },
        "name": "주석 무시 · 델타 병합 · [DONE] 정상 종료"
      },
      {
        "input": [
          "data: {\"delta\":\"Part\"}"
        ],
        "expected": {
          "text": "Part",
          "finished": false
        },
        "name": "[DONE] 누락 미완료 스트림 감지"
      }
    ]
  },
  {
    "id": "js_prac_prompt_template_bind",
    "title": "프롬프트 {{변수}} 템플릿 바인딩 & 누락 키 검증 (renderPromptTemplate)",
    "tier": 2,
    "level": "intermediate",
    "track": "ai",
    "category": "Prompt Engineering",
    "complexity": {
      "time": "O(N)",
      "space": "O(N)"
    },
    "description": "프롬프트 내 {{key}} 플레이스홀더를 vars 값으로 치환하고, 정의되지 않은 누락 변수 목록을 중복 없이 보고합니다.",
    "explanation": {
      "summary": "LLM 프롬프트에 'undefined' 문자열이 조용히 섞여 들어가는 환각 사고를 막기 위해 치환과 동시에 누락 슬롯을 추적합니다.",
      "keyConcepts": [
        "Prompt Slot Binding",
        "누락 변수 탐지",
        "hasOwnProperty 안전 조회",
        "중복 없는 missing 목록"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "function renderPromptTemplate(template, vars = {}) {",
          "explain": "프롬프트 템플릿 문자열과 바인딩 변수 객체를 받습니다."
        },
        {
          "line": 2,
          "code": "const missing = [];",
          "explain": "바인딩되지 않은 누락 변수명을 순서대로 기록할 배열입니다."
        },
        {
          "line": 3,
          "code": "const rendered = String(template || '').replace(/\\{\\{\\s*([a-zA-Z0-9_]+)\\s*\\}\\}/g, (full, key) => {",
          "explain": "{{ key }} 패턴을 전역 탐색해 콜백으로 치환합니다."
        },
        {
          "line": 4,
          "code": "if (Object.prototype.hasOwnProperty.call(vars, key) && vars[key] !== undefined && vars[key] !== null) {",
          "explain": "변수 객체에 키가 존재하고 값이 null/undefined가 아닌지 확인합니다."
        },
        {
          "line": 5,
          "code": "return String(vars[key]);",
          "explain": "숫자 0, false 등을 포함해 문자열로 안전 변환해 삽입합니다."
        },
        {
          "line": 6,
          "code": "}",
          "explain": "값이 누락된 경우 분기로 넘어갑니다."
        },
        {
          "line": 7,
          "code": "if (!missing.includes(key)) missing.push(key);",
          "explain": "누락 목록에 아직 없는 변수명이면 추가합니다."
        },
        {
          "line": 8,
          "code": "return full;",
          "explain": "원본 {{key}} 표기를 그대로 남겨 디버깅을 돕습니다."
        },
        {
          "line": 9,
          "code": "});",
          "explain": "정규식 치환을 완료합니다."
        },
        {
          "line": 10,
          "code": "return { ok: missing.length === 0, rendered, missing };",
          "explain": "성공 여부, 결과 문자열, 누락 키 배열을 반환합니다."
        },
        {
          "line": 11,
          "code": "}",
          "explain": "함수를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "템플릿 길이 N을 정규식 치환 한 번으로 순회하며 슬롯을 채웁니다.",
        "space": "O(N)",
        "spaceWhy": "렌더링된 프롬프트 문자열과 누락 키 목록을 저장합니다."
      },
      "pitfalls": [
        "vars[key] || '' 로 검사하면 숫자 0이나 빈 문자열 '' 같은 의도적 유효 값까지 누락된 변수로 오판합니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 truthy 검사(if (vars[key]))를 사용해 count: 0 값을 누락으로 오판하고 동일 누락 키를 중복 기록합니다.",
      "checklist": [
        "숫자 0 바인딩 정상 통과 확인",
        "동일 변수 2회 누락 시 missing 중복 제거 확인"
      ],
      "focusLine": 4,
      "buggyCode": "function renderPromptTemplate(template, vars = {}) {\n    const missing = [];\n    const rendered = String(template || '').replace(/\\{\\{\\s*([a-zA-Z0-9_]+)\\s*\\}\\}/g, (full, key) => {\n        if (vars[key]) return String(vars[key]);\n        missing.push(key);\n        return full;\n    });\n    return { ok: missing.length === 0, rendered, missing };\n}"
    },
    "entryPoint": "renderPromptTemplate",
    "code": "function renderPromptTemplate(template, vars = {}) {\n    const missing = [];\n    const rendered = String(template || '').replace(/\\{\\{\\s*([a-zA-Z0-9_]+)\\s*\\}\\}/g, (full, key) => {\n        if (Object.prototype.hasOwnProperty.call(vars, key) && vars[key] !== undefined && vars[key] !== null) {\n            return String(vars[key]);\n        }\n        if (!missing.includes(key)) missing.push(key);\n        return full;\n    });\n    return { ok: missing.length === 0, rendered, missing };\n}",
    "skeleton": "function renderPromptTemplate(template, vars = {}) {\n    const missing = [];\n    const rendered = String(template || '').replace(/\\{\\{\\s*([a-zA-Z0-9_]+)\\s*\\}\\}/g, (full, key) => {\n        if (Object.prototype.hasOwnProperty.call(vars, key) && ____) {\n            return String(vars[key]);\n        }\n        if (!missing.includes(key)) missing.push(key);\n        return full;\n    });\n    return { ok: ____, rendered, missing };\n}",
    "tests": [
      {
        "input": [
          "Role: {{ role }}, Retries: {{ retries }}",
          {
            "role": "reviewer",
            "retries": 0
          }
        ],
        "expected": {
          "ok": true,
          "rendered": "Role: reviewer, Retries: 0",
          "missing": []
        },
        "name": "숫자 0 포함 정상 슬롯 바인딩"
      },
      {
        "input": [
          "Hi {{name}}, check {{ doc }} and {{name}}",
          {
            "doc": "spec"
          }
        ],
        "expected": {
          "ok": false,
          "rendered": "Hi {{name}}, check spec and {{name}}",
          "missing": [
            "name"
          ]
        },
        "name": "중복 누락 변수 단일 집계"
      }
    ]
  },
  {
    "id": "js_prac_tool_call_validator",
    "title": "AI 에이전트 Tool-Call 인자 계약 검증기 (validateToolCallArgs)",
    "tier": 3,
    "level": "advanced",
    "track": "ai",
    "category": "Agent Runtime",
    "complexity": {
      "time": "O(P)",
      "space": "O(E)"
    },
    "description": "LLM이 생성한 도구 호출 인자 객체가 스키마의 필수 키(required), 허용되지 않은 환각 키 차단, 타입 계약을 만족하는지 검증합니다.",
    "explanation": {
      "summary": "에이전트 런타임에서 LLM이 존재하지 않는 옵션을 지어내거나(Hallucinated Arg) 숫자 자리에 문자열을 넣는 오류를 실행 전에 차단합니다.",
      "keyConcepts": [
        "Tool-Call Guardrail",
        "환각 파라미터 차단",
        "JS Array vs Object 구분",
        "실행 전 스키마 검증"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "function validateToolCallArgs(spec, args) {",
          "explain": "도구 파라미터 명세 spec과 LLM이 생성한 args 객체를 받습니다."
        },
        {
          "line": 2,
          "code": "if (!args || typeof args !== 'object' || Array.isArray(args)) return { valid: false, errors: ['ARGS_NOT_OBJECT'] };",
          "explain": "최상위 인자가 순수 객체가 아니면 즉시 실패를 반환합니다."
        },
        {
          "line": 3,
          "code": "const errors = [];",
          "explain": "검증 실패 사유 코드를 모을 배열입니다."
        },
        {
          "line": 4,
          "code": "const types = spec.types || {};",
          "explain": "파라미터별 기대 타입 맵을 가져옵니다."
        },
        {
          "line": 5,
          "code": "for (const req of (spec.required || [])) {",
          "explain": "필수 파라미터 목록을 순회하며"
        },
        {
          "line": 6,
          "code": "if (!Object.prototype.hasOwnProperty.call(args, req) || args[req] === undefined) errors.push(`MISSING:${req}`);",
          "explain": "누락된 필수 인자가 있으면 MISSING 오류를 추가합니다."
        },
        {
          "line": 7,
          "code": "}",
          "explain": "필수 인자 검사를 마칩니다."
        },
        {
          "line": 8,
          "code": "for (const [k, v] of Object.entries(args)) {",
          "explain": "실제 전달된 모든 인자 키-값을 검사합니다."
        },
        {
          "line": 9,
          "code": "if (!Object.prototype.hasOwnProperty.call(types, k)) {",
          "explain": "명세에 정의되지 않은 환각 파라미터인 경우"
        },
        {
          "line": 10,
          "code": "errors.push(`UNKNOWN:${k}`);",
          "explain": "UNKNOWN 오류로 기록하고"
        },
        {
          "line": 11,
          "code": "continue;",
          "explain": "다음 키로 넘어갑니다."
        },
        {
          "line": 12,
          "code": "}",
          "explain": "미정의 키 검사를 닫습니다."
        },
        {
          "line": 13,
          "code": "const exp = types[k];",
          "explain": "해당 키의 기대 타입 문자열을 읽습니다."
        },
        {
          "line": 14,
          "code": "const actual = Array.isArray(v) ? 'array' : (v === null ? 'null' : typeof v);",
          "explain": "배열과 null을 구분한 실제 런타임 타입을 구합니다."
        },
        {
          "line": 15,
          "code": "if (actual !== exp) errors.push(`TYPE:${k}`);",
          "explain": "기대 타입과 다르면 TYPE 오류를 추가합니다."
        },
        {
          "line": 16,
          "code": "}",
          "explain": "전달 인자 순회를 마칩니다."
        },
        {
          "line": 17,
          "code": "return { valid: errors.length === 0, errors };",
          "explain": "최종 유효성 여부와 오류 목록을 반환합니다."
        },
        {
          "line": 18,
          "code": "}",
          "explain": "함수를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(P)",
        "timeWhy": "스키마에 정의된 파라미터 수 P개와 전달된 키들을 선형 순회합니다.",
        "space": "O(E)",
        "spaceWhy": "검출된 위반 오류 메시지 E개만 배열에 기록합니다."
      },
      "pitfalls": [
        "typeof [] 도 'object'이므로 object 타입 검사에서 !Array.isArray(val)을 빼먹으면 배열이 객체 파라미터로 잘못 통과됩니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 명세에 없는 환각 키(UNKNOWN)를 무시하고 typeof로만 검사해 배열/null 구분과 미정의 옵션 차단에 실패합니다.",
      "checklist": [
        "명세 외 키 UNKNOWN:<key> 탐지 확인",
        "array / null / object 타입 정확 구분 확인"
      ],
      "focusLine": 14,
      "buggyCode": "function validateToolCallArgs(spec, args) {\n    if (!args || typeof args !== 'object') return { valid: false, errors: ['ARGS_NOT_OBJECT'] };\n    const errors = [];\n    const types = spec.types || {};\n    for (const req of (spec.required || [])) {\n        if (args[req] === undefined) errors.push(`MISSING:${req}`);\n    }\n    for (const [k, v] of Object.entries(args)) {\n        if (types[k] && typeof v !== types[k]) errors.push(`TYPE:${k}`);\n    }\n    return { valid: errors.length === 0, errors };\n}"
    },
    "entryPoint": "validateToolCallArgs",
    "code": "function validateToolCallArgs(spec, args) {\n    if (!args || typeof args !== 'object' || Array.isArray(args)) return { valid: false, errors: ['ARGS_NOT_OBJECT'] };\n    const errors = [];\n    const types = spec.types || {};\n    for (const req of (spec.required || [])) {\n        if (!Object.prototype.hasOwnProperty.call(args, req) || args[req] === undefined) errors.push(`MISSING:${req}`);\n    }\n    for (const [k, v] of Object.entries(args)) {\n        if (!Object.prototype.hasOwnProperty.call(types, k)) {\n            errors.push(`UNKNOWN:${k}`);\n            continue;\n        }\n        const exp = types[k];\n        const actual = Array.isArray(v) ? 'array' : (v === null ? 'null' : typeof v);\n        if (actual !== exp) errors.push(`TYPE:${k}`);\n    }\n    return { valid: errors.length === 0, errors };\n}",
    "skeleton": "function validateToolCallArgs(spec, args) {\n    if (!args || typeof args !== 'object' || Array.isArray(args)) return { valid: false, errors: ['ARGS_NOT_OBJECT'] };\n    const errors = [];\n    const types = spec.types || {};\n    for (const req of (spec.required || [])) {\n        if (!Object.prototype.hasOwnProperty.call(args, req) || args[req] === undefined) errors.push(`MISSING:${req}`);\n    }\n    for (const [k, v] of Object.entries(args)) {\n        if (____) {\n            errors.push(`UNKNOWN:${k}`);\n            continue;\n        }\n        const exp = types[k];\n        const actual = ____;\n        if (actual !== exp) errors.push(`TYPE:${k}`);\n    }\n    return { valid: errors.length === 0, errors };\n}",
    "tests": [
      {
        "input": [
          {
            "required": [
              "query"
            ],
            "types": {
              "query": "string",
              "limit": "number"
            }
          },
          {
            "query": "keyreflex",
            "limit": 5
          }
        ],
        "expected": {
          "valid": true,
          "errors": []
        },
        "name": "유효한 Tool-Call 인자 통과"
      },
      {
        "input": [
          {
            "required": [
              "query"
            ],
            "types": {
              "query": "string",
              "filters": "object"
            }
          },
          {
            "query": "test",
            "filters": [
              1,
              2
            ],
            "force": true
          }
        ],
        "expected": {
          "valid": false,
          "errors": [
            "TYPE:filters",
            "UNKNOWN:force"
          ]
        },
        "name": "배열→객체 오용 및 환각 인자(force) 차단"
      }
    ]
  },
  {
    "id": "js_prac_exponential_backoff",
    "title": "지수 백오프 & 최대 상한(Cap) 재시도 스케줄러 (computeBackoffSchedule)",
    "tier": 4,
    "level": "advanced",
    "track": "system_design",
    "category": "Resilience Pattern",
    "complexity": {
      "time": "O(R)",
      "space": "O(R)"
    },
    "description": "외부 API 장애 시 baseMs부터 2배씩 대기 시간을 늘리되 maxMs 상한을 넘지 않도록 제한한 재시도 지연 배열을 계산합니다.",
    "explanation": {
      "summary": "무제한 지수 증가가 수 분짜리 응답 멈춤을 부르지 않도록 Math.min(maxMs, baseMs * 2^i)로 Cap을 씌우는 실무 복원력 패턴입니다.",
      "keyConcepts": [
        "Exponential Backoff",
        "Delay Cap (상한 제한)",
        "Thundering Herd 완화",
        "방어적 횟수 클램핑"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "function computeBackoffSchedule(retries, baseMs, maxMs) {",
          "explain": "재시도 횟수, 초기 대기(ms), 최대 대기 상한(ms)을 입력받습니다."
        },
        {
          "line": 2,
          "code": "if (retries <= 0 || baseMs <= 0 || maxMs <= 0) return [];",
          "explain": "비정상 파라미터인 경우 재시도 없음([])을 반환합니다."
        },
        {
          "line": 3,
          "code": "const schedule = [];",
          "explain": "각 재시도 차수별 대기 시간을 담을 배열입니다."
        },
        {
          "line": 4,
          "code": "for (let attempt = 0; attempt < retries; attempt++) {",
          "explain": "0번째 재시도부터 retries - 1번째까지 순회합니다."
        },
        {
          "line": 5,
          "code": "const rawDelay = baseMs * Math.pow(2, attempt);",
          "explain": "차수마다 대기 시간을 2의 거듭제곱으로 늘립니다."
        },
        {
          "line": 6,
          "code": "schedule.push(Math.min(maxMs, rawDelay));",
          "explain": "최대 대기 상한 maxMs를 초과하지 않도록 캡핑하여 추가합니다."
        },
        {
          "line": 7,
          "code": "}",
          "explain": "스케줄 계산 루프를 마칩니다."
        },
        {
          "line": 8,
          "code": "return schedule;",
          "explain": "완성된 밀리초 대기 스케줄 배열을 반환합니다."
        },
        {
          "line": 9,
          "code": "}",
          "explain": "함수를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(R)",
        "timeWhy": "최대 재시도 횟수 R번만큼 대기 시간을 계산합니다.",
        "space": "O(R)",
        "spaceWhy": "R개의 대기 시간(ms) 스케줄 배열을 반환합니다."
      },
      "pitfalls": [
        "상한(maxMs) 없이 baseMs * (2 ** i)만 적용하면 10회 재시도 시 수백 초씩 블로킹되어 상위 타임아웃이 연쇄 폭발합니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 attempt를 1부터 시작해 첫 대기가 2배로 뛰고 Math.min(maxMs, ...) 상한 캡을 빠뜨려 지연 시간이 폭주합니다.",
      "checklist": [
        "첫 재시도(attempt=0)가 baseMs인지 확인",
        "maxMs 상한 캡 적용 확인"
      ],
      "focusLine": 6,
      "buggyCode": "function computeBackoffSchedule(retries, baseMs, maxMs) {\n    if (retries <= 0) return [];\n    const schedule = [];\n    for (let attempt = 1; attempt <= retries; attempt++) {\n        schedule.push(baseMs * Math.pow(2, attempt));\n    }\n    return schedule;\n}"
    },
    "entryPoint": "computeBackoffSchedule",
    "code": "function computeBackoffSchedule(retries, baseMs, maxMs) {\n    if (retries <= 0 || baseMs <= 0 || maxMs <= 0) return [];\n    const schedule = [];\n    for (let attempt = 0; attempt < retries; attempt++) {\n        const rawDelay = baseMs * Math.pow(2, attempt);\n        schedule.push(Math.min(maxMs, rawDelay));\n    }\n    return schedule;\n}",
    "skeleton": "function computeBackoffSchedule(retries, baseMs, maxMs) {\n    if (retries <= 0 || baseMs <= 0 || maxMs <= 0) return [];\n    const schedule = [];\n    for (let attempt = 0; attempt < retries; attempt++) {\n        const rawDelay = ____;\n        schedule.push(____);\n    }\n    return schedule;\n}",
    "tests": [
      {
        "input": [
          5,
          100,
          1000
        ],
        "expected": [
          100,
          200,
          400,
          800,
          1000
        ],
        "name": "100ms 시작 2배 증가 및 1000ms 상한 적용"
      },
      {
        "input": [
          0,
          100,
          1000
        ],
        "expected": [],
        "name": "재시도 0회 빈 스케줄"
      }
    ]
  }
]);

  curr.python.push(...[
  {
    "id": "py_prac_slugify_url",
    "title": "URL 슬러그 정규화 변환기 (slugify_title)",
    "tier": 1,
    "level": "beginner",
    "track": "refactoring",
    "category": "String Normalization",
    "complexity": {
      "time": "O(N)",
      "space": "O(N)"
    },
    "description": "게시글 제목을 소문자로 바꾸고 영숫자 외 연속 기호·공백을 단일 하이픈(-)으로 압축한 뒤 양끝 하이픈을 제거합니다.",
    "explanation": {
      "summary": "SEO 친화적 URL 경로를 만들 때 연속 특수문자가 '--'로 남거나 앞뒤에 '-'가 붙는 현상을 re.sub와 strip('-')으로 깔끔히 해결합니다.",
      "keyConcepts": [
        "URL Slugification",
        "정규식 연속 비영숫자 압축",
        "strip('-') 양끝 정리",
        "소문자 정규화"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "import re",
          "explain": "정규식 치환을 위한 표준 re 모듈을 임포트합니다."
        },
        {
          "line": 2,
          "code": "def slugify_title(title):",
          "explain": "원본 제목 문자열 title을 입력받습니다."
        },
        {
          "line": 3,
          "code": "lowered = str(title or '').strip().lower()",
          "explain": "문자열을 소문자로 바꾸고 앞뒤 공백을 정리합니다."
        },
        {
          "line": 4,
          "code": "collapsed = re.sub(r'[^a-z0-9]+', '-', lowered)",
          "explain": "영문 소문자와 숫자 이외의 연속 구간을 단일 '-'로 치환합니다."
        },
        {
          "line": 5,
          "code": "return collapsed.strip('-')",
          "explain": "앞뒤에 남은 불필요한 하이픈을 제거해 반환합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "제목 문자열 길이 N을 소문자 변환 및 정규식 치환으로 선형 처리합니다.",
        "space": "O(N)",
        "spaceWhy": "정규화된 슬러그 문자열을 새로 생성합니다."
      },
      "pitfalls": [
        "strip('-')을 빠뜨리면 제목 끝의 느낌표('Hello!')가 'hello-'처럼 지저분한 후행 하이픈으로 남습니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 수량자(+)와 strip('-')을 빼먹어 연속 공백/기호가 '---'로 남고 끝의 느낌표가 후행 '-'로 남습니다.",
      "checklist": [
        "연속 기호 단일 '-' 압축 확인",
        "선행/후행 '-' 제거 확인"
      ],
      "focusLine": 4,
      "buggyCode": "import re\ndef slugify_title(title):\n    lowered = str(title or '').strip().lower()\n    return re.sub(r'[^a-z0-9]', '-', lowered)"
    },
    "entryPoint": "slugify_title",
    "code": "import re\ndef slugify_title(title):\n    lowered = str(title or '').strip().lower()\n    collapsed = re.sub(r'[^a-z0-9]+', '-', lowered)\n    return collapsed.strip('-')",
    "skeleton": "import re\ndef slugify_title(title):\n    lowered = str(title or '').strip().lower()\n    collapsed = re.sub(____, '-', lowered)\n    return ____)",
    "tests": [
      {
        "input": [
          "  Hello, AI & Web 2.0!  "
        ],
        "expected": "hello-ai-web-2-0",
        "name": "특수기호 압축 및 후행 하이픈 제거"
      },
      {
        "input": [
          "---Clean---Slug---"
        ],
        "expected": "clean-slug",
        "name": "양끝 다중 하이픈 정리"
      }
    ]
  },
  {
    "id": "py_prac_parse_kv_header",
    "title": "HTTP Cache-Control 헤더 지시어 파서 (parse_cache_control)",
    "tier": 1,
    "level": "beginner",
    "track": "architecture",
    "category": "HTTP Protocol",
    "complexity": {
      "time": "O(N)",
      "space": "O(D)"
    },
    "description": "'public, max-age=3600, No-Transform' 같은 헤더를 소문자 키 딕셔너리로 파싱하며 숫자 값은 정수로, 플래그는 True로 변환합니다.",
    "explanation": {
      "summary": "HTTP 지시어 이름은 대소문자를 구분하지 않으므로 소문자로 통일하고, '=값' 유무에 따라 불리언 플래그와 정수 파라미터를 구분합니다.",
      "keyConcepts": [
        "HTTP Header Parsing",
        "대소문자 무관 정규화",
        "플래그 vs 키=값 지시어",
        "정수 값 자동 변환"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "def parse_cache_control(header_val):",
          "explain": "Cache-Control 헤더 문자열을 입력받습니다."
        },
        {
          "line": 2,
          "code": "directives = {}",
          "explain": "파싱된 지시어를 담을 딕셔너리를 초기화합니다."
        },
        {
          "line": 3,
          "code": "for raw in str(header_val or '').split(','):",
          "explain": "쉼표로 구분된 각 지시어 조각을 순회합니다."
        },
        {
          "line": 4,
          "code": "token = raw.strip()",
          "explain": "양끝 공백을 제거합니다."
        },
        {
          "line": 5,
          "code": "if not token:",
          "explain": "빈 조각이면"
        },
        {
          "line": 6,
          "code": "continue",
          "explain": "건너뜁니다."
        },
        {
          "line": 7,
          "code": "if '=' in token:",
          "explain": "'max-age=3600'처럼 값이 있는 지시어인 경우"
        },
        {
          "line": 8,
          "code": "k, v = token.split('=', 1)",
          "explain": "첫 '=' 기준으로 이름과 값을 분리합니다."
        },
        {
          "line": 9,
          "code": "clean_v = v.strip().strip('\"')",
          "explain": "값의 공백과 따옴표를 제거합니다."
        },
        {
          "line": 10,
          "code": "directives[k.strip().lower()] = int(clean_v) if clean_v.isdigit() else clean_v",
          "explain": "숫자면 int, 아니면 문자열로 소문자 키에 저장합니다."
        },
        {
          "line": 11,
          "code": "else:",
          "explain": "단독 플래그 지시어(public, no-store 등)인 경우"
        },
        {
          "line": 12,
          "code": "directives[token.lower()] = True",
          "explain": "소문자 키에 True를 기록합니다."
        },
        {
          "line": 13,
          "code": "return directives",
          "explain": "파싱된 지시어 딕셔너리를 반환합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "헤더 문자열 길이 N을 쉼표 단위로 한 번 분해합니다.",
        "space": "O(D)",
        "spaceWhy": "지시어 개수 D개만큼 딕셔너리 엔트리를 저장합니다."
      },
      "pitfalls": [
        "지시어 이름을 lower() 하지 않으면 'Max-Age=60'이 'max-age' 조회에서 누락됩니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 단독 플래그(no-store, public)를 무시하고 키 소문자 정규화 및 숫자(int) 변환을 누락했습니다.",
      "checklist": [
        "단독 플래그 True 저장 확인",
        "대소문자 정규화 및 max-age 정수 변환 확인"
      ],
      "focusLine": 10,
      "buggyCode": "def parse_cache_control(header_val):\n    directives = {}\n    for raw in str(header_val or '').split(','):\n        token = raw.strip()\n        if '=' in token:\n            k, v = token.split('=', 1)\n            directives[k.strip()] = v.strip()\n    return directives"
    },
    "entryPoint": "parse_cache_control",
    "code": "def parse_cache_control(header_val):\n    directives = {}\n    for raw in str(header_val or '').split(','):\n        token = raw.strip()\n        if not token:\n            continue\n        if '=' in token:\n            k, v = token.split('=', 1)\n            clean_v = v.strip().strip('\"')\n            directives[k.strip().lower()] = int(clean_v) if clean_v.isdigit() else clean_v\n        else:\n            directives[token.lower()] = True\n    return directives",
    "skeleton": "def parse_cache_control(header_val):\n    directives = {}\n    for raw in str(header_val or '').split(','):\n        token = raw.strip()\n        if not token:\n            continue\n        if '=' in token:\n            k, v = ____\n            clean_v = v.strip().strip('\"')\n            directives[k.strip().lower()] = int(clean_v) if clean_v.isdigit() else clean_v\n        else:\n            ____\n    return directives",
    "tests": [
      {
        "input": [
          "Public, Max-Age=3600, no-transform"
        ],
        "expected": {
          "public": true,
          "max-age": 3600,
          "no-transform": true
        },
        "name": "플래그 · 대소문자 · 정수값 통합 파싱"
      },
      {
        "input": [
          ""
        ],
        "expected": {},
        "name": "빈 헤더 처리"
      }
    ]
  },
  {
    "id": "py_prac_redact_bearer_tokens",
    "title": "감사 로그 내 Bearer 토큰 & api_key 비식별화 (redact_secrets)",
    "tier": 1,
    "level": "beginner",
    "track": "ai",
    "category": "Security & Privacy",
    "complexity": {
      "time": "O(N)",
      "space": "O(N)"
    },
    "description": "'Bearer <token>' 인증 헤더와 'api_key=<secret>' 쿼리/로그 값을 '[REDACTED]'로 치환해 자격증명 유출을 막습니다.",
    "explanation": {
      "summary": "대소문자 구분 없는(?i) 정규식으로 Authorization Bearer 토큰과 api_key 파라미터 값을 안전하게 마스킹합니다.",
      "keyConcepts": [
        "Credential Redaction",
        "Case-Insensitive Regex",
        "Bearer Token 보호",
        "감사 로그 보안"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "import re",
          "explain": "정규식 처리를 위해 re 모듈을 가져옵니다."
        },
        {
          "line": 2,
          "code": "def redact_secrets(text):",
          "explain": "원본 로그/요청 문자열을 입력받습니다."
        },
        {
          "line": 3,
          "code": "s = re.sub(r'(?i)\\bbearer\\s+[A-Za-z0-9._\\-]+', 'Bearer [REDACTED]', str(text or ''))",
          "explain": "대소문자 무관 Bearer 토큰 값을 'Bearer [REDACTED]'로 치환합니다."
        },
        {
          "line": 4,
          "code": "return re.sub(r'(?i)\\b(api[_-]?key)\\s*=\\s*[^\\s&]+', r'\\1=[REDACTED]', s)",
          "explain": "api_key 또는 api-key 값을 키 이름은 유지한 채 [REDACTED]로 가립니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "문자열 길이 N에 대해 정규식 패턴 매칭을 선형 수행합니다.",
        "space": "O(N)",
        "spaceWhy": "비식별화된 새 문자열을 반환합니다."
      },
      "pitfalls": [
        "대소문자를 구분하면 'bearer eyJ...'나 'API_KEY=...' 형태가 마스킹을 우회해 로그에 남습니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 JWT의 점(.)·하이픈(-) 문자와 소문자 bearer, api_key=... 파라미터를 처리하지 못해 토큰이 노출됩니다.",
      "checklist": [
        "JWT 형식(점·하이픈 포함) 및 소문자 bearer 치환 확인",
        "api_key=... 값 마스킹 확인"
      ],
      "focusLine": 3,
      "buggyCode": "import re\ndef redact_secrets(text):\n    return re.sub(r'Bearer\\s+[A-Za-z0-9]+', 'Bearer [REDACTED]', str(text or ''))"
    },
    "entryPoint": "redact_secrets",
    "code": "import re\ndef redact_secrets(text):\n    s = re.sub(r'(?i)\\bbearer\\s+[A-Za-z0-9._\\-]+', 'Bearer [REDACTED]', str(text or ''))\n    return re.sub(r'(?i)\\b(api[_-]?key)\\s*=\\s*[^\\s&]+', r'\\1=[REDACTED]', s)",
    "skeleton": "import re\ndef redact_secrets(text):\n    s = re.sub(r'(?i)\\bbearer\\s+[A-Za-z0-9._\\-]+', ____, str(text or ''))\n    return re.sub(r'(?i)\\b(api[_-]?key)\\s*=\\s*[^\\s&]+', ____, s)",
    "tests": [
      {
        "input": [
          "auth='bearer eyJhbGci.eyJ1c2Vy.sig_1' url=/v1?api_key=xyz987&ok=1"
        ],
        "expected": "auth='Bearer [REDACTED]' url=/v1?api_key=[REDACTED]&ok=1",
        "name": "JWT Bearer 및 URL api_key 동시 마스킹"
      },
      {
        "input": [
          "GET /health 200"
        ],
        "expected": "GET /health 200",
        "name": "일반 로그 원형 유지"
      }
    ]
  },
  {
    "id": "py_prac_context_budget_trim",
    "title": "LLM 컨텍스트 윈도우 토큰 버짓 트리머 (trim_messages_to_budget)",
    "tier": 2,
    "level": "intermediate",
    "track": "ai",
    "category": "Context Engineering",
    "complexity": {
      "time": "O(M)",
      "space": "O(M)"
    },
    "description": "첫 system 지시문을 항상 보존하면서 max_tokens 예산 안에서 가장 최근 대화부터 역순으로 선택해 원래 시간순으로 반환합니다.",
    "explanation": {
      "summary": "긴 챗봇 세션에서 오래된 중간 대화를 덜어내되 시스템 프롬프트와 최신 맥락은 반드시 지키는 실무 컨텍스트 관리 알고리즘입니다.",
      "keyConcepts": [
        "Context Window Budgeting",
        "System Prompt 고정 보존",
        "역순 최신 우선 선택",
        "시간순 복원"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "def trim_messages_to_budget(messages, max_tokens):",
          "explain": "메시지 배열({role, tokens, content})과 최대 토큰 예산을 받습니다."
        },
        {
          "line": 2,
          "code": "if not messages or max_tokens <= 0:",
          "explain": "빈 대화거나 예산이 0 이하면"
        },
        {
          "line": 3,
          "code": "return []",
          "explain": "빈 리스트를 반환합니다."
        },
        {
          "line": 4,
          "code": "pinned = []",
          "explain": "항상 보존할 선두 system 메시지를 담을 리스트입니다."
        },
        {
          "line": 5,
          "code": "rest = messages",
          "explain": "나머지 일반 대화 목록입니다."
        },
        {
          "line": 6,
          "code": "used = 0",
          "explain": "현재까지 사용한 토큰 합계입니다."
        },
        {
          "line": 7,
          "code": "if messages[0].get('role') == 'system':",
          "explain": "첫 메시지가 system 역할인 경우"
        },
        {
          "line": 8,
          "code": "if messages[0]['tokens'] > max_tokens:",
          "explain": "시스템 프롬프트만으로 예산을 초과하면"
        },
        {
          "line": 9,
          "code": "return []",
          "explain": "담을 수 없으므로 빈 리스트를 반환합니다."
        },
        {
          "line": 10,
          "code": "pinned = [messages[0]]",
          "explain": "시스템 메시지를 고정 보존하고"
        },
        {
          "line": 11,
          "code": "used = messages[0]['tokens']",
          "explain": "사용 토큰에 반영합니다."
        },
        {
          "line": 12,
          "code": "rest = messages[1:]",
          "explain": "나머지 대화만 트리밍 대상으로 분리합니다."
        },
        {
          "line": 13,
          "code": "kept_rev = []",
          "explain": "최신순으로 선택된 대화를 임시 보관할 리스트입니다."
        },
        {
          "line": 14,
          "code": "for msg in reversed(rest):",
          "explain": "가장 최근 메시지부터 역순으로 확인합니다."
        },
        {
          "line": 15,
          "code": "if used + msg['tokens'] > max_tokens:",
          "explain": "이번 메시지를 넣으면 예산을 초과하는 경우"
        },
        {
          "line": 16,
          "code": "break",
          "explain": "연속된 최신 맥락 유지를 위해 중단합니다."
        },
        {
          "line": 17,
          "code": "kept_rev.append(msg)",
          "explain": "예산 이내면 선택 리스트에 추가하고"
        },
        {
          "line": 18,
          "code": "used += msg['tokens']",
          "explain": "누적 토큰 수를 갱신합니다."
        },
        {
          "line": 19,
          "code": "return pinned + list(reversed(kept_rev))",
          "explain": "고정 system 뒤에 시간순으로 복원한 최신 대화를 이어 반환합니다."
        }
      ],
      "complexity": {
        "time": "O(M)",
        "timeWhy": "전체 대화 메시지 M개를 한 번 스캔하고 역순으로 선택합니다.",
        "space": "O(M)",
        "spaceWhy": "선택된 메시지 리스트에 최대 O(M) 공간을 사용합니다."
      },
      "pitfalls": [
        "앞에서부터 순서대로 채우면 가장 중요한 사용자의 최신 질문이 잘려 나가 엉뚱한 답변을 생성합니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 앞에서부터 메시지를 채워 오래된 인사말만 남고 정작 최신 사용자 질문이 잘려 나갑니다.",
      "checklist": [
        "선두 system 메시지 보존 확인",
        "최신 메시지 우선 유지 및 시간순 복원 확인"
      ],
      "focusLine": 14,
      "buggyCode": "def trim_messages_to_budget(messages, max_tokens):\n    out = []\n    used = 0\n    for msg in messages:\n        if used + msg['tokens'] > max_tokens:\n            break\n        out.append(msg)\n        used += msg['tokens']\n    return out"
    },
    "entryPoint": "trim_messages_to_budget",
    "code": "def trim_messages_to_budget(messages, max_tokens):\n    if not messages or max_tokens <= 0:\n        return []\n    pinned = []\n    rest = messages\n    used = 0\n    if messages[0].get('role') == 'system':\n        if messages[0]['tokens'] > max_tokens:\n            return []\n        pinned = [messages[0]]\n        used = messages[0]['tokens']\n        rest = messages[1:]\n    kept_rev = []\n    for msg in reversed(rest):\n        if used + msg['tokens'] > max_tokens:\n            break\n        kept_rev.append(msg)\n        used += msg['tokens']\n    return pinned + list(reversed(kept_rev))",
    "skeleton": "def trim_messages_to_budget(messages, max_tokens):\n    if not messages or max_tokens <= 0:\n        return []\n    pinned = []\n    rest = messages\n    used = 0\n    if messages[0].get('role') == 'system':\n        if messages[0]['tokens'] > max_tokens:\n            return []\n        pinned = [messages[0]]\n        used = messages[0]['tokens']\n        rest = messages[1:]\n    kept_rev = []\n    for msg in ____:\n        if used + msg['tokens'] > max_tokens:\n            break\n        kept_rev.append(msg)\n        used += msg['tokens']\n    return ____",
    "tests": [
      {
        "input": [
          [
            {
              "role": "system",
              "tokens": 20,
              "c": "sys"
            },
            {
              "role": "user",
              "tokens": 40,
              "c": "old"
            },
            {
              "role": "user",
              "tokens": 30,
              "c": "mid"
            },
            {
              "role": "user",
              "tokens": 35,
              "c": "latest"
            }
          ],
          90
        ],
        "expected": [
          {
            "role": "system",
            "tokens": 20,
            "c": "sys"
          },
          {
            "role": "user",
            "tokens": 30,
            "c": "mid"
          },
          {
            "role": "user",
            "tokens": 35,
            "c": "latest"
          }
        ],
        "name": "system 보존 + 최신 2개 대화 시간순 유지"
      },
      {
        "input": [
          [
            {
              "role": "system",
              "tokens": 100,
              "c": "huge"
            }
          ],
          50
        ],
        "expected": [],
        "name": "예산 초과 시스템 메시지 방어"
      }
    ]
  },
  {
    "id": "py_prac_ndjson_batch_parser",
    "title": "스트리밍 NDJSON(JSON Lines) 내결함 파서 (parse_ndjson_lines)",
    "tier": 2,
    "level": "intermediate",
    "track": "algorithm",
    "category": "Data Pipeline",
    "complexity": {
      "time": "O(N)",
      "space": "O(R)"
    },
    "description": "줄마다 JSON이 기록된 NDJSON에서 빈 줄은 무시하고, 깨진 줄이 있어도 중단하지 않고 실패 줄 번호(1-based)를 분리 수집합니다.",
    "explanation": {
      "summary": "대용량 로그·배치 수집 파이프라인에서 깨진 레코드 1줄 때문에 전체 배치가 실패하지 않도록 Dead-Letter 인덱스를 분리 집계합니다.",
      "keyConcepts": [
        "NDJSON / JSON Lines",
        "Fault-Tolerant Parsing",
        "1-based 에러 라인 추적",
        "dict 타입 검증"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "import json",
          "explain": "표준 json 파서를 임포트합니다."
        },
        {
          "line": 2,
          "code": "def parse_ndjson_lines(payload):",
          "explain": "여러 줄의 NDJSON 텍스트 payload를 입력받습니다."
        },
        {
          "line": 3,
          "code": "records = []",
          "explain": "정상 파싱된 딕셔너리 레코드 목록입니다."
        },
        {
          "line": 4,
          "code": "bad_lines = []",
          "explain": "파싱에 실패한 1-based 줄 번호 목록입니다."
        },
        {
          "line": 5,
          "code": "for idx, raw in enumerate(str(payload or '').splitlines(), start=1):",
          "explain": "각 줄을 1번부터 번호를 매기며 순회합니다."
        },
        {
          "line": 6,
          "code": "line = raw.strip()",
          "explain": "앞뒤 공백을 제거합니다."
        },
        {
          "line": 7,
          "code": "if not line:",
          "explain": "빈 줄은 오류가 아니므로"
        },
        {
          "line": 8,
          "code": "continue",
          "explain": "조용히 건너뜁니다."
        },
        {
          "line": 9,
          "code": "try:",
          "explain": "JSON 역직렬화를 시도합니다."
        },
        {
          "line": 10,
          "code": "item = json.loads(line)",
          "explain": "한 줄을 파이썬 값으로 파싱합니다."
        },
        {
          "line": 11,
          "code": "if isinstance(item, dict):",
          "explain": "레코드 계약에 맞게 JSON 객체(dict)인지 확인해"
        },
        {
          "line": 12,
          "code": "records.append(item)",
          "explain": "유효 레코드에 추가합니다."
        },
        {
          "line": 13,
          "code": "else:",
          "explain": "배열이나 스칼라 등 객체가 아니면"
        },
        {
          "line": 14,
          "code": "bad_lines.append(idx)",
          "explain": "불량 라인 번호에 기록합니다."
        },
        {
          "line": 15,
          "code": "except Exception:",
          "explain": "문법 오류로 JSON 파싱에 실패하면"
        },
        {
          "line": 16,
          "code": "bad_lines.append(idx)",
          "explain": "파이프라인을 멈추지 않고 해당 줄 번호만 기록합니다."
        },
        {
          "line": 17,
          "code": "return {'records': records, 'bad_lines': bad_lines}",
          "explain": "유효 레코드와 불량 줄 번호 리스트를 함께 반환합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "전체 로그 텍스트 길이 N을 줄 단위로 한 번 파싱합니다.",
        "space": "O(R)",
        "spaceWhy": "유효한 JSON 객체 레코드 R개와 실패 줄 번호를 저장합니다."
      },
      "pitfalls": [
        "깨진 줄에서 예외를 잡지 않거나 빈 줄을 에러로 집계하면 마지막 개행 문자(\\n) 때문에 항상 에러 1건이 찍힙니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 예외 처리 없이 리스트 컴프리헨션으로 일괄 파싱해 손상된 줄이 하나만 있어도 전체 배치가 크래시됩니다.",
      "checklist": [
        "손상된 줄 번호 bad_lines 기록 및 정상 줄 보존 확인",
        "비객체(숫자/배열) 라인 불량 분류 확인"
      ],
      "focusLine": 15,
      "buggyCode": "import json\ndef parse_ndjson_lines(payload):\n    records = [json.loads(line) for line in str(payload or '').splitlines() if line.strip()]\n    return {'records': records, 'bad_lines': []}"
    },
    "entryPoint": "parse_ndjson_lines",
    "code": "import json\ndef parse_ndjson_lines(payload):\n    records = []\n    bad_lines = []\n    for idx, raw in enumerate(str(payload or '').splitlines(), start=1):\n        line = raw.strip()\n        if not line:\n            continue\n        try:\n            item = json.loads(line)\n            if isinstance(item, dict):\n                records.append(item)\n            else:\n                bad_lines.append(idx)\n        except Exception:\n            bad_lines.append(idx)\n    return {'records': records, 'bad_lines': bad_lines}",
    "skeleton": "import json\ndef parse_ndjson_lines(payload):\n    records = []\n    bad_lines = []\n    for idx, raw in ____:\n        line = raw.strip()\n        if not line:\n            continue\n        try:\n            item = json.loads(line)\n            if ____:\n                records.append(item)\n            else:\n                bad_lines.append(idx)\n        except Exception:\n            bad_lines.append(idx)\n    return {'records': records, 'bad_lines': bad_lines}",
    "tests": [
      {
        "input": [
          "{\"id\":1}\n\n{broken}\n{\"id\":2}\n123\n"
        ],
        "expected": {
          "records": [
            {
              "id": 1
            },
            {
              "id": 2
            }
          ],
          "bad_lines": [
            3,
            5
          ]
        },
        "name": "빈 줄 무시 및 손상/비객체 줄 번호 정확 분리"
      }
    ]
  },
  {
    "id": "py_prac_cosine_topk_search",
    "title": "임베딩 코사인 유사도 Top-K 벡터 검색기 (topk_cosine_matches)",
    "tier": 3,
    "level": "intermediate",
    "track": "ai",
    "category": "RAG Vector Search",
    "complexity": {
      "time": "O(N * D + N log N)",
      "space": "O(N)"
    },
    "description": "질의 벡터 query와 문서 벡터 목록 docs([{id, vec}]) 간의 코사인 유사도를 계산해 상위 k개 결과를 반환합니다.",
    "explanation": {
      "summary": "RAG 리트리버의 기본 연산으로, 영벡터(norm=0) 0 나눗셈을 방어하고 동점 시 문서 ID 오름차순으로 결정론적 순서를 보장합니다.",
      "keyConcepts": [
        "Cosine Similarity",
        "Zero-Norm 방어",
        "RAG Top-K Retrieval",
        "소수점 반올림 정규화"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "import math",
          "explain": "제곱근(sqrt) 계산을 위해 math 모듈을 가져옵니다."
        },
        {
          "line": 2,
          "code": "def topk_cosine_matches(query, docs, k):",
          "explain": "질의 벡터 query, 문서 리스트 docs, 반환 개수 k를 받습니다."
        },
        {
          "line": 3,
          "code": "if not query or k <= 0:",
          "explain": "빈 질의거나 k가 0 이하면"
        },
        {
          "line": 4,
          "code": "return []",
          "explain": "빈 결과를 반환합니다."
        },
        {
          "line": 5,
          "code": "q_norm = math.sqrt(sum(x * x for x in query))",
          "explain": "질의 벡터의 L2 노름(크기)을 계산합니다."
        },
        {
          "line": 6,
          "code": "if q_norm == 0:",
          "explain": "질의가 영벡터면 유사도를 정의할 수 없으므로"
        },
        {
          "line": 7,
          "code": "return []",
          "explain": "빈 결과를 반환합니다."
        },
        {
          "line": 8,
          "code": "scored = []",
          "explain": "(점수, 문서ID) 후보를 모을 리스트입니다."
        },
        {
          "line": 9,
          "code": "for doc in docs:",
          "explain": "각 후보 문서를 순회합니다."
        },
        {
          "line": 10,
          "code": "vec = doc.get('vec', [])",
          "explain": "문서의 임베딩 벡터를 꺼냅니다."
        },
        {
          "line": 11,
          "code": "d_norm = math.sqrt(sum(y * y for y in vec))",
          "explain": "문서 벡터의 L2 노름을 계산합니다."
        },
        {
          "line": 12,
          "code": "if len(vec) != len(query) or d_norm == 0:",
          "explain": "차원이 다르거나 영벡터인 문서는"
        },
        {
          "line": 13,
          "code": "continue",
          "explain": "안전하게 제외합니다."
        },
        {
          "line": 14,
          "code": "dot = sum(a * b for a, b in zip(query, vec))",
          "explain": "질의와 문서 벡터의 내적을 구합니다."
        },
        {
          "line": 15,
          "code": "sim = round(dot / (q_norm * d_norm), 4)",
          "explain": "코사인 유사도를 계산해 소수 넷째 자리로 반올림합니다."
        },
        {
          "line": 16,
          "code": "scored.append({'id': doc['id'], 'score': sim})",
          "explain": "문서 ID와 유사도 점수를 기록합니다."
        },
        {
          "line": 17,
          "code": "scored.sort(key=lambda item: (-item['score'], item['id']))",
          "explain": "점수 내림차순, 동점 시 ID 오름차순으로 정렬합니다."
        },
        {
          "line": 18,
          "code": "return scored[:k]",
          "explain": "상위 k개 매칭 문서를 반환합니다."
        }
      ],
      "complexity": {
        "time": "O(N * D + N log N)",
        "timeWhy": "N개 문서의 D차원 내적·노름을 계산한 뒤 점수순으로 정렬합니다.",
        "space": "O(N)",
        "spaceWhy": "문서별 유사도 점수 목록 O(N)을 유지합니다."
      },
      "pitfalls": [
        "벡터 크기가 0인 영벡터 문서가 섞여 있을 때 분모 검사 없이 나누면 ZeroDivisionError로 검색 API가 중단됩니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 벡터 L2 정규화 없이 단순 내적(Dot Product)만 사용하고 영벡터를 방어하지 않아 크기가 큰 벡터가 무조건 1등이 됩니다.",
      "checklist": [
        "L2 노름 나눗셈으로 코사인 정규화 확인",
        "영벡터([0, 0]) 제외 안전 처리 확인"
      ],
      "focusLine": 15,
      "buggyCode": "def topk_cosine_matches(query, docs, k):\n    scored = []\n    for doc in docs:\n        dot = sum(a * b for a, b in zip(query, doc['vec']))\n        scored.append({'id': doc['id'], 'score': round(float(dot), 4)})\n    scored.sort(key=lambda item: -item['score'])\n    return scored[:k]"
    },
    "entryPoint": "topk_cosine_matches",
    "code": "import math\ndef topk_cosine_matches(query, docs, k):\n    if not query or k <= 0:\n        return []\n    q_norm = math.sqrt(sum(x * x for x in query))\n    if q_norm == 0:\n        return []\n    scored = []\n    for doc in docs:\n        vec = doc.get('vec', [])\n        d_norm = math.sqrt(sum(y * y for y in vec))\n        if len(vec) != len(query) or d_norm == 0:\n            continue\n        dot = sum(a * b for a, b in zip(query, vec))\n        sim = round(dot / (q_norm * d_norm), 4)\n        scored.append({'id': doc['id'], 'score': sim})\n    scored.sort(key=lambda item: (-item['score'], item['id']))\n    return scored[:k]",
    "skeleton": "import math\ndef topk_cosine_matches(query, docs, k):\n    if not query or k <= 0:\n        return []\n    q_norm = math.sqrt(sum(x * x for x in query))\n    if q_norm == 0:\n        return []\n    scored = []\n    for doc in docs:\n        vec = doc.get('vec', [])\n        d_norm = math.sqrt(sum(y * y for y in vec))\n        if len(vec) != len(query) or d_norm == 0:\n            continue\n        dot = ____\n        sim = round(dot / (q_norm * d_norm), 4)\n        scored.append({'id': doc['id'], 'score': sim})\n    scored.sort(key=lambda item: ____)\n    return scored[:k]",
    "tests": [
      {
        "input": [
          [
            1,
            0
          ],
          [
            {
              "id": "big",
              "vec": [
                10,
                10
              ]
            },
            {
              "id": "exact",
              "vec": [
                2,
                0
              ]
            },
            {
              "id": "zero",
              "vec": [
                0,
                0
              ]
            }
          ],
          2
        ],
        "expected": [
          {
            "id": "exact",
            "score": 1.0
          },
          {
            "id": "big",
            "score": 0.7071
          }
        ],
        "name": "크기 왜곡 없는 코사인 정렬 및 영벡터 방어"
      }
    ]
  },
  {
    "id": "py_prac_webhook_replay_guard",
    "title": "웹훅 타임스탬프 리플레이 공격 & 중복 이벤트 방어 (verify_webhook_freshness)",
    "tier": 3,
    "level": "intermediate",
    "track": "architecture",
    "category": "Webhook Security",
    "complexity": {
      "time": "O(S)",
      "space": "O(S)"
    },
    "description": "수신된 웹훅의 이벤트 ID 중복 여부와 현재 시각 대비 타임스탬프 편차(|now - ts| <= tolerance)를 검증해 재전송 공격을 차단합니다.",
    "explanation": {
      "summary": "서명이 유효한 웹훅이라도 공격자가 패킷을 가로채 10분 뒤 재전송(Replay)할 수 있으므로 타임스탬프 허용 창과 멱등성 ID를 함께 검사해야 합니다.",
      "keyConcepts": [
        "Replay Attack 방어",
        "Timestamp Tolerance Window",
        "Idempotency Event ID",
        "미래 타임스탬프 차단"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "def verify_webhook_freshness(event_id, event_ts, now_ts, seen_ids, tolerance_sec=300):",
          "explain": "이벤트 ID, 이벤트 시각, 현재 시각, 기처리 ID 목록, 허용 오차(초)를 받습니다."
        },
        {
          "line": 2,
          "code": "if not event_id:",
          "explain": "이벤트 ID가 비어 있으면"
        },
        {
          "line": 3,
          "code": "return {'accepted': False, 'reason': 'MISSING_ID'}",
          "explain": "식별 불가로 거부합니다."
        },
        {
          "line": 4,
          "code": "seen = set(seen_ids or [])",
          "explain": "빠른 O(1) 조회를 위해 기처리 ID를 Set으로 변환합니다."
        },
        {
          "line": 5,
          "code": "if event_id in seen:",
          "explain": "이미 처리된 이벤트 ID라면"
        },
        {
          "line": 6,
          "code": "return {'accepted': False, 'reason': 'DUPLICATE_EVENT'}",
          "explain": "중복 재전송으로 차단합니다."
        },
        {
          "line": 7,
          "code": "if abs(now_ts - event_ts) > tolerance_sec:",
          "explain": "과거 만료 또는 과도한 미래 시각 편차가 허용 창을 넘으면"
        },
        {
          "line": 8,
          "code": "return {'accepted': False, 'reason': 'STALE_TIMESTAMP'}",
          "explain": "리플레이 위험 타임스탬프로 차단합니다."
        },
        {
          "line": 9,
          "code": "return {'accepted': True, 'reason': 'OK'}",
          "explain": "신선하고 처음 본 이벤트면 수락합니다."
        }
      ],
      "complexity": {
        "time": "O(S)",
        "timeWhy": "기존 처리된 이벤트 ID 목록 S개를 Set으로 조회합니다.",
        "space": "O(S)",
        "spaceWhy": "중복 검사용 Set에 O(S) 공간을 사용합니다."
      },
      "pitfalls": [
        "now_ts - event_ts > tolerance 만 검사하고 절댓값(abs)을 쓰지 않으면 미래 시각으로 조작된 패킷이 통과됩니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 중복 event_id 검사와 미래 타임스탬프(abs) 검사를 누락해 5분 내 동일 결제 웹훅 재전송이 중복 승인됩니다.",
      "checklist": [
        "seen_ids 중복 이벤트 차단 확인",
        "abs(now_ts - event_ts) 양방향 시간 창 검증 확인"
      ],
      "focusLine": 7,
      "buggyCode": "def verify_webhook_freshness(event_id, event_ts, now_ts, seen_ids, tolerance_sec=300):\n    if now_ts - event_ts > tolerance_sec:\n        return {'accepted': False, 'reason': 'STALE_TIMESTAMP'}\n    return {'accepted': True, 'reason': 'OK'}"
    },
    "entryPoint": "verify_webhook_freshness",
    "code": "def verify_webhook_freshness(event_id, event_ts, now_ts, seen_ids, tolerance_sec=300):\n    if not event_id:\n        return {'accepted': False, 'reason': 'MISSING_ID'}\n    seen = set(seen_ids or [])\n    if event_id in seen:\n        return {'accepted': False, 'reason': 'DUPLICATE_EVENT'}\n    if abs(now_ts - event_ts) > tolerance_sec:\n        return {'accepted': False, 'reason': 'STALE_TIMESTAMP'}\n    return {'accepted': True, 'reason': 'OK'}",
    "skeleton": "def verify_webhook_freshness(event_id, event_ts, now_ts, seen_ids, tolerance_sec=300):\n    if not event_id:\n        return {'accepted': False, 'reason': 'MISSING_ID'}\n    seen = set(seen_ids or [])\n    if ____:\n        return {'accepted': False, 'reason': 'DUPLICATE_EVENT'}\n    if ____:\n        return {'accepted': False, 'reason': 'STALE_TIMESTAMP'}\n    return {'accepted': True, 'reason': 'OK'}",
    "tests": [
      {
        "input": [
          "evt_101",
          1700,
          1820,
          [
            "evt_100"
          ],
          300
        ],
        "expected": {
          "accepted": true,
          "reason": "OK"
        },
        "name": "허용 창 내 신규 웹훅 수락"
      },
      {
        "input": [
          "evt_100",
          1800,
          1810,
          [
            "evt_100"
          ],
          300
        ],
        "expected": {
          "accepted": false,
          "reason": "DUPLICATE_EVENT"
        },
        "name": "중복 이벤트 ID 차단"
      },
      {
        "input": [
          "evt_102",
          2500,
          1800,
          [],
          300
        ],
        "expected": {
          "accepted": false,
          "reason": "STALE_TIMESTAMP"
        },
        "name": "조작된 미래 타임스탬프 차단"
      }
    ]
  },
  {
    "id": "py_prac_cron_field_matcher",
    "title": "Cron 스케줄 필드(*, */step, a-b, 목록) 해석기 (expand_cron_field)",
    "tier": 3,
    "level": "advanced",
    "track": "system_design",
    "category": "Job Scheduler",
    "complexity": {
      "time": "O(P + R log R)",
      "space": "O(R)"
    },
    "description": "'*/15' 또는 '1-5,10,20-24/2' 형태의 Cron 단일 필드 표현식을 [min_val, max_val] 범위의 정렬된 정수 리스트로 전개합니다.",
    "explanation": {
      "summary": "배치 스케줄러가 분/시 필드를 해석하는 표준 규칙으로, 와일드카드(*), 구간(a-b), 간격(/step), 쉼표 합집합을 일관되게 처리합니다.",
      "keyConcepts": [
        "Cron Expression Parsing",
        "Range & Step 전개",
        "Set 합집합 중복 제거",
        "경계값 검증"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "def expand_cron_field(expr, min_val, max_val):",
          "explain": "Cron 필드 식 expr과 허용 최소·최대 범위를 받습니다."
        },
        {
          "line": 2,
          "code": "values = set()",
          "explain": "중복 없는 실행 시각 정수를 모을 집합입니다."
        },
        {
          "line": 3,
          "code": "for part in str(expr).strip().split(','):",
          "explain": "쉼표로 연결된 각 하위 표현식을 순회합니다."
        },
        {
          "line": 4,
          "code": "step = 1",
          "explain": "기본 증가 간격은 1입니다."
        },
        {
          "line": 5,
          "code": "base = part.strip()",
          "explain": "현재 조각의 공백을 제거합니다."
        },
        {
          "line": 6,
          "code": "if '/' in base:",
          "explain": "'*/15'나 '10-20/2'처럼 step 지정이 있으면"
        },
        {
          "line": 7,
          "code": "base, step_str = base.split('/', 1)",
          "explain": "기준 구간과 간격 문자열을 분리하고"
        },
        {
          "line": 8,
          "code": "step = int(step_str)",
          "explain": "간격을 정수로 변환합니다."
        },
        {
          "line": 9,
          "code": "if step <= 0:",
          "explain": "0 이하 간격은 무한 루프 위험이므로"
        },
        {
          "line": 10,
          "code": "raise ValueError('Invalid step')",
          "explain": "예외를 발생시킵니다."
        },
        {
          "line": 11,
          "code": "if base == '*':",
          "explain": "전체 범위 와일드카드인 경우"
        },
        {
          "line": 12,
          "code": "start, end = min_val, max_val",
          "explain": "최소부터 최대까지로 설정합니다."
        },
        {
          "line": 13,
          "code": "elif '-' in base:",
          "explain": "'a-b' 구간 지정인 경우"
        },
        {
          "line": 14,
          "code": "a, b = base.split('-', 1)",
          "explain": "시작과 끝 값을 분리해"
        },
        {
          "line": 15,
          "code": "start, end = int(a), int(b)",
          "explain": "정수로 변환합니다."
        },
        {
          "line": 16,
          "code": "else:",
          "explain": "단일 숫자 지정인 경우"
        },
        {
          "line": 17,
          "code": "start = end = int(base)",
          "explain": "시작과 끝을 동일한 값으로 둡니다."
        },
        {
          "line": 18,
          "code": "if start < min_val or end > max_val or start > end:",
          "explain": "허용 범위를 벗어나거나 역전된 구간이면"
        },
        {
          "line": 19,
          "code": "raise ValueError('Out of range')",
          "explain": "즉시 범위 오류를 발생시킵니다."
        },
        {
          "line": 20,
          "code": "for v in range(start, end + 1, step):",
          "explain": "간격 step만큼 건너뛰며"
        },
        {
          "line": 21,
          "code": "values.add(v)",
          "explain": "집합에 시각을 추가합니다."
        },
        {
          "line": 22,
          "code": "return sorted(values)",
          "explain": "오름차순 정렬된 시각 리스트를 반환합니다."
        }
      ],
      "complexity": {
        "time": "O(P + R log R)",
        "timeWhy": "쉼표 구분 토큰 P개를 전개하고 범위 크기 R개를 정렬합니다.",
        "space": "O(R)",
        "spaceWhy": "유효 실행 시각 집합 O(R)을 저장합니다."
      },
      "pitfalls": [
        "step이 0 이하이거나 구간이 [min_val, max_val]을 벗어날 때 검증하지 않으면 ValueError 또는 잘못된 시각이 생성됩니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 '1-5' 구간과 '10-20/5' 복합 표현식을 처리하지 못해 ValueError가 발생합니다.",
      "checklist": [
        "'*/15', '1-5', '10-20/5' 복합 목록 전개 확인",
        "중복 값 정렬 병합 확인"
      ],
      "focusLine": 20,
      "buggyCode": "def expand_cron_field(expr, min_val, max_val):\n    if expr == '*':\n        return list(range(min_val, max_val + 1))\n    if expr.startswith('*/'):\n        return list(range(min_val, max_val + 1, int(expr[2:])))\n    return [int(x) for x in expr.split(',')]"
    },
    "entryPoint": "expand_cron_field",
    "code": "def expand_cron_field(expr, min_val, max_val):\n    values = set()\n    for part in str(expr).strip().split(','):\n        step = 1\n        base = part.strip()\n        if '/' in base:\n            base, step_str = base.split('/', 1)\n            step = int(step_str)\n            if step <= 0:\n                raise ValueError('Invalid step')\n        if base == '*':\n            start, end = min_val, max_val\n        elif '-' in base:\n            a, b = base.split('-', 1)\n            start, end = int(a), int(b)\n        else:\n            start = end = int(base)\n        if start < min_val or end > max_val or start > end:\n            raise ValueError('Out of range')\n        for v in range(start, end + 1, step):\n            values.add(v)\n    return sorted(values)",
    "skeleton": "def expand_cron_field(expr, min_val, max_val):\n    values = set()\n    for part in str(expr).strip().split(','):\n        step = 1\n        base = part.strip()\n        if '/' in base:\n            base, step_str = base.split('/', 1)\n            step = int(step_str)\n            if step <= 0:\n                raise ValueError('Invalid step')\n        if base == '*':\n            start, end = min_val, max_val\n        elif '-' in base:\n            a, b = ____\n            start, end = int(a), int(b)\n        else:\n            start = end = int(base)\n        if start < min_val or end > max_val or start > end:\n            raise ValueError('Out of range')\n        for v in ____:\n            values.add(v)\n    return sorted(values)",
    "tests": [
      {
        "input": [
          "*/15",
          0,
          59
        ],
        "expected": [
          0,
          15,
          30,
          45
        ],
        "name": "15분 간격 와일드카드 전개"
      },
      {
        "input": [
          "1-3,10-16/3,2",
          0,
          23
        ],
        "expected": [
          1,
          2,
          3,
          10,
          13,
          16
        ],
        "name": "구간 · 스텝 · 중복 단일값 합집합"
      }
    ]
  },
  {
    "id": "py_prac_structured_json_extract",
    "title": "LLM 응답 텍스트 내 균형 잡힌 첫 JSON 객체 추출기 (extract_first_json_obj)",
    "tier": 3,
    "level": "advanced",
    "track": "ai",
    "category": "Structured Output",
    "complexity": {
      "time": "O(N)",
      "space": "O(N)"
    },
    "description": "설명 문장과 코드펜스가 섞인 LLM 출력에서 문자열 리터럴 안의 중괄호는 무시하고 첫 완결된 {...} JSON 객체를 추출·파싱합니다.",
    "explanation": {
      "summary": "탐욕적 정규식({.*})은 뒤에 붙은 다른 중괄호까지 삼키고 문자열 내부 '}'에서 깨지므로 따옴표·이스케이프 인식 중괄호 깊이 카운터가 필수입니다.",
      "keyConcepts": [
        "Balanced Brace Scanner",
        "문자열 내부 중괄호 무시",
        "이스케이프(\\\") 처리",
        "LLM Structured Output 복구"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "import json",
          "explain": "추출된 블록을 검증·파싱할 json 모듈을 가져옵니다."
        },
        {
          "line": 2,
          "code": "def extract_first_json_obj(raw_text):",
          "explain": "설명과 마크다운이 섞인 LLM 응답 원문을 받습니다."
        },
        {
          "line": 3,
          "code": "text = str(raw_text or '')",
          "explain": "입력을 문자열로 정규화합니다."
        },
        {
          "line": 4,
          "code": "start = text.find('{')",
          "explain": "첫 여는 중괄호 '{'의 시작 인덱스를 찾습니다."
        },
        {
          "line": 5,
          "code": "if start == -1:",
          "explain": "여는 중괄호가 전혀 없으면"
        },
        {
          "line": 6,
          "code": "return None",
          "explain": "추출 실패로 None을 반환합니다."
        },
        {
          "line": 7,
          "code": "depth = 0",
          "explain": "중첩된 중괄호 깊이를 추적하는 카운터입니다."
        },
        {
          "line": 8,
          "code": "in_str = False",
          "explain": "현재 JSON 큰따옴표 문자열 내부인지 여부입니다."
        },
        {
          "line": 9,
          "code": "escape = False",
          "explain": "직전 문자가 백슬래시(\\) 이스케이프였는지 여부입니다."
        },
        {
          "line": 10,
          "code": "for i in range(start, len(text)):",
          "explain": "첫 '{' 위치부터 끝까지 한 글자씩 스캔합니다."
        },
        {
          "line": 11,
          "code": "ch = text[i]",
          "explain": "현재 문자를 읽습니다."
        },
        {
          "line": 12,
          "code": "if in_str:",
          "explain": "문자열 리터럴 내부일 때"
        },
        {
          "line": 13,
          "code": "if escape:",
          "explain": "직전이 \\ 였다면 이번 문자는 이스케이프된 문자이므로"
        },
        {
          "line": 14,
          "code": "escape = False",
          "explain": "플래그만 해제하고 넘어갑니다."
        },
        {
          "line": 15,
          "code": "elif ch == '\\\\':",
          "explain": "백슬래시를 만나면"
        },
        {
          "line": 16,
          "code": "escape = True",
          "explain": "다음 문자를 이스케이프 상태로 표시합니다."
        },
        {
          "line": 17,
          "code": "elif ch == '\"':",
          "explain": "이스케이프되지 않은 닫는 큰따옴표를 만나면"
        },
        {
          "line": 18,
          "code": "in_str = False",
          "explain": "문자열 상태를 종료합니다."
        },
        {
          "line": 19,
          "code": "else:",
          "explain": "문자열 외부(구조 토큰 영역)일 때"
        },
        {
          "line": 20,
          "code": "if ch == '\"':",
          "explain": "여는 큰따옴표를 만나면"
        },
        {
          "line": 21,
          "code": "in_str = True",
          "explain": "문자열 내부 상태로 전환합니다."
        },
        {
          "line": 22,
          "code": "elif ch == '{':",
          "explain": "여는 중괄호를 만나면"
        },
        {
          "line": 23,
          "code": "depth += 1",
          "explain": "중첩 깊이를 1 증가시킵니다."
        },
        {
          "line": 24,
          "code": "elif ch == '}':",
          "explain": "닫는 중괄호를 만나면"
        },
        {
          "line": 25,
          "code": "depth -= 1",
          "explain": "중첩 깊이를 1 감소시키고"
        },
        {
          "line": 26,
          "code": "if depth == 0:",
          "explain": "최상위 객체가 정확히 닫혔다면"
        },
        {
          "line": 27,
          "code": "return json.loads(text[start:i + 1])",
          "explain": "해당 구간만 잘라 파싱한 딕셔너리를 반환합니다."
        },
        {
          "line": 28,
          "code": "return None",
          "explain": "끝까지 닫히지 않은 불완전 JSON이면 None을 반환합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "응답 텍스트 길이 N을 문자 상태 머신으로 한 번 스캔합니다.",
        "space": "O(N)",
        "spaceWhy": "추출된 JSON 부분 문자열과 파싱된 딕셔너리를 저장합니다."
      },
      "pitfalls": [
        "text.find('{')부터 text.rfind('}')까지 잘라내면 응답 뒤에 예시 {foo}가 하나 더 있을 때 유효하지 않은 JSON이 됩니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 find('{')~rfind('}') 구간을 통째로 잘라 뒤에 부연 설명용 '{note}'가 붙거나 문자열 내 '}'가 있을 때 파싱이 깨집니다.",
      "checklist": [
        "문자열 내부 '}' 문자에 조기 종료되지 않는지 확인",
        "뒤따르는 두 번째 {note} 블록 무시 확인"
      ],
      "focusLine": 26,
      "buggyCode": "import json\ndef extract_first_json_obj(raw_text):\n    text = str(raw_text or '')\n    s = text.find('{')\n    e = text.rfind('}')\n    if s == -1 or e == -1:\n        return None\n    return json.loads(text[s:e + 1])"
    },
    "entryPoint": "extract_first_json_obj",
    "code": "import json\ndef extract_first_json_obj(raw_text):\n    text = str(raw_text or '')\n    start = text.find('{')\n    if start == -1:\n        return None\n    depth = 0\n    in_str = False\n    escape = False\n    for i in range(start, len(text)):\n        ch = text[i]\n        if in_str:\n            if escape:\n                escape = False\n            elif ch == '\\\\':\n                escape = True\n            elif ch == '\"':\n                in_str = False\n        else:\n            if ch == '\"':\n                in_str = True\n            elif ch == '{':\n                depth += 1\n            elif ch == '}':\n                depth -= 1\n                if depth == 0:\n                    return json.loads(text[start:i + 1])\n    return None",
    "skeleton": "import json\ndef extract_first_json_obj(raw_text):\n    text = str(raw_text or '')\n    start = text.find('{')\n    if start == -1:\n        return None\n    depth = 0\n    in_str = False\n    escape = False\n    for i in range(start, len(text)):\n        ch = text[i]\n        if in_str:\n            if escape:\n                escape = False\n            elif ch == '\\\\':\n                escape = True\n            elif ch == '\"':\n                in_str = False\n        else:\n            if ch == '\"':\n                in_str = True\n            elif ch == '{':\n                depth += 1\n            elif ch == '}':\n                depth -= 1\n                if ____:\n                    return ____\n    return None",
    "tests": [
      {
        "input": [
          "Here is JSON:\n{\"msg\": \"brace } inside\", \"meta\": {\"ok\": true}}\nNote: use {carefully}."
        ],
        "expected": {
          "msg": "brace } inside",
          "meta": {
            "ok": true
          }
        },
        "name": "문자열 내 '}' 무시 및 후속 {carefully} 분리"
      },
      {
        "input": [
          "No json here"
        ],
        "expected": null,
        "name": "JSON 부재 시 None 반환"
      }
    ]
  },
  {
    "id": "py_prac_weighted_rr_router",
    "title": "Smooth Weighted Round-Robin 멀티 모델 라우터 (smooth_wrr_schedule)",
    "tier": 4,
    "level": "advanced",
    "track": "system_design",
    "category": "Load Balancing",
    "complexity": {
      "time": "O(T * N)",
      "space": "O(N + T)"
    },
    "description": "가중치가 [{name:'A', weight:5}, {name:'B', weight:1}]일 때 요청이 A에 5번 연속 몰리지 않고 고르게 분산되는 Nginx Smooth WRR 순서를 생성합니다.",
    "explanation": {
      "summary": "매 선택마다 각 노드에 고유 weight를 더하고, 선택된 1등 노드에서만 전체 가중치 합(total_weight)을 빼 주면 버스트 없이 완벽히 비율대로 분산됩니다.",
      "keyConcepts": [
        "Smooth Weighted Round-Robin",
        "Nginx Load Balancing",
        "버스트 트래픽 평탄화",
        "가중치 합 차감 불변식"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "def smooth_wrr_schedule(nodes, total_requests):",
          "explain": "노드 가중치 목록([{name, weight}])과 총 요청 수를 입력받습니다."
        },
        {
          "line": 2,
          "code": "active = [{'name': n['name'], 'w': n['weight'], 'cur': 0} for n in nodes if n.get('weight', 0) > 0]",
          "explain": "양수 가중치를 가진 활성 노드들의 현재 가중치(cur=0) 상태를 초기화합니다."
        },
        {
          "line": 3,
          "code": "if not active or total_requests <= 0:",
          "explain": "활성 노드가 없거나 요청 수가 0 이하면"
        },
        {
          "line": 4,
          "code": "return []",
          "explain": "빈 스케줄을 반환합니다."
        },
        {
          "line": 5,
          "code": "total_w = sum(n['w'] for n in active)",
          "explain": "모든 활성 노드의 고정 가중치 총합을 계산합니다."
        },
        {
          "line": 6,
          "code": "picked_names = []",
          "explain": "매 요청마다 선택된 노드 이름을 기록할 리스트입니다."
        },
        {
          "line": 7,
          "code": "for _ in range(total_requests):",
          "explain": "총 요청 횟수만큼 라우팅을 시뮬레이션합니다."
        },
        {
          "line": 8,
          "code": "best = None",
          "explain": "이번 턴에 cur가 가장 큰 노드를 가리킬 변수입니다."
        },
        {
          "line": 9,
          "code": "for node in active:",
          "explain": "모든 활성 노드에 대해"
        },
        {
          "line": 10,
          "code": "node['cur'] += node['w']",
          "explain": "현재 가중치에 자신의 고정 가중치를 더합니다."
        },
        {
          "line": 11,
          "code": "if best is None or node['cur'] > best['cur']:",
          "explain": "가장 높은 cur 값을 가진 노드를 갱신합니다."
        },
        {
          "line": 12,
          "code": "best = node",
          "explain": "최적 후보를 교체합니다."
        },
        {
          "line": 13,
          "code": "best['cur'] -= total_w",
          "explain": "선택된 노드에서 전체 가중치 총합(total_w)을 차감합니다."
        },
        {
          "line": 14,
          "code": "picked_names.append(best['name'])",
          "explain": "선택된 노드 이름을 결과에 추가합니다."
        },
        {
          "line": 15,
          "code": "return picked_names",
          "explain": "평탄하게 분산된 라우팅 시퀀스를 반환합니다."
        }
      ],
      "complexity": {
        "time": "O(T * N)",
        "timeWhy": "총 요청 T번마다 N개 엔드포인트의 현재 가중치를 갱신하고 최댓값을 고릅니다.",
        "space": "O(N + T)",
        "spaceWhy": "N개 노드의 현재 가중치와 T개 라우팅 결과 리스트를 유지합니다."
      },
      "pitfalls": [
        "단순히 A를 5번 연속 호출한 뒤 B를 1번 호출하면 특정 모델 서버에 순간 동시성 스파이크가 몰립니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 블록 반복([A, A, A, A, A, B])을 반환해 Smooth 분산이 깨지고 첫 노드에 연속 버스트가 집중됩니다.",
      "checklist": [
        "5:1:1 가중치에서 [A, A, B, A, C, A, A] 형태 교차 분산 확인",
        "가중치 총합 차감 확인"
      ],
      "focusLine": 13,
      "buggyCode": "def smooth_wrr_schedule(nodes, total_requests):\n    seq = []\n    for n in nodes:\n        seq.extend([n['name']] * n.get('weight', 0))\n    if not seq:\n        return []\n    return [seq[i % len(seq)] for i in range(total_requests)]"
    },
    "entryPoint": "smooth_wrr_schedule",
    "code": "def smooth_wrr_schedule(nodes, total_requests):\n    active = [{'name': n['name'], 'w': n['weight'], 'cur': 0} for n in nodes if n.get('weight', 0) > 0]\n    if not active or total_requests <= 0:\n        return []\n    total_w = sum(n['w'] for n in active)\n    picked_names = []\n    for _ in range(total_requests):\n        best = None\n        for node in active:\n            node['cur'] += node['w']\n            if best is None or node['cur'] > best['cur']:\n                best = node\n        best['cur'] -= total_w\n        picked_names.append(best['name'])\n    return picked_names",
    "skeleton": "def smooth_wrr_schedule(nodes, total_requests):\n    active = [{'name': n['name'], 'w': n['weight'], 'cur': 0} for n in nodes if n.get('weight', 0) > 0]\n    if not active or total_requests <= 0:\n        return []\n    total_w = sum(n['w'] for n in active)\n    picked_names = []\n    for _ in range(total_requests):\n        best = None\n        for node in active:\n            ____\n            if best is None or node['cur'] > best['cur']:\n                best = node\n        ____\n        picked_names.append(best['name'])\n    return picked_names",
    "tests": [
      {
        "input": [
          [
            {
              "name": "A",
              "weight": 5
            },
            {
              "name": "B",
              "weight": 1
            },
            {
              "name": "C",
              "weight": 1
            }
          ],
          7
        ],
        "expected": [
          "A",
          "A",
          "B",
          "A",
          "C",
          "A",
          "A"
        ],
        "name": "5:1:1 Nginx 표준 Smooth WRR 분산 순서"
      }
    ]
  }
]);

  curr.c.push(...[
  {
    "id": "c_prac_hex_char_to_val",
    "title": "16진수 ASCII 문자 4비트 니블 변환기 (hex_char_to_int)",
    "tier": 1,
    "level": "beginner",
    "track": "algorithm",
    "category": "Low-Level Parsing",
    "complexity": {
      "time": "O(1)",
      "space": "O(1)"
    },
    "description": "'0'~'9', 'a'~'f', 'A'~'F' 문자를 0~15 정수로 변환하고 유효하지 않은 문자는 -1을 반환합니다.",
    "explanation": {
      "summary": "네트워크 MAC 주소, 해시 다이제스트, 펌웨어 Intel HEX 파서의 가장 기초 빌딩 블록입니다.",
      "keyConcepts": [
        "ASCII 범위 연산",
        "Hex Nibble (0~15)",
        "대소문자 16진수 처리",
        "센티넬 에러값(-1)"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "int hex_char_to_int(int ch) {",
          "explain": "검사할 단일 ASCII 문자 코드 ch를 입력받습니다."
        },
        {
          "line": 2,
          "code": "if (ch >= '0' && ch <= '9') return ch - '0';",
          "explain": "숫자 문자 '0'~'9'는 0~9 정수로 변환합니다."
        },
        {
          "line": 3,
          "code": "if (ch >= 'a' && ch <= 'f') return ch - 'a' + 10;",
          "explain": "소문자 'a'~'f'는 10~15 정수로 변환합니다."
        },
        {
          "line": 4,
          "code": "if (ch >= 'A' && ch <= 'F') return ch - 'A' + 10;",
          "explain": "대문자 'A'~'F'도 10~15 정수로 변환합니다."
        },
        {
          "line": 5,
          "code": "return -1;",
          "explain": "16진수 범위를 벗어난 문자는 -1로 오류를 알립니다."
        },
        {
          "line": 6,
          "code": "}",
          "explain": "함수를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(1)",
        "timeWhy": "ASCII 범위 비교 연산 최대 3회로 즉시 변환합니다.",
        "space": "O(1)",
        "spaceWhy": "추가 메모리를 전혀 사용하지 않습니다."
      },
      "pitfalls": [
        "'a'~'f' 변환 시 + 10 오프셋을 빠뜨리면 'a'가 10이 아니라 0이 되어 바이트 값이 완전히 틀어집니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 알파벳 니블 변환에서 + 10 오프셋을 빠뜨려 'A'가 10 대신 0을 반환합니다.",
      "checklist": [
        "'a'/'A' → 10, 'f'/'F' → 15 반환 확인",
        "범위 외 문자('G') -1 반환 확인"
      ],
      "focusLine": 3,
      "buggyCode": "int hex_char_to_int(int ch) {\n    if (ch >= '0' && ch <= '9') return ch - '0';\n    if (ch >= 'a' && ch <= 'f') return ch - 'a';\n    if (ch >= 'A' && ch <= 'F') return ch - 'A';\n    return -1;\n}"
    },
    "entryPoint": "hex_char_to_int",
    "code": "int hex_char_to_int(int ch) {\n    if (ch >= '0' && ch <= '9') return ch - '0';\n    if (ch >= 'a' && ch <= 'f') return ch - 'a' + 10;\n    if (ch >= 'A' && ch <= 'F') return ch - 'A' + 10;\n    return -1;\n}",
    "skeleton": "int hex_char_to_int(int ch) {\n    if (ch >= '0' && ch <= '9') return ch - '0';\n    if (ch >= 'a' && ch <= 'f') return ____;\n    if (ch >= 'A' && ch <= 'F') return ____;\n    return -1;\n}",
    "tests": [
      {
        "input": [
          57
        ],
        "expected": 9,
        "name": "'9'(ASCII 57) → 9"
      },
      {
        "input": [
          102
        ],
        "expected": 15,
        "name": "'f'(ASCII 102) → 15"
      },
      {
        "input": [
          65
        ],
        "expected": 10,
        "name": "'A'(ASCII 65) → 10"
      },
      {
        "input": [
          71
        ],
        "expected": -1,
        "name": "'G'(ASCII 71) 비유효 문자 거부"
      }
    ]
  },
  {
    "id": "c_prac_parse_hex_byte",
    "title": "2자리 Hex 문자열 바이트 디코더 (parse_hex_byte)",
    "tier": 1,
    "level": "beginner",
    "track": "algorithm",
    "category": "Bit Manipulation",
    "complexity": {
      "time": "O(1)",
      "space": "O(1)"
    },
    "description": "\"7F\"나 \"0a\" 같은 2글자 16진수 문자열의 첫 바이트 값(0~255)을 디코딩하고 형식이 잘못되면 -1을 반환합니다.",
    "explanation": {
      "summary": "상위 니블을 왼쪽으로 4비트 시프트(hi << 4)한 뒤 하위 니블과 비트 OR(|)로 결합해 8비트 바이트를 완성합니다.",
      "keyConcepts": [
        "Nibble Shift (hi << 4)",
        "Bitwise OR 결합",
        "NULL/길이 방어",
        "바이트 디코딩"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "int nibble_val(int c) {",
          "explain": "보조 함수로 단일 16진수 문자의 니블 값을 구합니다."
        },
        {
          "line": 2,
          "code": "if (c >= '0' && c <= '9') return c - '0';",
          "explain": "'0'~'9'를 0~9로 바꿉니다."
        },
        {
          "line": 3,
          "code": "if (c >= 'a' && c <= 'f') return c - 'a' + 10;",
          "explain": "'a'~'f'를 10~15로 바꿉니다."
        },
        {
          "line": 4,
          "code": "if (c >= 'A' && c <= 'F') return c - 'A' + 10;",
          "explain": "'A'~'F'를 10~15로 바꿉니다."
        },
        {
          "line": 5,
          "code": "return -1;",
          "explain": "유효하지 않으면 -1을 반환합니다."
        },
        {
          "line": 6,
          "code": "}",
          "explain": "보조 함수를 마칩니다."
        },
        {
          "line": 7,
          "code": "int parse_hex_byte(const char *hex) {",
          "explain": "2자리 16진수 C 문자열 포인터를 입력받습니다."
        },
        {
          "line": 8,
          "code": "if (hex == NULL || hex[0] == '\\0' || hex[1] == '\\0') return -1;",
          "explain": "NULL이거나 2글자 미만이면 즉시 오류를 반환합니다."
        },
        {
          "line": 9,
          "code": "int hi = nibble_val(hex[0]);",
          "explain": "상위 4비트 니블 값을 변환합니다."
        },
        {
          "line": 10,
          "code": "int lo = nibble_val(hex[1]);",
          "explain": "하위 4비트 니블 값을 변환합니다."
        },
        {
          "line": 11,
          "code": "if (hi < 0 || lo < 0) return -1;",
          "explain": "둘 중 하나라도 비유효 문자면 -1을 반환합니다."
        },
        {
          "line": 12,
          "code": "return (hi << 4) | lo;",
          "explain": "상위 니블을 4비트 왼쪽 시프트해 하위 니블과 결합합니다."
        },
        {
          "line": 13,
          "code": "}",
          "explain": "함수를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(1)",
        "timeWhy": "상위·하위 두 글자만 읽어 비트 시프트로 즉시 결합합니다.",
        "space": "O(1)",
        "spaceWhy": "지역 정수 변수 외 추가 메모리가 없습니다."
      },
      "pitfalls": [
        "문자열이 1글자뿐이거나 두 번째 문자가 잘못된 경우를 검사하지 않으면 잘못된 바이트가 계산됩니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 hi < 0 || lo < 0 검증을 빠뜨려 잘못된 문자(\"ZZ\"나 1글자 \"A\")에서도 음수 시프트 쓰레기 값을 반환합니다.",
      "checklist": [
        "\"FF\" → 255, \"0a\" → 10 정확 변환 확인",
        "\"1G\" 또는 \"A\" 입력 시 -1 반환 확인"
      ],
      "focusLine": 11,
      "buggyCode": "int nibble_val(int c) {\n    if (c >= '0' && c <= '9') return c - '0';\n    if (c >= 'a' && c <= 'f') return c - 'a' + 10;\n    if (c >= 'A' && c <= 'F') return c - 'A' + 10;\n    return -1;\n}\nint parse_hex_byte(const char *hex) {\n    if (hex == NULL) return -1;\n    int hi = nibble_val(hex[0]);\n    int lo = nibble_val(hex[1]);\n    return (hi << 4) + lo;\n}"
    },
    "entryPoint": "parse_hex_byte",
    "code": "int nibble_val(int c) {\n    if (c >= '0' && c <= '9') return c - '0';\n    if (c >= 'a' && c <= 'f') return c - 'a' + 10;\n    if (c >= 'A' && c <= 'F') return c - 'A' + 10;\n    return -1;\n}\nint parse_hex_byte(const char *hex) {\n    if (hex == NULL || hex[0] == '\\0' || hex[1] == '\\0') return -1;\n    int hi = nibble_val(hex[0]);\n    int lo = nibble_val(hex[1]);\n    if (hi < 0 || lo < 0) return -1;\n    return (hi << 4) | lo;\n}",
    "skeleton": "int nibble_val(int c) {\n    if (c >= '0' && c <= '9') return c - '0';\n    if (c >= 'a' && c <= 'f') return c - 'a' + 10;\n    if (c >= 'A' && c <= 'F') return c - 'A' + 10;\n    return -1;\n}\nint parse_hex_byte(const char *hex) {\n    if (hex == NULL || hex[0] == '\\0' || hex[1] == '\\0') return -1;\n    int hi = nibble_val(hex[0]);\n    int lo = nibble_val(hex[1]);\n    if (____) return -1;\n    return ____;\n}",
    "tests": [
      {
        "input": [
          "FF"
        ],
        "expected": 255,
        "name": "0xFF → 255 최대 바이트"
      },
      {
        "input": [
          "2a"
        ],
        "expected": 42,
        "name": "0x2a → 42 소문자 혼합"
      },
      {
        "input": [
          "1Z"
        ],
        "expected": -1,
        "name": "잘못된 하위 문자 거부"
      },
      {
        "input": [
          "A"
        ],
        "expected": -1,
        "name": "1글자 불완전 입력 거부"
      }
    ]
  },
  {
    "id": "c_prac_clamp_i32_range",
    "title": "제어기 센서 입력값 안전 범위 클램핑 (clamp_sensor_val)",
    "tier": 1,
    "level": "beginner",
    "track": "refactoring",
    "category": "Embedded Control",
    "complexity": {
      "time": "O(1)",
      "space": "O(1)"
    },
    "description": "센서 측정값 val을 [lo, hi] 구간 안으로 제한하며, 만약 호출자가 lo > hi로 뒤집어 전달해도 안전하게 스왑해 처리합니다.",
    "explanation": {
      "summary": "PWM 듀티비나 액추에이터 제어값 계산에서 범위 역전(lo > hi) 실수까지 방어하는 무결점 클램프 유틸리티입니다.",
      "keyConcepts": [
        "Range Clamping",
        "역전 경계 방어 스왑",
        "액추에이터 포화 제어",
        "순수 상수 시간 분기"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "int clamp_sensor_val(int val, int lo, int hi) {",
          "explain": "센서 값 val과 하한 lo, 상한 hi를 입력받습니다."
        },
        {
          "line": 2,
          "code": "if (lo > hi) {",
          "explain": "하한이 상한보다 크게 잘못 전달된 경우"
        },
        {
          "line": 3,
          "code": "int tmp = lo;",
          "explain": "임시 변수에 lo를 보관하고"
        },
        {
          "line": 4,
          "code": "lo = hi;",
          "explain": "더 작은 hi를 하한으로,"
        },
        {
          "line": 5,
          "code": "hi = tmp;",
          "explain": "더 큰 tmp를 상한으로 교정합니다."
        },
        {
          "line": 6,
          "code": "}",
          "explain": "경계 정규화를 마칩니다."
        },
        {
          "line": 7,
          "code": "if (val < lo) return lo;",
          "explain": "하한 미만이면 하한 lo로 고정합니다."
        },
        {
          "line": 8,
          "code": "if (val > hi) return hi;",
          "explain": "상한 초과면 상한 hi로 고정합니다."
        },
        {
          "line": 9,
          "code": "return val;",
          "explain": "범위 내 정상 값은 그대로 반환합니다."
        },
        {
          "line": 10,
          "code": "}",
          "explain": "함수를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(1)",
        "timeWhy": "최대 3번의 분기 비교만으로 상수 시간에 값을 제한합니다.",
        "space": "O(1)",
        "spaceWhy": "추가 메모리 할당이 없습니다."
      },
      "pitfalls": [
        "lo > hi 역전 입력이 들어왔을 때 스왑 없이 if (val < lo) return lo; if (val > hi) return hi;를 수행하면 엉뚱한 경계가 반환됩니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 lo > hi 역전 방어를 누락해 clamp_sensor_val(50, 100, 0) 호출 시 0~100 범위 내인 50이 100으로 잘못 튀어 오릅니다.",
      "checklist": [
        "정상 구간 클램핑 확인",
        "lo > hi 역전 인자 전달 시 자동 정규화 확인"
      ],
      "focusLine": 2,
      "buggyCode": "int clamp_sensor_val(int val, int lo, int hi) {\n    if (val < lo) return lo;\n    if (val > hi) return hi;\n    return val;\n}"
    },
    "entryPoint": "clamp_sensor_val",
    "code": "int clamp_sensor_val(int val, int lo, int hi) {\n    if (lo > hi) {\n        int tmp = lo;\n        lo = hi;\n        hi = tmp;\n    }\n    if (val < lo) return lo;\n    if (val > hi) return hi;\n    return val;\n}",
    "skeleton": "int clamp_sensor_val(int val, int lo, int hi) {\n    if (____) {\n        int tmp = lo;\n        lo = hi;\n        hi = tmp;\n    }\n    ____\n    if (val > hi) return hi;\n    return val;\n}",
    "tests": [
      {
        "input": [
          150,
          0,
          100
        ],
        "expected": 100,
        "name": "상한 초과 클램핑"
      },
      {
        "input": [
          -20,
          0,
          100
        ],
        "expected": 0,
        "name": "하한 미만 클램핑"
      },
      {
        "input": [
          50,
          100,
          0
        ],
        "expected": 50,
        "name": "역전된 경계(100, 0) 방어 처리"
      }
    ]
  },
  {
    "id": "c_prac_unpack_ipv4_octet",
    "title": "32비트 IPv4 네트워크 헤더 옥텟 추출기 (extract_ipv4_octet)",
    "tier": 2,
    "level": "intermediate",
    "track": "system_design",
    "category": "Network Packet",
    "complexity": {
      "time": "O(1)",
      "space": "O(1)"
    },
    "description": "빅엔디언 32비트 IPv4 주소(예: 0xC0A8010A = 192.168.1.10)에서 index(0=최상위~3=최하위) 번째 옥텟(0~255)을 추출합니다.",
    "explanation": {
      "summary": "index 0이 상위 24~31비트, index 3이 하위 0~7비트에 대응하므로 shift = (3 - index) * 8 공식으로 정확히 마스킹합니다.",
      "keyConcepts": [
        "Network Byte Order (Big-Endian)",
        "Bit Shift & 0xFF Mask",
        "인덱스 경계 검증",
        "IPv4 Octet Unpacking"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "int extract_ipv4_octet(int ipv4_be, int index) {",
          "explain": "32비트 빅엔디언 IPv4 값과 옥텟 번호(0~3)를 받습니다."
        },
        {
          "line": 2,
          "code": "if (index < 0 || index > 3) return -1;",
          "explain": "옥텟 번호가 0~3 범위를 벗어나면 -1을 반환합니다."
        },
        {
          "line": 3,
          "code": "int shift = (3 - index) * 8;",
          "explain": "최상위 옥텟(0)은 24비트, 최하위(3)는 0비트 시프트 거리를 계산합니다."
        },
        {
          "line": 4,
          "code": "return (ipv4_be >> shift) & 0xFF;",
          "explain": "해당 바이트를 최하위로 내린 뒤 0xFF 마스크로 부호 확장 비트를 제거합니다."
        },
        {
          "line": 5,
          "code": "}",
          "explain": "함수를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(1)",
        "timeWhy": "시프트 거리 계산과 0xFF 비트 마스킹 한 번으로 추출합니다.",
        "space": "O(1)",
        "spaceWhy": "추가 메모리를 사용하지 않습니다."
      },
      "pitfalls": [
        "shift를 index * 8로 계산하면 엔디언 순서가 뒤집혀 192.168.1.10이 10.1.168.192로 추출됩니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 빅엔디언 옥텟 순서를 반대로(index * 8) 계산해 첫 번째 옥텟 조회 시 마지막 옥텟이 반환됩니다.",
      "checklist": [
        "0x7F000001(127.0.0.1)에서 index 0→127, index 3→1 확인",
        "범위 외 index(-1, 4) → -1 확인"
      ],
      "focusLine": 3,
      "buggyCode": "int extract_ipv4_octet(int ipv4_be, int index) {\n    if (index < 0 || index > 3) return -1;\n    int shift = index * 8;\n    return (ipv4_be >> shift) & 0xFF;\n}"
    },
    "entryPoint": "extract_ipv4_octet",
    "code": "int extract_ipv4_octet(int ipv4_be, int index) {\n    if (index < 0 || index > 3) return -1;\n    int shift = (3 - index) * 8;\n    return (ipv4_be >> shift) & 0xFF;\n}",
    "skeleton": "int extract_ipv4_octet(int ipv4_be, int index) {\n    if (index < 0 || index > 3) return -1;\n    int shift = ____;\n    return ____;\n}",
    "tests": [
      {
        "input": [
          2130706433,
          0
        ],
        "expected": 127,
        "name": "127.0.0.1(0x7F000001) 첫 옥텟 127 추출"
      },
      {
        "input": [
          2130706433,
          3
        ],
        "expected": 1,
        "name": "127.0.0.1 마지막 옥텟 1 추출"
      },
      {
        "input": [
          2130706433,
          4
        ],
        "expected": -1,
        "name": "유효 범위 밖 인덱스 4 거부"
      }
    ]
  },
  {
    "id": "c_prac_bitfield_pack_rgb565",
    "title": "임베디드 LCD RGB888 → 16비트 RGB565 패킹 (pack_rgb565)",
    "tier": 2,
    "level": "intermediate",
    "track": "system_design",
    "category": "Embedded Graphics",
    "complexity": {
      "time": "O(1)",
      "space": "O(1)"
    },
    "description": "8비트 R, G, B 채널(0~255)에서 각각 상위 5비트·6비트·5비트를 추출해 16비트 RGB565 포맷 정수로 패킹합니다.",
    "explanation": {
      "summary": "임베디드 SPI 디스플레이 프레임버퍼 표준 연산으로, 입력 채널을 0~255로 마스킹한 뒤 R(11~15), G(5~10), B(0~4) 비트에 배치합니다.",
      "keyConcepts": [
        "RGB565 Pixel Packing",
        "상위 유효 비트 추출",
        "Bitfield Shift & OR",
        "16-bit Framebuffer"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "int pack_rgb565(int r, int g, int b) {",
          "explain": "8비트 R, G, B 색상 값을 입력받습니다."
        },
        {
          "line": 2,
          "code": "int r5 = ((r & 0xFF) >> 3) & 0x1F;",
          "explain": "R 상위 5비트를 추출합니다(0~31)."
        },
        {
          "line": 3,
          "code": "int g6 = ((g & 0xFF) >> 2) & 0x3F;",
          "explain": "G 상위 6비트를 추출합니다(0~63)."
        },
        {
          "line": 4,
          "code": "int b5 = ((b & 0xFF) >> 3) & 0x1F;",
          "explain": "B 상위 5비트를 추출합니다(0~31)."
        },
        {
          "line": 5,
          "code": "return (r5 << 11) | (g6 << 5) | b5;",
          "explain": "R을 11비트, G를 5비트 시프트해 B와 결합한 16비트 값을 반환합니다."
        },
        {
          "line": 6,
          "code": "}",
          "explain": "함수를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(1)",
        "timeWhy": "채널별 시프트·마스크 연산 3회로 16비트 픽셀 워드를 조합합니다.",
        "space": "O(1)",
        "spaceWhy": "추가 메모리를 사용하지 않습니다."
      },
      "pitfalls": [
        "G 채널은 사람의 녹색 민감도에 맞춰 5비트가 아니라 6비트((g >> 2) << 5)를 사용해야 색상이 왜곡되지 않습니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 RGB565 대신 RGB555(G 5비트, R<<10)로 잘못 패킹해 흰색(255,255,255)이 0xFFFF(65535) 대신 0x7FFF가 됩니다.",
      "checklist": [
        "흰색(255,255,255) → 65535(0xFFFF) 확인",
        "순수 빨강(255,0,0) → 63488(0xF800) 확인"
      ],
      "focusLine": 5,
      "buggyCode": "int pack_rgb565(int r, int g, int b) {\n    int r5 = (r >> 3) & 0x1F;\n    int g5 = (g >> 3) & 0x1F;\n    int b5 = (b >> 3) & 0x1F;\n    return (r5 << 10) | (g5 << 5) | b5;\n}"
    },
    "entryPoint": "pack_rgb565",
    "code": "int pack_rgb565(int r, int g, int b) {\n    int r5 = ((r & 0xFF) >> 3) & 0x1F;\n    int g6 = ((g & 0xFF) >> 2) & 0x3F;\n    int b5 = ((b & 0xFF) >> 3) & 0x1F;\n    return (r5 << 11) | (g6 << 5) | b5;\n}",
    "skeleton": "int pack_rgb565(int r, int g, int b) {\n    int r5 = ((r & 0xFF) >> 3) & 0x1F;\n    int g6 = ____;\n    int b5 = ((b & 0xFF) >> 3) & 0x1F;\n    return ____;\n}",
    "tests": [
      {
        "input": [
          255,
          255,
          255
        ],
        "expected": 65535,
        "name": "화이트(255,255,255) → 0xFFFF(65535)"
      },
      {
        "input": [
          255,
          0,
          0
        ],
        "expected": 63488,
        "name": "퓨어 레드(255,0,0) → 0xF800(63488)"
      },
      {
        "input": [
          0,
          255,
          0
        ],
        "expected": 2016,
        "name": "퓨어 그린(0,255,0) → 0x07E0(2016)"
      }
    ]
  },
  {
    "id": "c_prac_constant_time_memeq",
    "title": "상수 시간 바이트 배열 무결성 비교 (ct_bytes_equal)",
    "tier": 2,
    "level": "intermediate",
    "track": "architecture",
    "category": "Cryptographic Primitive",
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "description": "펌웨어 서명 태그나 MAC 바이트 배열 a, b(길이 len)가 완전히 일치하면 1, 아니면 0을 조기 분기 없이 반환합니다.",
    "explanation": {
      "summary": "memcmp는 첫 불일치 바이트에서 즉시 종료되어 타이밍 부채널을 노출하므로 암호 태그 검증에는 항상 XOR 누적 루프를 씁니다.",
      "keyConcepts": [
        "Constant-Time MAC Verify",
        "XOR-OR Accumulator",
        "memcmp 부채널 대체",
        "음수 길이 방어"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "int ct_bytes_equal(int *a, int *b, int len) {",
          "explain": "비교할 두 바이트 배열과 비교 길이 len을 받습니다."
        },
        {
          "line": 2,
          "code": "if (a == NULL || b == NULL || len <= 0) return 0;",
          "explain": "NULL 포인터나 0 이하 길이는 유효하지 않으므로 0을 반환합니다."
        },
        {
          "line": 3,
          "code": "int diff = 0;",
          "explain": "모든 바이트의 차이를 비트 OR로 누적할 변수입니다."
        },
        {
          "line": 4,
          "code": "for (int i = 0; i < len; i++) {",
          "explain": "0부터 len - 1까지 조기 탈출 없이 끝까지 순회합니다."
        },
        {
          "line": 5,
          "code": "diff |= (a[i] ^ b[i]);",
          "explain": "한 바이트라도 다르면 XOR 결과가 0이 아니게 되어 diff에 남습니다."
        },
        {
          "line": 6,
          "code": "}",
          "explain": "전체 바이트 순회를 마칩니다."
        },
        {
          "line": 7,
          "code": "return diff == 0 ? 1 : 0;",
          "explain": "누적 차이가 0일 때만 1(일치), 아니면 0을 반환합니다."
        },
        {
          "line": 8,
          "code": "}",
          "explain": "함수를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "데이터 내용과 무관하게 정확히 len 바이트 전체를 XOR 누적합니다.",
        "space": "O(1)",
        "spaceWhy": "단일 상태 변수 diff만 사용합니다."
      },
      "pitfalls": [
        "if (a[i] != b[i]) return 0; 처럼 루프 내부에 분기 탈출을 넣으면 컴파일러와 분기 예측기를 통해 일치 길이가 노출됩니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 루프 조건을 i < len - 1로 작성하고 len <= 0 방어를 누락해 마지막 바이트 위조와 빈 길이(len=0)가 통과됩니다.",
      "checklist": [
        "마지막 인덱스(len - 1) 위조 탐지 확인",
        "len <= 0 입력 시 0 반환 확인"
      ],
      "focusLine": 4,
      "buggyCode": "int ct_bytes_equal(int *a, int *b, int len) {\n    if (a == NULL || b == NULL) return 0;\n    int diff = 0;\n    for (int i = 0; i < len - 1; i++) {\n        diff |= (a[i] ^ b[i]);\n    }\n    return diff == 0 ? 1 : 0;\n}"
    },
    "entryPoint": "ct_bytes_equal",
    "code": "int ct_bytes_equal(int *a, int *b, int len) {\n    if (a == NULL || b == NULL || len <= 0) return 0;\n    int diff = 0;\n    for (int i = 0; i < len; i++) {\n        diff |= (a[i] ^ b[i]);\n    }\n    return diff == 0 ? 1 : 0;\n}",
    "skeleton": "int ct_bytes_equal(int *a, int *b, int len) {\n    if (a == NULL || b == NULL || len <= 0) return 0;\n    int diff = 0;\n    for (int i = 0; i < len; i++) {\n        ____\n    }\n    return ____;\n}",
    "tests": [
      {
        "input": [
          [
            16,
            32,
            48,
            64
          ],
          [
            16,
            32,
            48,
            64
          ],
          4
        ],
        "expected": 1,
        "name": "4바이트 전체 일치"
      },
      {
        "input": [
          [
            16,
            32,
            48,
            64
          ],
          [
            16,
            32,
            48,
            65
          ],
          4
        ],
        "expected": 0,
        "name": "마지막 바이트 1비트 변조 탐지"
      },
      {
        "input": [
          [
            1
          ],
          [
            1
          ],
          0
        ],
        "expected": 0,
        "name": "길이 0 방어 거부"
      }
    ]
  },
  {
    "id": "c_prac_xor_checksum_frame",
    "title": "UART 시리얼 패킷 XOR 체크섬 검증기 (verify_uart_xor_frame)",
    "tier": 2,
    "level": "intermediate",
    "track": "system_design",
    "category": "Serial Protocol",
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "description": "마지막 바이트가 앞선 모든 페이로드 바이트들의 XOR 체크섬인 시리얼 프레임(최소 2바이트)의 무결성을 검증해 1 또는 0을 반환합니다.",
    "explanation": {
      "summary": "NMEA GPS 문장 및 MCU UART 프레임의 표준 무결성 검사로, 앞선 N-1 바이트의 XOR 값과 마지막 바이트를 0xFF 마스킹해 비교합니다.",
      "keyConcepts": [
        "UART Frame Checksum",
        "NMEA XOR Parity",
        "0xFF 바이트 마스킹",
        "최소 프레임 길이 검사"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "int verify_uart_xor_frame(int *frame, int len) {",
          "explain": "수신 바이트 프레임 배열과 전체 길이 len을 입력받습니다."
        },
        {
          "line": 2,
          "code": "if (frame == NULL || len < 2) return 0;",
          "explain": "최소 1바이트 데이터 + 1바이트 체크섬 미만이면 무효(0)입니다."
        },
        {
          "line": 3,
          "code": "int acc = 0;",
          "explain": "페이로드 XOR 누산기를 0으로 초기화합니다."
        },
        {
          "line": 4,
          "code": "for (int i = 0; i < len - 1; i++) {",
          "explain": "마지막 체크섬 바이트 직전까지 순회하며"
        },
        {
          "line": 5,
          "code": "acc ^= (frame[i] & 0xFF);",
          "explain": "각 바이트를 하위 8비트로 마스킹해 XOR 누적합니다."
        },
        {
          "line": 6,
          "code": "}",
          "explain": "페이로드 누산을 마칩니다."
        },
        {
          "line": 7,
          "code": "int expected = frame[len - 1] & 0xFF;",
          "explain": "프레임 끝에 실린 수신 체크섬 바이트를 읽습니다."
        },
        {
          "line": 8,
          "code": "return acc == expected ? 1 : 0;",
          "explain": "계산된 패리티와 일치하면 1, 깨졌으면 0을 반환합니다."
        },
        {
          "line": 9,
          "code": "}",
          "explain": "함수를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "프레임 길이 N 바이트를 한 번 순회하며 XOR 패리티를 계산합니다.",
        "space": "O(1)",
        "spaceWhy": "1바이트 체크섬 누산기만 사용합니다."
      },
      "pitfalls": [
        "페이로드 없이 체크섬 바이트만 있는 len < 2 프레임을 통과시키면 빈 노이즈 패킷이 정상 명령으로 오인됩니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 마지막 체크섬 바이트까지 루프에 포함해 XOR한 뒤 다시 frame[len - 1]과 비교해 정상 패킷이 모두 실패합니다.",
      "checklist": [
        "0..len-2 구간 XOR == frame[len-1] 확인",
        "len < 2 짧은 프레임 거부 확인"
      ],
      "focusLine": 4,
      "buggyCode": "int verify_uart_xor_frame(int *frame, int len) {\n    if (frame == NULL || len < 1) return 0;\n    int acc = 0;\n    for (int i = 0; i < len; i++) {\n        acc ^= (frame[i] & 0xFF);\n    }\n    return acc == frame[len - 1] ? 1 : 0;\n}"
    },
    "entryPoint": "verify_uart_xor_frame",
    "code": "int verify_uart_xor_frame(int *frame, int len) {\n    if (frame == NULL || len < 2) return 0;\n    int acc = 0;\n    for (int i = 0; i < len - 1; i++) {\n        acc ^= (frame[i] & 0xFF);\n    }\n    int expected = frame[len - 1] & 0xFF;\n    return acc == expected ? 1 : 0;\n}",
    "skeleton": "int verify_uart_xor_frame(int *frame, int len) {\n    if (frame == NULL || len < 2) return 0;\n    int acc = 0;\n    for (int i = 0; ____; i++) {\n        ____\n    }\n    int expected = frame[len - 1] & 0xFF;\n    return acc == expected ? 1 : 0;\n}",
    "tests": [
      {
        "input": [
          [
            16,
            32,
            5,
            53
          ],
          4
        ],
        "expected": 1,
        "name": "0x10 ^ 0x20 ^ 0x05 == 0x35 정상 프레임"
      },
      {
        "input": [
          [
            16,
            32,
            5,
            52
          ],
          4
        ],
        "expected": 0,
        "name": "1비트 전송 오류 프레임 감지"
      },
      {
        "input": [
          [
            0
          ],
          1
        ],
        "expected": 0,
        "name": "1바이트 비정상 프레임 거부"
      }
    ]
  },
  {
    "id": "c_prac_crc16_ccitt",
    "title": "임베디드 통신 CRC-16/CCITT 체크섬 계산기 (crc16_ccitt)",
    "tier": 3,
    "level": "advanced",
    "track": "system_design",
    "category": "Error Detection",
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "description": "초기값 0xFFFF, 생성 다항식 0x1021을 사용하는 표준 CRC-16/CCITT-FALSE 16비트 체크섬을 바이트 배열에 대해 계산합니다.",
    "explanation": {
      "summary": "XMODEM, Bluetooth, SD 카드 프로토콜에서 연집 오류(Burst Error)를 검출하는 표준 비트 단위 다항식 시프트 알고리즘입니다.",
      "keyConcepts": [
        "CRC-16/CCITT (0x1021)",
        "MSB(0x8000) 캐리 검사",
        "16비트 마스킹(& 0xFFFF)",
        "바이트 상위 정렬(<< 8)"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "int crc16_ccitt(int *data, int len) {",
          "explain": "바이트 배열 data와 길이 len을 입력받습니다."
        },
        {
          "line": 2,
          "code": "int crc = 0xFFFF;",
          "explain": "CCITT-FALSE 표준 초기값 0xFFFF로 레지스터를 설정합니다."
        },
        {
          "line": 3,
          "code": "for (int i = 0; i < len; i++) {",
          "explain": "입력 바이트를 순서대로 순회합니다."
        },
        {
          "line": 4,
          "code": "crc ^= ((data[i] & 0xFF) << 8);",
          "explain": "현재 바이트를 CRC 상위 8비트에 XOR 주입합니다."
        },
        {
          "line": 5,
          "code": "for (int bit = 0; bit < 8; bit++) {",
          "explain": "8비트를 한 비트씩 왼쪽으로 밀며 다항식 나눗셈을 수행합니다."
        },
        {
          "line": 6,
          "code": "if ((crc & 0x8000) != 0) {",
          "explain": "최상위 비트(MSB)가 1이면"
        },
        {
          "line": 7,
          "code": "crc = ((crc << 1) ^ 0x1021) & 0xFFFF;",
          "explain": "1비트 시프트 후 생성 다항식 0x1021을 XOR하고 16비트로 마스킹합니다."
        },
        {
          "line": 8,
          "code": "} else {",
          "explain": "최상위 비트가 0이면"
        },
        {
          "line": 9,
          "code": "crc = (crc << 1) & 0xFFFF;",
          "explain": "다항식 XOR 없이 1비트 시프트 및 16비트 마스킹만 수행합니다."
        },
        {
          "line": 10,
          "code": "}",
          "explain": "비트 분기를 닫습니다."
        },
        {
          "line": 11,
          "code": "}",
          "explain": "1바이트(8비트) 처리를 마칩니다."
        },
        {
          "line": 12,
          "code": "}",
          "explain": "전체 데이터 처리를 마칩니다."
        },
        {
          "line": 13,
          "code": "return crc;",
          "explain": "최종 16비트 CRC 값을 반환합니다."
        },
        {
          "line": 14,
          "code": "}",
          "explain": "함수를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "바이트당 고정 8비트 다항식 나눗셈을 수행해 총 8N 스텝에 완료됩니다.",
        "space": "O(1)",
        "spaceWhy": "16비트 crc 레지스터 변수 하나만 사용합니다."
      },
      "pitfalls": [
        "JS/32비트 정수 환경에서 왼쪽 시프트 후 & 0xFFFF로 16비트 폭을 잘라주지 않으면 상위 비트가 남아 CRC 값이 틀어집니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 바이트 주입 시 << 8 상위 비트 정렬을 빠뜨려 표준 테스트 벡터(\"123456789\" → 0x29B1)와 전혀 다른 값이 나옵니다.",
      "checklist": [
        "표준 벡터 \"123456789\"(ASCII 49..57) → 0x29B1(10673) 일치 확인",
        "빈 배열 → 0xFFFF(65535) 확인"
      ],
      "focusLine": 4,
      "buggyCode": "int crc16_ccitt(int *data, int len) {\n    int crc = 0xFFFF;\n    for (int i = 0; i < len; i++) {\n        crc ^= (data[i] & 0xFF);\n        for (int bit = 0; bit < 8; bit++) {\n            if ((crc & 0x8000) != 0) {\n                crc = ((crc << 1) ^ 0x1021) & 0xFFFF;\n            } else {\n                crc = (crc << 1) & 0xFFFF;\n            }\n        }\n    }\n    return crc;\n}"
    },
    "entryPoint": "crc16_ccitt",
    "code": "int crc16_ccitt(int *data, int len) {\n    int crc = 0xFFFF;\n    for (int i = 0; i < len; i++) {\n        crc ^= ((data[i] & 0xFF) << 8);\n        for (int bit = 0; bit < 8; bit++) {\n            if ((crc & 0x8000) != 0) {\n                crc = ((crc << 1) ^ 0x1021) & 0xFFFF;\n            } else {\n                crc = (crc << 1) & 0xFFFF;\n            }\n        }\n    }\n    return crc;\n}",
    "skeleton": "int crc16_ccitt(int *data, int len) {\n    int crc = 0xFFFF;\n    for (int i = 0; i < len; i++) {\n        crc ^= ____;\n        for (int bit = 0; bit < 8; bit++) {\n            if ((crc & 0x8000) != 0) {\n                crc = ____;\n            } else {\n                crc = (crc << 1) & 0xFFFF;\n            }\n        }\n    }\n    return crc;\n}",
    "tests": [
      {
        "input": [
          [
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57
          ],
          9
        ],
        "expected": 10673,
        "name": "표준 벡터 '123456789' → 0x29B1(10673)"
      },
      {
        "input": [
          [],
          0
        ],
        "expected": 65535,
        "name": "빈 버퍼 초기값 0xFFFF 유지"
      }
    ]
  },
  {
    "id": "c_prac_rle_encoded_len",
    "title": "바이트 스트림 RLE 압축 출력 크기 산출기 (rle_compressed_size)",
    "tier": 2,
    "level": "intermediate",
    "track": "algorithm",
    "category": "Compression",
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "description": "연속 동일 바이트를 (count, value) 2바이트 쌍으로 압축하되 1바이트 count 최대치(255)를 넘으면 새 쌍으로 분할할 때의 총 바이트 길이를 구합니다.",
    "explanation": {
      "summary": "압축 버퍼를 미리 할당(Pre-allocation)할 때 필수인 크기 계산기로, run == 255 상한 분할 조건을 놓치지 않는 것이 핵심입니다.",
      "keyConcepts": [
        "Run-Length Encoding (RLE)",
        "1-Byte Run Cap (255)",
        "사전 버퍼 크기 산출",
        "단일 패스 런 스캔"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "int rle_compressed_size(int *src, int len) {",
          "explain": "원본 바이트 배열 src와 길이 len을 받습니다."
        },
        {
          "line": 2,
          "code": "if (src == NULL || len <= 0) return 0;",
          "explain": "빈 입력은 압축 크기 0바이트를 반환합니다."
        },
        {
          "line": 3,
          "code": "int pairs = 1;",
          "explain": "첫 바이트로 첫 번째 (count, value) 쌍을 시작합니다."
        },
        {
          "line": 4,
          "code": "int run = 1;",
          "explain": "현재 연속 반복 횟수를 1로 초기화합니다."
        },
        {
          "line": 5,
          "code": "for (int i = 1; i < len; i++) {",
          "explain": "두 번째 원소부터 끝까지 스캔합니다."
        },
        {
          "line": 6,
          "code": "if (src[i] == src[i - 1] && run < 255) {",
          "explain": "이전 값과 같고 런 길이가 255 미만이면"
        },
        {
          "line": 7,
          "code": "run++;",
          "explain": "현재 런 카운트만 1 늘립니다."
        },
        {
          "line": 8,
          "code": "} else {",
          "explain": "값이 바뀌었거나 255개 상한에 도달했으면"
        },
        {
          "line": 9,
          "code": "pairs++;",
          "explain": "새로운 (count, value) 쌍을 추가하고"
        },
        {
          "line": 10,
          "code": "run = 1;",
          "explain": "런 길이를 1로 리셋합니다."
        },
        {
          "line": 11,
          "code": "}",
          "explain": "런 분기를 마칩니다."
        },
        {
          "line": 12,
          "code": "}",
          "explain": "전체 스캔을 마칩니다."
        },
        {
          "line": 13,
          "code": "return pairs * 2;",
          "explain": "쌍당 2바이트(count + value)이므로 총 바이트 수를 반환합니다."
        },
        {
          "line": 14,
          "code": "}",
          "explain": "함수를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "원본 배열 N개를 한 번 스캔하며 연속 구간(Run)을 카운트합니다.",
        "space": "O(1)",
        "spaceWhy": "출력 버퍼를 할당하지 않고 필요한 바이트 수만 O(1) 공간에서 계산합니다."
      },
      "pitfalls": [
        "동일 바이트가 300번 연속될 때 255에서 끊어주지 않으면 1바이트 count 오버플로(300 & 0xFF = 44)로 데이터가 손실됩니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 1바이트 카운터 최대치(run < 255) 분할을 빠뜨려 260개 동일 바이트 입력 시 4바이트 대신 2바이트만 할당해 버퍼 오버플로를 유발합니다.",
      "checklist": [
        "일반 연속 구간 압축 길이 확인",
        "260개 연속 동일 바이트 → 2쌍(4바이트) 분할 확인"
      ],
      "focusLine": 6,
      "buggyCode": "int rle_compressed_size(int *src, int len) {\n    if (src == NULL || len <= 0) return 0;\n    int pairs = 1;\n    for (int i = 1; i < len; i++) {\n        if (src[i] != src[i - 1]) pairs++;\n    }\n    return pairs * 2;\n}"
    },
    "entryPoint": "rle_compressed_size",
    "code": "int rle_compressed_size(int *src, int len) {\n    if (src == NULL || len <= 0) return 0;\n    int pairs = 1;\n    int run = 1;\n    for (int i = 1; i < len; i++) {\n        if (src[i] == src[i - 1] && run < 255) {\n            run++;\n        } else {\n            pairs++;\n            run = 1;\n        }\n    }\n    return pairs * 2;\n}",
    "skeleton": "int rle_compressed_size(int *src, int len) {\n    if (src == NULL || len <= 0) return 0;\n    int pairs = 1;\n    int run = 1;\n    for (int i = 1; i < len; i++) {\n        if (____) {\n            run++;\n        } else {\n            pairs++;\n            run = 1;\n        }\n    }\n    return ____;\n}",
    "tests": [
      {
        "input": [
          [
            7,
            7,
            7,
            2,
            2,
            9
          ],
          6
        ],
        "expected": 6,
        "name": "3런(7x3, 2x2, 9x1) → 6바이트"
      },
      {
        "input": [
          [
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1
          ],
          260
        ],
        "expected": 4,
        "name": "260회 연속 바이트 → 255+5 두 쌍(4바이트) 분할"
      },
      {
        "input": [
          [],
          0
        ],
        "expected": 0,
        "name": "빈 입력 0바이트"
      }
    ]
  },
  {
    "id": "c_prac_arena_aligned_alloc",
    "title": "고정 메모리 풀(Arena) 8바이트 정렬 할당 시뮬레이터 (arena_alloc_sim)",
    "tier": 4,
    "level": "advanced",
    "track": "architecture",
    "category": "Memory Management",
    "complexity": {
      "time": "O(K)",
      "space": "O(1)"
    },
    "description": "용량 cap 바이트인 선형 Arena에서 각 요청 크기를 align(2의 거듭제곱, 예: 8) 배수 주소로 정렬해 할당하고 최종 사용 오프셋을 반환합니다(초과 요청은 건너뜀).",
    "explanation": {
      "summary": "malloc 파편화를 피하는 게임·임베디드·고성능 서버의 Bump Allocator 핵심 공식인 (offset + align - 1) & ~(align - 1)을 구현합니다.",
      "keyConcepts": [
        "Linear Arena / Bump Allocator",
        "Power-of-Two Memory Alignment",
        "(x + a - 1) & ~(a - 1)",
        "OOM 방어 건너뛰기"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "int arena_alloc_sim(int cap, int align, int *reqs, int count) {",
          "explain": "아레나 총 용량 cap, 정렬 단위 align, 요청 크기 배열과 개수를 받습니다."
        },
        {
          "line": 2,
          "code": "if (cap <= 0 || align <= 0 || (align & (align - 1)) != 0) return -1;",
          "explain": "정렬 단위가 2의 거듭제곱이 아니거나 용량이 잘못되면 -1을 반환합니다."
        },
        {
          "line": 3,
          "code": "int offset = 0;",
          "explain": "현재 아레나 범프 포인터 오프셋을 0으로 시작합니다."
        },
        {
          "line": 4,
          "code": "int mask = align - 1;",
          "explain": "정렬 올림에 사용할 비트 마스크(align - 1)를 구합니다."
        },
        {
          "line": 5,
          "code": "for (int i = 0; i < count; i++) {",
          "explain": "각 메모리 할당 요청을 순서대로 처리합니다."
        },
        {
          "line": 6,
          "code": "int sz = reqs[i];",
          "explain": "이번 요청의 바이트 크기를 읽습니다."
        },
        {
          "line": 7,
          "code": "if (sz <= 0) continue;",
          "explain": "0 이하 요청은 무시합니다."
        },
        {
          "line": 8,
          "code": "int aligned = (offset + mask) & (~mask);",
          "explain": "현재 오프셋을 align 배수 경계로 올림 정렬합니다."
        },
        {
          "line": 9,
          "code": "if (aligned + sz <= cap) {",
          "explain": "정렬된 시작점부터 sz 바이트가 아레나 용량 안에 들어오면"
        },
        {
          "line": 10,
          "code": "offset = aligned + sz;",
          "explain": "할당을 승인하고 범프 오프셋을 전진시킵니다."
        },
        {
          "line": 11,
          "code": "}",
          "explain": "용량 초과 요청은 오프셋을 유지한 채 거부합니다."
        },
        {
          "line": 12,
          "code": "}",
          "explain": "모든 요청 시뮬레이션을 마칩니다."
        },
        {
          "line": 13,
          "code": "return offset;",
          "explain": "최종 사용된 아레나 오프셋 위치를 반환합니다."
        },
        {
          "line": 14,
          "code": "}",
          "explain": "함수를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(K)",
        "timeWhy": "요청 배열 K건을 순차적으로 비트 정렬 계산해 상수 공간에서 처리합니다.",
        "space": "O(1)",
        "spaceWhy": "오프셋 포인터 하나만 갱신합니다."
      },
      "pitfalls": [
        "현재 offset 정렬만 맞추고 다음 offset 갱신이나 용량 초과(aligned + size > cap) 검사를 놓치면 인접 메모리를 덮어씁니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 주소 정렬((offset + mask) & ~mask)과 2의 거듭제곱 검증을 생략해 64비트 구조체 비정렬 접근(Unaligned Access)을 유발합니다.",
      "checklist": [
        "8바이트 정렬 패딩 반영 최종 오프셋 확인",
        "비정렬 align(예: 6) 전달 시 -1 거부 확인"
      ],
      "focusLine": 8,
      "buggyCode": "int arena_alloc_sim(int cap, int align, int *reqs, int count) {\n    int offset = 0;\n    for (int i = 0; i < count; i++) {\n        if (reqs[i] > 0 && offset + reqs[i] <= cap) {\n            offset += reqs[i];\n        }\n    }\n    return offset;\n}"
    },
    "entryPoint": "arena_alloc_sim",
    "code": "int arena_alloc_sim(int cap, int align, int *reqs, int count) {\n    if (cap <= 0 || align <= 0 || (align & (align - 1)) != 0) return -1;\n    int offset = 0;\n    int mask = align - 1;\n    for (int i = 0; i < count; i++) {\n        int sz = reqs[i];\n        if (sz <= 0) continue;\n        int aligned = (offset + mask) & (~mask);\n        if (aligned + sz <= cap) {\n            offset = aligned + sz;\n        }\n    }\n    return offset;\n}",
    "skeleton": "int arena_alloc_sim(int cap, int align, int *reqs, int count) {\n    if (cap <= 0 || align <= 0 || ____) return -1;\n    int offset = 0;\n    int mask = align - 1;\n    for (int i = 0; i < count; i++) {\n        int sz = reqs[i];\n        if (sz <= 0) continue;\n        int aligned = ____;\n        if (aligned + sz <= cap) {\n            offset = aligned + sz;\n        }\n    }\n    return offset;\n}",
    "tests": [
      {
        "input": [
          64,
          8,
          [
            3,
            5,
            10
          ],
          3
        ],
        "expected": 26,
        "name": "0..3 → 정렬8..13 → 정렬16..26 패딩 반영"
      },
      {
        "input": [
          32,
          8,
          [
            12,
            24,
            8
          ],
          3
        ],
        "expected": 24,
        "name": "용량 초과 중간 요청(24) 거부 후 마지막 8 할당(16..24)"
      },
      {
        "input": [
          64,
          6,
          [
            8
          ],
          1
        ],
        "expected": -1,
        "name": "2의 거듭제곱이 아닌 align=6 거부"
      }
    ]
  }
]);

  curr.spec.push(...[
  {
    "id": "spec_prac_rfc7807_problem",
    "title": "RFC 7807 표준 API 에러 응답(Problem Details) 스키마",
    "tier": 1,
    "level": "beginner",
    "track": "spec",
    "category": "API Error Contract",
    "complexity": {
      "time": "O(K)",
      "space": "O(1)"
    },
    "description": "마이크로서비스 공통 에러 포맷인 RFC 7807(type, title, status 400~599, traceId)을 강제하는 JSON Schema를 작성합니다.",
    "explanation": {
      "summary": "제각각인 에러 JSON 대신 status(400~599 정수)와 추적용 traceId 패턴을 계약으로 고정해 프론트엔드 에러 처리를 일원화합니다.",
      "keyConcepts": [
        "RFC 7807 Problem Details",
        "HTTP 4xx/5xx 범위 제약",
        "traceId 추적 패턴",
        "additionalProperties 차단"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "{",
          "explain": "RFC 7807 에러 응답 루트 스키마를 시작합니다."
        },
        {
          "line": 2,
          "code": "\"type\": \"object\",",
          "explain": "최상위 응답은 JSON 객체여야 합니다."
        },
        {
          "line": 3,
          "code": "\"required\": [\"type\", \"title\", \"status\", \"traceId\"],",
          "explain": "4개 표준 필드를 필수로 강제합니다."
        },
        {
          "line": 4,
          "code": "\"additionalProperties\": false,",
          "explain": "정의되지 않은 임의 디버그 스택 노출을 차단합니다."
        },
        {
          "line": 5,
          "code": "\"properties\": {",
          "explain": "각 속성의 세부 제약조건을 정의합니다."
        },
        {
          "line": 6,
          "code": "\"type\": { \"type\": \"string\", \"minLength\": 5 },",
          "explain": "오류 유형 식별자 URI 또는 코드입니다."
        },
        {
          "line": 7,
          "code": "\"title\": { \"type\": \"string\", \"minLength\": 3 },",
          "explain": "사람이 읽을 수 있는 짧은 요약 제목입니다."
        },
        {
          "line": 8,
          "code": "\"status\": { \"type\": \"integer\", \"minimum\": 400, \"maximum\": 599 },",
          "explain": "HTTP 에러 상태 코드는 400~599 정수만 허용합니다."
        },
        {
          "line": 9,
          "code": "\"detail\": { \"type\": \"string\" },",
          "explain": "선택적 상세 설명 문자열입니다."
        },
        {
          "line": 10,
          "code": "\"traceId\": { \"type\": \"string\", \"pattern\": \"^tr_[a-z0-9]{6,32}$\" }",
          "explain": "분산 추적 ID 형식을 정규식으로 강제합니다."
        },
        {
          "line": 11,
          "code": "}",
          "explain": "properties 정의를 닫습니다."
        },
        {
          "line": 12,
          "code": "}",
          "explain": "스키마를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(K)",
        "timeWhy": "에러 응답 객체의 고정 필드 K개를 상수 깊이로 검증합니다.",
        "space": "O(1)",
        "spaceWhy": "스키마 검증 중 추가 상태 할당이 없습니다."
      },
      "pitfalls": [
        "status minimum을 400으로 제한하지 않으면 200 OK가 에러 페이로드에 실리는 모순된 응답이 통과됩니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 status 범위(400~599), traceId 필수 제약, additionalProperties: false를 누락해 status: 200이나 스택 유출 필드가 통과됩니다.",
      "checklist": [
        "status 400~599 범위 확인",
        "traceId 필수 및 ^tr_ 패턴 확인"
      ],
      "focusLine": 8,
      "buggyCode": "{\n  \"type\": \"object\",\n  \"required\": [\"type\", \"title\", \"status\"],\n  \"properties\": {\n    \"type\": { \"type\": \"string\" },\n    \"title\": { \"type\": \"string\" },\n    \"status\": { \"type\": \"integer\" },\n    \"traceId\": { \"type\": \"string\" }\n  }\n}"
    },
    "entryPoint": "schema",
    "code": "{\n  \"type\": \"object\",\n  \"required\": [\"type\", \"title\", \"status\", \"traceId\"],\n  \"additionalProperties\": false,\n  \"properties\": {\n    \"type\": { \"type\": \"string\", \"minLength\": 5 },\n    \"title\": { \"type\": \"string\", \"minLength\": 3 },\n    \"status\": { \"type\": \"integer\", \"minimum\": 400, \"maximum\": 599 },\n    \"detail\": { \"type\": \"string\" },\n    \"traceId\": { \"type\": \"string\", \"pattern\": \"^tr_[a-z0-9]{6,32}$\" }\n  }\n}",
    "skeleton": "{\n  \"type\": \"object\",\n  \"required\": [\"type\", \"title\", \"status\", \"traceId\"],\n  \"additionalProperties\": false,\n  \"properties\": {\n    \"type\": { \"type\": \"string\", \"minLength\": 5 },\n    \"title\": { \"type\": \"string\", \"minLength\": 3 },\n    \"status\": { \"type\": \"integer\", \"minimum\": ____, \"maximum\": 599 },\n    \"detail\": { \"type\": \"string\" },\n    \"traceId\": { \"type\": \"string\", \"pattern\": ____ }\n  }\n}",
    "tests": [
      {
        "input": [
          {
            "type": "about:blank",
            "title": "Not Found",
            "status": 404,
            "traceId": "tr_98ab12cd"
          }
        ],
        "expected": true,
        "name": "유효한 404 RFC 7807 응답 통과"
      },
      {
        "input": [
          {
            "type": "about:blank",
            "title": "OK?",
            "status": 200,
            "traceId": "tr_98ab12cd"
          }
        ],
        "expected": false,
        "name": "비에러 코드(200) 거부"
      },
      {
        "input": [
          {
            "type": "about:blank",
            "title": "Err",
            "status": 500,
            "traceId": "tr_98ab12cd",
            "stack": "..."
          }
        ],
        "expected": false,
        "name": "미허용 stack 노출 필드 차단"
      }
    ],
    "specKind": "schema"
  },
  {
    "id": "spec_prac_cors_security_policy",
    "title": "API 게이트웨이 CORS & Rate-Limit 보안 설정 스키마",
    "tier": 2,
    "level": "intermediate",
    "track": "spec",
    "category": "Security Config",
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "description": "HTTPS Origin만 허용하는 allowedOrigins 배열과 분당 요청 한도(rpmLimit), 프리플라이트 캐시(maxAgeSeconds) 계약을 정의합니다.",
    "explanation": {
      "summary": "운영 게이트웨이에 와일드카드(*)나 평문 http:// 오리진이 실수로 배포되는 보안 사고를 CI 단계 스키마 검증으로 차단합니다.",
      "keyConcepts": [
        "HTTPS Origin Whitelist",
        "Rate-Limit RPM 경계",
        "Preflight Max-Age",
        "CI Config Validation"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "{",
          "explain": "게이트웨이 보안 설정 스키마를 시작합니다."
        },
        {
          "line": 2,
          "code": "\"type\": \"object\",",
          "explain": "설정 루트는 JSON 객체입니다."
        },
        {
          "line": 3,
          "code": "\"required\": [\"allowedOrigins\", \"allowCredentials\", \"rpmLimit\", \"maxAgeSeconds\"],",
          "explain": "4개 핵심 보안 정책 키를 필수로 요구합니다."
        },
        {
          "line": 4,
          "code": "\"additionalProperties\": false,",
          "explain": "오타로 인한 무효 설정 키를 차단합니다."
        },
        {
          "line": 5,
          "code": "\"properties\": {",
          "explain": "필드별 검증 규칙을 정의합니다."
        },
        {
          "line": 6,
          "code": "\"allowedOrigins\": {",
          "explain": "CORS 허용 출처 목록입니다."
        },
        {
          "line": 7,
          "code": "\"type\": \"array\",",
          "explain": "배열 타입이어야 하며"
        },
        {
          "line": 8,
          "code": "\"minItems\": 1,",
          "explain": "최소 1개 이상의 명시적 출처가 필요합니다."
        },
        {
          "line": 9,
          "code": "\"items\": { \"type\": \"string\", \"pattern\": \"^https://[a-z0-9.-]+$\" }",
          "explain": "모든 출처는 반드시 https:// 도메인만 허용합니다."
        },
        {
          "line": 10,
          "code": "},",
          "explain": "allowedOrigins 정의를 닫습니다."
        },
        {
          "line": 11,
          "code": "\"allowCredentials\": { \"type\": \"boolean\" },",
          "explain": "인증 쿠키/헤더 허용 여부를 불리언으로 명시합니다."
        },
        {
          "line": 12,
          "code": "\"rpmLimit\": { \"type\": \"integer\", \"minimum\": 10, \"maximum\": 60000 },",
          "explain": "분당 요청 제한은 10~60000 사이 정수여야 합니다."
        },
        {
          "line": 13,
          "code": "\"maxAgeSeconds\": { \"type\": \"integer\", \"minimum\": 0, \"maximum\": 86400 }",
          "explain": "프리플라이트 캐시 시간은 최대 하루(86400초)로 제한합니다."
        },
        {
          "line": 14,
          "code": "}",
          "explain": "properties를 닫습니다."
        },
        {
          "line": 15,
          "code": "}",
          "explain": "스키마를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "허용 Origin 배열 N개와 숫자 한도 필드를 선형 검증합니다.",
        "space": "O(1)",
        "spaceWhy": "상수 크기의 스키마 검증 스택만 사용합니다."
      },
      "pitfalls": [
        "allowedOrigins의 items 패턴에서 ^https:// 를 강제하지 않으면 '*'나 'http://'가 배포되어 쿠키 탈취 위험이 생깁니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 https:// 도메인 패턴과 minItems: 1 제약을 빠뜨려 와일드카드(['*'])와 빈 배열이 운영 CORS 설정에 통과됩니다.",
      "checklist": [
        "https:// 오리진 패턴 강제 확인",
        "와일드카드 '*' 및 빈 배열 거부 확인"
      ],
      "focusLine": 9,
      "buggyCode": "{\n  \"type\": \"object\",\n  \"required\": [\"allowedOrigins\", \"rpmLimit\"],\n  \"properties\": {\n    \"allowedOrigins\": {\n      \"type\": \"array\",\n      \"items\": { \"type\": \"string\" }\n    },\n    \"allowCredentials\": { \"type\": \"boolean\" },\n    \"rpmLimit\": { \"type\": \"integer\" },\n    \"maxAgeSeconds\": { \"type\": \"integer\" }\n  }\n}"
    },
    "entryPoint": "schema",
    "code": "{\n  \"type\": \"object\",\n  \"required\": [\"allowedOrigins\", \"allowCredentials\", \"rpmLimit\", \"maxAgeSeconds\"],\n  \"additionalProperties\": false,\n  \"properties\": {\n    \"allowedOrigins\": {\n      \"type\": \"array\",\n      \"minItems\": 1,\n      \"items\": { \"type\": \"string\", \"pattern\": \"^https://[a-z0-9.-]+$\" }\n    },\n    \"allowCredentials\": { \"type\": \"boolean\" },\n    \"rpmLimit\": { \"type\": \"integer\", \"minimum\": 10, \"maximum\": 60000 },\n    \"maxAgeSeconds\": { \"type\": \"integer\", \"minimum\": 0, \"maximum\": 86400 }\n  }\n}",
    "skeleton": "{\n  \"type\": \"object\",\n  \"required\": [\"allowedOrigins\", \"allowCredentials\", \"rpmLimit\", \"maxAgeSeconds\"],\n  \"additionalProperties\": false,\n  \"properties\": {\n    \"allowedOrigins\": {\n      \"type\": \"array\",\n      \"minItems\": 1,\n      \"items\": { \"type\": \"string\", \"pattern\": ____ }\n    },\n    \"allowCredentials\": { \"type\": \"boolean\" },\n    \"rpmLimit\": { \"type\": \"integer\", \"minimum\": 10, \"maximum\": 60000 },\n    \"maxAgeSeconds\": { \"type\": \"integer\", \"minimum\": 0, \"maximum\": ____ }\n  }\n}",
    "tests": [
      {
        "input": [
          {
            "allowedOrigins": [
              "https://app.keyreflex.dev"
            ],
            "allowCredentials": true,
            "rpmLimit": 600,
            "maxAgeSeconds": 3600
          }
        ],
        "expected": true,
        "name": "유효한 HTTPS CORS 및 RPM 정책 통과"
      },
      {
        "input": [
          {
            "allowedOrigins": [
              "*"
            ],
            "allowCredentials": true,
            "rpmLimit": 600,
            "maxAgeSeconds": 3600
          }
        ],
        "expected": false,
        "name": "와일드카드(*) 오리진 차단"
      },
      {
        "input": [
          {
            "allowedOrigins": [
              "http://insecure.dev"
            ],
            "allowCredentials": false,
            "rpmLimit": 100,
            "maxAgeSeconds": 60
          }
        ],
        "expected": false,
        "name": "비암호화 HTTP 오리진 차단"
      }
    ],
    "specKind": "schema"
  },
  {
    "id": "spec_prac_llm_tool_schema",
    "title": "AI 에이전트 Function Calling 도구 등록 계약 스키마",
    "tier": 2,
    "level": "intermediate",
    "track": "spec",
    "category": "Agent Tooling Contract",
    "complexity": {
      "time": "O(P)",
      "space": "O(1)"
    },
    "description": "LLM 에이전트에 등록할 도구 정의(snake_case 함수명, 최소 10자 설명, strict 모드, timeoutMs 범위)를 검증하는 스키마입니다.",
    "explanation": {
      "summary": "모호하거나 짧은 description과 잘못된 함수명 때문에 LLM 도구 선택 정확도가 급락하는 문제를 등록 시점 스키마로 예방합니다.",
      "keyConcepts": [
        "LLM Tool Definition",
        "snake_case 식별자 정규식",
        "설명 최소 길이 강제",
        "Timeout 가드레일"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "{",
          "explain": "AI 도구 등록 스키마를 시작합니다."
        },
        {
          "line": 2,
          "code": "\"type\": \"object\",",
          "explain": "도구 선언은 객체여야 합니다."
        },
        {
          "line": 3,
          "code": "\"required\": [\"name\", \"description\", \"strict\", \"timeoutMs\"],",
          "explain": "이름, 설명, 엄격 모드, 타임아웃을 필수화합니다."
        },
        {
          "line": 4,
          "code": "\"additionalProperties\": false,",
          "explain": "미지원 메타 필드를 차단합니다."
        },
        {
          "line": 5,
          "code": "\"properties\": {",
          "explain": "각 속성 제약을 선언합니다."
        },
        {
          "line": 6,
          "code": "\"name\": { \"type\": \"string\", \"pattern\": \"^[a-z][a-z0-9_]{2,63}$\" },",
          "explain": "소문자 시작 snake_case 식별자(3~64자)만 허용합니다."
        },
        {
          "line": 7,
          "code": "\"description\": { \"type\": \"string\", \"minLength\": 10, \"maxLength\": 500 },",
          "explain": "LLM이 용도를 추론할 수 있도록 10~500자 설명을 요구합니다."
        },
        {
          "line": 8,
          "code": "\"strict\": { \"type\": \"boolean\" },",
          "explain": "구조화 인자 엄격 검증 여부를 불리언으로 지정합니다."
        },
        {
          "line": 9,
          "code": "\"timeoutMs\": { \"type\": \"integer\", \"minimum\": 100, \"maximum\": 30000 },",
          "explain": "도구 실행 타임아웃을 100ms~30초 이내로 제한합니다."
        },
        {
          "line": 10,
          "code": "\"tags\": { \"type\": \"array\", \"items\": { \"type\": \"string\", \"minLength\": 2 } }",
          "explain": "선택적 분류 태그 문자열 배열입니다."
        },
        {
          "line": 11,
          "code": "}",
          "explain": "properties를 닫습니다."
        },
        {
          "line": 12,
          "code": "}",
          "explain": "스키마를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(P)",
        "timeWhy": "도구 메타데이터와 필수 파라미터 배열 길이 P를 선형 검사합니다.",
        "space": "O(1)",
        "spaceWhy": "추가 메모리 할당 없이 스키마 규칙을 평가합니다."
      },
      "pitfalls": [
        "함수명에 공백이나 하이픈이 섞이거나 description이 비어 있으면 LLM API 호출 시 400 Bad Request가 발생합니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 name 패턴과 description 최소 길이, timeoutMs 상한을 누락해 공백 포함 함수명과 무한 대기 타임아웃이 통과됩니다.",
      "checklist": [
        "snake_case 함수명 정규식 검증 확인",
        "짧은 description(<10자) 및 30초 초과 timeoutMs 거부 확인"
      ],
      "focusLine": 6,
      "buggyCode": "{\n  \"type\": \"object\",\n  \"required\": [\"name\", \"description\"],\n  \"properties\": {\n    \"name\": { \"type\": \"string\" },\n    \"description\": { \"type\": \"string\" },\n    \"strict\": { \"type\": \"boolean\" },\n    \"timeoutMs\": { \"type\": \"integer\" }\n  }\n}"
    },
    "entryPoint": "schema",
    "code": "{\n  \"type\": \"object\",\n  \"required\": [\"name\", \"description\", \"strict\", \"timeoutMs\"],\n  \"additionalProperties\": false,\n  \"properties\": {\n    \"name\": { \"type\": \"string\", \"pattern\": \"^[a-z][a-z0-9_]{2,63}$\" },\n    \"description\": { \"type\": \"string\", \"minLength\": 10, \"maxLength\": 500 },\n    \"strict\": { \"type\": \"boolean\" },\n    \"timeoutMs\": { \"type\": \"integer\", \"minimum\": 100, \"maximum\": 30000 },\n    \"tags\": { \"type\": \"array\", \"items\": { \"type\": \"string\", \"minLength\": 2 } }\n  }\n}",
    "skeleton": "{\n  \"type\": \"object\",\n  \"required\": [\"name\", \"description\", \"strict\", \"timeoutMs\"],\n  \"additionalProperties\": false,\n  \"properties\": {\n    \"name\": { \"type\": \"string\", \"pattern\": ____ },\n    \"description\": { \"type\": \"string\", \"minLength\": 10, \"maxLength\": 500 },\n    \"strict\": { \"type\": \"boolean\" },\n    \"timeoutMs\": { \"type\": \"integer\", \"minimum\": 100, \"maximum\": ____ },\n    \"tags\": { \"type\": \"array\", \"items\": { \"type\": \"string\", \"minLength\": 2 } }\n  }\n}",
    "tests": [
      {
        "input": [
          {
            "name": "search_orders",
            "description": "주문 번호 또는 고객 이메일로 최근 주문 내역을 조회합니다.",
            "strict": true,
            "timeoutMs": 5000
          }
        ],
        "expected": true,
        "name": "유효한 에이전트 도구 명세 통과"
      },
      {
        "input": [
          {
            "name": "Search Orders!",
            "description": "주문 내역을 조회합니다.",
            "strict": true,
            "timeoutMs": 5000
          }
        ],
        "expected": false,
        "name": "공백·대문자 포함 잘못된 도구명 거부"
      },
      {
        "input": [
          {
            "name": "get_user",
            "description": "short",
            "strict": false,
            "timeoutMs": 99999
          }
        ],
        "expected": false,
        "name": "부실한 설명 및 과도한 타임아웃 거부"
      }
    ],
    "specKind": "schema"
  },
  {
    "id": "spec_prac_webhook_signed_env",
    "title": "HMAC-SHA256 서명 웹훅 이벤트 엔벨로프 스키마",
    "tier": 3,
    "level": "advanced",
    "track": "spec",
    "category": "Event Security Contract",
    "complexity": {
      "time": "O(K)",
      "space": "O(1)"
    },
    "description": "외부 파트너 웹훅 수신 시 eventId, 이벤트 타입 enum, sha256= 16진수 서명 헤더, 중첩 data 객체를 검증하는 계약을 설계합니다.",
    "explanation": {
      "summary": "서명 검증기 앞단에서 형식이 어긋난 위조 페이로드와 미지원 이벤트 타입을 빠르게 걸러내는 중첩 JSON Schema 계약입니다.",
      "keyConcepts": [
        "HMAC Signature Pattern",
        "Event Type Enum",
        "Nested Object Schema",
        "Strict Envelope"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "{",
          "explain": "서명 웹훅 엔벨로프 스키마를 시작합니다."
        },
        {
          "line": 2,
          "code": "\"type\": \"object\",",
          "explain": "최상위 웹훅 본문은 객체입니다."
        },
        {
          "line": 3,
          "code": "\"required\": [\"eventId\", \"eventType\", \"signature\", \"timestamp\", \"data\"],",
          "explain": "5개 엔벨로프 필수 필드를 명시합니다."
        },
        {
          "line": 4,
          "code": "\"additionalProperties\": false,",
          "explain": "최상위 미정의 필드 주입을 차단합니다."
        },
        {
          "line": 5,
          "code": "\"properties\": {",
          "explain": "최상위 필드 규칙을 선언합니다."
        },
        {
          "line": 6,
          "code": "\"eventId\": { \"type\": \"string\", \"pattern\": \"^evt_[a-zA-Z0-9]{8,32}$\" },",
          "explain": "고유 이벤트 식별자 형식을 강제합니다."
        },
        {
          "line": 7,
          "code": "\"eventType\": { \"type\": \"string\", \"enum\": [\"payment.succeeded\", \"payment.refunded\", \"subscription.canceled\"] },",
          "explain": "허용된 3종 도메인 이벤트 타입만 수락합니다."
        },
        {
          "line": 8,
          "code": "\"signature\": { \"type\": \"string\", \"pattern\": \"^sha256=[a-f0-9]{16,64}$\" },",
          "explain": "sha256= 접두사와 소문자 Hex 다이제스트 형식을 강제합니다."
        },
        {
          "line": 9,
          "code": "\"timestamp\": { \"type\": \"integer\", \"minimum\": 1700000000 },",
          "explain": "유닉스 초 타임스탬프 하한을 지정합니다."
        },
        {
          "line": 10,
          "code": "\"data\": {",
          "explain": "중첩된 비즈니스 페이로드 객체입니다."
        },
        {
          "line": 11,
          "code": "\"type\": \"object\",",
          "explain": "data 역시 JSON 객체여야 하며"
        },
        {
          "line": 12,
          "code": "\"required\": [\"resourceId\", \"amountCents\"],",
          "explain": "대상 리소스 ID와 금액(센트)을 필수로 포함합니다."
        },
        {
          "line": 13,
          "code": "\"additionalProperties\": false,",
          "explain": "페이로드 내부 미정의 필드도 차단합니다."
        },
        {
          "line": 14,
          "code": "\"properties\": {",
          "explain": "중첩 data 속성을 정의합니다."
        },
        {
          "line": 15,
          "code": "\"resourceId\": { \"type\": \"string\", \"minLength\": 3 },",
          "explain": "리소스 식별자 최소 길이입니다."
        },
        {
          "line": 16,
          "code": "\"amountCents\": { \"type\": \"integer\", \"minimum\": 0 }",
          "explain": "음수 결제 금액 유입을 차단합니다."
        },
        {
          "line": 17,
          "code": "}",
          "explain": "중첩 properties를 닫습니다."
        },
        {
          "line": 18,
          "code": "}",
          "explain": "data 스키마를 닫습니다."
        },
        {
          "line": 19,
          "code": "}",
          "explain": "최상위 properties를 닫습니다."
        },
        {
          "line": 20,
          "code": "}",
          "explain": "스키마를 종료합니다."
        }
      ],
      "complexity": {
        "time": "O(K)",
        "timeWhy": "중첩된 엔벨로프 헤더와 페이로드 필드를 상수 깊이로 검증합니다.",
        "space": "O(1)",
        "spaceWhy": "추가 동적 할당 없이 중첩 객체를 재귀 검증합니다."
      },
      "pitfalls": [
        "signature 패턴에 ^sha256=[a-f0-9]+$ 앵커를 걸지 않으면 프리픽스가 깨진 임의 문자열이 서명 검증 단계까지 유입됩니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 eventType enum, sha256= 서명 정규식, 중첩 data.amountCents 음수 차단을 모두 생략해 위조·음수 결제 웹훅이 통과됩니다.",
      "checklist": [
        "sha256= 서명 패턴 및 eventType enum 검증 확인",
        "중첩 data.amountCents >= 0 검증 확인"
      ],
      "focusLine": 8,
      "buggyCode": "{\n  \"type\": \"object\",\n  \"required\": [\"eventId\", \"eventType\", \"signature\", \"data\"],\n  \"properties\": {\n    \"eventId\": { \"type\": \"string\" },\n    \"eventType\": { \"type\": \"string\" },\n    \"signature\": { \"type\": \"string\" },\n    \"timestamp\": { \"type\": \"integer\" },\n    \"data\": { \"type\": \"object\" }\n  }\n}"
    },
    "entryPoint": "schema",
    "code": "{\n  \"type\": \"object\",\n  \"required\": [\"eventId\", \"eventType\", \"signature\", \"timestamp\", \"data\"],\n  \"additionalProperties\": false,\n  \"properties\": {\n    \"eventId\": { \"type\": \"string\", \"pattern\": \"^evt_[a-zA-Z0-9]{8,32}$\" },\n    \"eventType\": { \"type\": \"string\", \"enum\": [\"payment.succeeded\", \"payment.refunded\", \"subscription.canceled\"] },\n    \"signature\": { \"type\": \"string\", \"pattern\": \"^sha256=[a-f0-9]{16,64}$\" },\n    \"timestamp\": { \"type\": \"integer\", \"minimum\": 1700000000 },\n    \"data\": {\n      \"type\": \"object\",\n      \"required\": [\"resourceId\", \"amountCents\"],\n      \"additionalProperties\": false,\n      \"properties\": {\n        \"resourceId\": { \"type\": \"string\", \"minLength\": 3 },\n        \"amountCents\": { \"type\": \"integer\", \"minimum\": 0 }\n      }\n    }\n  }\n}",
    "skeleton": "{\n  \"type\": \"object\",\n  \"required\": [\"eventId\", \"eventType\", \"signature\", \"timestamp\", \"data\"],\n  \"additionalProperties\": false,\n  \"properties\": {\n    \"eventId\": { \"type\": \"string\", \"pattern\": \"^evt_[a-zA-Z0-9]{8,32}$\" },\n    \"eventType\": { \"type\": \"string\", \"enum\": [\"payment.succeeded\", \"payment.refunded\", \"subscription.canceled\"] },\n    \"signature\": { \"type\": \"string\", \"pattern\": ____ },\n    \"timestamp\": { \"type\": \"integer\", \"minimum\": 1700000000 },\n    \"data\": {\n      \"type\": \"object\",\n      \"required\": [\"resourceId\", \"amountCents\"],\n      \"additionalProperties\": false,\n      \"properties\": {\n        \"resourceId\": { \"type\": \"string\", \"minLength\": 3 },\n        \"amountCents\": { \"type\": \"integer\", ____ }\n      }\n    }\n  }\n}",
    "tests": [
      {
        "input": [
          {
            "eventId": "evt_Ab12Cd34",
            "eventType": "payment.succeeded",
            "signature": "sha256=9f86d081884c7d65",
            "timestamp": 1730000000,
            "data": {
              "resourceId": "ord_1",
              "amountCents": 12900
            }
          }
        ],
        "expected": true,
        "name": "유효 서명 웹훅 엔벨로프 통과"
      },
      {
        "input": [
          {
            "eventId": "evt_Ab12Cd34",
            "eventType": "user.deleted",
            "signature": "sha256=9f86d081884c7d65",
            "timestamp": 1730000000,
            "data": {
              "resourceId": "ord_1",
              "amountCents": 100
            }
          }
        ],
        "expected": false,
        "name": "미등록 eventType 차단"
      },
      {
        "input": [
          {
            "eventId": "evt_Ab12Cd34",
            "eventType": "payment.refunded",
            "signature": "md5=1234",
            "timestamp": 1730000000,
            "data": {
              "resourceId": "ord_1",
              "amountCents": -50
            }
          }
        ],
        "expected": false,
        "name": "잘못된 서명 알고리즘 및 음수 금액 차단"
      }
    ],
    "specKind": "schema"
  },
  {
    "id": "spec_prac_seq_oauth_pkce",
    "title": "OAuth 2.0 PKCE 모바일·SPA 인가 코드 교환 보안 시퀀스",
    "tier": 3,
    "level": "intermediate",
    "track": "spec",
    "category": "Auth Sequence DSL",
    "complexity": {
      "time": "Sequence",
      "space": "Live SVG"
    },
    "description": "Client Secret을 안전하게 보관할 수 없는 SPA/모바일 앱이 code_challenge와 code_verifier를 통해 인가 코드 가로채기 공격을 방어하는 PKCE 시퀀스를 설계합니다.",
    "explanation": {
      "summary": "인가 요청 시 SHA-256 해시(code_challenge)를 등록하고 토큰 교환 시 원본(code_verifier)을 제시해 검증받는 5단계 PKCE 흐름입니다.",
      "keyConcepts": [
        "OAuth 2.0 PKCE (RFC 7636)",
        "code_challenge / code_verifier",
        "Authorization Code 탈취 방어",
        "Public Client 보안"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "sequenceDiagram",
          "explain": "OAuth 2.0 PKCE 보안 인증 시퀀스 다이어그램을 시작합니다."
        },
        {
          "line": 2,
          "code": "App ->> Auth: GET /authorize (code_challenge)",
          "explain": "앱이 임시 verifier의 SHA-256 해시인 code_challenge를 Auth 서버에 보냅니다."
        },
        {
          "line": 3,
          "code": "Auth -->> App: 302 Redirect (auth_code)",
          "explain": "사용자 로그인 후 Auth 서버가 일회용 인가 코드를 리다이렉트로 반환합니다."
        },
        {
          "line": 4,
          "code": "App ->> Auth: POST /token (auth_code + code_verifier)",
          "explain": "앱이 인가 코드와 함께 원본 비밀값 code_verifier를 제출해 토큰 교환을 요청합니다."
        },
        {
          "line": 5,
          "code": "Auth -->> App: 200 Access Token (SHA256 Verified)",
          "explain": "Auth 서버가 verifier 해시가 기존 challenge와 일치함을 확인하고 토큰을 발급합니다."
        },
        {
          "line": 6,
          "code": "App ->> API: GET /v1/profile (Bearer Token)",
          "explain": "발급받은 Access Token으로 리소스 API를 안전하게 호출합니다."
        }
      ],
      "complexity": {
        "time": "Sequence",
        "timeWhy": "3개 참여자 간 5단계 PKCE 챌린지·검증 흐름을 실시간 검증합니다.",
        "space": "Live SVG",
        "spaceWhy": "참여자 생명선과 메시지 화살표를 실시간 SVG로 렌더링합니다."
      },
      "pitfalls": [
        "토큰 교환 이후 발급받은 Access Token으로 실제 Resource API를 호출하는 검증 흐름까지 이어져야 종단 간 시퀀스가 완결됩니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 POST /token (code_verifier) 토큰 교환 단계와 토큰 발급 응답을 건너뛰고 인가 코드를 리소스 API에 직접 전송했습니다.",
      "checklist": [
        "App ->> Auth 토큰 교환 및 Auth -->> App 응답 확인",
        "App ->> API 최종 리소스 호출 확인"
      ],
      "focusLine": 4,
      "buggyCode": "sequenceDiagram\nApp ->> Auth: GET /authorize (code_challenge)\nAuth -->> App: 302 Redirect (auth_code)\nApp ->> API: GET /v1/profile (auth_code)"
    },
    "entryPoint": "diagram",
    "code": "sequenceDiagram\nApp ->> Auth: GET /authorize (code_challenge)\nAuth -->> App: 302 Redirect (auth_code)\nApp ->> Auth: POST /token (auth_code + code_verifier)\nAuth -->> App: 200 Access Token (SHA256 Verified)\nApp ->> API: GET /v1/profile (Bearer Token)",
    "skeleton": "sequenceDiagram\nApp ->> ____: GET /authorize (code_challenge)\nAuth -->> App: 302 Redirect (auth_code)\nApp ->> Auth: ____\nAuth -->> App: 200 Access Token (SHA256 Verified)\nApp ->> API: GET /v1/profile (Bearer Token)",
    "tests": [
      {
        "input": [
          {
            "kind": "message",
            "from": "App",
            "to": "Auth"
          }
        ],
        "expected": true,
        "name": "App → Auth 인가/토큰 요청 존재"
      },
      {
        "input": [
          {
            "kind": "message",
            "from": "Auth",
            "to": "App",
            "isDashed": true
          }
        ],
        "expected": true,
        "name": "Auth -->> App 응답 화살표 검증"
      },
      {
        "input": [
          {
            "kind": "message",
            "from": "App",
            "to": "API"
          }
        ],
        "expected": true,
        "name": "App → API 보호 리소스 호출 검증"
      },
      {
        "input": [
          {
            "kind": "minCount",
            "nodes": 3,
            "edges": 5
          }
        ],
        "expected": true,
        "name": "3개 참여자 · 5단계 PKCE 시퀀스 완전성"
      }
    ],
    "specKind": "diagram",
    "adr": {
      "scenario": "네이티브 모바일 앱에서 딥링크 리다이렉트로 돌아오는 OAuth Authorization Code를 악성 앱이 가로채 토큰을 탈취할 위험이 있습니다.",
      "prompt": "클라이언트 시크릿 노출 없이 인가 코드 가로채기를 무력화하는 표준 프로토콜 설계는?",
      "options": [
        {
          "id": "embed_secret",
          "label": "A. 모바일 앱 바이너리 내부에 client_secret을 하드코딩해 전송",
          "recommended": false,
          "critique": "앱 바이너리는 디컴파일로 즉시 client_secret이 추출되므로 모든 악성 앱이 동일 시크릿을 재사용할 수 있습니다."
        },
        {
          "id": "pkce",
          "label": "B. 요청마다 동적 code_verifier 생성 후 해시(code_challenge) 선등록 → 토큰 교환 시 원본 대조(PKCE)",
          "recommended": true,
          "critique": "정확합니다! 인가 코드를 가로채더라도 메모리에만 있는 원본 code_verifier를 알 수 없어 토큰 교환이 거부됩니다."
        }
      ]
    }
  },
  {
    "id": "spec_prac_seq_payment_saga",
    "title": "분산 주문 결제 승인 & 재고 부족 보상 트랜잭션(Saga) 시퀀스",
    "tier": 4,
    "level": "advanced",
    "track": "spec",
    "category": "Distributed Saga DSL",
    "complexity": {
      "time": "Sequence",
      "space": "Live SVG"
    },
    "description": "결제 승인 직후 재고 차감이 실패했을 때 분산 2PC 락 대신 결제 취소 보상 트랜잭션(Compensating Transaction)을 호출해 정합성을 맞추는 Saga 시퀀스입니다.",
    "explanation": {
      "summary": "정방향 승인(Order -> Payment -> Stock) 실패 시 역방향 보상(Order -> Payment Refund)으로 일관성을 회복하는 Saga 오케스트레이션 명세입니다.",
      "keyConcepts": [
        "Saga Orchestration",
        "Compensating Transaction",
        "분산 정합성 복구",
        "명시적 취소 응답"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "sequenceDiagram",
          "explain": "분산 주문 Saga 보상 트랜잭션 시퀀스를 시작합니다."
        },
        {
          "line": 2,
          "code": "Order ->> Payment: POST /authorize (Card Hold)",
          "explain": "주문 오케스트레이터가 결제 서비스에 카드 승인을 요청합니다."
        },
        {
          "line": 3,
          "code": "Payment -->> Order: 200 Authorized",
          "explain": "결제 서비스가 승인 성공 응답을 반환합니다."
        },
        {
          "line": 4,
          "code": "Order ->> Stock: POST /reserve (Item Qty)",
          "explain": "주문 서비스가 이어서 재고 서비스에 수량 차감을 요청합니다."
        },
        {
          "line": 5,
          "code": "Stock -->> Order: 409 Out of Stock",
          "explain": "재고 부족으로 예약 실패(409) 점선 응답이 돌아옵니다."
        },
        {
          "line": 6,
          "code": "Order ->> Payment: POST /compensate-refund",
          "explain": "주문 오케스트레이터가 즉시 결제 취소 보상 트랜잭션을 실행합니다."
        }
      ],
      "complexity": {
        "time": "Sequence",
        "timeWhy": "Order·Payment·Stock 3개 마이크로서비스 간 정방향 실행과 역방향 보상 메시지를 검증합니다.",
        "space": "Live SVG",
        "spaceWhy": "5단계 Saga 오케스트레이션 타임라인을 실시간 SVG로 시각화합니다."
      },
      "pitfalls": [
        "재고 실패(409 Out of Stock) 이후 Payment 취소 보상 화살표가 빠지면 고객 카드는 결제됐는데 주문만 취소되는 치명적 장애가 됩니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 재고 실패 응답(Stock -->> Order)과 결제 취소 보상 호출(Order ->> Payment)을 누락해 미환불 고아 결제가 발생합니다.",
      "checklist": [
        "Stock -->> Order 실패 응답 확인",
        "Order ->> Payment 보상 환불 단계 포함 확인"
      ],
      "focusLine": 6,
      "buggyCode": "sequenceDiagram\nOrder ->> Payment: POST /authorize (Card Hold)\nPayment -->> Order: 200 Authorized\nOrder ->> Stock: POST /reserve (Item Qty)"
    },
    "entryPoint": "diagram",
    "code": "sequenceDiagram\nOrder ->> Payment: POST /authorize (Card Hold)\nPayment -->> Order: 200 Authorized\nOrder ->> Stock: POST /reserve (Item Qty)\nStock -->> Order: 409 Out of Stock\nOrder ->> Payment: POST /compensate-refund",
    "skeleton": "sequenceDiagram\nOrder ->> Payment: POST /authorize (Card Hold)\nPayment -->> Order: 200 Authorized\nOrder ->> ____: POST /reserve (Item Qty)\nStock -->> Order: 409 Out of Stock\nOrder ->> ____: POST /compensate-refund",
    "tests": [
      {
        "input": [
          {
            "kind": "message",
            "from": "Order",
            "to": "Payment"
          }
        ],
        "expected": true,
        "name": "Order → Payment 승인 및 보상 연결"
      },
      {
        "input": [
          {
            "kind": "message",
            "from": "Order",
            "to": "Stock"
          }
        ],
        "expected": true,
        "name": "Order → Stock 재고 예약 요청"
      },
      {
        "input": [
          {
            "kind": "message",
            "from": "Stock",
            "to": "Order",
            "isDashed": true
          }
        ],
        "expected": true,
        "name": "Stock -->> Order 실패 응답"
      },
      {
        "input": [
          {
            "kind": "minCount",
            "nodes": 3,
            "edges": 5
          }
        ],
        "expected": true,
        "name": "3개 서비스 · 5단계 보상 시퀀스 완전성"
      }
    ],
    "specKind": "diagram",
    "adr": {
      "scenario": "결제 서비스와 재고 서비스가 서로 다른 DB를 쓰는 환경에서 재고 품절 시 이미 승인된 카드 결제가 그대로 남는 정합성 장애가 발생했습니다.",
      "prompt": "마이크로서비스 간 강한 DB 락 병목 없이 최종 일관성(Eventual Consistency)을 보장하는 설계는?",
      "options": [
        {
          "id": "xa_2pc",
          "label": "A. 외부 PG사와 재고 DB를 단일 XA 2단계 커밋(2PC) 전역 락으로 묶기",
          "recommended": false,
          "critique": "외부 결제 게이트웨이는 DB 2PC에 참여할 수 없으며 긴 락 대기로 주문 처리량이 급감합니다."
        },
        {
          "id": "saga_comp",
          "label": "B. Stock 실패 응답 수신 시 Order 오케스트레이터가 Payment에 보상 환불(Refund) 명령 실행",
          "recommended": true,
          "critique": "정확합니다! Saga 보상 트랜잭션으로 외부 PG 연동을 포함해 안전하게 상태를 되돌릴 수 있습니다."
        }
      ]
    }
  },
  {
    "id": "spec_prac_flow_transactional_outbox",
    "title": "Transactional Outbox 무손실 이벤트 발행 아키텍처",
    "tier": 3,
    "level": "advanced",
    "track": "spec",
    "category": "Event Architecture DSL",
    "complexity": {
      "time": "Arch",
      "space": "Live SVG"
    },
    "description": "DB 커밋 직후 브로커 발행 전 서버가 죽어 이벤트가 유실되는 Dual-Write 문제를 로컬 DB 트랜잭션 내 Outbox 테이블과 Relay 워커로 해결합니다.",
    "explanation": {
      "summary": "API가 Order DB와 Outbox 테이블에 원자적으로 기록하고 Relay 프로세스가 Broker를 거쳐 Consumer로 전달하는 무손실 이벤트 파이프라인입니다.",
      "keyConcepts": [
        "Transactional Outbox",
        "Dual-Write 문제 해결",
        "CDC / Message Relay",
        "At-Least-Once 전달"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "flowchart LR",
          "explain": "좌→우 방향의 이벤트 발행 아키텍처를 선언합니다."
        },
        {
          "line": 2,
          "code": "API[Order Service] -->|Tx Write| DB[(Order DB)]",
          "explain": "주문 서비스가 비즈니스 상태를 로컬 트랜잭션으로 DB에 기록합니다."
        },
        {
          "line": 3,
          "code": "API -->|Same Tx| Outbox[(Outbox Table)]",
          "explain": "동일 DB 트랜잭션 안에서 발행할 이벤트 레코드를 Outbox 테이블에 함께 저장합니다."
        },
        {
          "line": 4,
          "code": "Outbox -->|Poll CDC| Relay(Outbox Relay)",
          "explain": "Relay 워커(또는 Debezium CDC)가 미발행 Outbox 레코드를 읽어옵니다."
        },
        {
          "line": 5,
          "code": "Relay -->|Publish| Broker[(Event Broker)]",
          "explain": "Relay가 메시지 브로커에 이벤트를 안전하게 발행하고 완료 마킹합니다."
        },
        {
          "line": 6,
          "code": "Broker -->|Deliver| Consumer[Billing Worker]",
          "explain": "하위 컨슈머 워커가 브로커로부터 이벤트를 수신해 후속 처리를 수행합니다."
        }
      ],
      "complexity": {
        "time": "Arch",
        "timeWhy": "이중 쓰기(Dual-Write) 방지 토폴로지의 노드·간선 계약을 즉시 검증합니다.",
        "space": "Live SVG",
        "spaceWhy": "5개 핵심 인프라 노드를 실시간 SVG로 배치합니다."
      },
      "pitfalls": [
        "API가 Outbox를 거치지 않고 Broker로 직접 쏘면 DB 롤백 시 유령 이벤트가 발행되거나 크래시 시 이벤트가 사라집니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 Outbox 테이블과 Relay 노드를 생략하고 API → Broker 직접 발행(Dual-Write)으로 설계해 크래시 시 이벤트가 유실됩니다.",
      "checklist": [
        "API -> Outbox -> Relay -> Broker 경로 확인",
        "6개 컴포넌트 · 5개 간선 완전성 확인"
      ],
      "focusLine": 3,
      "buggyCode": "flowchart LR\nAPI[Order Service] -->|Tx Write| DB[(Order DB)]\nAPI -->|Direct Emit| Broker[(Event Broker)]\nBroker -->|Deliver| Consumer[Billing Worker]"
    },
    "entryPoint": "diagram",
    "code": "flowchart LR\nAPI[Order Service] -->|Tx Write| DB[(Order DB)]\nAPI -->|Same Tx| Outbox[(Outbox Table)]\nOutbox -->|Poll CDC| Relay(Outbox Relay)\nRelay -->|Publish| Broker[(Event Broker)]\nBroker -->|Deliver| Consumer[Billing Worker]",
    "skeleton": "flowchart LR\nAPI[Order Service] -->|Tx Write| DB[(Order DB)]\nAPI -->|Same Tx| ____\nOutbox -->|Poll CDC| Relay(Outbox Relay)\nRelay -->|Publish| ____\nBroker -->|Deliver| Consumer[Billing Worker]",
    "tests": [
      {
        "input": [
          {
            "kind": "direction",
            "direction": "LR"
          }
        ],
        "expected": true,
        "name": "LR 파이프라인 방향 검증"
      },
      {
        "input": [
          {
            "kind": "edge",
            "from": "API",
            "to": "Outbox"
          }
        ],
        "expected": true,
        "name": "API → Outbox 동일 트랜잭션 기록"
      },
      {
        "input": [
          {
            "kind": "edge",
            "from": "Outbox",
            "to": "Relay"
          }
        ],
        "expected": true,
        "name": "Outbox → Relay 폴링/CDC 연결"
      },
      {
        "input": [
          {
            "kind": "edge",
            "from": "Relay",
            "to": "Broker"
          }
        ],
        "expected": true,
        "name": "Relay → Broker 발행 연결"
      },
      {
        "input": [
          {
            "kind": "minCount",
            "nodes": 6,
            "edges": 5
          }
        ],
        "expected": true,
        "name": "6개 노드 · 5개 간선 완전성"
      }
    ],
    "specKind": "diagram",
    "adr": {
      "scenario": "주문 DB에 INSERT 커밋 직후 Kafka 발행 코드 실행 전에 프로세스가 재시작되어 결제 완료 이벤트가 유실되었습니다.",
      "prompt": "DB 상태 변경과 이벤트 발행의 원자성(Atomicity)을 보장하는 표준 아키텍처 패턴은?",
      "options": [
        {
          "id": "dual_write",
          "label": "A. 애플리케이션 코드에서 DB 커밋 직후 try-catch로 브로커 직접 발행",
          "recommended": false,
          "critique": "네트워크 단절이나 프로세스 크래시 시 DB와 브로커 상태가 영구 불일치(Dual-Write Anomaly)합니다."
        },
        {
          "id": "outbox",
          "label": "B. 동일 로컬 DB 트랜잭션에 Outbox 테이블을 함께 기록하고 Relay가 Polling/CDC로 브로커에 전달",
          "recommended": true,
          "critique": "정확합니다! 단일 DB ACID 트랜잭션으로 원자성을 확보하고 Relay가 최소 1회(At-least-once) 발행을 보장합니다."
        }
      ]
    }
  },
  {
    "id": "spec_prac_flow_llm_guardrail_gateway",
    "title": "엔터프라이즈 AI 게이트웨이 PII 가드레일 & 폴백 라우팅",
    "tier": 2,
    "level": "intermediate",
    "track": "spec",
    "category": "AI Infra Topology",
    "complexity": {
      "time": "Arch",
      "space": "Live SVG"
    },
    "description": "사내 요청이 외부 LLM으로 나가기 전 Guardrail에서 PII 마스킹과 캐시 조회를 거치고, 주 모델 장애 시 점선 폴백 모델로 우회하는 토폴로지를 설계합니다.",
    "explanation": {
      "summary": "Client → Guardrail → Gateway 중심 경로에 Semantic Cache와 Primary/Fallback 듀얼 LLM 엔드포인트를 결합한 실무 AI 게이트웨이 아키텍처입니다.",
      "keyConcepts": [
        "AI Gateway Pattern",
        "PII Guardrail 전처리",
        "Multi-LLM Failover (-.->)",
        "Semantic Cache"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "flowchart LR",
          "explain": "좌→우 방향의 AI 게이트웨이 토폴로지를 시작합니다."
        },
        {
          "line": 2,
          "code": "Client[Internal App] -->|Prompt| Guard(PII Guardrail)",
          "explain": "내부 앱의 모든 프롬프트가 가장 먼저 PII 가드레일을 통과합니다."
        },
        {
          "line": 3,
          "code": "Guard -->|Sanitized| GW{AI Gateway}",
          "explain": "비식별화·인젝션 검사를 마친 안전한 프롬프트만 게이트웨이 라우터로 전달됩니다."
        },
        {
          "line": 4,
          "code": "GW -->|Lookup| Cache[(Semantic Cache)]",
          "explain": "게이트웨이가 반복 질의 비용 절감을 위해 시맨틱 캐시를 조회합니다."
        },
        {
          "line": 5,
          "code": "GW -->|Route| Primary[Primary LLM]",
          "explain": "캐시 미스 시 주력 고성능 LLM으로 요청을 라우팅합니다."
        },
        {
          "line": 6,
          "code": "GW -.->|429 Failover| Fallback[Fallback LLM]",
          "explain": "주 모델 쿼터 초과(429)나 장애 시 점선 경로로 대체 LLM에 자동 폴백합니다."
        }
      ],
      "complexity": {
        "time": "Arch",
        "timeWhy": "가드레일 검열·캐시·주 모델 및 장애 폴백 경로를 실시간 검증합니다.",
        "space": "Live SVG",
        "spaceWhy": "5개 AI 게이트웨이 컴포넌트를 실시간 SVG로 렌더링합니다."
      },
      "pitfalls": [
        "Guardrail을 Gateway 뒷단 일부 모델에만 붙이면 Fallback LLM으로 우회할 때 마스킹되지 않은 민감정보가 유출됩니다."
      ]
    },
    "audit": {
      "bugSummary": "AI가 앞단 PII Guardrail 검열 단계와 장애 대비 Fallback LLM 우회 경로를 모두 누락해 보안 및 가용성 요구사항을 위반했습니다.",
      "checklist": [
        "Client -> Guard -> GW 검열 선행 확인",
        "GW -> Primary 및 GW -.-> Fallback 이중화 확인"
      ],
      "focusLine": 6,
      "buggyCode": "flowchart LR\nClient[Internal App] -->|Prompt| GW{AI Gateway}\nGW -->|Route| Primary[Primary LLM]"
    },
    "entryPoint": "diagram",
    "code": "flowchart LR\nClient[Internal App] -->|Prompt| Guard(PII Guardrail)\nGuard -->|Sanitized| GW{AI Gateway}\nGW -->|Lookup| Cache[(Semantic Cache)]\nGW -->|Route| Primary[Primary LLM]\nGW -.->|429 Failover| Fallback[Fallback LLM]",
    "skeleton": "flowchart LR\nClient[Internal App] -->|Prompt| ____\nGuard -->|Sanitized| GW{AI Gateway}\nGW -->|Lookup| Cache[(Semantic Cache)]\nGW -->|Route| Primary[Primary LLM]\nGW -.->|429 Failover| ____",
    "tests": [
      {
        "input": [
          {
            "kind": "edge",
            "from": "Client",
            "to": "Guard"
          }
        ],
        "expected": true,
        "name": "Client → Guard 선행 가드레일 통과"
      },
      {
        "input": [
          {
            "kind": "edge",
            "from": "Guard",
            "to": "GW"
          }
        ],
        "expected": true,
        "name": "Guard → GW 정제 프롬프트 전달"
      },
      {
        "input": [
          {
            "kind": "edge",
            "from": "GW",
            "to": "Primary"
          }
        ],
        "expected": true,
        "name": "GW → Primary 주 모델 라우팅"
      },
      {
        "input": [
          {
            "kind": "edge",
            "from": "GW",
            "to": "Fallback",
            "style": "-.->"
          }
        ],
        "expected": true,
        "name": "GW -.-> Fallback 점선 장애 우회"
      },
      {
        "input": [
          {
            "kind": "minCount",
            "nodes": 6,
            "edges": 5
          }
        ],
        "expected": true,
        "name": "6개 컴포넌트 · 5개 연결 완전성"
      }
    ],
    "specKind": "diagram",
    "adr": {
      "scenario": "사내 임직원이 고객 실명·주민번호가 담긴 문서를 외부 단일 LLM API로 직접 전송하다 보안 감사 지적과 429 쿼터 장애를 동시에 겪었습니다.",
      "prompt": "보안 통제(PII 차단)와 고가용성(모델 장애 우회)을 동시에 달성하는 AI 인프라 구조는?",
      "options": [
        {
          "id": "direct_sdk",
          "label": "A. 각 프론트엔드 앱에서 단일 벤더 LLM 엔드포인트로 직접 호출",
          "recommended": false,
          "critique": "API 키 노출과 PII 유출 통제가 불가능하며 벤더 429/503 장애 시 서비스 전체가 중단됩니다."
        },
        {
          "id": "ai_gateway",
          "label": "B. 중앙 AI Gateway 앞단에 PII Guardrail과 Cache를 두고 Primary 장애 시 Fallback LLM으로 점선 우회",
          "recommended": true,
          "critique": "정확합니다! 단일 진입점에서 민감정보를 비식별화하고 멀티 모델 폴백으로 무중단 응답을 보장합니다."
        }
      ]
    }
  }
]);
})(window);
