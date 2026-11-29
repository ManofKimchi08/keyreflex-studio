/**
 * KeyReflex Studio - 실무 · 기초 1줄 스니펫 연습 라이브러리 (160선)
 * - 전 문항 순수 표준 출력 ASCII (0x20~0x7E) & 한국어 핵심 설명 배지 제공
 * - 카테고리: basics(32), cli(32), sql(28), ts_web(28), py_sys(20), sec_regex(20)
 */
(function (global) {
  'use strict';

  global.CODE_SNIPPETS_LIBRARY = [
    // =========================================================================
    // 1. basics: 기초 구문 (32선 — JS 12, Python 10, C99 6, CSS/HTML 4)
    // =========================================================================
    { id: 'snip_bas_js_01', category: 'basics', lang: 'JS', title: '배열 요소를 새 배열로 변환 (map)', text: 'const names = users.map((user) => user.name.trim());' },
    { id: 'snip_bas_js_02', category: 'basics', lang: 'JS', title: '조건을 만족하는 요소 필터링 (filter)', text: 'const activeItems = items.filter((item) => item.enabled && item.stock > 0);' },
    { id: 'snip_bas_js_03', category: 'basics', lang: 'JS', title: 'ID로 첫 번째 일치 항목 찾기 (find)', text: 'const target = records.find((row) => row.id === targetId) ?? null;' },
    { id: 'snip_bas_js_04', category: 'basics', lang: 'JS', title: '배열 합계 누적 계산 (reduce)', text: 'const total = prices.reduce((acc, price) => acc + price, 0);' },
    { id: 'snip_bas_js_05', category: 'basics', lang: 'JS', title: '권한 포함 여부 전체/일부 검사 (some/every)', text: 'const hasAdmin = roles.some((role) => role === "admin" || role === "owner");' },
    { id: 'snip_bas_js_06', category: 'basics', lang: 'JS', title: '객체 구조 분해와 기본값 할당', text: 'const { host = "127.0.0.1", port = 8080 } = serverConfig;' },
    { id: 'snip_bas_js_07', category: 'basics', lang: 'JS', title: '안전한 프로퍼티 접근과 널 병합 (??)', text: 'const nickname = session?.user?.nickname ?? "Guest";' },
    { id: 'snip_bas_js_08', category: 'basics', lang: 'JS', title: '템플릿 리터럴로 로그 포맷팅', text: 'const msg = `[${level.toUpperCase()}] request=${reqId} took ${ms}ms`;' },
    { id: 'snip_bas_js_09', category: 'basics', lang: 'JS', title: '객체 키-값 쌍 순회 배열 생성', text: 'const pairs = Object.entries(counts).sort((a, b) => b[1] - a[1]);' },
    { id: 'snip_bas_js_10', category: 'basics', lang: 'JS', title: 'Set으로 배열 중복 제거 (순서 보존)', text: 'const uniqueTags = [...new Set(rawTags.map((t) => t.toLowerCase()))];' },
    { id: 'snip_bas_js_11', category: 'basics', lang: 'JS', title: '고정 크기 인덱스 배열 생성 (Array.from)', text: 'const buckets = Array.from({ length: 10 }, (_, idx) => idx * 10);' },
    { id: 'snip_bas_js_12', category: 'basics', lang: 'JS', title: '복수 비동기 작업 병렬 대기 (Promise.all)', text: 'const [profile, orders] = await Promise.all([getProfile(id), getOrders(id)]);' },

    { id: 'snip_bas_py_01', category: 'basics', lang: 'Python', title: '조건부 리스트 컴프리헨션', text: 'valid_ids = [item.id for item in items if item.active and item.score >= 80]' },
    { id: 'snip_bas_py_02', category: 'basics', lang: 'Python', title: '딕셔너리 컴프리헨션으로 매핑', text: 'index_by_name = {user["name"]: idx for idx, user in enumerate(users)}' },
    { id: 'snip_bas_py_03', category: 'basics', lang: 'Python', title: '1부터 시작하는 인덱스와 값 순회', text: 'for line_no, raw_line in enumerate(lines, start=1): print(line_no, raw_line)' },
    { id: 'snip_bas_py_04', category: 'basics', lang: 'Python', title: '두 시퀀스를 쌍으로 묶어 사전 생성', text: 'env_map = dict(zip(header_keys, row_values, strict=True))' },
    { id: 'snip_bas_py_05', category: 'basics', lang: 'Python', title: 'f-string 소수점 자릿수 포맷', text: 'summary = f"avg={mean_ms:.2f}ms, rate={ok_count / total:.1%}"' },
    { id: 'snip_bas_py_06', category: 'basics', lang: 'Python', title: 'dict.get()으로 안전하게 빈도 누적', text: 'freq[token] = freq.get(token, 0) + 1' },
    { id: 'snip_bas_py_07', category: 'basics', lang: 'Python', title: '다중 기준 정렬 (lambda 키)', text: 'ranked = sorted(tasks, key=lambda t: (-t["priority"], t["created_at"]))' },
    { id: 'snip_bas_py_08', category: 'basics', lang: 'Python', title: '컨텍스트 매니저로 UTF-8 파일 읽기', text: 'with open("events.log", mode="r", encoding="utf-8") as fp: data = fp.read()' },
    { id: 'snip_bas_py_09', category: 'basics', lang: 'Python', title: '튜플 타입 검사로 숫자형 방어', text: 'is_num = isinstance(value, (int, float)) and not isinstance(value, bool)' },
    { id: 'snip_bas_py_10', category: 'basics', lang: 'Python', title: '공백 정리 후 쉼표 문자열 결합', text: 'csv_line = ", ".join(word.strip() for word in words if word.strip())' },

    { id: 'snip_bas_c_01', category: 'basics', lang: 'C99', title: '배열 원소 개수 컴파일 타임 계산', text: 'size_t count = sizeof(samples) / sizeof(samples[0]);' },
    { id: 'snip_bas_c_02', category: 'basics', lang: 'C99', title: '널 문자까지 순회하는 문자열 루프', text: 'for (size_t i = 0; str[i] != \'\\0\'; i++) { if (str[i] == target) hits++; }' },
    { id: 'snip_bas_c_03', category: 'basics', lang: 'C99', title: '포인터 역참조를 이용한 두 변수 스왑', text: 'int tmp = *left; *left = *right; *right = tmp;' },
    { id: 'snip_bas_c_04', category: 'basics', lang: 'C99', title: '특정 비트 플래그 활성화 여부 검사', text: 'bool is_ready = (status_flags & (1u << bit_pos)) != 0u;' },
    { id: 'snip_bas_c_05', category: 'basics', lang: 'C99', title: '버퍼 크기를 제한한 안전 문자열 포맷', text: 'int written = snprintf(out_buf, sizeof(out_buf), "err=%d", err_code);' },
    { id: 'snip_bas_c_06', category: 'basics', lang: 'C99', title: '삼항 연산자를 이용한 [lo, hi] 클램프', text: 'int clamped = (val < lo) ? lo : ((val > hi) ? hi : val);' },

    { id: 'snip_bas_web_01', category: 'basics', lang: 'CSS', title: '수평 양끝 정렬 Flex 컨테이너', text: 'display: flex; align-items: center; justify-content: space-between; gap: 12px;' },
    { id: 'snip_bas_web_02', category: 'basics', lang: 'CSS', title: '균등 3열 반응형 CSS Grid 선언', text: 'display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px;' },
    { id: 'snip_bas_web_03', category: 'basics', lang: 'CSS', title: 'border-box 전역 박스 모델 초기화', text: '*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }' },
    { id: 'snip_bas_web_04', category: 'basics', lang: 'CSS', title: '접근성 속성이 포함된 기본 버튼 마크업', text: '<button type="button" class="nav-btn" aria-expanded="false">Settings</button>' },

    // =========================================================================
    // 2. cli: Git · Docker · K8s · Linux CLI (32선 — Git 11, Container/K8s 11, Shell 10)
    // =========================================================================
    { id: 'snip_cli_git_01', category: 'cli', lang: 'Git', title: '새 기능 브랜치 생성 및 즉시 전환', text: 'git switch -c feat/rate-limiter' },
    { id: 'snip_cli_git_02', category: 'cli', lang: 'Git', title: '작업 트리 간결 상태 및 브랜치 확인', text: 'git status -sb' },
    { id: 'snip_cli_git_03', category: 'cli', lang: 'Git', title: '스테이지(Index)에 올라간 변경분 검토', text: 'git diff --staged --stat' },
    { id: 'snip_cli_git_04', category: 'cli', lang: 'Git', title: '잘못 스테이징한 파일만 언스테이지', text: 'git restore --staged config/local.json' },
    { id: 'snip_cli_git_05', category: 'cli', lang: 'Git', title: '메시지 유지한 채 직전 커밋 수정', text: 'git commit --amend --no-edit' },
    { id: 'snip_cli_git_06', category: 'cli', lang: 'Git', title: '추적 안 된 파일까지 설명 붙여 임시 보관', text: 'git stash push -u -m "wip: cache fallback"' },
    { id: 'snip_cli_git_07', category: 'cli', lang: 'Git', title: '최근 3개 커밋 인터랙티브 정리', text: 'git rebase -i HEAD~3' },
    { id: 'snip_cli_git_08', category: 'cli', lang: 'Git', title: '브랜치 히스토리 한 줄 그래프 조회', text: 'git log --oneline --graph --decorate -n 12' },
    { id: 'snip_cli_git_09', category: 'cli', lang: 'Git', title: '특정 커밋만 현재 브랜치로 이식', text: 'git cherry-pick -x 9f4a2c1' },
    { id: 'snip_cli_git_10', category: 'cli', lang: 'Git', title: 'HEAD 이동 복구용 reflog 최근 8건 확인', text: 'git reflog -n 8 --date=relative' },
    { id: 'snip_cli_git_11', category: 'cli', lang: 'Git', title: '미추적 파일 삭제 전 dry-run 미리보기', text: 'git clean -fdn' },

    { id: 'snip_cli_dkr_01', category: 'cli', lang: 'Docker', title: '버전 태그를 붙여 이미지 빌드', text: 'docker build -t api-gateway:1.4.0 -f Dockerfile .' },
    { id: 'snip_cli_dkr_02', category: 'cli', lang: 'Docker', title: '종료 후 자동 삭제 + 포트·env 지정 실행', text: 'docker run --rm -p 8080:8080 --env-file .env api-gateway:1.4.0' },
    { id: 'snip_cli_dkr_03', category: 'cli', lang: 'Docker', title: 'Compose 서비스 백그라운드 재빌드 기동', text: 'docker compose up -d --build --remove-orphans' },
    { id: 'snip_cli_dkr_04', category: 'cli', lang: 'Docker', title: '특정 서비스 최근 100줄 실시간 로그 추적', text: 'docker compose logs -f --tail=100 auth-service' },
    { id: 'snip_cli_dkr_05', category: 'cli', lang: 'Docker', title: '실행 중인 DB 컨테이너 셸 접속', text: 'docker exec -it postgres-db psql -U appuser -d prod' },
    { id: 'snip_cli_dkr_06', category: 'cli', lang: 'Docker', title: '사용하지 않는 댕글링 이미지·볼륨 정리', text: 'docker system prune -f --volumes' },

    { id: 'snip_cli_k8s_01', category: 'cli', lang: 'K8s', title: '프로덕션 파드 상태와 배치 노드 조회', text: 'kubectl get pods -n prod -o wide' },
    { id: 'snip_cli_k8s_02', category: 'cli', lang: 'K8s', title: '이전 종료 컨테이너 크래시 로그 확인', text: 'kubectl logs deploy/billing-api -n prod --previous --tail=80' },
    { id: 'snip_cli_k8s_03', category: 'cli', lang: 'K8s', title: '배포 롤아웃 진행 완료 여부 대기', text: 'kubectl rollout status deploy/billing-api -n prod --timeout=120s' },
    { id: 'snip_cli_k8s_04', category: 'cli', lang: 'K8s', title: '장애 발생 시 직전 정상 리비전으로 롤백', text: 'kubectl rollout undo deploy/billing-api -n prod' },
    { id: 'snip_cli_k8s_05', category: 'cli', lang: 'K8s', title: '로컬 포트를 클러스터 Redis 서비스에 포워딩', text: 'kubectl port-forward svc/redis-master 6379:6379 -n staging' },

    { id: 'snip_cli_sh_01', category: 'cli', lang: 'Shell', title: 'JSON 본문으로 API POST 요청 및 실패 감지', text: 'curl -fsSL -X POST -H "Content-Type: application/json" -d \'{"ping":1}\'' },
    { id: 'snip_cli_sh_02', category: 'cli', lang: 'Shell', title: '응답 헤더만 확인해 캐시·보안 헤더 점검', text: 'curl -sI https://api.example.com/health | head -n 10' },
    { id: 'snip_cli_sh_03', category: 'cli', lang: 'Shell', title: 'jq로 활성 항목의 ID만 원시 텍스트 추출', text: 'jq -r \'.items[] | select(.active == true) | .id\' report.json' },
    { id: 'snip_cli_sh_04', category: 'cli', lang: 'Shell', title: 'ripgrep으로 node_modules 제외 빠른 패턴 검색', text: 'rg -n --hidden -g "!node_modules" "traceparent" src/' },
    { id: 'snip_cli_sh_05', category: 'cli', lang: 'Shell', title: '7일 지난 오래된 .log 파일만 선별 삭제', text: 'find ./logs -type f -name "*.log" -mtime +7 -delete' },
    { id: 'snip_cli_sh_06', category: 'cli', lang: 'Shell', title: '설정·스크립트 디렉터리 gzip 아카이브 압축', text: 'tar -czf release-config.tar.gz config/ scripts/ .env.example' },
    { id: 'snip_cli_sh_07', category: 'cli', lang: 'Shell', title: 'SSH 개인키 최소 권한(소유자만 읽기) 설정', text: 'chmod 600 ~/.ssh/id_ed25519 && ssh -i ~/.ssh/id_ed25519 ops@10.0.1.24' },
    { id: 'snip_cli_sh_08', category: 'cli', lang: 'Shell', title: '디스크 점유 상위 10개 디렉터리 크기 정렬', text: 'du -sh * | sort -hr | head -n 10' },
    { id: 'snip_cli_sh_09', category: 'cli', lang: 'Shell', title: '특정 TCP 포트를 점유 중인 프로세스 PID 조회', text: 'lsof -nP -iTCP:8080 -sTCP:LISTEN' },
    { id: 'snip_cli_sh_10', category: 'cli', lang: 'Shell', title: '실시간 시스템 서비스 로그 최근 50줄 추적', text: 'journalctl -u worker-queue.service -n 50 -f --no-pager' },

    // =========================================================================
    // 3. sql: SQL 쿼리 · 윈도우 함수 · 인덱스 · 트랜잭션 (28선)
    // =========================================================================
    { id: 'snip_sql_01', category: 'sql', lang: 'SQL', title: '활성 사용자 최신 가입순 20건 페이지네이션', text: 'SELECT id, email, created_at FROM users WHERE active = TRUE ORDER BY id DESC LIMIT 20;' },
    { id: 'snip_sql_02', category: 'sql', lang: 'SQL', title: '중복 제거된 국가 코드 알파벳순 조회', text: 'SELECT DISTINCT country_code FROM accounts WHERE country_code IS NOT NULL ORDER BY 1;' },
    { id: 'snip_sql_03', category: 'sql', lang: 'SQL', title: '범위(BETWEEN)와 상태 목록(IN) 복합 조건', text: 'SELECT id, total FROM orders WHERE status IN (\'PAID\', \'SHIPPED\') AND total BETWEEN 100 AND 500;' },
    { id: 'snip_sql_04', category: 'sql', lang: 'SQL', title: 'NULL 안전 기본값 대체 (COALESCE)', text: 'SELECT id, COALESCE(display_name, username, \'Anonymous\') AS label FROM users;' },
    { id: 'snip_sql_05', category: 'sql', lang: 'SQL', title: '0 나눗셈 방지 함수 (NULLIF)', text: 'SELECT route, ROUND(errors * 100.0 / NULLIF(requests, 0), 2) AS err_pct FROM stats;' },
    { id: 'snip_sql_06', category: 'sql', lang: 'SQL', title: '조건부 집계로 성공/실패 건수 1스캔 산출', text: 'SELECT COUNT(*) AS total, SUM(CASE WHEN ok THEN 1 ELSE 0 END) AS ok_cnt FROM jobs;' },
    { id: 'snip_sql_07', category: 'sql', lang: 'SQL', title: 'INNER JOIN으로 주문과 고객 정보 결합', text: 'SELECT o.id, u.email, o.amount FROM orders o INNER JOIN users u ON u.id = o.user_id;' },
    { id: 'snip_sql_08', category: 'sql', lang: 'SQL', title: 'LEFT JOIN Anti-Join으로 주문 이력 없는 회원 탐색', text: 'SELECT u.id, u.email FROM users u LEFT JOIN orders o ON o.user_id = u.id WHERE o.id IS NULL;' },
    { id: 'snip_sql_09', category: 'sql', lang: 'SQL', title: 'GROUP BY 후 HAVING으로 5회 이상 주문 필터', text: 'SELECT user_id, COUNT(*) AS cnt FROM orders GROUP BY user_id HAVING COUNT(*) >= 5;' },
    { id: 'snip_sql_10', category: 'sql', lang: 'SQL', title: '부서별 연봉 상위 랭킹 (ROW_NUMBER)', text: 'SELECT dept_id, emp_id, ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rn FROM emp;' },
    { id: 'snip_sql_11', category: 'sql', lang: 'SQL', title: '동점자 동일 순위 부여 (DENSE_RANK)', text: 'SELECT player_id, score, DENSE_RANK() OVER (ORDER BY score DESC) AS rank FROM leaderboard;' },
    { id: 'snip_sql_12', category: 'sql', lang: 'SQL', title: '직전 행 값과 비교하는 LAG 윈도우 함수', text: 'SELECT day, revenue, revenue - LAG(revenue, 1, 0) OVER (ORDER BY day) AS delta FROM daily_sales;' },
    { id: 'snip_sql_13', category: 'sql', lang: 'SQL', title: '최근 7개 행 이동 평균 프레임 계산', text: 'SELECT ts, AVG(latency_ms) OVER (ORDER BY ts ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) FROM metrics;' },
    { id: 'snip_sql_14', category: 'sql', lang: 'SQL', title: 'CTE(WITH)로 최근 7일 활성 사용자 분리 집계', text: 'WITH recent AS (SELECT DISTINCT user_id FROM events WHERE created_at >= NOW() - INTERVAL \'7 days\') SELECT COUNT(*) FROM recent;' },
    { id: 'snip_sql_15', category: 'sql', lang: 'SQL', title: 'EXISTS 반조인으로 대용량 IN 서브쿼리 대체', text: 'SELECT id, name FROM orgs o WHERE EXISTS (SELECT 1 FROM members m WHERE m.org_id = o.id AND m.active);' },
    { id: 'snip_sql_16', category: 'sql', lang: 'SQL', title: '충돌 시 갱신하는 PostgreSQL UPSERT', text: 'INSERT INTO kv_store (k, v) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET v = EXCLUDED.v, updated_at = NOW();' },
    { id: 'snip_sql_17', category: 'sql', lang: 'SQL', title: '워커 락 경합 없는 대기 작업 1건 선점 (SKIP LOCKED)', text: 'SELECT id FROM job_queue WHERE status = \'PENDING\' ORDER BY run_at LIMIT 1 FOR UPDATE SKIP LOCKED;' },
    { id: 'snip_sql_18', category: 'sql', lang: 'SQL', title: '상태 원자적 전이 후 갱신된 행 즉시 반환', text: 'UPDATE jobs SET status = \'RUNNING\', locked_at = NOW() WHERE id = $1 AND status = \'PENDING\' RETURNING *;' },
    { id: 'snip_sql_19', category: 'sql', lang: 'SQL', title: '만료된 세션 레코드 배치 정리', text: 'DELETE FROM sessions WHERE expires_at < NOW() - INTERVAL \'1 day\';' },
    { id: 'snip_sql_20', category: 'sql', lang: 'SQL', title: '무중단(CONCURRENTLY) 복합 인덱스 생성', text: 'CREATE INDEX CONCURRENTLY idx_orders_user_created ON orders (user_id, created_at DESC);' },
    { id: 'snip_sql_21', category: 'sql', lang: 'SQL', title: '조건부 Partial Index로 활성 대기 작업만 색인', text: 'CREATE INDEX idx_jobs_pending ON jobs (run_at) WHERE status = \'PENDING\';' },
    { id: 'snip_sql_22', category: 'sql', lang: 'SQL', title: '실행 계획·실제 소요·버퍼 히트 동시 분석', text: 'EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM orders WHERE user_id = 42 ORDER BY created_at DESC LIMIT 10;' },
    { id: 'snip_sql_23', category: 'sql', lang: 'SQL', title: '잔액 음수 차단을 위한 CHECK 제약 추가', text: 'ALTER TABLE wallets ADD CONSTRAINT chk_wallets_non_neg CHECK (balance >= 0);' },
    { id: 'snip_sql_24', category: 'sql', lang: 'SQL', title: '일별 이벤트 버킷 그룹화 (DATE_TRUNC)', text: 'SELECT DATE_TRUNC(\'day\', created_at) AS bucket, COUNT(*) FROM audit_logs GROUP BY 1 ORDER BY 1 DESC;' },
    { id: 'snip_sql_25', category: 'sql', lang: 'SQL', title: 'JSONB 필드 추출 및 텍스트 비교', text: 'SELECT id, payload->>\'eventType\' AS kind FROM webhook_logs WHERE payload @> \'{"env":"prod"}\';' },
    { id: 'snip_sql_26', category: 'sql', lang: 'SQL', title: '그룹 내 문자열 구분자 결합 (STRING_AGG)', text: 'SELECT team_id, STRING_AGG(email, \', \' ORDER BY email) AS members FROM users GROUP BY team_id;' },
    { id: 'snip_sql_27', category: 'sql', lang: 'SQL', title: '트랜잭션 격리 수준 SERIALIZABLE 시작', text: 'BEGIN TRANSACTION ISOLATION LEVEL SERIALIZABLE;' },
    { id: 'snip_sql_28', category: 'sql', lang: 'SQL', title: '커서(Keyset) 기반 페이지네이션으로 OFFSET O(N) 회피', text: 'SELECT id, title FROM posts WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 25;' },

    // =========================================================================
    // 4. ts_web: TypeScript · 모던 Web API · React 훅 (28선)
    // =========================================================================
    { id: 'snip_ts_01', category: 'ts_web', lang: 'TypeScript', title: '민감 필드를 제외한 공개 DTO 타입 (Omit)', text: 'type PublicUser = Omit<UserRecord, "passwordHash" | "refreshToken">;' },
    { id: 'snip_ts_02', category: 'ts_web', lang: 'TypeScript', title: '목록 응답용 경량 필드만 추출 (Pick)', text: 'type UserSummary = Pick<UserRecord, "id" | "email" | "role">;' },
    { id: 'snip_ts_03', category: 'ts_web', lang: 'TypeScript', title: '부분 수정용 읽기 전용 패치 타입 (Partial/Readonly)', text: 'type ConfigPatch = Partial<Readonly<ServiceConfig>>;' },
    { id: 'snip_ts_04', category: 'ts_web', lang: 'TypeScript', title: '키-값 딕셔너리 계약 선언 (Record)', text: 'type FeatureFlags = Record<"newCheckout" | "auditLog" | "darkUi", boolean>;' },
    { id: 'snip_ts_05', category: 'ts_web', lang: 'TypeScript', title: '팩토리 함수 반환 타입 자동 추론 (ReturnType)', text: 'type StoreSnapshot = ReturnType<typeof createAppStore>;' },
    { id: 'snip_ts_06', category: 'ts_web', lang: 'TypeScript', title: '함수 첫 번째 인자 타입 추출 (Parameters)', text: 'type FetchInit = Parameters<typeof fetch>[1];' },
    { id: 'snip_ts_07', category: 'ts_web', lang: 'TypeScript', title: 'null/undefined를 제거하는 사용자 정의 타입 가드', text: 'function isPresent<T>(val: T | null | undefined): val is T { return val != null; }' },
    { id: 'snip_ts_08', category: 'ts_web', lang: 'TypeScript', title: '판별 가능한 유니온 Result<T, E> 패턴', text: 'type Result<T, E = Error> = { ok: true; data: T } | { ok: false; error: E };' },
    { id: 'snip_ts_09', category: 'ts_web', lang: 'TypeScript', title: '리터럴 고정 상수 객체 선언 (as const)', text: 'const ROUTES = { home: "/", codelab: "/codelab", settings: "/settings" } as const;' },
    { id: 'snip_ts_10', category: 'ts_web', lang: 'TypeScript', title: '타입 추론 유지 + 스키마 검증 (satisfies)', text: 'const clientOpts = { retries: 3, timeoutMs: 2500 } satisfies HttpClientOptions;' },
    { id: 'snip_ts_11', category: 'ts_web', lang: 'TypeScript', title: '제네릭 키 제약 함수 (extends keyof)', text: 'function pluck<T, K extends keyof T>(obj: T, key: K): T[K] { return obj[key]; }' },
    { id: 'snip_ts_12', category: 'ts_web', lang: 'TypeScript', title: 'switch 분기 완전성(Exhaustiveness) 컴파일 검사', text: 'function assertNever(x: never): never { throw new Error(`Unhandled case: ${x}`); }' },
    { id: 'snip_ts_13', category: 'ts_web', lang: 'TypeScript', title: 'Nullable 제거 후 배열 정밀 좁히기', text: 'const cleanList: string[] = rawItems.filter((item): item is string => typeof item === "string");' },
    { id: 'snip_ts_14', category: 'ts_web', lang: 'TypeScript', title: '불변 readonly 튜플 반환 타입 정의', text: 'type ParseOutcome = readonly [parsedCount: number, warnings: readonly string[]];' },

    { id: 'snip_web_01', category: 'ts_web', lang: 'Web API', title: 'AbortSignal.timeout으로 HTTP 요청 타임아웃 강제', text: 'const res = await fetch(endpoint, { signal: AbortSignal.timeout(5000) });' },
    { id: 'snip_web_02', category: 'ts_web', lang: 'Web API', title: '문자열 결합 대신 URL 생성자로 안전한 경로 조립', text: 'const apiUrl = new URL("/v1/metrics", "https://api.example.com");' },
    { id: 'snip_web_03', category: 'ts_web', lang: 'Web API', title: 'URLSearchParams로 쿼리스트링 안전 인코딩', text: 'const query = new URLSearchParams({ page: "1", sort: "desc", q: term }).toString();' },
    { id: 'snip_web_04', category: 'ts_web', lang: 'Web API', title: '일부 실패를 허용하는 병렬 배치 (allSettled)', text: 'const outcomes = await Promise.allSettled(urls.map((u) => fetch(u).then((r) => r.json())));' },
    { id: 'snip_web_05', category: 'ts_web', lang: 'Web API', title: '표준 브라우저 내장 깊은 복사 (structuredClone)', text: 'const nextDraft = structuredClone(currentSettings);' },
    { id: 'snip_web_06', category: 'ts_web', lang: 'Web API', title: '충돌 없는 암호학적 UUID v4 요청 ID 발급', text: 'const correlationId = crypto.randomUUID();' },
    { id: 'snip_web_07', category: 'ts_web', lang: 'Web API', title: '다국어 통화/숫자 포맷터 (Intl.NumberFormat)', text: 'const wonText = new Intl.NumberFormat("ko-KR", { style: "currency", currency: "KRW" }).format(price);' },
    { id: 'snip_web_08', category: 'ts_web', lang: 'Web API', title: 'localStorage 읽기 시 JSON 파싱 예외 방어', text: 'const saved = (() => { try { return JSON.parse(localStorage.getItem(KEY) ?? "null"); } catch { return null; } })();' },
    { id: 'snip_web_09', category: 'ts_web', lang: 'Web API', title: 'React useEffect 타이머 정리(Cleanup) 함수', text: 'useEffect(() => { const id = setInterval(onTick, 1000); return () => clearInterval(id); }, [onTick]);' },
    { id: 'snip_web_10', category: 'ts_web', lang: 'Web API', title: 'React useMemo로 파생 필터 목록 메모이제이션', text: 'const visible = useMemo(() => rows.filter((r) => r.level === filter), [rows, filter]);' },
    { id: 'snip_web_11', category: 'ts_web', lang: 'Web API', title: 'React useCallback으로 안정적 핸들러 유지', text: 'const handleSelect = useCallback((id: string) => setActiveId(id), []);' },
    { id: 'snip_web_12', category: 'ts_web', lang: 'Web API', title: 'DOM 요소 가시성 관찰자 생성 및 해제', text: 'const io = new IntersectionObserver((entries) => { if (entries[0]?.isIntersecting) loadMore(); });' },
    { id: 'snip_web_13', category: 'ts_web', lang: 'Web API', title: '고해상도 모노토닉 경과 시간 계측', text: 'const elapsedMs = Math.round((performance.now() - startedAt) * 10) / 10;' },
    { id: 'snip_web_14', category: 'ts_web', lang: 'Web API', title: '컴포넌트 간 느슨한 결합 CustomEvent 발행', text: 'window.dispatchEvent(new CustomEvent("theme:changed", { detail: { theme: nextTheme } }));' },

    // =========================================================================
    // 5. py_sys: Python 서버 · Go · Rust 실무 관용구 (20선 — Python 14, Go 4, Rust 2)
    // =========================================================================
    { id: 'snip_py_01', category: 'py_sys', lang: 'Python', title: '비동기 예외 격리 동시 실행 (asyncio.gather)', text: 'results = await asyncio.gather(*(fetch_one(u) for u in urls), return_exceptions=True)' },
    { id: 'snip_py_02', category: 'py_sys', lang: 'Python', title: '코루틴 응답 타임아웃 상한 적용 (wait_for)', text: 'payload = await asyncio.wait_for(client.fetch_json(url), timeout=3.0)' },
    { id: 'snip_py_03', category: 'py_sys', lang: 'Python', title: 'pathlib으로 중첩 디렉터리 멱등 생성', text: 'Path("artifacts/reports").mkdir(parents=True, exist_ok=True)' },
    { id: 'snip_py_04', category: 'py_sys', lang: 'Python', title: 'Counter로 빈도 상위 5개 토큰 추출', text: 'top_tokens = Counter(word.lower() for word in words).most_common(5)' },
    { id: 'snip_py_05', category: 'py_sys', lang: 'Python', title: 'defaultdict(list)로 키별 그룹 누적', text: 'by_tenant = defaultdict(list); [by_tenant[ev["org"]].append(ev) for ev in events]' },
    { id: 'snip_py_06', category: 'py_sys', lang: 'Python', title: '불변·저메모리 데이터 클래스 데코레이터', text: '@dataclass(frozen=True, slots=True)' },
    { id: 'snip_py_07', category: 'py_sys', lang: 'Python', title: '인자 결과 캐싱 (LRU Cache 256슬롯)', text: '@functools.lru_cache(maxsize=256)' },
    { id: 'snip_py_08', category: 'py_sys', lang: 'Python', title: '파일 미존재 예외만 조용히 무시하며 삭제', text: 'with contextlib.suppress(FileNotFoundError): os.remove(temp_lock_path)' },
    { id: 'snip_py_09', category: 'py_sys', lang: 'Python', title: '정렬된 구간 테이블 이진 탐색 삽입 위치', text: 'bucket_idx = bisect.bisect_left(latency_thresholds, measured_ms)' },
    { id: 'snip_py_10', category: 'py_sys', lang: 'Python', title: '한글 보존 + 공백 압축 직렬화 (json.dumps)', text: 'wire_json = json.dumps(record, ensure_ascii=False, separators=(",", ":"))' },
    { id: 'snip_py_11', category: 'py_sys', lang: 'Python', title: '환경 변수 정수 파싱 및 기본값 폴백', text: 'port = int(os.environ.get("APP_PORT", "8080"))' },
    { id: 'snip_py_12', category: 'py_sys', lang: 'Python', title: '모듈 단위 표준 로거 생성', text: 'logger = logging.getLogger(__name__)' },
    { id: 'snip_py_13', category: 'py_sys', lang: 'Python', title: '제너레이터 스트림에서 N건씩 슬라이싱', text: 'batch = list(itertools.islice(stream_iter, 0, batch_size))' },
    { id: 'snip_py_14', category: 'py_sys', lang: 'Python', title: 'UTC 타임존 인식 ISO-8601 타임스탬프 생성', text: 'created_at = datetime.now(timezone.utc).isoformat(timespec="seconds")' },

    { id: 'snip_go_01', category: 'py_sys', lang: 'Go', title: '에러 컨텍스트 래핑 반환 (%w)', text: 'if err != nil { return fmt.Errorf("load config %s: %w", path, err) }' },
    { id: 'snip_go_02', category: 'py_sys', lang: 'Go', title: '요청별 타임아웃 컨텍스트 생성 및 누수 방지 해제', text: 'ctx, cancel := context.WithTimeout(r.Context(), 3*time.Second); defer cancel()' },
    { id: 'snip_go_03', category: 'py_sys', lang: 'Go', title: '뮤텍스 잠금 직후 defer Unlock으로 데드락 예방', text: 'mu.Lock(); defer mu.Unlock(); cache[key] = val' },
    { id: 'snip_go_04', category: 'py_sys', lang: 'Go', title: '리소스 정리 보장 및 닫기 에러 방어', text: 'defer func() { _ = resp.Body.Close() }()' },

    { id: 'snip_rs_01', category: 'py_sys', lang: 'Rust', title: '환경 변수 읽기 + 기본값 + 타입 파싱 전파', text: 'let port: u16 = std::env::var("PORT").unwrap_or_else(|_| "8080".into()).parse()?;' },
    { id: 'snip_rs_02', category: 'py_sys', lang: 'Rust', title: 'Option을 도메인 에러 Result로 즉시 변환', text: 'let user = repo.find_by_id(user_id).await?.ok_or(AppError::NotFound)?;' },

    // =========================================================================
    // 6. sec_regex: 보안 방어 · 암호 · HTTP 헤더 · 검증 정규식 (20선)
    // =========================================================================
    { id: 'snip_sec_01', category: 'sec_regex', lang: 'Security', title: 'Python 상수 시간 서명 비교 (타이밍 공격 차단)', text: 'is_valid = hmac.compare_digest(expected_mac.encode("utf-8"), given_mac.encode("utf-8"))' },
    { id: 'snip_sec_02', category: 'sec_regex', lang: 'Security', title: 'Node.js 상수 시간 버퍼 비교 (timingSafeEqual)', text: 'const matched = aBuf.length === bBuf.length && crypto.timingSafeEqual(aBuf, bBuf);' },
    { id: 'snip_sec_03', category: 'sec_regex', lang: 'Security', title: '256비트 URL-safe 암호학적 난수 토큰 생성', text: 'reset_token = secrets.token_urlsafe(32)' },
    { id: 'snip_sec_04', category: 'sec_regex', lang: 'Security', title: '웹훅 페이로드 HMAC-SHA256 서명 계산', text: 'const sig = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");' },
    { id: 'snip_sec_05', category: 'sec_regex', lang: 'Security', title: '파라미터 바인딩으로 SQL 인젝션 원천 차단', text: 'cursor.execute("SELECT id, role FROM users WHERE email = %s", (user_email,))' },
    { id: 'snip_sec_06', category: 'sec_regex', lang: 'Security', title: '업로드 파일명의 경로 탐색(../) 세그먼트 제거', text: 'const safeFileName = path.basename(String(req.query.file || "")).replace(/^\\.+/, "");' },
    { id: 'snip_sec_07', category: 'sec_regex', lang: 'Security', title: 'DOM XSS 방지를 위한 textContent 안전 대입', text: 'previewEl.textContent = untrustedInput;' },
    { id: 'snip_sec_08', category: 'sec_regex', lang: 'Security', title: '쿼리 파라미터 URL 인코딩으로 파라미터 변조 방지', text: 'const target = `/search?q=${encodeURIComponent(rawKeyword)}&page=1`;' },

    { id: 'snip_sec_09', category: 'sec_regex', lang: 'HTTP', title: 'HSTS 2년 + 서브도메인 HTTPS 접속 강제 헤더', text: 'Strict-Transport-Security: max-age=63072000; includeSubDomains; preload' },
    { id: 'snip_sec_10', category: 'sec_regex', lang: 'HTTP', title: '외부 스크립트 및 iframe 임베딩 차단 CSP 정책', text: 'Content-Security-Policy: default-src \'self\'; object-src \'none\'; frame-ancestors \'none\'' },
    { id: 'snip_sec_11', category: 'sec_regex', lang: 'HTTP', title: 'JS 접근·CSRF·비암호화 전송을 막는 보안 쿠키 속성', text: 'Set-Cookie: sid=opaque; Path=/; HttpOnly; Secure; SameSite=Strict' },
    { id: 'snip_sec_12', category: 'sec_regex', lang: 'HTTP', title: 'MIME 타입 스니핑 차단 응답 헤더', text: 'X-Content-Type-Options: nosniff' },

    { id: 'snip_reg_01', category: 'sec_regex', lang: 'Regex', title: 'ISO-8601 날짜 형식(YYYY-MM-DD) 엄격 검증', text: '/^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$/.test(dateStr)' },
    { id: 'snip_reg_02', category: 'sec_regex', lang: 'Regex', title: '시맨틱 버전(SemVer) MAJOR.MINOR.PATCH 검증', text: '/^v?(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)$/.test(tag)' },
    { id: 'snip_reg_03', category: 'sec_regex', lang: 'Regex', title: 'HTTP Bearer Authorization 토큰 형식 추출', text: 'const m = authHeader.match(/^Bearer\\s+([A-Za-z0-9._~+/-]+=*)$/);' },
    { id: 'snip_reg_04', category: 'sec_regex', lang: 'Regex', title: '소문자-하이픈 URL 슬러그 형식 검증', text: '/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)' },
    { id: 'snip_reg_05', category: 'sec_regex', lang: 'Regex', title: '3자리 또는 6자리 16진수 CSS HEX 색상 검증', text: '/^#(?:[0-9a-fA-F]{3}){1,2}$/.test(colorHex)' },
    { id: 'snip_reg_06', category: 'sec_regex', lang: 'Regex', title: '실용적인 기본 이메일 포맷 검증 정규식', text: '/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$/.test(email)' },
    { id: 'snip_reg_07', category: 'sec_regex', lang: 'Regex', title: 'IPv4 주소(0~255 옥텟 4개) 정밀 검증', text: '/^(?:(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)$/.test(ip)' },
    { id: 'snip_reg_08', category: 'sec_regex', lang: 'Regex', title: '연속 공백을 단일 공백으로 압축 정규화', text: 'const normalized = rawText.trim().replace(/\\s+/g, " ");' }
  ];
})(window);
