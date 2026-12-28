/**
 * KeyReflex Studio v2.2 — 확장 문장(한/영 테크·문학 220+), 긴 글(32편),
 * 스니펫 160선 한 줄 해설 카드, IDE/터미널 단축키 리플렉스(32선) 데이터 팩
 */
(function () {
  'use strict';

  const SNIPPET_DESCS = [
  "짧은 형식으로 작업 트리와 브랜치 상태를 한눈에 확인",
  "새 기능 브랜치를 생성하고 즉시 체크아웃 전환",
  "커밋 이력을 한 줄 그래프와 브랜치 태그로 최근 15개 조회",
  "스테이징(git add)된 변경사항의 파일별 추가·삭제 통계 요약",
  "규칙 기반(fix) 커밋 메시지로 스테이징 변경사항 저장",
  "최근 3개 커밋을 대화형 리베이스로 합치거나 순서 정리",
  "추적되지 않은 파일까지 포함해 작업 중 변경사항 임시 보관",
  "특정 커밋을 원본 해시 출처(-x)와 함께 현재 브랜치에 적용",
  "최근 커밋 1건을 취소하되 변경사항은 스테이징에 유지",
  "스테이징에 올라간 특정 파일을 HEAD 기준으로 언스테이징",
  "별도 폴더에 hotfix용 보조 작업 트리를 생성해 병렬 작업",
  "주석이 포함된 릴리즈 태그(annotated tag) 생성",
  "현재 디렉토리 Dockerfile로 버전 태그 이미지 빌드",
  "종료 시 자동 삭제되는 임시 Nginx 컨테이너를 8080 포트로 실행",
  "운영 Compose 파일 기준으로 백그라운드 빌드 및 기동",
  "api 서비스 최근 100줄 로그를 실시간 스트리밍 추적",
  "실행 중인 postgres 컨테이너 내부에 psql 대화형 셸 접속",
  "미사용 이미지·컨테이너·네트워크·볼륨을 일괄 정리",
  "production 네임스페이스 파드를 노드·IP 정보와 함께 조회",
  "auth-service 최근 10분 로그를 실시간으로 확인",
  "web-gateway 디플로이먼트 롤아웃 완료 여부 대기·점검",
  "문제가 생긴 web-gateway 배포를 직전 리비전으로 즉시 롤백",
  "클러스터 내부 Redis 6379 포트를 로컬 6379로 포워딩",
  "Kustomize 오버레이 디렉토리 구성을 클러스터에 선언적 반영",
  "Bearer 토큰 헤더를 붙여 API 헬스체크 엔드포인트 호출",
  "JSON 본문과 Content-Type 헤더를 담아 POST 웹훅 전송",
  "활성 상태 항목의 id와 role 필드를 탭 구분(TSV)으로 추출",
  ".git 제외 숨김 파일까지 포함해 TODO/FIXME 라인 번호 검색",
  "7일 이상 지난 .log 파일을 찾아 일괄 삭제",
  "오늘 날짜를 포함한 설정·마이그레이션 압축 백업 파일 생성",
  "TCP 8080 포트를 리슨 중인 프로세스와 PID 확인",
  "SSH 키 인증과 원격 DB(5432) 로컬 포트 포워딩 연결",
  "SSH authorized_keys 파일 권한을 소유자 읽기/쓰기(600)로 제한",
  "CSV 3번째 컬럼이 100 초과인 행들의 합계를 계산",
  "메모리 사용량 내림차순으로 상위 10개 프로세스 출력",
  "caddy 서비스 재시작 후 최근 50줄 저널 로그 즉시 점검",
  "브라우저·Node 콘솔에 문자열 메시지를 출력",
  "배열 원소들의 누적 합계를 reduce로 계산",
  "옵셔널 체이닝과 널 병합으로 기본 role 값을 안전하게 추출",
  "Set을 이용해 레코드 id 배열의 중복을 제거",
  "주문을 status 키 기준으로 그룹화한 객체 생성",
  "검색어를 안전하게 URL 인코딩하여 쿼리 문자열 조립",
  "5초 뒤 fetch 요청을 자동 취소하는 AbortController 타이머 설정",
  "취소 시그널(signal)을 포함한 POST 요청 전송",
  "HTTP 응답 실패(4xx/5xx) 시 상태 코드 포함 예외 발생",
  "개별 실패에 중단되지 않고 모든 비동기 작업 결과 수집",
  "중첩 객체·배열·Date를 안전하게 깊은 복사",
  "URL 쿼리 파라미터 객체를 직렬화 가능한 형태로 생성",
  "한국 원화(KRW) 통화 서식에 맞춰 숫자 포맷터 생성",
  "요소가 존재할 때만 click 이벤트 리스너 안전 등록",
  "연속 호출을 지연 병합하는 디바운스 고차 함수 정의",
  "숫자 값을 최소(min)~최대(max) 범위로 제한",
  "Web Crypto API로 충돌 없는 표준 UUID v4 생성",
  "null/undefined 값을 제외한 HTTP 헤더 쌍만 필터링",
  "성공/실패 분기를 판별할 수 있는 Discriminated Union 타입",
  "읽기 전용 status와 제네릭 payload를 갖는 API 응답 인터페이스",
  "User 타입에서 일부 필드만 선택해 모두 optional로 변환",
  "민감 필드(해시·토큰)를 제외한 공개 사용자 타입 정의",
  "이벤트 이름과 커스텀 핸들러를 매핑하는 레코드 타입",
  "공백 아닌 문자열 여부를 좁히는 TypeScript 타입 가드",
  "switch 분기 누락을 컴파일 타임에 검출하는 never 헬퍼",
  "리터럴 타입을 보존하면서 레코드 규약 만족 여부 검사",
  "비동기 함수의 최종 반환 타입을 추출하는 유틸리티 타입",
  "읽기 전용 배열의 첫 원소를 안전하게 반환하는 제네릭 함수",
  "만료 시각과 바이트 배열을 저장하는 캐시 Map 선언",
  "숫자형 count 상태와 갱신 함수를 선언하는 React 훅",
  "무거운 상태 업데이트를 저우선순위 전환으로 처리",
  "HTMLInputElement DOM 참조용 nullable ref 생성",
  "인터벌 등록 및 언마운트 시 clearInterval 정리 이펙트",
  "최소 점수 이상 항목만 메모이제이션하여 필터링",
  "자식 컴포넌트 리렌더 방지를 위한 콜백 메모이제이션",
  "ThemeContext 값을 읽고 기본값 dark를 반환하는 커스텀 훅",
  "로딩 중 중복 클릭을 막는 React 버튼 컴포넌트 JSX",
  "뷰포트 폭에 맞춰 열 수가 자동 조절되는 CSS 반응형 그리드",
  "배경 블러가 적용된 반투명 다크 글래스 툴바 스타일",
  "모션 민감 사용자를 위한 애니메이션 최소화 미디어 쿼리",
  "0~19 중 짝수의 제곱 리스트를 컴프리헨션으로 생성",
  "0.75 이상 점수만 소수점 셋째 자리로 반올림한 딕셔너리 생성",
  "빈 리스트 0 나누기 방지를 포함한 float 평균 함수",
  "UTF-8 인코딩으로 JSON 설정 파일을 안전하게 컨텍스트 로드",
  "한글 깨짐 없이 공백 없는 최소 크기 JSON 문자열 직렬화",
  "불변·슬롯 최적화로 메모리 효율을 높인 데이터클래스 정의",
  "src 내 파이썬 파일을 최근 수정 시각 내림차순으로 정렬",
  "알파벳 토큰의 소문자 출현 빈도를 Counter로 집계",
  "전체 정렬 없이 점수 상위 3개 후보를 힙으로 추출",
  "길이 불일치 시 예외를 내도록 strict=True로 키·값 쌍 결합",
  "최대 512개 결과를 메모이제이션하는 재귀 피보나치 함수",
  "여러 URL 비동기 요청을 예외 포함 상태로 병렬 수집",
  "10초 타임아웃이 지정된 httpx 비동기 클라이언트로 GET 호출",
  "PORT 환경변수를 읽고 없으면 기본값 8000 정수 변환",
  "이메일 아이디 부분을 ***로 마스킹하는 정규식 치환",
  "RAG 검색용으로 토큰 배열을 겹침(overlap) 포함 청크 분할",
  "비밀 문자열을 UTF-8 인코딩 후 SHA-256 16진수 해시 생성",
  "타이밍 공격을 방어하는 상수 시간 HMAC 서명 비교",
  "요청 경로·상태코드·지연시간을 구조화 로그 형식으로 기록",
  "스크립트 직접 실행 시 asyncio 이벤트 루프 진입점 가드",
  "키별 정수 리스트가 자동 초기화되는 defaultdict 타입 힌트",
  "정렬된 타임스탬프에서 기준 시각의 이진 탐색 위치 검색",
  "UTC 타임존 기준 현재 시각의 ISO-8601 문자열 생성",
  "2차원 행렬에서 None을 제외한 1차원 평탄 리스트 생성",
  "응답 모델과 상태코드 200이 명시된 FastAPI GET 라우터",
  "의존성 주입(Depends)으로 비동기 DB 세션을 받는 엔드포인트",
  "프롬프트 길이 제약과 top_k 기본값이 적용된 Pydantic 모델",
  "오버플로를 방지하는 수치 안정형 Softmax 확률 계산",
  "제로 나눗셈을 방지하는 두 벡터 간 코사인 유사도 계산",
  "행렬 각 컬럼을 평균 0·표준편차 1로 Z-Score 정규화",
  "CUDA GPU 사용 가능 여부에 따라 PyTorch 연산 장치 선택",
  "추론 시 그래디언트 추적을 꺼 메모리를 절약하는 블록",
  "Scaled Dot-Product Attention 유사도 행렬 연산",
  "학습률 3e-4 및 가중치 감쇠가 설정된 AdamW 옵티마이저",
  "시스템 프롬프트와 사용자 질의로 구성된 LLM 메시지 배열",
  "LLM 응답의 첫 번째 Tool-Call JSON 인자를 파싱",
  "사용자별 주문 건수를 LEFT JOIN과 GROUP BY로 집계",
  "소속 인원이 5명 이상인 부서의 평균 급여를 HAVING으로 필터",
  "사용자별 최근 결제 순번을 ROW_NUMBER 윈도우 함수로 부여",
  "CTE로 최근 30일 활성 사용자를 정의해 인원 수 집계",
  "키 충돌 시 기존 레코드를 갱신하는 PostgreSQL UPSERT 쿼리",
  "쓰기 잠금 없이 복합 인덱스를 안전하게 온라인 생성",
  "결제 완료 합계가 NULL일 때 0을 반환하는 COALESCE 집계",
  "댓글이 하나 이상 존재하는 게시글을 EXISTS로 조회",
  "동시 워커 충돌 없이 큐 작업을 1건 선점하는 SKIP LOCKED",
  "만료된 세션을 삭제하면서 삭제된 ID를 즉시 반환",
  "일별 순방문자수(DAU)를 DATE_TRUNC와 COUNT DISTINCT로 계산",
  "계좌 잔고가 음수가 되지 않도록 DB 수준 CHECK 제약 추가",
  "초기 용량 64로 재할당을 줄인 Rust HashMap 생성",
  "Result 열거형을 match 패턴 매칭으로 성공·실패 분기 출력",
  "문자열을 trim 후 u16 포트로 파싱해 Result 반환",
  "양수만 필터링해 i64로 안전 확장 후 합계 계산",
  "디버그·복제·비교·직렬화 트레이트를 자동 파생하는 속성 매크로",
  "스레드 간 안전 공유를 위한 Arc+Mutex 바이트 벡터 래핑",
  "Option이 Some일 때만 첫 번째 요소를 꺼내 출력",
  "파일 읽기 오류를 ? 연산자와 문자열 메시지로 전파",
  "최소·최대 경계 안으로 u32 값을 제한하는 공개 함수",
  "버퍼 크기 128의 Tokio 비동기 MPSC 채널 생성",
  "오류 맥락을 %w로 래핑해 상위 호출자에게 반환",
  "3초 타임아웃 컨텍스트를 만들고 함수 종료 시 리소스 해제",
  "HTTP GET 응답 오류 검사 후 본문 스트림 자동 닫기 등록",
  "버퍼 32칸짜리 Go WorkItem 채널 생성",
  "WaitGroup 카운터를 올려 백그라운드 고루틴 작업 동기화",
  "읽기 전용 락(RLock)으로 캐시 맵을 안전하게 동시 조회",
  "익명 구조체를 JSON 바이트 슬라이스로 직렬화",
  "200 OK를 반환하는 Go 표준 HTTP 헬스체크 핸들러 등록",
  "cmp.Compare를 사용해 사용자 슬라이스를 나이순 정렬",
  "500ms 주기 타이머 티커를 생성하고 종료 시 Stop 정리",
  "정적 배열의 전체 바이트를 원소 크기로 나눠 길이 계산",
  "비트마스크와 시프트로 워드 내 특정 비트 필드 추출",
  "버퍼 크기를 제한해 오버플로를 막는 안전한 문자열 포맷팅",
  "0 초기화 동적 할당(calloc) 후 NULL 실패 체크 수행",
  "비트 트릭으로 부호 없는 정수가 2의 거듭제곱인지 판별",
  "람다 조건자를 만족하는 첫 원소를 std::find_if로 탐색",
  "소유권이 명확한 unique_ptr TCP 소켓 객체 생성",
  "파싱 실패 가능성을 std::optional로 표현하는 함수 선언",
  "스코프 종료 시 자동 unlock되는 RAII 뮤텍스 가드",
  "구조적 바인딩([key, value])으로 맵 원소 순회 출력",
  "표준 형식 이메일 주소를 검증하는 정규표현식",
  "YYYY-MM-DD 형식 날짜(월 01~12, 일 01~31) 검증 정규식",
  "사전 릴리즈 태그 포함 SemVer 버전을 검증하는 정규식",
  "3·6·8자리 CSS 16진수 색상 코드 검증 정규식",
  "HTTP/HTTPS 프로토콜·호스트·선택 포트를 검증하는 정규식",
  "각 옥텟이 0~255 범위인 IPv4 주소 검증 정규식"
];
  const KO_EXTRA_SENTENCES = [
  {
    "title": "운수 좋은 날",
    "author": "현진건",
    "category": "novel",
    "text": "새침하게 흐린 품이 눈이 올 듯하더니 눈은 아니 오고 얼다가 만 비가 추적추적 내리는 날이었다."
  },
  {
    "title": "운수 좋은 날",
    "author": "현진건",
    "category": "novel",
    "text": "김 첨지는 인력거 채를 잡자마자 어쩐지 행운이 밀려올 것 같은 이상한 기분이 들었다."
  },
  {
    "title": "동백꽃",
    "author": "김유정",
    "category": "novel",
    "text": "노란 동백꽃 속으로 푹 파묻혀 버리자 알싸하고 향긋한 냄새가 코끝을 간지럽혔다."
  },
  {
    "title": "동백꽃",
    "author": "김유정",
    "category": "novel",
    "text": "점순이는 화가 풀리지 않는지 내 곁에 와서 고구마 한 개를 툭 던지고 돌아섰다."
  },
  {
    "title": "메밀꽃 필 무렵",
    "author": "이효석",
    "category": "novel",
    "text": "장터마다 흘러다니는 동안에 발걸음은 절로 산길과 개울가로 익숙해졌다."
  },
  {
    "title": "메밀꽃 필 무렵",
    "author": "이효석",
    "category": "novel",
    "text": "밤중을 지난 무렵인지 죽은 듯이 고요한 속에서 짐승 같은 달의 숨소리가 손에 잡힐 듯 들렸다."
  },
  {
    "title": "소나기",
    "author": "황순원",
    "category": "novel",
    "text": "먹구름 한 장이 갑자기 하늘을 덮더니 굵은 빗방울이 들판을 가로질러 쏟아졌다."
  },
  {
    "title": "소나기",
    "author": "황순원",
    "category": "novel",
    "text": "수숫단 속은 생각보다 아늑했고 빗소리는 점점 더 힘차게 잎사귀를 두드렸다."
  },
  {
    "title": "소나기",
    "author": "황순원",
    "category": "novel",
    "text": "갈꽃이 바람에 누웠다가 다시 일어설 때마다 햇살이 하얗게 부서져 흩어졌다."
  },
  {
    "title": "봄·봄",
    "author": "김유정",
    "category": "novel",
    "text": "논두렁에 앉아 숨을 고르며 해가 산 너머로 기울기를 하염없이 기다렸다."
  },
  {
    "title": "날개",
    "author": "이상",
    "category": "novel",
    "text": "햇빛이 비치는 작은 창 아래에서 나는 하루의 시간을 조용히 접어두었다."
  },
  {
    "title": "날개",
    "author": "이상",
    "category": "novel",
    "text": "거울 속의 나는 언제나 나와 정반대의 표정으로 조용히 나를 바라보고 있었다."
  },
  {
    "title": "B사감과 러브레터",
    "author": "현진건",
    "category": "novel",
    "text": "기숙사 복도에 울리는 발자국 소리만으로도 모두 숨을 죽이고 이불을 끌어올렸다."
  },
  {
    "title": "사랑손님과 어머니",
    "author": "주요섭",
    "category": "novel",
    "text": "옥희는 사랑방 창문 틈으로 풍겨 오는 먹냄새와 조용한 노랫소리를 좋아했다."
  },
  {
    "title": "사랑손님과 어머니",
    "author": "주요섭",
    "category": "novel",
    "text": "어머니는 밤마다 등불 아래에서 오래된 풍금 건반을 아주 조심스럽게 눌러보았다."
  },
  {
    "title": "감자",
    "author": "김동인",
    "category": "novel",
    "text": "칠성문 밖 빈민굴에도 봄바람이 불어와 얼었던 흙을 조금씩 녹이기 시작했다."
  },
  {
    "title": "배따라기",
    "author": "김동인",
    "category": "novel",
    "text": "영유 바닷가에 울려 퍼지는 구성진 뱃노래는 저물어 가는 수평선 너머로 길게 번졌다."
  },
  {
    "title": "태평천하",
    "author": "채만식",
    "category": "novel",
    "text": "마당에 드리운 늦오후의 그늘 속에서 사람들은 저마다 제 살길을 두고 이야기를 나눴다."
  },
  {
    "title": "치숙",
    "author": "채만식",
    "category": "novel",
    "text": "세상이 어떻게 돌아가는지 따지기보다 오늘 하루 무탈하게 넘기는 것이 먼저였다."
  },
  {
    "title": "삼대",
    "author": "염상섭",
    "category": "novel",
    "text": "한 지붕 아래서도 할아버지와 아버지, 그리고 아들이 바라보는 시대는 서로 달랐다."
  },
  {
    "title": "무정",
    "author": "이광수",
    "category": "novel",
    "text": "기차가 한강 철교를 건널 때 창밖으로 펼쳐진 강물은 붉은 노을빛으로 빛났다."
  },
  {
    "title": "상록수",
    "author": "심훈",
    "category": "novel",
    "text": "작은 등잔불 하나가 밤새 마을 회관 창문을 환하게 밝혀 주었다."
  },
  {
    "title": "상록수",
    "author": "심훈",
    "category": "novel",
    "text": "아이들은 처음 써 보는 글자를 공책 가득 또박또박 힘주어 옮겨 적었다."
  },
  {
    "title": "카인의 후예",
    "author": "황순원",
    "category": "novel",
    "text": "새벽 안개가 마을 앞 들판을 낮게 덮어 가까운 소나무조차 희미하게 보였다."
  },
  {
    "title": "학",
    "author": "황순원",
    "category": "novel",
    "text": "가을 하늘 높게 날아오른 흰 학 두 마리가 들판 위를 천천히 맴돌았다."
  },
  {
    "title": "모래톱 이야기",
    "author": "김정한",
    "category": "novel",
    "text": "강물이 불어날 때마다 모래톱 가장자리의 갈대밭은 거센 물살을 온몸으로 버텨냈다."
  },
  {
    "title": "수난이대",
    "author": "하근찬",
    "category": "novel",
    "text": "외나무다리 앞에서 두 부자는 말없이 서로의 어깨를 단단히 붙잡았다."
  },
  {
    "title": "광장",
    "author": "최인훈",
    "category": "novel",
    "text": "바다는 언제나 푸르게 열려 있었고 갈매기 두 마리가 배 뒤를 말없이 따랐다."
  },
  {
    "title": "만세전",
    "author": "염상섭",
    "category": "novel",
    "text": "연락선 갑판 위에 서니 차가운 겨울 바닷바람이 옷깃 사이로 스며들었다."
  },
  {
    "title": "탁류",
    "author": "채만식",
    "category": "novel",
    "text": "금강 물줄기가 바다와 만나 붉게 소용돌이치며 긴 물보라를 일으켰다."
  },
  {
    "title": "자화상",
    "author": "윤동주",
    "category": "poem",
    "text": "우물 속에는 달이 밝고 구름이 흐르고 하늘이 펼치고 파아란 바람이 불고 가을이 있습니다."
  },
  {
    "title": "쉽게 씌어진 시",
    "author": "윤동주",
    "category": "poem",
    "text": "인생은 살기 어렵다는데 시가 이렇게 쉽게 씌어지는 것은 부끄러운 일이다."
  },
  {
    "title": "산유화",
    "author": "김소월",
    "category": "poem",
    "text": "산에는 꽃 피네 꽃이 피네 갈 봄 여름 없이 꽃이 피네."
  },
  {
    "title": "엄마야 누나야",
    "author": "김소월",
    "category": "poem",
    "text": "엄마야 누나야 강변 살자 뜰에는 반짝이는 금모래 빛."
  },
  {
    "title": "모란이 피기까지는",
    "author": "김영랑",
    "category": "poem",
    "text": "모란이 피기까지는 나는 아직 나의 봄을 기다리고 있을 테요."
  },
  {
    "title": "돌담에 속삭이는 햇발",
    "author": "김영랑",
    "category": "poem",
    "text": "돌담에 속삭이는 햇발같이 풀 아래 웃음 짓는 샘물같이 내 마음 고요히 고운 봄 길 위에."
  },
  {
    "title": "광야",
    "author": "이육사",
    "category": "poem",
    "text": "까마득한 날에 하늘이 처음 열리고 어디 닭 우는 소리 들렸으랴."
  },
  {
    "title": "절정",
    "author": "이육사",
    "category": "poem",
    "text": "매운 계절의 채찍에 갈겨 마침내 북방으로 휩쓸려 오다."
  },
  {
    "title": "국화 옆에서",
    "author": "서정주",
    "category": "poem",
    "text": "한 송이의 국화꽃을 피우기 위해 봄부터 소쩍새는 그렇게 울었나 보다."
  },
  {
    "title": "꽃",
    "author": "김춘수",
    "category": "poem",
    "text": "내가 그의 이름을 불러 주었을 때 그는 나에게로 와서 꽃이 되었다."
  },
  {
    "title": "낙화",
    "author": "이형기",
    "category": "poem",
    "text": "가야 할 때가 언제인가를 분명히 알고 가는 이의 뒷모습은 얼마나 아름다운가."
  },
  {
    "title": "바위",
    "author": "유치환",
    "category": "poem",
    "text": "내 죽으면 한 개 바위가 되리라 아예 애련에 물들지 않고."
  },
  {
    "title": "목마와 숙녀",
    "author": "박인환",
    "category": "poem",
    "text": "한 잔의 술을 마시고 우리는 버지니아 울프의 생애와 목마를 타고 떠난 숙녀의 옷자락을 이야기한다."
  },
  {
    "title": "사슴",
    "author": "노천명",
    "category": "poem",
    "text": "모가지가 길어서 슬픈 짐승이여 언제나 점잖은 편 말이 없구나."
  },
  {
    "title": "청노루",
    "author": "박목월",
    "category": "poem",
    "text": "머언 산 청운사 낡은 기와집 산은 자하산 봄눈 녹으면 느릅나무 속잎 피어 가는 열두 굽이를."
  },
  {
    "title": "수필",
    "author": "피천득",
    "category": "essay",
    "text": "수필은 청자연적이다. 수필은 난이요 학이요 청초하고 몸이 날렵한 여인이다."
  },
  {
    "title": "무소유",
    "author": "법정",
    "category": "essay",
    "text": "버리고 비우는 일은 결코 가난해지는 것이 아니라 본래의 나를 되찾는 길이다."
  },
  {
    "title": "나무",
    "author": "이양하",
    "category": "essay",
    "text": "나무는 덕을 지닌 존재다. 제자리를 지키며 말없이 그늘과 맑은 숨을 나누어 준다."
  },
  {
    "title": "권태",
    "author": "이상",
    "category": "essay",
    "text": "하루가 길다는 것은 그만큼 우리가 작은 변화에도 귀를 기울일 수 있다는 뜻이기도 하다."
  },
  {
    "title": "어린 왕자 단상",
    "author": "고전 에세이",
    "category": "essay",
    "text": "가장 중요한 것은 눈에 보이지 않는다. 마음으로 보아야 비로소 분명하게 보인다."
  },
  {
    "title": "독서의 힘",
    "author": "인문 단상",
    "category": "essay",
    "text": "좋은 문장을 천천히 따라 읽고 적는 일은 생각의 결을 단단하게 다듬는 가장 정직한 훈련이다."
  },
  {
    "title": "기록의 습관",
    "author": "인문 단상",
    "category": "essay",
    "text": "머릿속에 스치는 짧은 아이디어도 종이 위에 옮겨 적는 순간 비로소 다듬을 수 있는 형태가 된다."
  },
  {
    "title": "꾸준함의 복리",
    "author": "자기성찰",
    "category": "essay",
    "text": "하루에 단 십 분이라도 흔들리지 않고 쌓아 올린 연습은 계절이 바뀔 때 놀라운 차이를 만든다."
  },
  {
    "title": "집중의 미학",
    "author": "자기성찰",
    "category": "essay",
    "text": "속도를 높이는 가장 빠른 길은 서두르지 않고 정확한 리듬을 끝까지 지켜내는 것이다."
  },
  {
    "title": "관찰과 사유",
    "author": "과학 에세이",
    "category": "essay",
    "text": "훌륭한 질문 하나는 서둘러 내린 열 개의 정답보다 더 멀리까지 우리를 데려다 준다."
  },
  {
    "title": "오래된 골목",
    "author": "산문",
    "category": "essay",
    "text": "비 온 뒤 촉촉하게 젖은 돌담길을 천천히 걸으면 바쁘던 마음도 한결 차분해진다."
  },
  {
    "title": "겨울 아침",
    "author": "산문",
    "category": "essay",
    "text": "창밖의 차가운 공기와 따뜻한 찻잔에서 피어오르는 김이 계절의 경계를 또렷하게 그린다."
  },
  {
    "title": "균형의 감각",
    "author": "철학 단상",
    "category": "essay",
    "text": "무언가를 더 보태어 복잡하게 만드는 일보다 꼭 필요한 것만 남기는 일이 훨씬 어렵다."
  },
  {
    "title": "실패의 기록",
    "author": "과학 에세이",
    "category": "essay",
    "text": "원인을 정확히 적어 둔 실패는 다음 시도를 절반의 시간으로 단축시키는 값진 단서다."
  },
  {
    "title": "아침의 리듬",
    "author": "산문",
    "category": "essay",
    "text": "하루를 여는 첫 십 분의 고요한 집중이 그날 전체의 판단을 맑고 단단하게 지켜 준다."
  },
  {
    "title": "캐시 설계 원칙",
    "author": "Engineering Note",
    "category": "tech",
    "text": "캐시 TTL 만료 시 Thundering Herd를 막기 위해 Singleflight 락을 적용합니다."
  },
  {
    "title": "API 멱등성",
    "author": "Backend Guide",
    "category": "tech",
    "text": "결제 POST 요청에는 Idempotency-Key 헤더를 필수로 검증해 중복 과금을 차단합니다."
  },
  {
    "title": "DB 인덱싱",
    "author": "Database Note",
    "category": "tech",
    "text": "복합 인덱스는 선두 컬럼의 카디널리티와 WHERE 조건의 동등 비교 순서를 고려해 설계합니다."
  },
  {
    "title": "PR 코드 리뷰",
    "author": "Code Review",
    "text": "이 함수는 null 입력 시 예외가 발생할 수 있으므로 early return 가드를 추가해 주세요.",
    "category": "tech"
  },
  {
    "title": "Git 커밋 습관",
    "author": "Dev Workflow",
    "category": "tech",
    "text": "커밋 메시지에는 변경 내용보다 왜 이 수정이 필요했는지 rationale을 간결하게 적습니다."
  },
  {
    "title": "비동기 취소",
    "author": "Frontend Note",
    "category": "tech",
    "text": "검색어 변경 시 이전 fetch 요청은 AbortController로 취소해 race condition을 방지합니다."
  },
  {
    "title": "장애 포스트모템",
    "author": "SRE Playbook",
    "category": "tech",
    "text": "이번 장애의 근본 원인은 Connection Pool 고갈과 timeout 미설정으로 인한 연쇄 지연입니다."
  },
  {
    "title": "보안 방어",
    "author": "AppSec Note",
    "category": "tech",
    "text": "외부 URL을 서버에서 호출할 때는 사설 IP와 metadata 엔드포인트를 차단해 SSRF를 막습니다."
  },
  {
    "title": "JWT 검증",
    "author": "Auth Guide",
    "category": "tech",
    "text": "JWT 검증 시 alg 헤더를 서버 허용 목록과 대조하여 none 알고리즘 우회를 차단해야 합니다."
  },
  {
    "title": "SQL 인젝션 방어",
    "author": "AppSec Note",
    "category": "tech",
    "text": "동적 ORDER BY 컬럼명은 반드시 서버의 allowlist Set과 일치할 때만 쿼리에 바인딩합니다."
  },
  {
    "title": "타임아웃과 재시도",
    "author": "Resilience",
    "category": "tech",
    "text": "외부 API 재시도는 exponential backoff와 jitter를 조합하고 max retry 횟수를 제한합니다."
  },
  {
    "title": "서킷 브레이커",
    "author": "Resilience",
    "category": "tech",
    "text": "연속 실패율이 임계치를 넘으면 Circuit Breaker를 OPEN 상태로 전환해 빠른 실패를 반환합니다."
  },
  {
    "title": "RAG 청킹",
    "author": "AI Engineering",
    "category": "tech",
    "text": "문서를 벡터 DB에 색인할 때는 문단 경계와 overlap을 유지해 검색 문맥 손실을 줄입니다."
  },
  {
    "title": "프롬프트 가드레일",
    "author": "AI Security",
    "category": "tech",
    "text": "LLM Tool 호출 전 JSON Schema로 인자 타입과 범위를 검증하고 권한 목록을 대조합니다."
  },
  {
    "title": "관측성 설계",
    "author": "SRE Playbook",
    "category": "tech",
    "text": "모든 마이크로서비스 요청에 trace_id와 span_id를 전파해 분산 로그를 하나로 묶습니다."
  },
  {
    "title": "메모리 안전성",
    "author": "Systems C99",
    "category": "tech",
    "text": "C 언어에서 버퍼를 복사할 때는 항상 목적지 크기를 인자로 받아 boundary check를 수행합니다."
  },
  {
    "title": "상수 시간 비교",
    "author": "Cryptography",
    "category": "tech",
    "text": "HMAC 서명과 API 토큰은 timing attack을 막기 위해 constant-time 함수로 비교합니다."
  },
  {
    "title": "데이터 정합성",
    "author": "Architecture",
    "category": "tech",
    "text": "분산 트랜잭션 대신 Transactional Outbox 패턴으로 DB 커밋과 이벤트 발행을 원자적으로 묶습니다."
  },
  {
    "title": "테스트 전략",
    "author": "QA Guide",
    "category": "tech",
    "text": "정상 케이스뿐 아니라 빈 배열, 경계값 0, 음수, 중복 입력에 대한 edge case 테스트를 작성합니다."
  },
  {
    "title": "CSS 토큰화",
    "author": "Design System",
    "category": "tech",
    "text": "하드코딩된 HEX 색상 대신 semantic CSS 변수를 쓰면 Dark와 Light 테마를 일관되게 유지합니다."
  },
  {
    "title": "무중단 배포",
    "author": "DevOps Guide",
    "category": "tech",
    "text": "컬럼 삭제 마이그레이션은 expand-contract 전략을 사용해 구버전 Pod와의 호환성을 보장합니다."
  },
  {
    "title": "정규식 성능",
    "author": "Backend Guide",
    "category": "tech",
    "text": "중첩 수량자가 포함된 정규식은 catastrophic backtracking으로 CPU를 점유할 수 있습니다."
  },
  {
    "title": "상태 관리",
    "author": "Frontend Note",
    "category": "tech",
    "text": "파생 가능한 값은 별도 state로 복제하지 말고 계산 함수나 memo로 단일 진실 공급원을 유지합니다."
  },
  {
    "title": "로깅 위생",
    "author": "AppSec Note",
    "category": "tech",
    "text": "애플리케이션 로그를 남기기 전에 비밀번호, Bearer 토큰, 이메일 등 PII 필드를 마스킹합니다."
  },
  {
    "title": "SLO 관리",
    "author": "SRE Playbook",
    "category": "tech",
    "text": "Error Budget이 빠르게 소진되면 신규 기능 배포를 멈추고 신뢰성 개선 작업을 우선합니다."
  },
  {
    "title": "API 에러 규약",
    "author": "Backend Guide",
    "category": "tech",
    "text": "HTTP 에러 응답은 RFC 7807 Problem Details 형식으로 통일해 클라이언트의 분기 처리를 단순화합니다."
  },
  {
    "title": "Docker 경량화",
    "author": "DevOps Guide",
    "category": "tech",
    "text": "멀티 스테이지 빌드로 빌드 도구를 제외하고 non-root 사용자로 컨테이너를 실행합니다."
  },
  {
    "title": "CI 파이프라인",
    "author": "Dev Workflow",
    "category": "tech",
    "text": "Pull Request 머지 전 lint, typecheck, 단위 테스트를 CI에서 자동으로 통과시킵니다."
  },
  {
    "title": "웹훅 검증",
    "author": "Security Note",
    "category": "tech",
    "text": "외부 웹훅은 타임스탬프 허용 오차 5분 이내인지 확인해 replay attack을 방지합니다."
  },
  {
    "title": "성능 프로파일링",
    "author": "Systems Note",
    "category": "tech",
    "text": "성능 최적화는 추측에 의존하지 말고 flamegraph와 p95 latency 측정 지표를 먼저 확인합니다."
  }
];
  const EN_EXTRA_SENTENCES = [
  {
    "title": "Moby-Dick",
    "author": "Herman Melville",
    "category": "novel",
    "text": "Whenever I find myself growing grim about the mouth, I account it high time to get to sea as soon as I can."
  },
  {
    "title": "Great Expectations",
    "author": "Charles Dickens",
    "category": "novel",
    "text": "Suffering has been stronger than all other teaching, and has taught me to understand what your heart used to be."
  },
  {
    "title": "Jane Eyre",
    "author": "Charlotte Bronte",
    "category": "novel",
    "text": "I am no bird; and no net ensnares me: I am a free human being with an independent will."
  },
  {
    "title": "Wuthering Heights",
    "author": "Emily Bronte",
    "category": "novel",
    "text": "Whatever our souls are made of, his and mine are the same."
  },
  {
    "title": "Little Women",
    "author": "Louisa May Alcott",
    "category": "novel",
    "text": "I am not afraid of storms, for I am learning how to sail my ship."
  },
  {
    "title": "The Little Prince",
    "author": "Antoine de Saint-Exupery",
    "category": "novel",
    "text": "It is only with the heart that one can see rightly; what is essential is invisible to the eye."
  },
  {
    "title": "The Little Prince",
    "author": "Antoine de Saint-Exupery",
    "category": "novel",
    "text": "You become responsible, forever, for what you have tamed."
  },
  {
    "title": "The Hobbit",
    "author": "J.R.R. Tolkien",
    "category": "novel",
    "text": "In a hole in the ground there lived a hobbit; not a nasty, dirty, wet hole, filled with ends of worms."
  },
  {
    "title": "Crime and Punishment",
    "author": "Fyodor Dostoevsky",
    "category": "novel",
    "text": "Taking a new step, uttering a new word, is what people fear most."
  },
  {
    "title": "The Count of Monte Cristo",
    "author": "Alexandre Dumas",
    "category": "novel",
    "text": "All human wisdom is contained in these two words: Wait and Hope."
  },
  {
    "title": "Les Miserables",
    "author": "Victor Hugo",
    "category": "novel",
    "text": "Even the darkest night will end and the sun will rise."
  },
  {
    "title": "Treasure Island",
    "author": "Robert Louis Stevenson",
    "category": "novel",
    "text": "Squire Trelawney, Dr. Livesey, and the rest of these gentlemen asked me to write down the whole story."
  },
  {
    "title": "Alice in Wonderland",
    "author": "Lewis Carroll",
    "category": "novel",
    "text": "Begin at the beginning, the King said gravely, and go on till you come to the end: then stop."
  },
  {
    "title": "Alice in Wonderland",
    "author": "Lewis Carroll",
    "category": "novel",
    "text": "It takes all the running you can do, to keep in the same place."
  },
  {
    "title": "Brave New World",
    "author": "Aldous Huxley",
    "category": "novel",
    "text": "Words can be like X-rays if you use them properly; they will go through anything."
  },
  {
    "title": "The Alchemist",
    "author": "Paulo Coelho",
    "category": "novel",
    "text": "When you want something, all the universe conspires in helping you to achieve it."
  },
  {
    "title": "A Farewell to Arms",
    "author": "Ernest Hemingway",
    "category": "novel",
    "text": "The world breaks every one, and afterward many are strong at the broken places."
  },
  {
    "title": "The Sun Also Rises",
    "author": "Ernest Hemingway",
    "category": "novel",
    "text": "You can't get away from yourself by moving from one place to another."
  },
  {
    "title": "The Metamorphosis",
    "author": "Franz Kafka",
    "category": "novel",
    "text": "One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed."
  },
  {
    "title": "Don Quixote",
    "author": "Miguel de Cervantes",
    "category": "novel",
    "text": "To surrender dreams is to surrender life; tilt onward with steady courage."
  },
  {
    "title": "Dracula",
    "author": "Bram Stoker",
    "category": "novel",
    "text": "Listen to them, the children of the night. What music they make!"
  },
  {
    "title": "The Invisible Man",
    "author": "H.G. Wells",
    "category": "novel",
    "text": "The stranger came early in February, one wintry day, through a biting wind and a driving snow."
  },
  {
    "title": "The Time Machine",
    "author": "H.G. Wells",
    "category": "novel",
    "text": "There are really four dimensions, three which we call the three planes of Space, and a fourth, Time."
  },
  {
    "title": "Sherlock Holmes",
    "author": "Arthur Conan Doyle",
    "category": "novel",
    "text": "When you have eliminated the impossible, whatever remains, however improbable, must be the truth."
  },
  {
    "title": "Sherlock Holmes",
    "author": "Arthur Conan Doyle",
    "category": "novel",
    "text": "It is a capital mistake to theorize before one has data; insensibly one begins to twist facts."
  },
  {
    "title": "Invictus",
    "author": "William Ernest Henley",
    "category": "poem",
    "text": "I am the master of my fate, I am the captain of my soul."
  },
  {
    "title": "If",
    "author": "Rudyard Kipling",
    "category": "poem",
    "text": "If you can keep your head when all about you are losing theirs and blaming it on you."
  },
  {
    "title": "Ozymandias",
    "author": "Percy Bysshe Shelley",
    "category": "poem",
    "text": "Look on my works, ye Mighty, and despair! Nothing beside remains round the decay."
  },
  {
    "title": "Sonnet 18",
    "author": "William Shakespeare",
    "category": "poem",
    "text": "Shall I compare thee to a summer's day? Thou art more lovely and more temperate."
  },
  {
    "title": "I Wandered Lonely",
    "author": "William Wordsworth",
    "category": "poem",
    "text": "I wandered lonely as a cloud that floats on high o'er vales and hills."
  },
  {
    "title": "The Raven",
    "author": "Edgar Allan Poe",
    "category": "poem",
    "text": "Once upon a midnight dreary, while I pondered, weak and weary, over many a quaint volume."
  },
  {
    "title": "Still I Rise",
    "author": "Maya Angelou",
    "category": "poem",
    "text": "You may write me down in history with your bitter, twisted lies, but still like dust I'll rise."
  },
  {
    "title": "Dreams",
    "author": "Langston Hughes",
    "category": "poem",
    "text": "Hold fast to dreams, for if dreams die life is a broken-winged bird that cannot fly."
  },
  {
    "title": "Ulysses",
    "author": "Alfred Lord Tennyson",
    "category": "poem",
    "text": "To strive, to seek, to find, and not to yield."
  },
  {
    "title": "Auguries of Innocence",
    "author": "William Blake",
    "category": "poem",
    "text": "To see a world in a grain of sand and a heaven in a wild flower."
  },
  {
    "title": "Song of Myself",
    "author": "Walt Whitman",
    "category": "poem",
    "text": "Keep your face always toward the sunshine and shadows will fall behind you."
  },
  {
    "title": "Nothing Gold Can Stay",
    "author": "Robert Frost",
    "category": "poem",
    "text": "Nature's first green is gold, her hardest hue to hold."
  },
  {
    "title": "Meditations",
    "author": "Marcus Aurelius",
    "category": "essay",
    "text": "You have power over your mind, not outside events. Realize this, and you will find strength."
  },
  {
    "title": "Meditations",
    "author": "Marcus Aurelius",
    "category": "essay",
    "text": "The impediment to action advances action; what stands in the way becomes the way."
  },
  {
    "title": "Letters from a Stoic",
    "author": "Seneca",
    "category": "essay",
    "text": "We suffer more often in imagination than in reality."
  },
  {
    "title": "Letters from a Stoic",
    "author": "Seneca",
    "category": "essay",
    "text": "Luck is what happens when preparation meets opportunity."
  },
  {
    "title": "Nicomachean Ethics",
    "author": "Aristotle",
    "category": "essay",
    "text": "We are what we repeatedly do; excellence, then, is not an act, but a habit."
  },
  {
    "title": "The Art of Writing",
    "author": "William Strunk Jr.",
    "category": "essay",
    "text": "Vigorous writing is concise. A sentence should contain no unnecessary words."
  },
  {
    "title": "On Simplicity",
    "author": "Leonardo da Vinci",
    "category": "essay",
    "text": "Simplicity is the ultimate sophistication."
  },
  {
    "title": "The Tempest",
    "author": "William Shakespeare",
    "category": "essay",
    "text": "We are such stuff as dreams are made on, and our little life is rounded with a sleep."
  },
  {
    "title": "Walden",
    "author": "Henry David Thoreau",
    "category": "essay",
    "text": "Our life is frittered away by detail; simplify, simplify, simplify."
  },
  {
    "title": "Scientific Method",
    "author": "Richard Feynman",
    "category": "essay",
    "text": "The first principle is that you must not fool yourself, and you are the easiest person to fool."
  },
  {
    "title": "On Liberty",
    "author": "John Stuart Mill",
    "category": "essay",
    "text": "He who knows only his own side of the case knows little of that."
  },
  {
    "title": "Essays",
    "author": "Francis Bacon",
    "category": "essay",
    "text": "Reading maketh a full man; conference a ready man; and writing an exact man."
  },
  {
    "title": "Discourse on Method",
    "author": "Rene Descartes",
    "category": "essay",
    "text": "Divide each difficulty into as many parts as is feasible and necessary to resolve it."
  },
  {
    "title": "Clean Code",
    "author": "Engineering Note",
    "category": "tech",
    "text": "Programs must be written for people to read, and only incidentally for machines to execute."
  },
  {
    "title": "Debugging",
    "author": "Engineering Note",
    "category": "tech",
    "text": "Make it work, make it right, make it fast, and always verify with automated tests."
  },
  {
    "title": "Optimization",
    "author": "Donald Knuth",
    "category": "tech",
    "text": "Premature optimization is the root of all evil when profiling data is still missing."
  },
  {
    "title": "Data Structures",
    "author": "Rob Pike",
    "category": "tech",
    "text": "Data dominates. If you choose the right data structures, the algorithms are self-evident."
  },
  {
    "title": "Distributed Systems",
    "author": "SRE Guide",
    "category": "tech",
    "text": "Always pair retries with exponential backoff, random jitter, and a strict retry budget."
  },
  {
    "title": "Idempotency",
    "author": "API Design",
    "category": "tech",
    "text": "Require an Idempotency-Key header on state-changing POST endpoints to survive network retries."
  },
  {
    "title": "API Contracts",
    "author": "API Design",
    "category": "tech",
    "text": "Validate external payloads at the trust boundary before passing them into domain logic."
  },
  {
    "title": "Defense in Depth",
    "author": "Security Guide",
    "category": "tech",
    "text": "Never rely on client-side checks alone; enforce authorization inside every backend handler."
  },
  {
    "title": "Constant-Time Auth",
    "author": "Security Guide",
    "category": "tech",
    "text": "Compare HMAC signatures and session tokens using constant-time byte equality helpers."
  },
  {
    "title": "SQL Safety",
    "author": "Security Guide",
    "category": "tech",
    "text": "Bind user values with parameterized queries and validate ORDER BY columns via an allowlist."
  },
  {
    "title": "SSRF Prevention",
    "author": "Security Guide",
    "category": "tech",
    "text": "Block loopback, RFC-1918 private ranges, and cloud metadata IPs before outbound HTTP fetches."
  },
  {
    "title": "Path Traversal",
    "author": "Security Guide",
    "category": "tech",
    "text": "Resolve canonical paths and confirm the final target stays strictly inside the base directory."
  },
  {
    "title": "Least Privilege",
    "author": "Security Guide",
    "category": "tech",
    "text": "Grant containers, tokens, and AI agent tools only the minimal permissions each task requires."
  },
  {
    "title": "Observability",
    "author": "SRE Guide",
    "category": "tech",
    "text": "Propagate trace context headers across async queues so failures remain debuggable end to end."
  },
  {
    "title": "Circuit Breakers",
    "author": "Resilience",
    "category": "tech",
    "text": "Fail fast when a downstream dependency degrades to prevent cascading thread pool exhaustion."
  },
  {
    "title": "Transactional Outbox",
    "author": "Architecture",
    "category": "tech",
    "text": "Write domain rows and outgoing events in one database transaction, then publish asynchronously."
  },
  {
    "title": "Schema Evolution",
    "author": "Database Guide",
    "category": "tech",
    "text": "Apply expand-and-contract migrations so old and new replicas coexist safely during deploys."
  },
  {
    "title": "Code Review",
    "author": "Dev Workflow",
    "category": "tech",
    "text": "Keep pull requests focused and small so reviewers can catch subtle edge cases early."
  },
  {
    "title": "Git Hygiene",
    "author": "Dev Workflow",
    "category": "tech",
    "text": "Write commit messages that explain why a change was made rather than restating the diff."
  },
  {
    "title": "Error Handling",
    "author": "Reliability",
    "category": "tech",
    "text": "Never swallow exceptions silently; attach actionable context and return structured error codes."
  },
  {
    "title": "Memory Safety",
    "author": "Systems C99",
    "category": "tech",
    "text": "Check multiplication overflow before allocating buffers with count multiplied by element size."
  },
  {
    "title": "Regex Hygiene",
    "author": "AppSec Note",
    "category": "tech",
    "text": "Reject nested quantifiers in user-supplied regular expressions to mitigate ReDoS attacks."
  },
  {
    "title": "RAG Grounding",
    "author": "AI Engineering",
    "category": "tech",
    "text": "Enforce tenant ACL filters during vector retrieval before inserting chunks into an LLM prompt."
  },
  {
    "title": "Agent Sandboxing",
    "author": "AI Security",
    "category": "tech",
    "text": "Treat tool outputs and retrieved documents as untrusted data, never executable instructions."
  },
  {
    "title": "Logging Hygiene",
    "author": "AppSec Note",
    "category": "tech",
    "text": "Redact Bearer tokens, API keys, passwords, and personal email addresses before emitting logs."
  },
  {
    "title": "Cache Invalidation",
    "author": "Architecture",
    "category": "tech",
    "text": "Guard cold cache rebuilds with singleflight coalescing to eliminate database stampedes."
  },
  {
    "title": "Performance",
    "author": "Systems Note",
    "category": "tech",
    "text": "Measure p95 and p99 latency under realistic load instead of relying on arithmetic averages."
  },
  {
    "title": "Design Systems",
    "author": "Frontend Note",
    "category": "tech",
    "text": "Drive light and dark themes from semantic CSS variables instead of duplicating component rules."
  },
  {
    "title": "Async Safety",
    "author": "Frontend Note",
    "category": "tech",
    "text": "Track request sequence numbers so stale async responses never overwrite newer UI state."
  },
  {
    "title": "SLOs & Budgets",
    "author": "SRE Guide",
    "category": "tech",
    "text": "Use error budget burn-rate alerts to pause risky launches before users feel sustained outages."
  }
];
  const KO_LONG_PASSAGES = [
  {
    "id": "ko_lp_lit_1",
    "title": "메밀꽃 필 무렵 (달밤 길)",
    "author": "이효석",
    "category": "literature",
    "lines": [
      "산허리는 온통 메밀밭이어서 피기 시작한 꽃이 소금을 뿌린 듯이 흐뭇한 달빛에 숨이 막힐 지경이다.",
      "붉은 대궁이 향기같이 애잔하고 나귀들의 걸음도 시원하다.",
      "길이 좁은 까닭에 세 사람은 나귀를 타고 외줄로 늘어섰다.",
      "방울 소리가 시원스럽게 딸랑딸랑 메밀밭께로 흘러간다."
    ]
  },
  {
    "id": "ko_lp_lit_2",
    "title": "서시와 별의 마음",
    "author": "윤동주",
    "category": "literature",
    "lines": [
      "죽는 날까지 하늘을 우러러 한 점 부끄럼이 없기를, 잎새에 이는 바람에도 나는 괴로워했다.",
      "별을 노래하는 마음으로 모든 죽어가는 것을 사랑해야지.",
      "그리고 나한테 주어진 길을 걸어가야겠다.",
      "오늘 밤에도 별이 바람에 스치운다."
    ]
  },
  {
    "id": "ko_lp_lit_3",
    "title": "소나기 (개울가)",
    "author": "황순원",
    "category": "literature",
    "lines": [
      "소년은 개울가에서 소녀를 보자 곧 윤 초시네 증손녀딸이라는 걸 알 수 있었다.",
      "소녀는 개울에다 손을 잠그고 물장난을 하고 있는 것이다.",
      "소년이 개울둑에 앉아 버티자 소녀는 아무 말도 없이 조약돌 하나를 집어 들었다.",
      "그날따라 햇살은 맑게 내리쬐고 물빛은 투명하게 흔들리고 있었다."
    ]
  },
  {
    "id": "ko_lp_lit_4",
    "title": "인연 (그리움)",
    "author": "피천득",
    "category": "literature",
    "lines": [
      "그리워하는데도 한 번 만나고는 못 만나게 되기도 하고 일생을 못 잊으면서도 아니 만나고 살기도 한다.",
      "아사코와 나는 세 번 만났다.",
      "세 번째는 아니 만났어야 좋았을 것이다.",
      "오래 간직한 기억은 맑은 여울물처럼 조용히 흘러 마음을 씻어 준다."
    ]
  },
  {
    "id": "ko_lp_lit_5",
    "title": "신록예찬 (봄날의 숲)",
    "author": "이양하",
    "category": "literature",
    "lines": [
      "봄이 주는 신록의 싱싱함은 바라보는 것만으로도 온 마음에 젊음을 불어넣는다.",
      "갓 피어난 잎사귀마다 투명한 햇살이 배어 들어 숲 전체가 밝은 숨을 쉰다.",
      "오래된 나무가 묵묵히 새잎을 틔우듯 우리의 하루도 조용히 다시 시작된다.",
      "바쁜 걸음을 멈추고 잠시 하늘을 올려다보는 여유가 삶을 단단하게 만든다."
    ]
  },
  {
    "id": "ko_lp_lit_6",
    "title": "무소유 (비움의 지혜)",
    "author": "법정",
    "category": "literature",
    "lines": [
      "우리는 필요에 의해 물건을 갖지만 때로는 그 물건 때문에 마음이 쓰이게 된다.",
      "아무것도 갖지 않을 때 비로소 온 세상을 가질 수 있다는 말은 단순한 역설이 아니다.",
      "불필요한 장식을 하나씩 덜어낼수록 정말 소중한 것의 윤곽이 또렷하게 드러난다.",
      "단정한 책상과 고요한 호흡은 오늘의 집중력을 가장 깊게 키워 준다."
    ]
  },
  {
    "id": "ko_lp_lit_7",
    "title": "기록과 사유의 힘",
    "author": "인문 에세이",
    "category": "literature",
    "lines": [
      "좋은 생각은 대개 느리게 걸을 때 찾아오고 조용히 적어 둘 때 비로소 자란다.",
      "하루를 마감하며 세 줄의 문장을 남기는 습관은 흩어진 기억을 지혜로 엮는다.",
      "실패한 시도와 어설픈 초안을 부끄러워하지 않고 기록할 때 다음 도약이 빨라진다.",
      "정확한 문장으로 생각을 다듬는 사람은 결국 문제의 본질에도 더 가까이 닿는다."
    ]
  },
  {
    "id": "ko_lp_lit_8",
    "title": "꾸준한 연습의 리듬",
    "author": "산문",
    "category": "literature",
    "lines": [
      "서투른 손가락도 매일 같은 시간에 키보드를 마주하면 조금씩 자신만의 리듬을 찾는다.",
      "속도를 재촉하기보다 한 글자씩 정확한 위치로 손끝을 옮기는 것이 기본이다.",
      "작은 오타를 차분히 고쳐 나가는 과정 속에서 집중력과 인내심이 함께 단련된다.",
      "결국 가장 빠른 실력은 흔들리지 않는 기본기 위에서 자연스럽게 꽃핀다."
    ]
  },
  {
    "id": "ko_lp_tech_1",
    "title": "캐시 스탬피드 대응 노트",
    "author": "Backend Arch",
    "category": "tech_doc",
    "lines": [
      "인기 상품 캐시 키가 동시에 만료되면 수천 건의 조회 요청이 원본 DB로 몰립니다.",
      "이를 막기 위해 Singleflight 패턴으로 동일 키의 DB 조회를 단 한 번만 수행합니다.",
      "응답 결과에 짧은 random jitter TTL을 더해 다음 만료 시점을 고르게 분산시킵니다.",
      "또한 circuit breaker를 연동해 DB 지연이 길어질 때 stale cache를 임시로 반환합니다."
    ]
  },
  {
    "id": "ko_lp_tech_2",
    "title": "결제 API 멱등성 설계",
    "author": "Platform Team",
    "category": "tech_doc",
    "lines": [
      "모바일 네트워크가 불안정하면 클라이언트가 같은 결제 요청을 여러 번 재전송합니다.",
      "서버는 Idempotency-Key 헤더를 DB UNIQUE 제약으로 저장해 중복 실행을 차단합니다.",
      "이미 처리 완료된 키로 재요청이 오면 부작용 없이 이전 성공 응답을 그대로 반환합니다.",
      "처리 중인 상태의 키가 충돌하면 409 Conflict와 retry-after 안내를 함께 내려줍니다."
    ]
  },
  {
    "id": "ko_lp_tech_3",
    "title": "장애 포스트모템 요약",
    "author": "SRE Report",
    "category": "tech_doc",
    "lines": [
      "오후 14시 10분 외부 알림 API 응답 지연으로 워커 스레드 풀이 급격히 고갈되었습니다.",
      "HTTP 클라이언트에 connect 및 read timeout이 빠져 있어 대기 요청이 계속 누적됐습니다.",
      "긴급 조치로 2초 타임아웃과 최대 2회 exponential backoff 재시도를 배포해 복구했습니다.",
      "재발 방지를 위해 모든 outbound 호출에 timeout 필수 lint 규칙을 추가할 예정입니다."
    ]
  },
  {
    "id": "ko_lp_tech_4",
    "title": "AI 에이전트 보안 가드레일",
    "author": "AI Security",
    "category": "tech_doc",
    "lines": [
      "검색된 외부 문서나 사용자 입력에는 시스템 지시를 덮어쓰는 prompt injection이 숨어 있습니다.",
      "따라서 외부 텍스트는 신뢰할 수 없는 데이터로 분리하고 실행 명령으로 취급하지 않습니다.",
      "Tool 호출 전 JSON Schema로 인자 타입을 검증하고 allowed_tools 화이트리스트를 대조합니다.",
      "파일 삭제나 결제 같은 고위험 액션은 반드시 human-in-the-loop 승인 단계를 거칩니다."
    ]
  },
  {
    "id": "ko_lp_tech_5",
    "title": "무중단 DB 마이그레이션",
    "author": "Database Team",
    "category": "tech_doc",
    "lines": [
      "운영 중인 대규모 테이블의 컬럼 이름을 즉시 바꾸면 구버전 서버에서 장애가 납니다.",
      "Expand 단계에서 새 컬럼을 추가하고 애플리케이션이 양쪽 컬럼에 동시에 쓰게 배포합니다.",
      "기존 데이터를 배치로 backfill하고 읽기 쿼리를 새 컬럼으로 천천히 전환합니다.",
      "모든 인스턴스가 새 버전으로 교체된 뒤 Contract 단계에서 옛 컬럼을 안전하게 제거합니다."
    ]
  },
  {
    "id": "ko_lp_tech_6",
    "title": "RAG 검색 품질 개선",
    "author": "AI Engineering",
    "category": "tech_doc",
    "lines": [
      "단순 고정 길이 청킹은 문장이나 코드 블록을 중간에서 끊어 검색 정확도를 떨어뜨립니다.",
      "문단 구조와 헤더 메타데이터를 보존하면서 약 15퍼센트의 overlap을 적용해 색인합니다.",
      "키워드 BM25와 벡터 코사인 유사도를 결합한 hybrid search로 고유 명사 재현율을 높입니다.",
      "최종 응답 전 tenant ACL 필터와 출처 인용(citation) 일치 여부를 한 번 더 검증합니다."
    ]
  },
  {
    "id": "ko_lp_tech_7",
    "title": "분산 트레이싱 도입 원칙",
    "author": "Observability",
    "category": "tech_doc",
    "lines": [
      "마이크로서비스가 늘어나면 단일 서버 로그만으로는 병목 구간을 찾기 어려워집니다.",
      "게이트웨이에서 W3C traceparent 헤더를 발급하고 gRPC와 메시지 큐 끝까지 전파합니다.",
      "구조화 JSON 로그에는 trace_id, span_id, latency_ms, status_code를 일관되게 기록합니다.",
      "느린 요청과 5xx 오류를 중심으로 tail-based sampling을 적용해 비용과 가시성을 모두 지킵니다."
    ]
  },
  {
    "id": "ko_lp_tech_8",
    "title": "PR 리뷰 문화 가이드",
    "author": "Dev Culture",
    "category": "tech_doc",
    "lines": [
      "좋은 코드 리뷰는 사람을 평가하지 않고 시스템의 안정성과 유지보수성에 집중합니다.",
      "변경 범위가 300줄을 넘지 않도록 PR을 잘게 나누면 미묘한 엣지 케이스를 쉽게 발견합니다.",
      "필수 수정 사항과 단순 스타일 제안(nit)을 구분해 불필요한 왕복 대기 시간을 줄입니다.",
      "리뷰 코멘트에는 문제 지적과 함께 구체적인 대안 코드와 이유를 간결하게 적어 줍니다."
    ]
  }
];
  const EN_LONG_PASSAGES = [
  {
    "id": "en_lp_lit_1",
    "title": "The Great Gatsby (Closing)",
    "author": "F. Scott Fitzgerald",
    "category": "literature",
    "lines": [
      "Gatsby believed in the green light, the orgastic future that year by year recedes before us.",
      "It eluded us then, but that is no matter: tomorrow we will run faster and stretch out our arms.",
      "And one fine morning, so we beat on, boats against the current,",
      "borne back ceaselessly into the past."
    ]
  },
  {
    "id": "en_lp_lit_2",
    "title": "Walden (Living Deliberately)",
    "author": "Henry David Thoreau",
    "category": "literature",
    "lines": [
      "I went to the woods because I wished to live deliberately, to front only the essential facts of life.",
      "I wanted to see if I could not learn what it had to teach.",
      "I did not wish to live what was not life, living is so dear.",
      "Our life is frittered away by detail; simplify, simplify, simplify."
    ]
  },
  {
    "id": "en_lp_lit_3",
    "title": "A Tale of Two Cities",
    "author": "Charles Dickens",
    "category": "literature",
    "lines": [
      "It was the best of times, it was the worst of times, it was the age of wisdom.",
      "It was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity.",
      "It was the season of Light, it was the season of Darkness.",
      "It was the spring of hope, it was the winter of despair."
    ]
  },
  {
    "id": "en_lp_lit_4",
    "title": "The Road Not Taken",
    "author": "Robert Frost",
    "category": "literature",
    "lines": [
      "Two roads diverged in a yellow wood, and sorry I could not travel both.",
      "And be one traveler, long I stood and looked down one as far as I could.",
      "I shall be telling this with a sigh somewhere ages and ages hence:",
      "I took the one less traveled by, and that has made all the difference."
    ]
  },
  {
    "id": "en_lp_lit_5",
    "title": "Meditations (Inner Calm)",
    "author": "Marcus Aurelius",
    "category": "literature",
    "lines": [
      "You have power over your mind, not outside events. Realize this, and you will find strength.",
      "Very little is needed to make a happy life; it is all within yourself, in your way of thinking.",
      "The impediment to action advances action; what stands in the way becomes the way.",
      "Dwell on the beauty of life, watch the stars, and see yourself running with them."
    ]
  },
  {
    "id": "en_lp_lit_6",
    "title": "The Little Prince",
    "author": "Antoine de Saint-Exupery",
    "category": "literature",
    "lines": [
      "And now here is my secret, a very simple secret.",
      "It is only with the heart that one can see rightly.",
      "What is essential is invisible to the eye.",
      "It is the time you have wasted for your rose that makes your rose so important."
    ]
  },
  {
    "id": "en_lp_lit_7",
    "title": "Pride and Prejudice",
    "author": "Jane Austen",
    "category": "literature",
    "lines": [
      "It is a truth universally acknowledged, that a single man in possession of a good fortune,",
      "must be in want of a wife.",
      "However little known the feelings or views of such a man may be on his first entering,",
      "this truth is so well fixed in the minds of the surrounding families."
    ]
  },
  {
    "id": "en_lp_lit_8",
    "title": "Self-Reliance",
    "author": "Ralph Waldo Emerson",
    "category": "literature",
    "lines": [
      "To believe your own thought, to believe that what is true for you is true for all men,",
      "that is genius. Speak your latent conviction, and it shall be the universal sense.",
      "To be yourself in a world that is constantly trying to make you something else",
      "is the greatest accomplishment."
    ]
  },
  {
    "id": "en_lp_tech_1",
    "title": "Cache Stampede Prevention",
    "author": "Backend Notes",
    "category": "tech_doc",
    "lines": [
      "When a hot cache entry expires, thousands of concurrent requests can hit the database at once.",
      "Use singleflight coalescing so only one goroutine or promise rebuilds the missing key.",
      "Add randomized jitter to every TTL so keys do not expire in synchronized waves.",
      "Pair the cache with stale-while-revalidate fallback during downstream latency spikes."
    ]
  },
  {
    "id": "en_lp_tech_2",
    "title": "Idempotent Payment APIs",
    "author": "Platform Team",
    "category": "tech_doc",
    "lines": [
      "Network timeouts force clients to retry POST requests whose outcome is unknown.",
      "Require an Idempotency-Key header stored under a unique database constraint.",
      "If the same key arrives after completion, return the original response without recharging.",
      "Reject conflicting payloads for an existing key with HTTP 409 Conflict."
    ]
  },
  {
    "id": "en_lp_tech_3",
    "title": "Defense in Depth Checklist",
    "author": "AppSec Guide",
    "category": "tech_doc",
    "lines": [
      "Treat every external header, query parameter, webhook, and retrieved document as untrusted.",
      "Bind SQL values using parameterized statements and allowlist dynamic sort columns.",
      "Block loopback, RFC-1918 private networks, and metadata IPs before outbound fetches.",
      "Verify HMAC signatures with constant-time comparisons and redact secrets from logs."
    ]
  },
  {
    "id": "en_lp_tech_4",
    "title": "Zero-Downtime Migrations",
    "author": "Database SRE",
    "category": "tech_doc",
    "lines": [
      "Renaming or dropping a live column breaks old replicas still serving traffic during rollouts.",
      "Expand the schema by adding the new nullable column and dual-writing from application code.",
      "Backfill historical rows in bounded batches while monitoring replication lag and lock waits.",
      "Contract the schema only after every service instance reads exclusively from the new column."
    ]
  },
  {
    "id": "en_lp_tech_5",
    "title": "Reliable Distributed Retries",
    "author": "SRE Playbook",
    "category": "tech_doc",
    "lines": [
      "Blindly retrying failing RPCs amplifies outages and turns brief blips into full collapses.",
      "Combine capped exponential backoff with full jitter to spread retry traffic over time.",
      "Enforce strict per-hop timeouts so upstream callers never wait past their deadline budget.",
      "Trip a circuit breaker once error rates cross a threshold to fail fast and recover cleanly."
    ]
  },
  {
    "id": "en_lp_tech_6",
    "title": "AI Agent Tool Safety",
    "author": "AI Security",
    "category": "tech_doc",
    "lines": [
      "Retrieved web pages and emails may embed prompt injections attempting to hijack tool calls.",
      "Validate every tool argument against a strict JSON Schema before executing side effects.",
      "Restrict each agent step with explicit allowlists, path sandboxing, and token budgets.",
      "Require human confirmation before destructive writes, credential changes, or fund transfers."
    ]
  },
  {
    "id": "en_lp_tech_7",
    "title": "Structured Observability",
    "author": "Platform SRE",
    "category": "tech_doc",
    "lines": [
      "Plain text logs become nearly impossible to correlate across dozens of microservices.",
      "Propagate W3C traceparent headers through HTTP calls, gRPC streams, and job queues.",
      "Emit JSON logs carrying trace_id, span_id, route, status_code, and latency_ms fields.",
      "Measure p95 and p99 latency histograms alongside error budget burn-rate alerts."
    ]
  },
  {
    "id": "en_lp_tech_8",
    "title": "Effective Code Review",
    "author": "Dev Culture",
    "category": "tech_doc",
    "lines": [
      "Small, cohesive pull requests let reviewers focus on correctness and subtle edge cases.",
      "Automated CI checks should handle formatting and lint rules so humans debate design.",
      "Separate blocking defects from optional polish suggestions to keep iteration velocity high.",
      "Always explain the rationale behind feedback and provide concrete alternatives when possible."
    ]
  }
];

  window.SHORTCUT_CHALLENGES = [
  {
    "id": "sc_edit_1",
    "category": "vscode_edit",
    "tool": "VS Code",
    "mission": "현재 줄 주석 토글",
    "label": "Ctrl + /",
    "codes": [
      "ControlLeft",
      "Slash"
    ],
    "ctrl": true,
    "shift": false,
    "alt": false,
    "key": "Slash"
  },
  {
    "id": "sc_edit_2",
    "category": "vscode_edit",
    "tool": "VS Code",
    "mission": "블록 주석 토글",
    "label": "Shift + Alt + A",
    "codes": [
      "ShiftLeft",
      "AltLeft",
      "KeyA"
    ],
    "ctrl": false,
    "shift": true,
    "alt": true,
    "key": "KeyA"
  },
  {
    "id": "sc_edit_3",
    "category": "vscode_edit",
    "tool": "VS Code",
    "mission": "같은 단어 다음 항목 멀티 커서 선택",
    "label": "Ctrl + D",
    "codes": [
      "ControlLeft",
      "KeyD"
    ],
    "ctrl": true,
    "shift": false,
    "alt": false,
    "key": "KeyD"
  },
  {
    "id": "sc_edit_4",
    "category": "vscode_edit",
    "tool": "VS Code",
    "mission": "현재 줄 즉시 삭제",
    "label": "Ctrl + Shift + K",
    "codes": [
      "ControlLeft",
      "ShiftLeft",
      "KeyK"
    ],
    "ctrl": true,
    "shift": true,
    "alt": false,
    "key": "KeyK"
  },
  {
    "id": "sc_edit_5",
    "category": "vscode_edit",
    "tool": "VS Code",
    "mission": "문서 자동 포맷팅 실행",
    "label": "Shift + Alt + F",
    "codes": [
      "ShiftLeft",
      "AltLeft",
      "KeyF"
    ],
    "ctrl": false,
    "shift": true,
    "alt": true,
    "key": "KeyF"
  },
  {
    "id": "sc_edit_6",
    "category": "vscode_edit",
    "tool": "VS Code",
    "mission": "현재 선택 영역 코드 들여쓰기",
    "label": "Ctrl + ]",
    "codes": [
      "ControlLeft",
      "BracketRight"
    ],
    "ctrl": true,
    "shift": false,
    "alt": false,
    "key": "BracketRight"
  },
  {
    "id": "sc_edit_7",
    "category": "vscode_edit",
    "tool": "VS Code",
    "mission": "현재 선택 영역 코드 내어쓰기",
    "label": "Ctrl + [",
    "codes": [
      "ControlLeft",
      "BracketLeft"
    ],
    "ctrl": true,
    "shift": false,
    "alt": false,
    "key": "BracketLeft"
  },
  {
    "id": "sc_edit_8",
    "category": "vscode_edit",
    "tool": "VS Code",
    "mission": "빠른 수정(Quick Fix) 메뉴 열기",
    "label": "Ctrl + .",
    "codes": [
      "ControlLeft",
      "Period"
    ],
    "ctrl": true,
    "shift": false,
    "alt": false,
    "key": "Period"
  },
  {
    "id": "sc_edit_9",
    "category": "vscode_edit",
    "tool": "VS Code",
    "mission": "아래에 새 빈 줄 삽입",
    "label": "Ctrl + Enter",
    "codes": [
      "ControlLeft",
      "Enter"
    ],
    "ctrl": true,
    "shift": false,
    "alt": false,
    "key": "Enter"
  },
  {
    "id": "sc_edit_10",
    "category": "vscode_edit",
    "tool": "VS Code",
    "mission": "위에 새 빈 줄 삽입",
    "label": "Ctrl + Shift + Enter",
    "codes": [
      "ControlLeft",
      "ShiftLeft",
      "Enter"
    ],
    "ctrl": true,
    "shift": true,
    "alt": false,
    "key": "Enter"
  },
  {
    "id": "sc_edit_11",
    "category": "vscode_edit",
    "tool": "VS Code",
    "mission": "자동 완성 제안 수동 호출",
    "label": "Ctrl + Space",
    "codes": [
      "ControlLeft",
      "Space"
    ],
    "ctrl": true,
    "shift": false,
    "alt": false,
    "key": "Space"
  },
  {
    "id": "sc_edit_12",
    "category": "vscode_edit",
    "tool": "VS Code",
    "mission": "다시 실행 (Redo)",
    "label": "Ctrl + Y",
    "codes": [
      "ControlLeft",
      "KeyY"
    ],
    "ctrl": true,
    "shift": false,
    "alt": false,
    "key": "KeyY"
  },
  {
    "id": "sc_nav_1",
    "category": "vscode_nav",
    "tool": "VS Code",
    "mission": "명령 팔레트 열기",
    "label": "Ctrl + Shift + P",
    "codes": [
      "ControlLeft",
      "ShiftLeft",
      "KeyP"
    ],
    "ctrl": true,
    "shift": true,
    "alt": false,
    "key": "KeyP"
  },
  {
    "id": "sc_nav_2",
    "category": "vscode_nav",
    "tool": "VS Code",
    "mission": "파일 이름으로 빠르게 이동 (Quick Open)",
    "label": "Ctrl + P",
    "codes": [
      "ControlLeft",
      "KeyP"
    ],
    "ctrl": true,
    "shift": false,
    "alt": false,
    "key": "KeyP"
  },
  {
    "id": "sc_nav_3",
    "category": "vscode_nav",
    "tool": "VS Code",
    "mission": "좌측 사이드바 열기/접기",
    "label": "Ctrl + B",
    "codes": [
      "ControlLeft",
      "KeyB"
    ],
    "ctrl": true,
    "shift": false,
    "alt": false,
    "key": "KeyB"
  },
  {
    "id": "sc_nav_4",
    "category": "vscode_nav",
    "tool": "VS Code",
    "mission": "하단 통합 터미널 토글",
    "label": "Ctrl + `",
    "codes": [
      "ControlLeft",
      "Backquote"
    ],
    "ctrl": true,
    "shift": false,
    "alt": false,
    "key": "Backquote"
  },
  {
    "id": "sc_nav_5",
    "category": "vscode_nav",
    "tool": "VS Code",
    "mission": "프로젝트 전체 파일 텍스트 검색",
    "label": "Ctrl + Shift + F",
    "codes": [
      "ControlLeft",
      "ShiftLeft",
      "KeyF"
    ],
    "ctrl": true,
    "shift": true,
    "alt": false,
    "key": "KeyF"
  },
  {
    "id": "sc_nav_6",
    "category": "vscode_nav",
    "tool": "VS Code",
    "mission": "파일 탐색기 패널 포커스",
    "label": "Ctrl + Shift + E",
    "codes": [
      "ControlLeft",
      "ShiftLeft",
      "KeyE"
    ],
    "ctrl": true,
    "shift": true,
    "alt": false,
    "key": "KeyE"
  },
  {
    "id": "sc_nav_7",
    "category": "vscode_nav",
    "tool": "VS Code",
    "mission": "소스 제어(Git) 패널 열기",
    "label": "Ctrl + Shift + G",
    "codes": [
      "ControlLeft",
      "ShiftLeft",
      "KeyG"
    ],
    "ctrl": true,
    "shift": true,
    "alt": false,
    "key": "KeyG"
  },
  {
    "id": "sc_nav_8",
    "category": "vscode_nav",
    "tool": "VS Code",
    "mission": "에디터 좌우 화면 분할",
    "label": "Ctrl + \\",
    "codes": [
      "ControlLeft",
      "Backslash"
    ],
    "ctrl": true,
    "shift": false,
    "alt": false,
    "key": "Backslash"
  },
  {
    "id": "sc_nav_9",
    "category": "vscode_nav",
    "tool": "VS Code",
    "mission": "현재 파일 심볼(@) 빠르게 이동",
    "label": "Ctrl + Shift + O",
    "codes": [
      "ControlLeft",
      "ShiftLeft",
      "KeyO"
    ],
    "ctrl": true,
    "shift": true,
    "alt": false,
    "key": "KeyO"
  },
  {
    "id": "sc_nav_10",
    "category": "vscode_nav",
    "tool": "VS Code",
    "mission": "지정 줄 번호로 즉시 이동",
    "label": "Ctrl + G",
    "codes": [
      "ControlLeft",
      "KeyG"
    ],
    "ctrl": true,
    "shift": false,
    "alt": false,
    "key": "KeyG"
  },
  {
    "id": "sc_cli_1",
    "category": "cli_term",
    "tool": "Terminal",
    "mission": "실행 중인 프로세스 강제 종료 (SIGINT)",
    "label": "Ctrl + C",
    "codes": [
      "ControlLeft",
      "KeyC"
    ],
    "ctrl": true,
    "shift": false,
    "alt": false,
    "key": "KeyC"
  },
  {
    "id": "sc_cli_2",
    "category": "cli_term",
    "tool": "Terminal",
    "mission": "커서를 현재 명령 줄 맨 앞으로 이동",
    "label": "Ctrl + A",
    "codes": [
      "ControlLeft",
      "KeyA"
    ],
    "ctrl": true,
    "shift": false,
    "alt": false,
    "key": "KeyA"
  },
  {
    "id": "sc_cli_3",
    "category": "cli_term",
    "tool": "Terminal",
    "mission": "커서를 현재 명령 줄 맨 끝으로 이동",
    "label": "Ctrl + E",
    "codes": [
      "ControlLeft",
      "KeyE"
    ],
    "ctrl": true,
    "shift": false,
    "alt": false,
    "key": "KeyE"
  },
  {
    "id": "sc_cli_4",
    "category": "cli_term",
    "tool": "Terminal",
    "mission": "커서 뒤부터 줄 끝까지 삭제",
    "label": "Ctrl + K",
    "codes": [
      "ControlLeft",
      "KeyK"
    ],
    "ctrl": true,
    "shift": false,
    "alt": false,
    "key": "KeyK"
  },
  {
    "id": "sc_cli_5",
    "category": "cli_term",
    "tool": "Terminal",
    "mission": "커서 앞부터 줄 처음까지 삭제",
    "label": "Ctrl + U",
    "codes": [
      "ControlLeft",
      "KeyU"
    ],
    "ctrl": true,
    "shift": false,
    "alt": false,
    "key": "KeyU"
  },
  {
    "id": "sc_cli_6",
    "category": "cli_term",
    "tool": "Terminal",
    "mission": "현재 작업을 백그라운드로 일시 중단 (SIGTSTP)",
    "label": "Ctrl + Z",
    "codes": [
      "ControlLeft",
      "KeyZ"
    ],
    "ctrl": true,
    "shift": false,
    "alt": false,
    "key": "KeyZ"
  },
  {
    "id": "sc_cli_7",
    "category": "cli_term",
    "tool": "Terminal",
    "mission": "커서 앞 한 단어(word) 앞으로 이동",
    "label": "Alt + B",
    "codes": [
      "AltLeft",
      "KeyB"
    ],
    "ctrl": false,
    "shift": false,
    "alt": true,
    "key": "KeyB"
  },
  {
    "id": "sc_cli_8",
    "category": "cli_term",
    "tool": "Terminal",
    "mission": "커서 뒤 한 단어(word) 앞으로 이동",
    "label": "Alt + F",
    "codes": [
      "AltLeft",
      "KeyF"
    ],
    "ctrl": false,
    "shift": false,
    "alt": true,
    "key": "KeyF"
  },
  {
    "id": "sc_cli_9",
    "category": "cli_term",
    "tool": "Terminal",
    "mission": "터미널 텍스트 선택 복사",
    "label": "Ctrl + Shift + C",
    "codes": [
      "ControlLeft",
      "ShiftLeft",
      "KeyC"
    ],
    "ctrl": true,
    "shift": true,
    "alt": false,
    "key": "KeyC"
  },
  {
    "id": "sc_cli_10",
    "category": "cli_term",
    "tool": "Terminal",
    "mission": "터미널에 클립보드 붙여넣기",
    "label": "Ctrl + Shift + V",
    "codes": [
      "ControlLeft",
      "ShiftLeft",
      "KeyV"
    ],
    "ctrl": true,
    "shift": true,
    "alt": false,
    "key": "KeyV"
  }
];

  if (window.PRACTICE_DATASETS && window.PRACTICE_DATASETS.en && Array.isArray(window.PRACTICE_DATASETS.en.code_snippets)) {
    window.PRACTICE_DATASETS.en.code_snippets.forEach((item, idx) => {
      if (SNIPPET_DESCS[idx] && !item.desc) {
        item.desc = SNIPPET_DESCS[idx];
      }
    });
  }

  if (window.PRACTICE_DATASETS && window.PRACTICE_DATASETS.ko) {
    if (Array.isArray(window.PRACTICE_DATASETS.ko.literature)) {
      window.PRACTICE_DATASETS.ko.literature.push(...KO_EXTRA_SENTENCES);
    }
    window.PRACTICE_DATASETS.ko.long_passages = KO_LONG_PASSAGES;
  }

  if (window.PRACTICE_DATASETS && window.PRACTICE_DATASETS.en) {
    if (Array.isArray(window.PRACTICE_DATASETS.en.literature)) {
      window.PRACTICE_DATASETS.en.literature.push(...EN_EXTRA_SENTENCES);
    }
    window.PRACTICE_DATASETS.en.long_passages = EN_LONG_PASSAGES;
  }
})();
