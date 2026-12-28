/**
 * KeyReflex CodeLab — SQL (SQLite WASM 20코스) & Regex (실시간 하이라이터 15코스) 팩
 */
(function () {
  'use strict';
  window.CODE_CURRICULUM = window.CODE_CURRICULUM || {};
  window.CODE_CURRICULUM.sql = [
  {
    "id": "sql_beg_select_active_users",
    "title": "활성 사용자 필터링 및 정렬",
    "tier": 1,
    "level": "beginner",
    "track": "data_query",
    "category": "SQL",
    "complexity": {
      "time": "O(N log N)",
      "space": "O(N)"
    },
    "description": "users 테이블에서 active = 1이고 role = 'admin' 또는 'editor'인 사용자의 id, name을 id 오름차순으로 조회합니다.",
    "explanation": {
      "summary": "WHERE 조건과 IN 절, ORDER BY로 기본 조회를 안전하게 수행합니다.",
      "keyConcepts": [
        "SELECT",
        "WHERE",
        "IN",
        "ORDER BY"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "SELECT id, name",
          "explain": "출력할 id와 name 컬럼만 명시적으로 선택합니다."
        },
        {
          "line": 2,
          "code": "FROM users",
          "explain": "조회 대상 users 테이블을 지정합니다."
        },
        {
          "line": 3,
          "code": "WHERE active = 1 AND role IN ('admin', 'editor')",
          "explain": "활성 상태이면서 관리자 또는 편집자 역할인 행만 필터링합니다."
        },
        {
          "line": 4,
          "code": "ORDER BY id ASC;",
          "explain": "결과 순서를 결정적으로 유지하기 위해 id 오름차순 정렬합니다."
        }
      ],
      "complexity": {
        "time": "O(N log N)",
        "timeWhy": "정렬/집계 스캔 비용",
        "space": "O(N)",
        "spaceWhy": "중간 결과 버퍼"
      },
      "pitfalls": [
        "SELECT * 대신 필요한 컬럼만 명시하세요.",
        "문자열 리터럴은 작은따옴표(')를 사용합니다."
      ]
    },
    "code": "SELECT id, name\nFROM users\nWHERE active = 1 AND role IN ('admin', 'editor')\nORDER BY id ASC;",
    "skeleton": "SELECT id, name\nFROM users\nWHERE active = 1 AND ____\nORDER BY ____;",
    "entryPoint": null,
    "audit": {
      "bugSummary": "비활성 사용자(active = 0)를 조회하는 조건 오류가 있습니다.",
      "checklist": [
        "active = 1 조건 확인",
        "ORDER BY id ASC 확인"
      ],
      "buggyCode": "SELECT id, name\nFROM users\nWHERE active = 0 AND role IN ('admin', 'editor')\nORDER BY id ASC;",
      "focusLine": 3
    },
    "tests": [
      {
        "name": "기본 사용자 목록",
        "input": [
          "users(4건)"
        ],
        "seedSql": "INSERT INTO users VALUES (1,'alice','admin',1),(2,'bob','viewer',1),(3,'carol','editor',0),(4,'dave','editor',1);",
        "expected": [
          [
            1,
            "alice"
          ],
          [
            4,
            "dave"
          ]
        ]
      },
      {
        "name": "활성 관리자 없음",
        "input": [
          "users(2건)"
        ],
        "seedSql": "INSERT INTO users VALUES (1,'eve','viewer',1),(2,'frank','admin',0);",
        "expected": []
      }
    ],
    "setupSql": "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, role TEXT, active INTEGER);",
    "schemaPreview": [
      {
        "table": "users",
        "columns": [
          "id",
          "name",
          "role",
          "active"
        ],
        "rows": [
          [
            1,
            "alice",
            "admin",
            1
          ],
          [
            2,
            "bob",
            "viewer",
            1
          ],
          [
            3,
            "carol",
            "editor",
            0
          ]
        ]
      }
    ]
  },
  {
    "id": "sql_beg_like_prefix_search",
    "title": "접두사 검색 (LIKE) 및 LIMIT",
    "tier": 1,
    "level": "beginner",
    "track": "data_query",
    "category": "SQL",
    "complexity": {
      "time": "O(N log N)",
      "space": "O(N)"
    },
    "description": "products 테이블에서 category가 'audio'이고 name이 'Pro'로 시작하는 상품을 가격 오름차순 상위 2건 조회합니다.",
    "explanation": {
      "summary": "LIKE 'prefix%' 패턴과 LIMIT으로 상위 결과를 효율적으로 제한합니다.",
      "keyConcepts": [
        "LIKE",
        "AND",
        "ORDER BY",
        "LIMIT"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "SELECT name, price",
          "explain": "상품명과 가격 컬럼을 선택합니다."
        },
        {
          "line": 2,
          "code": "FROM products",
          "explain": "products 테이블에서 조회합니다."
        },
        {
          "line": 3,
          "code": "WHERE category = 'audio' AND name LIKE 'Pro%'",
          "explain": "카테고리가 audio이고 이름이 Pro로 시작하는 행을 찾습니다."
        },
        {
          "line": 4,
          "code": "ORDER BY price ASC, name ASC",
          "explain": "가격이 같을 때 이름이 결정적으로 정렬되도록 보조 키를 둡니다."
        },
        {
          "line": 5,
          "code": "LIMIT 2;",
          "explain": "상위 2개 상품만 반환합니다."
        }
      ],
      "complexity": {
        "time": "O(N log N)",
        "timeWhy": "정렬/집계 스캔 비용",
        "space": "O(N)",
        "spaceWhy": "중간 결과 버퍼"
      },
      "pitfalls": [
        "앞쪽 와일드카드('%term')는 인덱스를 타기 어렵지만 접두사('Pro%')는 B-Tree 인덱스를 활용할 수 있습니다."
      ]
    },
    "code": "SELECT name, price\nFROM products\nWHERE category = 'audio' AND name LIKE 'Pro%'\nORDER BY price ASC, name ASC\nLIMIT 2;",
    "skeleton": "SELECT name, price\nFROM products\nWHERE category = 'audio' AND ____\nORDER BY price ASC, name ASC\nLIMIT ____;",
    "entryPoint": null,
    "audit": {
      "bugSummary": "접두사가 아닌 접미사('%Pro') 패턴을 사용하고 있습니다.",
      "checklist": [
        "'Pro%' 접두사 패턴 확인",
        "LIMIT 2 확인"
      ],
      "buggyCode": "SELECT name, price\nFROM products\nWHERE category = 'audio' AND name LIKE '%Pro'\nORDER BY price ASC, name ASC\nLIMIT 2;",
      "focusLine": 3
    },
    "tests": [
      {
        "name": "오디오 접두사 검색",
        "input": [
          "products(4건)"
        ],
        "seedSql": "INSERT INTO products VALUES (1,'ProMic','audio',120,5),(2,'ProDAC','audio',90,2),(3,'MiniPro','audio',50,9),(4,'ProAmp','audio',150,1);",
        "expected": [
          [
            "ProDAC",
            90
          ],
          [
            "ProMic",
            120
          ]
        ]
      },
      {
        "name": "카테고리 불일치 포함",
        "input": [
          "products(3건)"
        ],
        "seedSql": "INSERT INTO products VALUES (1,'ProKey','kbd',100,3),(2,'ProBud','audio',80,4),(3,'StudioMic','audio',60,2);",
        "expected": [
          [
            "ProBud",
            80
          ]
        ]
      }
    ],
    "setupSql": "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, category TEXT, price INTEGER, stock INTEGER);",
    "schemaPreview": [
      {
        "table": "products",
        "columns": [
          "id",
          "name",
          "category",
          "price",
          "stock"
        ],
        "rows": [
          [
            1,
            "ProMic",
            "audio",
            120,
            5
          ],
          [
            2,
            "ProDAC",
            "audio",
            90,
            2
          ],
          [
            3,
            "MiniPro",
            "audio",
            50,
            9
          ]
        ]
      }
    ]
  },
  {
    "id": "sql_beg_distinct_countries",
    "title": "고유 국가 코드 목록 (DISTINCT)",
    "tier": 1,
    "level": "beginner",
    "track": "data_query",
    "category": "SQL",
    "complexity": {
      "time": "O(N log N)",
      "space": "O(N)"
    },
    "description": "users 테이블에서 NULL이 아닌 country 값을 중복 제거하여 알파벳순으로 조회합니다.",
    "explanation": {
      "summary": "DISTINCT와 IS NOT NULL 조건으로 고유 차원 목록을 정제합니다.",
      "keyConcepts": [
        "DISTINCT",
        "IS NOT NULL",
        "ORDER BY"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "SELECT DISTINCT country",
          "explain": "중복된 국가 코드를 제거하여 유일한 값만 남깁니다."
        },
        {
          "line": 2,
          "code": "FROM users",
          "explain": "users 테이블을 스캔합니다."
        },
        {
          "line": 3,
          "code": "WHERE country IS NOT NULL",
          "explain": "NULL 국가 값을 안전하게 제외합니다."
        },
        {
          "line": 4,
          "code": "ORDER BY country ASC;",
          "explain": "국가 코드를 알파벳 오름차순으로 정렬합니다."
        }
      ],
      "complexity": {
        "time": "O(N log N)",
        "timeWhy": "정렬/집계 스캔 비용",
        "space": "O(N)",
        "spaceWhy": "중간 결과 버퍼"
      },
      "pitfalls": [
        "SQL에서 NULL 비교는 '= NULL'이 아니라 반드시 'IS NULL / IS NOT NULL'을 사용해야 합니다."
      ]
    },
    "code": "SELECT DISTINCT country\nFROM users\nWHERE country IS NOT NULL\nORDER BY country ASC;",
    "skeleton": "SELECT ____\nFROM users\nWHERE country ____\nORDER BY country ASC;",
    "entryPoint": null,
    "audit": {
      "bugSummary": "DISTINCT 키워드가 빠져 중복 국가가 그대로 출력됩니다.",
      "checklist": [
        "SELECT DISTINCT 사용 확인",
        "IS NOT NULL 조건 확인"
      ],
      "buggyCode": "SELECT country\nFROM users\nWHERE country IS NOT NULL\nORDER BY country ASC;",
      "focusLine": 1
    },
    "tests": [
      {
        "name": "중복 및 NULL 포함",
        "input": [
          "users(5건)"
        ],
        "seedSql": "INSERT INTO users VALUES (1,'kim','KR'),(2,'lee','KR'),(3,'sam','US'),(4,'noah',NULL),(5,'mei','JP');",
        "expected": [
          [
            "JP"
          ],
          [
            "KR"
          ],
          [
            "US"
          ]
        ]
      },
      {
        "name": "단일 국가",
        "input": [
          "users(2건)"
        ],
        "seedSql": "INSERT INTO users VALUES (1,'a','KR'),(2,'b','KR');",
        "expected": [
          [
            "KR"
          ]
        ]
      }
    ],
    "setupSql": "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, country TEXT);\nCREATE TABLE orders (id INTEGER PRIMARY KEY, user_id INTEGER, status TEXT, amount INTEGER, created_at TEXT);",
    "schemaPreview": [
      {
        "table": "users",
        "columns": [
          "id",
          "name",
          "country"
        ],
        "rows": [
          [
            1,
            "kim",
            "KR"
          ],
          [
            2,
            "lee",
            "KR"
          ],
          [
            3,
            "sam",
            "US"
          ],
          [
            4,
            "noah",
            null
          ]
        ]
      }
    ]
  },
  {
    "id": "sql_beg_coalesce_invoice_total",
    "title": "NULL 안전 청구 합계 (COALESCE)",
    "tier": 1,
    "level": "beginner",
    "track": "data_query",
    "category": "SQL",
    "complexity": {
      "time": "O(N log N)",
      "space": "O(N)"
    },
    "description": "invoices 테이블에서 tax가 NULL일 수 있을 때 amount + COALESCE(tax, 0)으로 총액(total)을 계산해 id순 조회합니다.",
    "explanation": {
      "summary": "SQL의 NULL 전파(amount + NULL = NULL) 문제를 COALESCE로 방어합니다.",
      "keyConcepts": [
        "COALESCE",
        "AS",
        "NULL 처리"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "SELECT customer, amount + COALESCE(tax, 0) AS total",
          "explain": "tax가 NULL이면 0으로 대체해 총 청구액을 계산합니다."
        },
        {
          "line": 2,
          "code": "FROM invoices",
          "explain": "invoices 테이블에서 읽습니다."
        },
        {
          "line": 3,
          "code": "ORDER BY id ASC;",
          "explain": "청구서 id 순서를 유지합니다."
        }
      ],
      "complexity": {
        "time": "O(N log N)",
        "timeWhy": "정렬/집계 스캔 비용",
        "space": "O(N)",
        "spaceWhy": "중간 결과 버퍼"
      },
      "pitfalls": [
        "NULL과 숫자를 더하면 전체 결과가 NULL이 되므로 반드시 기본값을 지정하세요."
      ]
    },
    "code": "SELECT customer, amount + COALESCE(tax, 0) AS total\nFROM invoices\nORDER BY id ASC;",
    "skeleton": "SELECT customer, amount + ____ AS total\nFROM invoices\nORDER BY id ASC;",
    "entryPoint": null,
    "audit": {
      "bugSummary": "tax가 NULL일 때 total 전체가 NULL로 붕괴됩니다.",
      "checklist": [
        "COALESCE(tax, 0) 적용 확인"
      ],
      "buggyCode": "SELECT customer, amount + tax AS total\nFROM invoices\nORDER BY id ASC;",
      "focusLine": 1
    },
    "tests": [
      {
        "name": "NULL 세금 혼합",
        "input": [
          "invoices(3건)"
        ],
        "seedSql": "INSERT INTO invoices VALUES (1,'acme',100,10),(2,'beta',200,NULL),(3,'gamma',50,0);",
        "expected": [
          [
            "acme",
            110
          ],
          [
            "beta",
            200
          ],
          [
            "gamma",
            50
          ]
        ]
      },
      {
        "name": "전부 NULL 세금",
        "input": [
          "invoices(1건)"
        ],
        "seedSql": "INSERT INTO invoices VALUES (1,'solo',300,NULL);",
        "expected": [
          [
            "solo",
            300
          ]
        ]
      }
    ],
    "setupSql": "CREATE TABLE invoices (id INTEGER PRIMARY KEY, customer TEXT, amount INTEGER, tax INTEGER);",
    "schemaPreview": [
      {
        "table": "invoices",
        "columns": [
          "id",
          "customer",
          "amount",
          "tax"
        ],
        "rows": [
          [
            1,
            "acme",
            100,
            10
          ],
          [
            2,
            "beta",
            200,
            null
          ]
        ]
      }
    ]
  },
  {
    "id": "sql_beg_case_priority_label",
    "title": "조건 분기 라벨링 (CASE WHEN)",
    "tier": 1,
    "level": "beginner",
    "track": "data_query",
    "category": "SQL",
    "complexity": {
      "time": "O(N log N)",
      "space": "O(N)"
    },
    "description": "tasks 테이블의 priority 숫자(3=high, 2=medium, 그 외=low)를 CASE 식으로 등급 변환해 id순 조회합니다.",
    "explanation": {
      "summary": "CASE WHEN ... ELSE ... END 식으로 비즈니스 등급을 SQL 내에서 직접 분류합니다.",
      "keyConcepts": [
        "CASE WHEN",
        "ELSE",
        "END"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "SELECT title,",
          "explain": "작업 제목을 출력합니다."
        },
        {
          "line": 2,
          "code": "CASE WHEN priority >= 3 THEN 'high'",
          "explain": "우선순위가 3 이상이면 high로 분류합니다."
        },
        {
          "line": 3,
          "code": "WHEN priority = 2 THEN 'medium'",
          "explain": "우선순위가 2이면 medium으로 분류합니다."
        },
        {
          "line": 4,
          "code": "ELSE 'low' END AS level",
          "explain": "그 외 값은 low 기본 등급을 부여합니다."
        },
        {
          "line": 5,
          "code": "FROM tasks ORDER BY id ASC;",
          "explain": "id 오름차순으로 결과를 정렬합니다."
        }
      ],
      "complexity": {
        "time": "O(N log N)",
        "timeWhy": "정렬/집계 스캔 비용",
        "space": "O(N)",
        "spaceWhy": "중간 결과 버퍼"
      },
      "pitfalls": [
        "ELSE 절을 생략하면 일치하지 않는 행이 NULL로 반환됩니다."
      ]
    },
    "code": "SELECT title,\n  CASE WHEN priority >= 3 THEN 'high'\n       WHEN priority = 2 THEN 'medium'\n       ELSE 'low' END AS level\nFROM tasks ORDER BY id ASC;",
    "skeleton": "SELECT title,\n  CASE WHEN ____ THEN 'high'\n       WHEN priority = 2 THEN 'medium'\n       ____ END AS level\nFROM tasks ORDER BY id ASC;",
    "entryPoint": null,
    "audit": {
      "bugSummary": "priority = 3을 high로 잡지 못하는 경계값(>) 버그입니다.",
      "checklist": [
        "priority >= 3 경계 등호 확인"
      ],
      "buggyCode": "SELECT title,\n  CASE WHEN priority > 3 THEN 'high'\n       WHEN priority = 2 THEN 'medium'\n       ELSE 'low' END AS level\nFROM tasks ORDER BY id ASC;",
      "focusLine": 2
    },
    "tests": [
      {
        "name": "전 등급 혼합",
        "input": [
          "tasks(4건)"
        ],
        "seedSql": "INSERT INTO tasks VALUES (1,'Fix auth','open',3),(2,'Docs','open',1),(3,'Cache','open',2),(4,'Hotfix','open',5);",
        "expected": [
          [
            "Fix auth",
            "high"
          ],
          [
            "Docs",
            "low"
          ],
          [
            "Cache",
            "medium"
          ],
          [
            "Hotfix",
            "high"
          ]
        ]
      },
      {
        "name": "낮은 우선순위만",
        "input": [
          "tasks(2건)"
        ],
        "seedSql": "INSERT INTO tasks VALUES (1,'Cleanup','open',0),(2,'Format','open',1);",
        "expected": [
          [
            "Cleanup",
            "low"
          ],
          [
            "Format",
            "low"
          ]
        ]
      }
    ],
    "setupSql": "CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT, status TEXT, priority INTEGER);",
    "schemaPreview": [
      {
        "table": "tasks",
        "columns": [
          "id",
          "title",
          "status",
          "priority"
        ],
        "rows": [
          [
            1,
            "Fix auth",
            "open",
            3
          ],
          [
            2,
            "Docs",
            "open",
            1
          ]
        ]
      }
    ]
  },
  {
    "id": "sql_beg_group_by_count",
    "title": "부서별 인원 수 집계 (GROUP BY)",
    "tier": 1,
    "level": "beginner",
    "track": "data_query",
    "category": "SQL",
    "complexity": {
      "time": "O(N log N)",
      "space": "O(N)"
    },
    "description": "employees 테이블에서 부서(dept)별 인원 수(cnt)를 집계하고 dept 오름차순으로 반환합니다.",
    "explanation": {
      "summary": "GROUP BY와 COUNT(*)로 그룹 단위 카디널리티를 집계합니다.",
      "keyConcepts": [
        "GROUP BY",
        "COUNT(*)",
        "ORDER BY"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "SELECT dept, COUNT(*) AS cnt",
          "explain": "부서명과 해당 부서 직원 수를 계산합니다."
        },
        {
          "line": 2,
          "code": "FROM employees",
          "explain": "employees 테이블을 읽습니다."
        },
        {
          "line": 3,
          "code": "GROUP BY dept",
          "explain": "부서명 기준으로 행을 그룹화합니다."
        },
        {
          "line": 4,
          "code": "ORDER BY dept ASC;",
          "explain": "부서명 오름차순으로 정렬합니다."
        }
      ],
      "complexity": {
        "time": "O(N log N)",
        "timeWhy": "정렬/집계 스캔 비용",
        "space": "O(N)",
        "spaceWhy": "중간 결과 버퍼"
      },
      "pitfalls": [
        "집계되지 않은 SELECT 컬럼은 반드시 GROUP BY 절에 포함되어야 합니다."
      ]
    },
    "code": "SELECT dept, COUNT(*) AS cnt\nFROM employees\nGROUP BY dept\nORDER BY dept ASC;",
    "skeleton": "SELECT dept, ____ AS cnt\nFROM employees\nGROUP BY ____\nORDER BY dept ASC;",
    "entryPoint": null,
    "audit": {
      "bugSummary": "부서명 정렬 방향이 오름차순(ASC) 대신 내림차순(DESC)입니다.",
      "checklist": [
        "ORDER BY dept ASC 확인"
      ],
      "buggyCode": "SELECT dept, COUNT(*) AS cnt\nFROM employees\nGROUP BY dept\nORDER BY dept DESC;",
      "focusLine": 4
    },
    "tests": [
      {
        "name": "3개 부서 집계",
        "input": [
          "employees(5건)"
        ],
        "seedSql": "INSERT INTO employees VALUES (1,'a','eng',100,NULL),(2,'b','eng',120,1),(3,'c','ops',90,NULL),(4,'d','eng',110,1),(5,'e','design',95,NULL);",
        "expected": [
          [
            "design",
            1
          ],
          [
            "eng",
            3
          ],
          [
            "ops",
            1
          ]
        ]
      },
      {
        "name": "단일 부서",
        "input": [
          "employees(2건)"
        ],
        "seedSql": "INSERT INTO employees VALUES (1,'x','qa',80,NULL),(2,'y','qa',85,NULL);",
        "expected": [
          [
            "qa",
            2
          ]
        ]
      }
    ],
    "setupSql": "CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, dept TEXT, salary INTEGER, manager_id INTEGER);",
    "schemaPreview": [
      {
        "table": "employees",
        "columns": [
          "id",
          "name",
          "dept",
          "salary",
          "manager_id"
        ],
        "rows": [
          [
            1,
            "a",
            "eng",
            100,
            null
          ],
          [
            2,
            "b",
            "eng",
            120,
            1
          ],
          [
            3,
            "c",
            "ops",
            90,
            null
          ]
        ]
      }
    ]
  },
  {
    "id": "sql_beg_having_high_avg",
    "title": "그룹 조건 필터링 (HAVING)",
    "tier": 1,
    "level": "beginner",
    "track": "data_query",
    "category": "SQL",
    "complexity": {
      "time": "O(N log N)",
      "space": "O(N)"
    },
    "description": "employees 테이블에서 인원이 2명 이상이고 평균 급여가 100 이상인 부서의 dept, cnt를 dept순 조회합니다.",
    "explanation": {
      "summary": "WHERE(행 필터)와 HAVING(그룹 집계 필터)의 실행 시점 차이를 익힙니다.",
      "keyConcepts": [
        "GROUP BY",
        "HAVING",
        "AVG",
        "COUNT"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "SELECT dept, COUNT(*) AS cnt",
          "explain": "부서명과 인원 수를 반환합니다."
        },
        {
          "line": 2,
          "code": "FROM employees",
          "explain": "employees 테이블을 스캔합니다."
        },
        {
          "line": 3,
          "code": "GROUP BY dept",
          "explain": "부서별로 묶습니다."
        },
        {
          "line": 4,
          "code": "HAVING COUNT(*) >= 2 AND AVG(salary) >= 100",
          "explain": "인원 2명 이상이면서 평균 급여 100 이상 그룹만 통과시킵니다."
        },
        {
          "line": 5,
          "code": "ORDER BY dept ASC;",
          "explain": "부서명 오름차순으로 정렬합니다."
        }
      ],
      "complexity": {
        "time": "O(N log N)",
        "timeWhy": "정렬/집계 스캔 비용",
        "space": "O(N)",
        "spaceWhy": "중간 결과 버퍼"
      },
      "pitfalls": [
        "집계 함수 조건은 WHERE 절이 아니라 반드시 HAVING 절에 작성해야 합니다."
      ]
    },
    "code": "SELECT dept, COUNT(*) AS cnt\nFROM employees\nGROUP BY dept\nHAVING COUNT(*) >= 2 AND AVG(salary) >= 100\nORDER BY dept ASC;",
    "skeleton": "SELECT dept, COUNT(*) AS cnt\nFROM employees\nGROUP BY dept\nHAVING ____\nORDER BY dept ASC;",
    "entryPoint": null,
    "audit": {
      "bugSummary": "인원이 정확히 2명인 부서를 탈락시키는(>) 경계 오류입니다.",
      "checklist": [
        "COUNT(*) >= 2 확인",
        "AVG(salary) >= 100 확인"
      ],
      "buggyCode": "SELECT dept, COUNT(*) AS cnt\nFROM employees\nGROUP BY dept\nHAVING COUNT(*) > 2 AND AVG(salary) >= 100\nORDER BY dept ASC;",
      "focusLine": 4
    },
    "tests": [
      {
        "name": "경계값 2명 부서",
        "input": [
          "employees(5건)"
        ],
        "seedSql": "INSERT INTO employees VALUES (1,'a','eng',120,NULL),(2,'b','eng',100,1),(3,'c','ops',80,NULL),(4,'d','ops',90,3),(5,'e','ai',150,NULL);",
        "expected": [
          [
            "eng",
            2
          ]
        ]
      },
      {
        "name": "모두 통과",
        "input": [
          "employees(4건)"
        ],
        "seedSql": "INSERT INTO employees VALUES (1,'a','be',100,NULL),(2,'b','be',100,1),(3,'c','fe',110,NULL),(4,'d','fe',130,3);",
        "expected": [
          [
            "be",
            2
          ],
          [
            "fe",
            2
          ]
        ]
      }
    ],
    "setupSql": "CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, dept TEXT, salary INTEGER, manager_id INTEGER);",
    "schemaPreview": [
      {
        "table": "employees",
        "columns": [
          "id",
          "name",
          "dept",
          "salary",
          "manager_id"
        ],
        "rows": [
          [
            1,
            "a",
            "eng",
            120,
            null
          ],
          [
            2,
            "b",
            "eng",
            100,
            1
          ],
          [
            3,
            "c",
            "ops",
            80,
            null
          ]
        ]
      }
    ]
  },
  {
    "id": "sql_mid_inner_join_paid",
    "title": "결제 완료 주문 합계 (INNER JOIN)",
    "tier": 2,
    "level": "intermediate",
    "track": "data_query",
    "category": "SQL",
    "complexity": {
      "time": "O(N log N)",
      "space": "O(N)"
    },
    "description": "users와 orders를 조인해 status = 'PAID' 주문 총액이 있는 사용자 이름과 합계를 합계 내림차순·이름 오름차순으로 조회합니다.",
    "explanation": {
      "summary": "INNER JOIN과 GROUP BY로 매출 발생 사용자만 정확히 집계합니다.",
      "keyConcepts": [
        "INNER JOIN",
        "ON",
        "SUM",
        "GROUP BY"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "SELECT u.name, SUM(o.amount) AS total_paid",
          "explain": "사용자 이름과 결제 완료 주문 총액을 계산합니다."
        },
        {
          "line": 2,
          "code": "FROM users u",
          "explain": "users 테이블 별칭 u로 시작합니다."
        },
        {
          "line": 3,
          "code": "INNER JOIN orders o ON o.user_id = u.id",
          "explain": "user_id 외래키로 주문 행을 결합합니다."
        },
        {
          "line": 4,
          "code": "WHERE o.status = 'PAID'",
          "explain": "결제 완료(PAID) 주문만 필터링합니다."
        },
        {
          "line": 5,
          "code": "GROUP BY u.id, u.name",
          "explain": "동명이인을 구분하도록 u.id까지 함께 그룹화합니다."
        },
        {
          "line": 6,
          "code": "ORDER BY total_paid DESC, u.name ASC;",
          "explain": "합계 내림차순, 동률 시 이름 오름차순으로 정렬합니다."
        }
      ],
      "complexity": {
        "time": "O(N log N)",
        "timeWhy": "정렬/집계 스캔 비용",
        "space": "O(N)",
        "spaceWhy": "중간 결과 버퍼"
      },
      "pitfalls": [
        "ON 절의 조건 누락 시 카테시안 곱이 발생해 금액이 폭증합니다."
      ]
    },
    "code": "SELECT u.name, SUM(o.amount) AS total_paid\nFROM users u\nINNER JOIN orders o ON o.user_id = u.id\nWHERE o.status = 'PAID'\nGROUP BY u.id, u.name\nORDER BY total_paid DESC, u.name ASC;",
    "skeleton": "SELECT u.name, SUM(o.amount) AS total_paid\nFROM users u\nINNER JOIN orders o ON ____\nWHERE ____\nGROUP BY u.id, u.name\nORDER BY total_paid DESC, u.name ASC;",
    "entryPoint": null,
    "audit": {
      "bugSummary": "결제 완료(PAID)가 아닌 주문을 합산하는 조건 반전 버그입니다.",
      "checklist": [
        "o.status = 'PAID' 조건 확인",
        "GROUP BY u.id, u.name 확인"
      ],
      "buggyCode": "SELECT u.name, SUM(o.amount) AS total_paid\nFROM users u\nINNER JOIN orders o ON o.user_id = u.id\nWHERE o.status != 'PAID'\nGROUP BY u.id, u.name\nORDER BY total_paid DESC, u.name ASC;",
      "focusLine": 4
    },
    "tests": [
      {
        "name": "혼합 주문 상태",
        "input": [
          "users(3), orders(4)"
        ],
        "seedSql": "INSERT INTO users VALUES (1,'alice','KR'),(2,'bob','US'),(3,'carol','JP'); INSERT INTO orders VALUES (1,1,'PAID',50,'2026-01-01'),(2,1,'PAID',30,'2026-01-02'),(3,2,'PAID',80,'2026-01-03'),(4,3,'CANCEL',200,'2026-01-04');",
        "expected": [
          [
            "alice",
            80
          ],
          [
            "bob",
            80
          ]
        ]
      },
      {
        "name": "결제 완료 0건",
        "input": [
          "users(1), orders(1)"
        ],
        "seedSql": "INSERT INTO users VALUES (1,'zoe','KR'); INSERT INTO orders VALUES (1,1,'PENDING',40,'2026-01-01');",
        "expected": []
      }
    ],
    "setupSql": "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, country TEXT);\nCREATE TABLE orders (id INTEGER PRIMARY KEY, user_id INTEGER, status TEXT, amount INTEGER, created_at TEXT);",
    "schemaPreview": [
      {
        "table": "orders",
        "columns": [
          "id",
          "user_id",
          "status",
          "amount",
          "created_at"
        ],
        "rows": [
          [
            1,
            1,
            "PAID",
            50,
            "2026-01-01"
          ],
          [
            2,
            1,
            "CANCEL",
            99,
            "2026-01-02"
          ]
        ]
      }
    ]
  },
  {
    "id": "sql_mid_left_join_zero_orders",
    "title": "주문 없는 사용자 포함 (LEFT JOIN)",
    "tier": 2,
    "level": "intermediate",
    "track": "data_query",
    "category": "SQL",
    "complexity": {
      "time": "O(N log N)",
      "space": "O(N)"
    },
    "description": "모든 사용자의 이름과 PAID 주문 건수(없으면 0)를 id순으로 조회합니다.",
    "explanation": {
      "summary": "LEFT JOIN 시 필터 조건을 WHERE가 아닌 ON 절에 두어야 0건 사용자가 보존됩니다.",
      "keyConcepts": [
        "LEFT JOIN",
        "ON 필터링",
        "COUNT(col)"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "SELECT u.name, COUNT(o.id) AS paid_cnt",
          "explain": "NULL이 아닌 매칭 주문 id만 세어 0건을 정확히 표시합니다."
        },
        {
          "line": 2,
          "code": "FROM users u",
          "explain": "기준 테이블 users의 모든 행을 보존합니다."
        },
        {
          "line": 3,
          "code": "LEFT JOIN orders o ON o.user_id = u.id AND o.status = 'PAID'",
          "explain": "PAID 필터를 ON 절에 두어 미결제 사용자 탈락을 방지합니다."
        },
        {
          "line": 4,
          "code": "GROUP BY u.id, u.name",
          "explain": "사용자 단위로 묶습니다."
        },
        {
          "line": 5,
          "code": "ORDER BY u.id ASC;",
          "explain": "id 오름차순 정렬합니다."
        }
      ],
      "complexity": {
        "time": "O(N log N)",
        "timeWhy": "정렬/집계 스캔 비용",
        "space": "O(N)",
        "spaceWhy": "중간 결과 버퍼"
      },
      "pitfalls": [
        "COUNT(*)는 NULL 조인 행도 1로 세므로 반드시 COUNT(o.id)를 사용해야 0이 나옵니다."
      ]
    },
    "code": "SELECT u.name, COUNT(o.id) AS paid_cnt\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id AND o.status = 'PAID'\nGROUP BY u.id, u.name\nORDER BY u.id ASC;",
    "skeleton": "SELECT u.name, ____ AS paid_cnt\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id ____\nGROUP BY u.id, u.name\nORDER BY u.id ASC;",
    "entryPoint": null,
    "audit": {
      "bugSummary": "COUNT(*) 사용으로 주문이 0건인 사용자도 1건으로 집계됩니다.",
      "checklist": [
        "COUNT(o.id) 사용 확인",
        "ON 절에 status = 'PAID' 유지 확인"
      ],
      "buggyCode": "SELECT u.name, COUNT(*) AS paid_cnt\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id AND o.status = 'PAID'\nGROUP BY u.id, u.name\nORDER BY u.id ASC;",
      "focusLine": 1
    },
    "tests": [
      {
        "name": "미주문·취소 사용자 포함",
        "input": [
          "users(3), orders(2)"
        ],
        "seedSql": "INSERT INTO users VALUES (1,'alice','KR'),(2,'bob','US'),(3,'carol','KR'); INSERT INTO orders VALUES (1,1,'PAID',50,'2026-01-01'),(2,2,'CANCEL',20,'2026-01-02');",
        "expected": [
          [
            "alice",
            1
          ],
          [
            "bob",
            0
          ],
          [
            "carol",
            0
          ]
        ]
      },
      {
        "name": "전부 미주문",
        "input": [
          "users(2), orders(0)"
        ],
        "seedSql": "INSERT INTO users VALUES (1,'a','KR'),(2,'b','KR');",
        "expected": [
          [
            "a",
            0
          ],
          [
            "b",
            0
          ]
        ]
      }
    ],
    "setupSql": "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, country TEXT);\nCREATE TABLE orders (id INTEGER PRIMARY KEY, user_id INTEGER, status TEXT, amount INTEGER, created_at TEXT);",
    "schemaPreview": [
      {
        "table": "orders",
        "columns": [
          "id",
          "user_id",
          "status",
          "amount",
          "created_at"
        ],
        "rows": [
          [
            1,
            1,
            "PAID",
            50,
            "2026-01-01"
          ],
          [
            2,
            2,
            "CANCEL",
            20,
            "2026-01-02"
          ]
        ]
      }
    ]
  },
  {
    "id": "sql_mid_anti_join_no_orders",
    "title": "미구매 사용자 탐색 (Anti-Join)",
    "tier": 2,
    "level": "intermediate",
    "track": "data_query",
    "category": "SQL",
    "complexity": {
      "time": "O(N log N)",
      "space": "O(N)"
    },
    "description": "주문이 단 한 건도 없는 사용자의 name을 알파벳순으로 조회합니다.",
    "explanation": {
      "summary": "LEFT JOIN ... WHERE right.id IS NULL 패턴으로 차집합(Anti-Join)을 구합니다.",
      "keyConcepts": [
        "LEFT JOIN",
        "IS NULL",
        "Anti-Join"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "SELECT u.name",
          "explain": "미구매 사용자 이름만 반환합니다."
        },
        {
          "line": 2,
          "code": "FROM users u",
          "explain": "users 테이블을 기준으로 합니다."
        },
        {
          "line": 3,
          "code": "LEFT JOIN orders o ON o.user_id = u.id",
          "explain": "주문과 왼쪽 외부 조인합니다."
        },
        {
          "line": 4,
          "code": "WHERE o.id IS NULL",
          "explain": "매칭된 주문이 전혀 없는 행만 남깁니다."
        },
        {
          "line": 5,
          "code": "ORDER BY u.name ASC;",
          "explain": "이름 오름차순으로 정렬합니다."
        }
      ],
      "complexity": {
        "time": "O(N log N)",
        "timeWhy": "정렬/집계 스캔 비용",
        "space": "O(N)",
        "spaceWhy": "중간 결과 버퍼"
      },
      "pitfalls": [
        "NOT IN 서브쿼리에 NULL이 섞이면 전체 결과가 빈 집합이 되므로 LEFT JOIN/NOT EXISTS가 안전합니다."
      ]
    },
    "code": "SELECT u.name\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nWHERE o.id IS NULL\nORDER BY u.name ASC;",
    "skeleton": "SELECT u.name\nFROM users u\n____ ON o.user_id = u.id\nWHERE ____\nORDER BY u.name ASC;",
    "entryPoint": null,
    "audit": {
      "bugSummary": "IS NOT NULL 조건으로 인해 반대로 구매한 사용자가 조회됩니다.",
      "checklist": [
        "WHERE o.id IS NULL 확인"
      ],
      "buggyCode": "SELECT u.name\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nWHERE o.id IS NOT NULL\nORDER BY u.name ASC;",
      "focusLine": 4
    },
    "tests": [
      {
        "name": "구매/미구매 혼합",
        "input": [
          "users(3), orders(2)"
        ],
        "seedSql": "INSERT INTO users VALUES (1,'alice','KR'),(2,'bob','KR'),(3,'carol','US'); INSERT INTO orders VALUES (1,1,'PAID',10,'2026-01-01'),(2,1,'PAID',20,'2026-01-02');",
        "expected": [
          [
            "bob"
          ],
          [
            "carol"
          ]
        ]
      },
      {
        "name": "모두 구매",
        "input": [
          "users(2), orders(2)"
        ],
        "seedSql": "INSERT INTO users VALUES (1,'a','KR'),(2,'b','KR'); INSERT INTO orders VALUES (1,1,'PAID',5,'2026-01-01'),(2,2,'PAID',5,'2026-01-01');",
        "expected": []
      }
    ],
    "setupSql": "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, country TEXT);\nCREATE TABLE orders (id INTEGER PRIMARY KEY, user_id INTEGER, status TEXT, amount INTEGER, created_at TEXT);",
    "schemaPreview": [
      {
        "table": "users",
        "columns": [
          "id",
          "name",
          "country"
        ],
        "rows": [
          [
            1,
            "alice",
            "KR"
          ],
          [
            2,
            "bob",
            "KR"
          ]
        ]
      }
    ]
  },
  {
    "id": "sql_mid_exists_posts_with_comments",
    "title": "댓글 있는 게시글 조회 (EXISTS)",
    "tier": 2,
    "level": "intermediate",
    "track": "data_query",
    "category": "SQL",
    "complexity": {
      "time": "O(N log N)",
      "space": "O(N)"
    },
    "description": "comments 테이블에 댓글이 1개 이상 존재하는 posts의 id, title을 중복 없이 id순으로 조회합니다.",
    "explanation": {
      "summary": "JOIN 시 발생하는 행 중복 폭발 없이 존재 여부만 EXISTS로 판별합니다.",
      "keyConcepts": [
        "EXISTS",
        "상관 서브쿼리",
        "중복 방지"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "SELECT p.id, p.title",
          "explain": "중복 없이 게시글 id와 제목을 선택합니다."
        },
        {
          "line": 2,
          "code": "FROM posts p",
          "explain": "posts 테이블을 순회합니다."
        },
        {
          "line": 3,
          "code": "WHERE EXISTS (",
          "explain": "매칭 행이 1개라도 있는지 즉시 탐색합니다."
        },
        {
          "line": 4,
          "code": "SELECT 1 FROM comments c WHERE c.post_id = p.id",
          "explain": "해당 게시글의 댓글 존재 여부를 확인합니다."
        },
        {
          "line": 5,
          "code": ") ORDER BY p.id ASC;",
          "explain": "id 오름차순으로 정렬합니다."
        }
      ],
      "complexity": {
        "time": "O(N log N)",
        "timeWhy": "정렬/집계 스캔 비용",
        "space": "O(N)",
        "spaceWhy": "중간 결과 버퍼"
      },
      "pitfalls": [
        "INNER JOIN posts-comments는 댓글 수만큼 게시글 행이 중복 출력됩니다."
      ]
    },
    "code": "SELECT p.id, p.title\nFROM posts p\nWHERE EXISTS (\n  SELECT 1 FROM comments c WHERE c.post_id = p.id\n) ORDER BY p.id ASC;",
    "skeleton": "SELECT p.id, p.title\nFROM posts p\nWHERE ____ (\n  SELECT 1 FROM comments c WHERE ____\n) ORDER BY p.id ASC;",
    "entryPoint": null,
    "audit": {
      "bugSummary": "NOT EXISTS 사용으로 댓글 없는 게시글이 조회됩니다.",
      "checklist": [
        "WHERE EXISTS 조건 확인"
      ],
      "buggyCode": "SELECT p.id, p.title\nFROM posts p\nWHERE NOT EXISTS (\n  SELECT 1 FROM comments c WHERE c.post_id = p.id\n) ORDER BY p.id ASC;",
      "focusLine": 3
    },
    "tests": [
      {
        "name": "다중 댓글 중복 방지",
        "input": [
          "posts(3), comments(3)"
        ],
        "seedSql": "INSERT INTO posts VALUES (1,'Intro'),(2,'Draft'),(3,'Guide'); INSERT INTO comments VALUES (1,1,'nice'),(2,1,'great'),(3,3,'helpful');",
        "expected": [
          [
            1,
            "Intro"
          ],
          [
            3,
            "Guide"
          ]
        ]
      },
      {
        "name": "댓글 없음",
        "input": [
          "posts(2), comments(0)"
        ],
        "seedSql": "INSERT INTO posts VALUES (1,'A'),(2,'B');",
        "expected": []
      }
    ],
    "setupSql": "CREATE TABLE posts (id INTEGER PRIMARY KEY, title TEXT);\nCREATE TABLE comments (id INTEGER PRIMARY KEY, post_id INTEGER, body TEXT);",
    "schemaPreview": [
      {
        "table": "posts",
        "columns": [
          "id",
          "title"
        ],
        "rows": [
          [
            1,
            "Intro"
          ],
          [
            2,
            "Draft"
          ]
        ]
      },
      {
        "table": "comments",
        "columns": [
          "id",
          "post_id",
          "body"
        ],
        "rows": [
          [
            1,
            1,
            "nice"
          ],
          [
            2,
            1,
            "great"
          ]
        ]
      }
    ]
  },
  {
    "id": "sql_mid_self_join_manager",
    "title": "조직도 상사 이름 매핑 (SELF JOIN)",
    "tier": 2,
    "level": "intermediate",
    "track": "data_query",
    "category": "SQL",
    "complexity": {
      "time": "O(N log N)",
      "space": "O(N)"
    },
    "description": "employees 테이블을 자기 조인하여 각 직원의 name과 상사 이름(없으면 'TOP')을 id순으로 조회합니다.",
    "explanation": {
      "summary": "SELF JOIN과 LEFT JOIN, COALESCE를 결합해 계층 구조를 단일 테이블에서 해석합니다.",
      "keyConcepts": [
        "SELF JOIN",
        "LEFT JOIN",
        "COALESCE"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "SELECT e.name, COALESCE(m.name, 'TOP') AS manager_name",
          "explain": "상사가 NULL인 최상위 직원에게는 TOP을 표시합니다."
        },
        {
          "line": 2,
          "code": "FROM employees e",
          "explain": "직원 역할의 별칭 e를 지정합니다."
        },
        {
          "line": 3,
          "code": "LEFT JOIN employees m ON m.id = e.manager_id",
          "explain": "같은 테이블을 상사 별칭 m으로 왼쪽 조인합니다."
        },
        {
          "line": 4,
          "code": "ORDER BY e.id ASC;",
          "explain": "직원 id 순으로 정렬합니다."
        }
      ],
      "complexity": {
        "time": "O(N log N)",
        "timeWhy": "정렬/집계 스캔 비용",
        "space": "O(N)",
        "spaceWhy": "중간 결과 버퍼"
      },
      "pitfalls": [
        "INNER JOIN으로 자기 조인하면 상사가 NULL인 최상위(CEO) 행이 누락됩니다."
      ]
    },
    "code": "SELECT e.name, COALESCE(m.name, 'TOP') AS manager_name\nFROM employees e\nLEFT JOIN employees m ON m.id = e.manager_id\nORDER BY e.id ASC;",
    "skeleton": "SELECT e.name, ____ AS manager_name\nFROM employees e\nLEFT JOIN employees m ON ____\nORDER BY e.id ASC;",
    "entryPoint": null,
    "audit": {
      "bugSummary": "INNER JOIN 사용으로 manager_id가 NULL인 최상위 직원이 탈락합니다.",
      "checklist": [
        "LEFT JOIN 사용 확인"
      ],
      "buggyCode": "SELECT e.name, COALESCE(m.name, 'TOP') AS manager_name\nFROM employees e\nINNER JOIN employees m ON m.id = e.manager_id\nORDER BY e.id ASC;",
      "focusLine": 3
    },
    "tests": [
      {
        "name": "3단계 조직도",
        "input": [
          "employees(3건)"
        ],
        "seedSql": "INSERT INTO employees VALUES (1,'ceo','exec',300,NULL),(2,'lead','eng',180,1),(3,'dev','eng',120,2);",
        "expected": [
          [
            "ceo",
            "TOP"
          ],
          [
            "lead",
            "ceo"
          ],
          [
            "dev",
            "lead"
          ]
        ]
      },
      {
        "name": "상사 없음 단독",
        "input": [
          "employees(1건)"
        ],
        "seedSql": "INSERT INTO employees VALUES (1,'solo','eng',150,NULL);",
        "expected": [
          [
            "solo",
            "TOP"
          ]
        ]
      }
    ],
    "setupSql": "CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, dept TEXT, salary INTEGER, manager_id INTEGER);",
    "schemaPreview": [
      {
        "table": "employees",
        "columns": [
          "id",
          "name",
          "dept",
          "salary",
          "manager_id"
        ],
        "rows": [
          [
            1,
            "ceo",
            "exec",
            300,
            null
          ],
          [
            2,
            "lead",
            "eng",
            180,
            1
          ]
        ]
      }
    ]
  },
  {
    "id": "sql_mid_conditional_agg",
    "title": "조건부 피벗 집계 (SUM CASE)",
    "tier": 2,
    "level": "intermediate",
    "track": "data_query",
    "category": "SQL",
    "complexity": {
      "time": "O(N log N)",
      "space": "O(N)"
    },
    "description": "orders 테이블에서 user_id별로 PAID 건수와 CANCEL 건수를 한 행에 나란히 집계해 user_id순 조회합니다.",
    "explanation": {
      "summary": "SUM(CASE WHEN ... THEN 1 ELSE 0 END) 패턴으로 행을 열로 피벗 집계합니다.",
      "keyConcepts": [
        "Conditional Aggregation",
        "SUM(CASE)",
        "GROUP BY"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "SELECT user_id,",
          "explain": "사용자 ID를 출력합니다."
        },
        {
          "line": 2,
          "code": "SUM(CASE WHEN status = 'PAID' THEN 1 ELSE 0 END) AS paid_cnt,",
          "explain": "결제 완료 건수를 합산합니다."
        },
        {
          "line": 3,
          "code": "SUM(CASE WHEN status = 'CANCEL' THEN 1 ELSE 0 END) AS cancel_cnt",
          "explain": "취소 건수를 합산합니다."
        },
        {
          "line": 4,
          "code": "FROM orders GROUP BY user_id",
          "explain": "user_id 기준으로 한 행으로 접습니다."
        },
        {
          "line": 5,
          "code": "ORDER BY user_id ASC;",
          "explain": "user_id 오름차순 정렬합니다."
        }
      ],
      "complexity": {
        "time": "O(N log N)",
        "timeWhy": "정렬/집계 스캔 비용",
        "space": "O(N)",
        "spaceWhy": "중간 결과 버퍼"
      },
      "pitfalls": [
        "ELSE 0을 빠뜨리면 해당 상태가 없는 그룹의 결과가 NULL이 됩니다."
      ]
    },
    "code": "SELECT user_id,\n  SUM(CASE WHEN status = 'PAID' THEN 1 ELSE 0 END) AS paid_cnt,\n  SUM(CASE WHEN status = 'CANCEL' THEN 1 ELSE 0 END) AS cancel_cnt\nFROM orders GROUP BY user_id\nORDER BY user_id ASC;",
    "skeleton": "SELECT user_id,\n  SUM(CASE WHEN ____ END) AS paid_cnt,\n  SUM(CASE WHEN ____ END) AS cancel_cnt\nFROM orders GROUP BY user_id\nORDER BY user_id ASC;",
    "entryPoint": null,
    "audit": {
      "bugSummary": "ELSE 0이 누락되어 취소/결제 건수가 0인 경우 NULL을 반환합니다.",
      "checklist": [
        "ELSE 0 기본값 지정 확인"
      ],
      "buggyCode": "SELECT user_id,\n  SUM(CASE WHEN status = 'PAID' THEN 1 END) AS paid_cnt,\n  SUM(CASE WHEN status = 'CANCEL' THEN 1 END) AS cancel_cnt\nFROM orders GROUP BY user_id\nORDER BY user_id ASC;",
      "focusLine": 2
    },
    "tests": [
      {
        "name": "상태 누락 사용자 포함",
        "input": [
          "orders(4건)"
        ],
        "seedSql": "INSERT INTO orders VALUES (1,1,'PAID',50,'2026-01-01'),(2,1,'PAID',30,'2026-01-02'),(3,2,'CANCEL',40,'2026-01-03'),(4,3,'PAID',10,'2026-01-04');",
        "expected": [
          [
            1,
            2,
            0
          ],
          [
            2,
            0,
            1
          ],
          [
            3,
            1,
            0
          ]
        ]
      },
      {
        "name": "동일 사용자 혼합",
        "input": [
          "orders(3건)"
        ],
        "seedSql": "INSERT INTO orders VALUES (1,7,'PAID',10,'2026-01-01'),(2,7,'CANCEL',10,'2026-01-02'),(3,7,'PENDING',10,'2026-01-03');",
        "expected": [
          [
            7,
            1,
            1
          ]
        ]
      }
    ],
    "setupSql": "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, country TEXT);\nCREATE TABLE orders (id INTEGER PRIMARY KEY, user_id INTEGER, status TEXT, amount INTEGER, created_at TEXT);",
    "schemaPreview": [
      {
        "table": "orders",
        "columns": [
          "id",
          "user_id",
          "status",
          "amount",
          "created_at"
        ],
        "rows": [
          [
            1,
            1,
            "PAID",
            50,
            "2026-01-01"
          ],
          [
            2,
            2,
            "CANCEL",
            30,
            "2026-01-02"
          ]
        ]
      }
    ]
  },
  {
    "id": "sql_mid_subquery_above_avg",
    "title": "평균 급여 초과 직원 (Subquery)",
    "tier": 2,
    "level": "intermediate",
    "track": "data_query",
    "category": "SQL",
    "complexity": {
      "time": "O(N log N)",
      "space": "O(N)"
    },
    "description": "전체 직원 평균 급여보다 엄격히 높은 salary를 받는 직원의 name, salary를 salary 내림차순·name순 조회합니다.",
    "explanation": {
      "summary": "스칼라 서브쿼리로 동적 평균 기준선을 계산해 행을 필터링합니다.",
      "keyConcepts": [
        "Scalar Subquery",
        "AVG",
        "WHERE"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "SELECT name, salary",
          "explain": "직원 이름과 급여를 선택합니다."
        },
        {
          "line": 2,
          "code": "FROM employees",
          "explain": "employees 테이블을 스캔합니다."
        },
        {
          "line": 3,
          "code": "WHERE salary > (SELECT AVG(salary) FROM employees)",
          "explain": "전체 평균 급여를 서브쿼리로 구해 초과 행만 남깁니다."
        },
        {
          "line": 4,
          "code": "ORDER BY salary DESC, name ASC;",
          "explain": "급여 내림차순, 동률 시 이름 오름차순으로 정렬합니다."
        }
      ],
      "complexity": {
        "time": "O(N log N)",
        "timeWhy": "정렬/집계 스캔 비용",
        "space": "O(N)",
        "spaceWhy": "중간 결과 버퍼"
      },
      "pitfalls": [
        "WHERE salary > AVG(salary)처럼 집계 함수를 직접 쓰면 SQL 오류가 발생합니다."
      ]
    },
    "code": "SELECT name, salary\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees)\nORDER BY salary DESC, name ASC;",
    "skeleton": "SELECT name, salary\nFROM employees\nWHERE salary > ____\nORDER BY salary DESC, name ASC;",
    "entryPoint": null,
    "audit": {
      "bugSummary": "엄격 초과(>) 대신 평균과 동일한 직원까지 포함(>=)하고 있습니다.",
      "checklist": [
        "WHERE salary > 조건 확인"
      ],
      "buggyCode": "SELECT name, salary\nFROM employees\nWHERE salary >= (SELECT AVG(salary) FROM employees)\nORDER BY salary DESC, name ASC;",
      "focusLine": 3
    },
    "tests": [
      {
        "name": "평균 정확히 일치 포함",
        "input": [
          "employees(3건)"
        ],
        "seedSql": "INSERT INTO employees VALUES (1,'a','eng',100,NULL),(2,'b','eng',120,1),(3,'c','ops',80,NULL);",
        "expected": [
          [
            "b",
            120
          ]
        ]
      },
      {
        "name": "동일 급여 전원",
        "input": [
          "employees(2건)"
        ],
        "seedSql": "INSERT INTO employees VALUES (1,'a','eng',100,NULL),(2,'b','eng',100,NULL);",
        "expected": []
      }
    ],
    "setupSql": "CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, dept TEXT, salary INTEGER, manager_id INTEGER);",
    "schemaPreview": [
      {
        "table": "employees",
        "columns": [
          "id",
          "name",
          "dept",
          "salary",
          "manager_id"
        ],
        "rows": [
          [
            1,
            "a",
            "eng",
            100,
            null
          ],
          [
            2,
            "b",
            "eng",
            120,
            1
          ],
          [
            3,
            "c",
            "ops",
            80,
            null
          ]
        ]
      }
    ]
  },
  {
    "id": "sql_mid_cte_above_avg_dept",
    "title": "평균 초과 부서 집계 (CTE WITH)",
    "tier": 2,
    "level": "intermediate",
    "track": "data_query",
    "category": "SQL",
    "complexity": {
      "time": "O(N log N)",
      "space": "O(N)"
    },
    "description": "CTE로 부서별 총 급여(dept_sum)를 구한 뒤 총 급여가 200 이상인 부서를 총 급여 내림차순·부서순으로 조회합니다.",
    "explanation": {
      "summary": "WITH CTE로 다단계 집계 의도를 읽기 쉽게 분리합니다.",
      "keyConcepts": [
        "CTE",
        "WITH",
        "SUM",
        "GROUP BY"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "WITH dept_totals AS (",
          "explain": "부서별 급여 합계 중간 집합을 정의합니다."
        },
        {
          "line": 2,
          "code": "SELECT dept, SUM(salary) AS total_sal FROM employees GROUP BY dept",
          "explain": "부서별 총 급여를 합산합니다."
        },
        {
          "line": 3,
          "code": ")",
          "explain": "CTE 정의를 닫습니다."
        },
        {
          "line": 4,
          "code": "SELECT dept, total_sal FROM dept_totals",
          "explain": "CTE 결과를 본 쿼리에서 조회합니다."
        },
        {
          "line": 5,
          "code": "WHERE total_sal >= 200 ORDER BY total_sal DESC, dept ASC;",
          "explain": "200 이상 부서만 내림차순으로 반환합니다."
        }
      ],
      "complexity": {
        "time": "O(N log N)",
        "timeWhy": "정렬/집계 스캔 비용",
        "space": "O(N)",
        "spaceWhy": "중간 결과 버퍼"
      },
      "pitfalls": [
        "CTE는 복잡한 중첩 서브쿼리를 평탄화해 유지보수성과 리뷰 가독성을 높여 줍니다."
      ]
    },
    "code": "WITH dept_totals AS (\n  SELECT dept, SUM(salary) AS total_sal FROM employees GROUP BY dept\n)\nSELECT dept, total_sal FROM dept_totals\nWHERE total_sal >= 200 ORDER BY total_sal DESC, dept ASC;",
    "skeleton": "WITH dept_totals AS (\n  SELECT dept, ____ FROM employees GROUP BY dept\n)\nSELECT dept, total_sal FROM dept_totals\nWHERE ____ ORDER BY total_sal DESC, dept ASC;",
    "entryPoint": null,
    "audit": {
      "bugSummary": "합계가 정확히 200인 부서를 제외하는(>) 경계 오류입니다.",
      "checklist": [
        "total_sal >= 200 확인"
      ],
      "buggyCode": "WITH dept_totals AS (\n  SELECT dept, SUM(salary) AS total_sal FROM employees GROUP BY dept\n)\nSELECT dept, total_sal FROM dept_totals\nWHERE total_sal > 200 ORDER BY total_sal DESC, dept ASC;",
      "focusLine": 5
    },
    "tests": [
      {
        "name": "경계 200 포함",
        "input": [
          "employees(4건)"
        ],
        "seedSql": "INSERT INTO employees VALUES (1,'a','eng',100,NULL),(2,'b','eng',100,1),(3,'c','ai',250,NULL),(4,'d','ops',90,NULL);",
        "expected": [
          [
            "ai",
            250
          ],
          [
            "eng",
            200
          ]
        ]
      },
      {
        "name": "통과 부서 없음",
        "input": [
          "employees(2건)"
        ],
        "seedSql": "INSERT INTO employees VALUES (1,'a','ops',80,NULL),(2,'b','qa',110,NULL);",
        "expected": []
      }
    ],
    "setupSql": "CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, dept TEXT, salary INTEGER, manager_id INTEGER);",
    "schemaPreview": [
      {
        "table": "employees",
        "columns": [
          "id",
          "name",
          "dept",
          "salary",
          "manager_id"
        ],
        "rows": [
          [
            1,
            "a",
            "eng",
            100,
            null
          ],
          [
            2,
            "b",
            "eng",
            100,
            1
          ],
          [
            3,
            "c",
            "ops",
            90,
            null
          ]
        ]
      }
    ]
  },
  {
    "id": "sql_adv_latest_order_row_number",
    "title": "사용자별 최신 주문 1건 (ROW_NUMBER)",
    "tier": 3,
    "level": "advanced",
    "track": "data_query",
    "category": "SQL",
    "complexity": {
      "time": "O(N log N)",
      "space": "O(N)"
    },
    "description": "ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC, id DESC)로 각 사용자의 가장 최근 주문 amount를 user_id순 조회합니다.",
    "explanation": {
      "summary": "그룹당 최신 1행(Top-1 per group)을 추출하는 대표 윈도우 함수 패턴입니다.",
      "keyConcepts": [
        "ROW_NUMBER()",
        "PARTITION BY",
        "CTE"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "WITH ranked AS (",
          "explain": "주문별 순번을 부여하는 CTE를 시작합니다."
        },
        {
          "line": 2,
          "code": "SELECT user_id, amount,",
          "explain": "필요한 사용자 ID와 주문 금액을 유지합니다."
        },
        {
          "line": 3,
          "code": "ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC, id DESC) AS rn",
          "explain": "사용자별 최신 순으로 1, 2, 3 순번을 매깁니다."
        },
        {
          "line": 4,
          "code": "FROM orders",
          "explain": "orders 테이블을 스캔합니다."
        },
        {
          "line": 5,
          "code": ")",
          "explain": "CTE를 종료합니다."
        },
        {
          "line": 6,
          "code": "SELECT user_id, amount FROM ranked WHERE rn = 1 ORDER BY user_id ASC;",
          "explain": "rn = 1인 최신 주문만 추출합니다."
        }
      ],
      "complexity": {
        "time": "O(N log N)",
        "timeWhy": "정렬/집계 스캔 비용",
        "space": "O(N)",
        "spaceWhy": "중간 결과 버퍼"
      },
      "pitfalls": [
        "같은 날짜(created_at)가 있을 수 있으므로 보조 정렬 키(id DESC)를 두어 결정적 결과를 보장하세요."
      ]
    },
    "code": "WITH ranked AS (\n  SELECT user_id, amount,\n    ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC, id DESC) AS rn\n  FROM orders\n)\nSELECT user_id, amount FROM ranked WHERE rn = 1 ORDER BY user_id ASC;",
    "skeleton": "WITH ranked AS (\n  SELECT user_id, amount,\n    ROW_NUMBER() OVER (____) AS rn\n  FROM orders\n)\nSELECT user_id, amount FROM ranked WHERE ____ ORDER BY user_id ASC;",
    "entryPoint": null,
    "audit": {
      "bugSummary": "ORDER BY ASC 정렬로 최신 주문 대신 가장 오래된 주문이 뽑힙니다.",
      "checklist": [
        "created_at DESC, id DESC 내림차순 확인"
      ],
      "buggyCode": "WITH ranked AS (\n  SELECT user_id, amount,\n    ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at ASC, id ASC) AS rn\n  FROM orders\n)\nSELECT user_id, amount FROM ranked WHERE rn = 1 ORDER BY user_id ASC;",
      "focusLine": 3
    },
    "tests": [
      {
        "name": "동일 날짜 타이브레이크",
        "input": [
          "orders(4건)"
        ],
        "seedSql": "INSERT INTO orders VALUES (1,1,'PAID',10,'2026-01-01'),(2,1,'PAID',99,'2026-02-01'),(3,2,'PAID',40,'2026-01-05'),(4,2,'PAID',75,'2026-01-05');",
        "expected": [
          [
            1,
            99
          ],
          [
            2,
            75
          ]
        ]
      },
      {
        "name": "단일 사용자 1건",
        "input": [
          "orders(1건)"
        ],
        "seedSql": "INSERT INTO orders VALUES (5,9,'PAID',33,'2026-03-01');",
        "expected": [
          [
            9,
            33
          ]
        ]
      }
    ],
    "setupSql": "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, country TEXT);\nCREATE TABLE orders (id INTEGER PRIMARY KEY, user_id INTEGER, status TEXT, amount INTEGER, created_at TEXT);",
    "schemaPreview": [
      {
        "table": "orders",
        "columns": [
          "id",
          "user_id",
          "status",
          "amount",
          "created_at"
        ],
        "rows": [
          [
            1,
            1,
            "PAID",
            10,
            "2026-01-01"
          ],
          [
            2,
            1,
            "PAID",
            99,
            "2026-02-01"
          ]
        ]
      }
    ]
  },
  {
    "id": "sql_adv_dept_salary_rank",
    "title": "부서별 급여 상위 2위 (DENSE_RANK)",
    "tier": 3,
    "level": "advanced",
    "track": "data_query",
    "category": "SQL",
    "complexity": {
      "time": "O(N log N)",
      "space": "O(N)"
    },
    "description": "DENSE_RANK()를 사용해 부서별 급여 공동 순위를 유지하며 상위 2위 이내 직원의 dept, name, salary를 조회합니다.",
    "explanation": {
      "summary": "ROW_NUMBER·RANK·DENSE_RANK의 동점 처리 차이를 이해하고 Top-K를 뽑습니다.",
      "keyConcepts": [
        "DENSE_RANK()",
        "PARTITION BY",
        "Top-K"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "WITH r AS (",
          "explain": "순위 계산 CTE를 선언합니다."
        },
        {
          "line": 2,
          "code": "SELECT dept, name, salary,",
          "explain": "부서·이름·급여를 가져옵니다."
        },
        {
          "line": 3,
          "code": "DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rk",
          "explain": "동점은 같은 순위, 다음 순위는 +1로 부여합니다."
        },
        {
          "line": 4,
          "code": "FROM employees",
          "explain": "employees 테이블을 읽습니다."
        },
        {
          "line": 5,
          "code": ")",
          "explain": "CTE를 닫습니다."
        },
        {
          "line": 6,
          "code": "SELECT dept, name, salary FROM r WHERE rk <= 2 ORDER BY dept ASC, salary DESC, name ASC;",
          "explain": "순위 2 이내 직원만 결정적 순서로 출력합니다."
        }
      ],
      "complexity": {
        "time": "O(N log N)",
        "timeWhy": "정렬/집계 스캔 비용",
        "space": "O(N)",
        "spaceWhy": "중간 결과 버퍼"
      },
      "pitfalls": [
        "공동 1위 뒤에 3위가 아닌 2위로 이어져야 할 때는 RANK 대신 DENSE_RANK를 써야 합니다."
      ]
    },
    "code": "WITH r AS (\n  SELECT dept, name, salary,\n    DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rk\n  FROM employees\n)\nSELECT dept, name, salary FROM r WHERE rk <= 2 ORDER BY dept ASC, salary DESC, name ASC;",
    "skeleton": "WITH r AS (\n  SELECT dept, name, salary,\n    ____ OVER (PARTITION BY dept ORDER BY salary DESC) AS rk\n  FROM employees\n)\nSELECT dept, name, salary FROM r WHERE ____ ORDER BY dept ASC, salary DESC, name ASC;",
    "entryPoint": null,
    "audit": {
      "bugSummary": "RANK() 사용으로 공동 1위 2명이 있으면 다음 급여(2위)가 3위로 밀려 누락됩니다.",
      "checklist": [
        "DENSE_RANK() 사용 확인",
        "rk <= 2 조건 확인"
      ],
      "buggyCode": "WITH r AS (\n  SELECT dept, name, salary,\n    RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rk\n  FROM employees\n)\nSELECT dept, name, salary FROM r WHERE rk <= 2 ORDER BY dept ASC, salary DESC, name ASC;",
      "focusLine": 3
    },
    "tests": [
      {
        "name": "공동 1위 뒤 2위 포함",
        "input": [
          "employees(4건)"
        ],
        "seedSql": "INSERT INTO employees VALUES (1,'a','eng',150,NULL),(2,'b','eng',150,1),(3,'c','eng',120,1),(4,'d','eng',100,1);",
        "expected": [
          [
            "eng",
            "a",
            150
          ],
          [
            "eng",
            "b",
            150
          ],
          [
            "eng",
            "c",
            120
          ]
        ]
      },
      {
        "name": "다중 부서",
        "input": [
          "employees(3건)"
        ],
        "seedSql": "INSERT INTO employees VALUES (1,'x','ai',200,NULL),(2,'y','ai',180,1),(3,'z','ops',90,NULL);",
        "expected": [
          [
            "ai",
            "x",
            200
          ],
          [
            "ai",
            "y",
            180
          ],
          [
            "ops",
            "z",
            90
          ]
        ]
      }
    ],
    "setupSql": "CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, dept TEXT, salary INTEGER, manager_id INTEGER);",
    "schemaPreview": [
      {
        "table": "employees",
        "columns": [
          "id",
          "name",
          "dept",
          "salary",
          "manager_id"
        ],
        "rows": [
          [
            1,
            "a",
            "eng",
            150,
            null
          ],
          [
            2,
            "b",
            "eng",
            150,
            1
          ],
          [
            3,
            "c",
            "eng",
            120,
            1
          ]
        ]
      }
    ]
  },
  {
    "id": "sql_adv_running_total_revenue",
    "title": "지역별 누적 매출액 (Running Total)",
    "tier": 4,
    "level": "advanced",
    "track": "data_query",
    "category": "SQL",
    "complexity": {
      "time": "O(N log N)",
      "space": "O(N)"
    },
    "description": "sales 테이블에서 지역(region)별 월 순서대로 매출 누적합(running_rev)을 윈도우 프레임으로 계산합니다.",
    "explanation": {
      "summary": "SUM() OVER (PARTITION BY ... ORDER BY ... ROWS UNBOUNDED PRECEDING) 누적합을 익힙니다.",
      "keyConcepts": [
        "Window Frame",
        "UNBOUNDED PRECEDING",
        "Running Total"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "SELECT region, sale_month, revenue,",
          "explain": "지역·월·당월 매출을 출력합니다."
        },
        {
          "line": 2,
          "code": "SUM(revenue) OVER (",
          "explain": "매출 누적합 윈도우 함수를 시작합니다."
        },
        {
          "line": 3,
          "code": "PARTITION BY region ORDER BY sale_month ASC",
          "explain": "지역별 파티션 내부에서 월 순으로 누적합니다."
        },
        {
          "line": 4,
          "code": "ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW",
          "explain": "파티션 첫 행부터 현재 행까지 합산합니다."
        },
        {
          "line": 5,
          "code": ") AS running_rev",
          "explain": "누적 매출 컬럼 별칭입니다."
        },
        {
          "line": 6,
          "code": "FROM sales ORDER BY region ASC, sale_month ASC;",
          "explain": "지역과 월 오름차순으로 정렬합니다."
        }
      ],
      "complexity": {
        "time": "O(N log N)",
        "timeWhy": "정렬/집계 스캔 비용",
        "space": "O(N)",
        "spaceWhy": "중간 결과 버퍼"
      },
      "pitfalls": [
        "ROWS BETWEEN을 명시하면 동일 정렬 키가 있어도 의도한 행 단위 누적이 보장됩니다."
      ]
    },
    "code": "SELECT region, sale_month, revenue,\n  SUM(revenue) OVER (\n    PARTITION BY region ORDER BY sale_month ASC\n    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\n  ) AS running_rev\nFROM sales ORDER BY region ASC, sale_month ASC;",
    "skeleton": "SELECT region, sale_month, revenue,\n  SUM(revenue) OVER (\n    PARTITION BY region ORDER BY sale_month ASC\n    ____\n  ) AS running_rev\nFROM sales ORDER BY region ASC, sale_month ASC;",
    "entryPoint": null,
    "audit": {
      "bugSummary": "ORDER BY 및 프레임이 빠져 누적합이 아닌 지역 전체 총합이 모든 행에 반복됩니다.",
      "checklist": [
        "ORDER BY sale_month ASC 확인",
        "UNBOUNDED PRECEDING 프레임 확인"
      ],
      "buggyCode": "SELECT region, sale_month, revenue,\n  SUM(revenue) OVER (\n    PARTITION BY region\n  ) AS running_rev\nFROM sales ORDER BY region ASC, sale_month ASC;",
      "focusLine": 3
    },
    "tests": [
      {
        "name": "2개 지역 누적",
        "input": [
          "sales(4건)"
        ],
        "seedSql": "INSERT INTO sales VALUES (1,'KR','2026-01',100),(2,'KR','2026-02',150),(3,'US','2026-01',80),(4,'US','2026-02',40);",
        "expected": [
          [
            "KR",
            "2026-01",
            100,
            100
          ],
          [
            "KR",
            "2026-02",
            150,
            250
          ],
          [
            "US",
            "2026-01",
            80,
            80
          ],
          [
            "US",
            "2026-02",
            40,
            120
          ]
        ]
      },
      {
        "name": "3개월 단일 지역",
        "input": [
          "sales(3건)"
        ],
        "seedSql": "INSERT INTO sales VALUES (1,'EU','2026-01',50),(2,'EU','2026-02',50),(3,'EU','2026-03',25);",
        "expected": [
          [
            "EU",
            "2026-01",
            50,
            50
          ],
          [
            "EU",
            "2026-02",
            50,
            100
          ],
          [
            "EU",
            "2026-03",
            25,
            125
          ]
        ]
      }
    ],
    "setupSql": "CREATE TABLE sales (id INTEGER PRIMARY KEY, region TEXT, sale_month TEXT, revenue INTEGER);",
    "schemaPreview": [
      {
        "table": "sales",
        "columns": [
          "id",
          "region",
          "sale_month",
          "revenue"
        ],
        "rows": [
          [
            1,
            "KR",
            "2026-01",
            100
          ],
          [
            2,
            "KR",
            "2026-02",
            150
          ]
        ]
      }
    ]
  },
  {
    "id": "sql_adv_lag_mom_delta",
    "title": "전월 대비 매출 증감 (LAG)",
    "tier": 4,
    "level": "advanced",
    "track": "data_query",
    "category": "SQL",
    "complexity": {
      "time": "O(N log N)",
      "space": "O(N)"
    },
    "description": "LAG(revenue, 1, 0)을 사용해 지역별 전월 대비 매출 증감분(delta)을 계산합니다.",
    "explanation": {
      "summary": "LAG 윈도우 함수로 자기 조인 없이 직전 행 값과 비교합니다.",
      "keyConcepts": [
        "LAG()",
        "기본값(0)",
        "PARTITION BY"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "SELECT region, sale_month,",
          "explain": "지역과 월을 출력합니다."
        },
        {
          "line": 2,
          "code": "revenue - LAG(revenue, 1, 0) OVER (",
          "explain": "현재 매출에서 직전 월 매출(없으면 0)을 뺍니다."
        },
        {
          "line": 3,
          "code": "PARTITION BY region ORDER BY sale_month ASC",
          "explain": "같은 지역 내 월 순서 기준으로 직전 행을 참조합니다."
        },
        {
          "line": 4,
          "code": ") AS delta",
          "explain": "증감액 별칭입니다."
        },
        {
          "line": 5,
          "code": "FROM sales ORDER BY region ASC, sale_month ASC;",
          "explain": "지역·월 오름차순으로 반환합니다."
        }
      ],
      "complexity": {
        "time": "O(N log N)",
        "timeWhy": "정렬/집계 스캔 비용",
        "space": "O(N)",
        "spaceWhy": "중간 결과 버퍼"
      },
      "pitfalls": [
        "LAG의 3번째 인자를 주지 않으면 첫 월의 증감 계산이 NULL이 됩니다."
      ]
    },
    "code": "SELECT region, sale_month,\n  revenue - LAG(revenue, 1, 0) OVER (\n    PARTITION BY region ORDER BY sale_month ASC\n  ) AS delta\nFROM sales ORDER BY region ASC, sale_month ASC;",
    "skeleton": "SELECT region, sale_month,\n  revenue - ____ OVER (\n    PARTITION BY region ORDER BY sale_month ASC\n  ) AS delta\nFROM sales ORDER BY region ASC, sale_month ASC;",
    "entryPoint": null,
    "audit": {
      "bugSummary": "LAG 기본값(0)이 없어 각 지역 첫 달의 증감값이 NULL로 나옵니다.",
      "checklist": [
        "LAG(revenue, 1, 0) 3번째 인자 확인"
      ],
      "buggyCode": "SELECT region, sale_month,\n  revenue - LAG(revenue, 1) OVER (\n    PARTITION BY region ORDER BY sale_month ASC\n  ) AS delta\nFROM sales ORDER BY region ASC, sale_month ASC;",
      "focusLine": 2
    },
    "tests": [
      {
        "name": "증가·감소 혼합",
        "input": [
          "sales(4건)"
        ],
        "seedSql": "INSERT INTO sales VALUES (1,'KR','2026-01',100),(2,'KR','2026-02',140),(3,'KR','2026-03',120),(4,'JP','2026-01',50);",
        "expected": [
          [
            "JP",
            "2026-01",
            50
          ],
          [
            "KR",
            "2026-01",
            100
          ],
          [
            "KR",
            "2026-02",
            40
          ],
          [
            "KR",
            "2026-03",
            -20
          ]
        ]
      },
      {
        "name": "단일 월",
        "input": [
          "sales(1건)"
        ],
        "seedSql": "INSERT INTO sales VALUES (1,'US','2026-01',75);",
        "expected": [
          [
            "US",
            "2026-01",
            75
          ]
        ]
      }
    ],
    "setupSql": "CREATE TABLE sales (id INTEGER PRIMARY KEY, region TEXT, sale_month TEXT, revenue INTEGER);",
    "schemaPreview": [
      {
        "table": "sales",
        "columns": [
          "id",
          "region",
          "sale_month",
          "revenue"
        ],
        "rows": [
          [
            1,
            "KR",
            "2026-01",
            100
          ],
          [
            2,
            "KR",
            "2026-02",
            140
          ]
        ]
      }
    ]
  },
  {
    "id": "sql_adv_service_error_rate",
    "title": "서비스별 오류율(%) 산출 (SRE)",
    "tier": 4,
    "level": "advanced",
    "track": "data_query",
    "category": "SQL",
    "complexity": {
      "time": "O(N log N)",
      "space": "O(N)"
    },
    "description": "logs 테이블에서 서비스별 ERROR 비율(%)을 소수점 첫째 자리로 반올림해 오류율 내림차순·서비스순 조회합니다.",
    "explanation": {
      "summary": "정수 나눗셈 절삭을 피하기 위해 100.0 부동소수 곱셈으로 정확한 SLI 오류율을 계산합니다.",
      "keyConcepts": [
        "ROUND",
        "부동소수 나눗셈",
        "SLI"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "SELECT service,",
          "explain": "서비스 이름을 선택합니다."
        },
        {
          "line": 2,
          "code": "ROUND(100.0 * SUM(CASE WHEN level = 'ERROR' THEN 1 ELSE 0 END) / COUNT(*), 1) AS err_pct",
          "explain": "100.0으로 실수 변환 후 ERROR 비율을 소수 1자리로 계산합니다."
        },
        {
          "line": 3,
          "code": "FROM logs GROUP BY service",
          "explain": "서비스별 로그를 집계합니다."
        },
        {
          "line": 4,
          "code": "ORDER BY err_pct DESC, service ASC;",
          "explain": "오류율이 높은 서비스부터 노출합니다."
        }
      ],
      "complexity": {
        "time": "O(N log N)",
        "timeWhy": "정렬/집계 스캔 비용",
        "space": "O(N)",
        "spaceWhy": "중간 결과 버퍼"
      },
      "pitfalls": [
        "SQLite에서 정수 / 정수는 소수점을 버리므로 반드시 100.0을 곱해야 합니다."
      ]
    },
    "code": "SELECT service,\n  ROUND(100.0 * SUM(CASE WHEN level = 'ERROR' THEN 1 ELSE 0 END) / COUNT(*), 1) AS err_pct\nFROM logs GROUP BY service\nORDER BY err_pct DESC, service ASC;",
    "skeleton": "SELECT service,\n  ROUND(____, 1) AS err_pct\nFROM logs GROUP BY service\nORDER BY err_pct DESC, service ASC;",
    "entryPoint": null,
    "audit": {
      "bugSummary": "정수 100 곱셈 사용으로 정수 나눗셈이 일어나 소수점 이하(예: 33.3%)가 잘립니다.",
      "checklist": [
        "100.0 실수 연산 사용 확인"
      ],
      "buggyCode": "SELECT service,\n  ROUND(100 * SUM(CASE WHEN level = 'ERROR' THEN 1 ELSE 0 END) / COUNT(*), 1) AS err_pct\nFROM logs GROUP BY service\nORDER BY err_pct DESC, service ASC;",
      "focusLine": 2
    },
    "tests": [
      {
        "name": "정수 나눗셈 트랩(33.3%)",
        "input": [
          "logs(5건)"
        ],
        "seedSql": "INSERT INTO logs VALUES (1,'api','ERROR',500),(2,'api','INFO',20),(3,'api','INFO',25),(4,'auth','INFO',10),(5,'auth','ERROR',200);",
        "expected": [
          [
            "auth",
            50.0
          ],
          [
            "api",
            33.3
          ]
        ]
      },
      {
        "name": "오류 0%",
        "input": [
          "logs(2건)"
        ],
        "seedSql": "INSERT INTO logs VALUES (1,'web','INFO',12),(2,'web','INFO',15);",
        "expected": [
          [
            "web",
            0.0
          ]
        ]
      }
    ],
    "setupSql": "CREATE TABLE logs (id INTEGER PRIMARY KEY, service TEXT, level TEXT, latency_ms INTEGER);",
    "schemaPreview": [
      {
        "table": "logs",
        "columns": [
          "id",
          "service",
          "level",
          "latency_ms"
        ],
        "rows": [
          [
            1,
            "api",
            "ERROR",
            500
          ],
          [
            2,
            "api",
            "INFO",
            20
          ],
          [
            3,
            "api",
            "INFO",
            25
          ]
        ]
      }
    ]
  }
];
  window.CODE_CURRICULUM.regex = [
  {
    "id": "rx_beg_digits_only",
    "title": "순수 숫자 문자열 검증",
    "tier": 1,
    "level": "beginner",
    "track": "data_query",
    "category": "Regex",
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "description": "문자열 전체가 1자리 이상의 ASCII 숫자(0-9)로만 이루어졌는지 검증합니다.",
    "explanation": {
      "summary": "^와 $ 앵커를 생략하면 '12abc' 같은 혼합 문자열도 통과합니다.",
      "keyConcepts": [
        "^ / $",
        "\\d+",
        "전체 매칭"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "/^\\d+$/",
          "explain": "문자열 처음(^)부터 끝($)까지 숫자(\\d)가 1회 이상(+) 이어지는지 검사합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "선형 백트래킹 없는 단일 패스",
        "space": "O(1)",
        "spaceWhy": "상수 상태"
      },
      "pitfalls": [
        "부분 매칭 방지용으로 반드시 시작(^)과 끝($) 앵커를 함께 쓰세요."
      ]
    },
    "code": "/^\\d+$/",
    "skeleton": "/^____$/",
    "entryPoint": null,
    "audit": {
      "bugSummary": "^/$ 앵커가 빠져 '12abc'가 통과됩니다.",
      "checklist": [
        "시작(^)·끝($) 앵커 확인"
      ],
      "buggyCode": "/\\d+/",
      "focusLine": 1
    },
    "tests": [
      {
        "name": "숫자만",
        "input": [
          "12345"
        ],
        "expected": true
      },
      {
        "name": "영문 혼합 거부",
        "input": [
          "42abc"
        ],
        "expected": false
      },
      {
        "name": "빈 문자열 거부",
        "input": [
          ""
        ],
        "expected": false
      },
      {
        "name": "한 자리 숫자",
        "input": [
          "0"
        ],
        "expected": true
      }
    ],
    "regexMode": "test",
    "previewSamples": [
      "12345",
      "42abc",
      "0",
      ""
    ]
  },
  {
    "id": "rx_beg_hex_color",
    "title": "CSS HEX 색상 코드 검증",
    "tier": 1,
    "level": "beginner",
    "track": "data_query",
    "category": "Regex",
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "description": "#RGB(3자리) 또는 #RRGGBB(6자리) 형식의 16진수 색상 코드를 검증합니다.",
    "explanation": {
      "summary": "선택 분기(|)와 {n} 반복 수량자로 허용 자릿수를 정확히 제한합니다.",
      "keyConcepts": [
        "[0-9a-fA-F]",
        "{3}|{6}",
        "앵커"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/",
          "explain": "# 뒤에 16진수 3자리 또는 6자리가 정확히 오는지 검사합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "선형 백트래킹 없는 단일 패스",
        "space": "O(1)",
        "spaceWhy": "상수 상태"
      },
      "pitfalls": [
        "{3,6}을 쓰면 유효하지 않은 #1234, #12345도 통과합니다."
      ]
    },
    "code": "/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/",
    "skeleton": "/^#(?:____)$/",
    "entryPoint": null,
    "audit": {
      "bugSummary": "{3,6} 범위 허용으로 잘못된 4자리(#1234)가 통과됩니다.",
      "checklist": [
        "정확히 3자리 또는 6자리만 허용"
      ],
      "buggyCode": "/^#[0-9a-fA-F]{3,6}$/",
      "focusLine": 1
    },
    "tests": [
      {
        "name": "3자리 단축색",
        "input": [
          "#fff"
        ],
        "expected": true
      },
      {
        "name": "6자리 색상",
        "input": [
          "#14b8a6"
        ],
        "expected": true
      },
      {
        "name": "4자리 거부",
        "input": [
          "#1234"
        ],
        "expected": false
      },
      {
        "name": "비16진수 거부",
        "input": [
          "#GGGGGG"
        ],
        "expected": false
      }
    ],
    "regexMode": "test",
    "previewSamples": [
      "#fff",
      "#14b8a6",
      "#1234",
      "#GGGGGG"
    ]
  },
  {
    "id": "rx_beg_extract_hashtags",
    "title": "해시태그 전체 추출 (matchAll)",
    "tier": 1,
    "level": "beginner",
    "track": "data_query",
    "category": "Regex",
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "description": "문장 안의 모든 #태그 토큰(영문·숫자·밑줄)을 전역 플래그(g)로 추출합니다.",
    "explanation": {
      "summary": "g 플래그로 문자열 내 모든 일치 토큰을 배열로 수집합니다.",
      "keyConcepts": [
        "g 플래그",
        "\\w+",
        "전역 추출"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "/#[A-Za-z0-9_]+/g",
          "explain": "# 바로 뒤에 영문/숫자/밑줄이 1자 이상 오는 모든 토큰을 추출합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "선형 백트래킹 없는 단일 패스",
        "space": "O(1)",
        "spaceWhy": "상수 상태"
      },
      "pitfalls": [
        "'#' 단독 문자는 제외하려면 \\w+를 사용합니다."
      ]
    },
    "code": "/#[A-Za-z0-9_]+/g",
    "skeleton": "/#____/g",
    "entryPoint": null,
    "audit": {
      "bugSummary": "* 수량자 때문에 문자 없는 단독 '#'도 매칭됩니다.",
      "checklist": [
        "+ (1자 이상) 수량자 확인"
      ],
      "buggyCode": "/#[A-Za-z0-9_]*/g",
      "focusLine": 1
    },
    "tests": [
      {
        "name": "복수 해시태그",
        "input": [
          "Learn #SQL and #Regex_101 today!"
        ],
        "expected": [
          "#SQL",
          "#Regex_101"
        ]
      },
      {
        "name": "단독 # 무시",
        "input": [
          "Price # not a tag #ok"
        ],
        "expected": [
          "#ok"
        ]
      },
      {
        "name": "태그 없음",
        "input": [
          "plain text only"
        ],
        "expected": []
      }
    ],
    "regexMode": "matchAll",
    "previewSamples": [
      "Learn #SQL and #Regex_101 today!",
      "Price # not a tag #ok"
    ]
  },
  {
    "id": "rx_beg_slug_chars",
    "title": "URL 슬러그 형식 검증",
    "tier": 1,
    "level": "beginner",
    "track": "data_query",
    "category": "Regex",
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "description": "소문자·숫자 단어를 단일 하이픈(-)으로 연결한 슬러그 형식인지 검증합니다.",
    "explanation": {
      "summary": "부정형 전방탐색 (?!.*--)과 시작·끝 영숫자 경계로 앞/뒤/연속 하이픈을 중첩 수량자 없이 차단합니다.",
      "keyConcepts": [
        "전방탐색 (?!...)",
        "시작·끝 경계",
        "슬러그"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "/^(?!.*--)[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/",
          "explain": "(?!.*--)로 연속 하이픈을 먼저 차단하고, 첫 글자와 마지막 글자가 반드시 소문자/숫자이도록 강제합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "선형 백트래킹 없는 단일 패스",
        "space": "O(1)",
        "spaceWhy": "상수 상태"
      },
      "pitfalls": [
        "[a-z0-9-]+는 '--'나 '-abc-' 같은 비정상 슬러그를 허용합니다."
      ]
    },
    "code": "/^(?!.*--)[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/",
    "skeleton": "/^____[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/",
    "entryPoint": null,
    "audit": {
      "bugSummary": "연속 하이픈('a--b')이나 끝 하이픈('a-')이 통과됩니다.",
      "checklist": [
        "연속·선두·후미 하이픈 거부"
      ],
      "buggyCode": "/^[a-z0-9-]+$/",
      "focusLine": 1
    },
    "tests": [
      {
        "name": "정상 슬러그",
        "input": [
          "keyreflex-studio-v2"
        ],
        "expected": true
      },
      {
        "name": "연속 하이픈 거부",
        "input": [
          "a--b"
        ],
        "expected": false
      },
      {
        "name": "선두 하이픈 거부",
        "input": [
          "-leading"
        ],
        "expected": false
      },
      {
        "name": "대문자 거부",
        "input": [
          "UpperCase"
        ],
        "expected": false
      }
    ],
    "regexMode": "test",
    "previewSamples": [
      "keyreflex-studio-v2",
      "a--b",
      "-leading",
      "UpperCase"
    ]
  },
  {
    "id": "rx_beg_mask_digits",
    "title": "연속 숫자 마스킹 (replace)",
    "tier": 1,
    "level": "beginner",
    "track": "data_query",
    "category": "Regex",
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "description": "문자열 속 4자리 이상의 연속 숫자를 '****'로 치환해 민감 번호를 가립니다.",
    "explanation": {
      "summary": "전역 replace와 {4,} 최소 반복 수량자로 카드/계좌 구간을 마스킹합니다.",
      "keyConcepts": [
        "{4,}",
        "g 플래그",
        "마스킹"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "/\\d{4,}/g",
          "explain": "4자리 이상 연속된 모든 숫자 구간을 찾아 치환 대상에 매칭합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "선형 백트래킹 없는 단일 패스",
        "space": "O(1)",
        "spaceWhy": "상수 상태"
      },
      "pitfalls": [
        "g 플래그가 없으면 첫 번째 숫자 구간만 마스킹됩니다."
      ]
    },
    "code": "/\\d{4,}/g",
    "skeleton": "/____/g",
    "entryPoint": null,
    "audit": {
      "bugSummary": "g 플래그가 누락되어 두 번째 숫자 구간이 노출됩니다.",
      "checklist": [
        "전역 g 플래그 확인"
      ],
      "buggyCode": "/\\d{4,}/",
      "focusLine": 1
    },
    "tests": [
      {
        "name": "복수 구간 마스킹",
        "input": [
          "card 1234-5678-90"
        ],
        "expected": "card ****-****-90"
      },
      {
        "name": "3자리 이하 유지",
        "input": [
          "port 80 and id 123"
        ],
        "expected": "port 80 and id 123"
      },
      {
        "name": "6자리 마스킹",
        "input": [
          "code 482910"
        ],
        "expected": "code ****"
      }
    ],
    "regexMode": "replace",
    "previewSamples": [
      "card 1234-5678-90",
      "order 99 id 482910"
    ],
    "replaceWith": "****"
  },
  {
    "id": "rx_mid_iso_date_strict",
    "title": "엄격한 ISO 날짜 (YYYY-MM-DD)",
    "tier": 2,
    "level": "intermediate",
    "track": "data_query",
    "category": "Regex",
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "description": "월(01~12)과 일(01~31) 범위를 반영한 ISO-8601 날짜 형식을 검증합니다.",
    "explanation": {
      "summary": "숫자 범위를 정규식 대안 분기(0[1-9]|1[0-2])로 표현하는 기법입니다.",
      "keyConcepts": [
        "범위 분기",
        "{4}",
        "ISO-8601"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "/^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$/",
          "explain": "연도 4자리, 월 01~12, 일 01~31 형식을 엄격히 검사합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "선형 백트래킹 없는 단일 패스",
        "space": "O(1)",
        "spaceWhy": "상수 상태"
      },
      "pitfalls": [
        "\\d{4}-\\d{2}-\\d{2}는 2026-13-99 같은 불가능한 날짜를 통과시킵니다."
      ]
    },
    "code": "/^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$/",
    "skeleton": "/^\\d{4}-(____)-(0[1-9]|[12]\\d|3[01])$/",
    "entryPoint": null,
    "audit": {
      "bugSummary": "월/일 범위 검증이 없어 2026-13-45도 통과됩니다.",
      "checklist": [
        "월 01~12, 일 01~31 범위 확인"
      ],
      "buggyCode": "/^\\d{4}-\\d{2}-\\d{2}$/",
      "focusLine": 1
    },
    "tests": [
      {
        "name": "유효 날짜",
        "input": [
          "2026-12-22"
        ],
        "expected": true
      },
      {
        "name": "13월 거부",
        "input": [
          "2026-13-01"
        ],
        "expected": false
      },
      {
        "name": "00월 거부",
        "input": [
          "2026-00-10"
        ],
        "expected": false
      },
      {
        "name": "32일 거부",
        "input": [
          "2026-01-32"
        ],
        "expected": false
      }
    ],
    "regexMode": "test",
    "previewSamples": [
      "2026-12-22",
      "2026-13-01",
      "2026-00-10",
      "2026-01-32"
    ]
  },
  {
    "id": "rx_mid_email_capture",
    "title": "이메일 로컬/도메인 캡처 그룹",
    "tier": 2,
    "level": "intermediate",
    "track": "data_query",
    "category": "Regex",
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "description": "이메일 문자열에서 @ 기준 로컬 파트($1)와 도메인 파트($2)를 캡처 배열로 추출합니다.",
    "explanation": {
      "summary": "소괄호 캡처 그룹으로 문자열 파싱 결과를 구조화해 반환합니다.",
      "keyConcepts": [
        "캡처 그룹",
        "exec()",
        "이메일"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "/^([A-Za-z0-9._%+-]+)@([A-Za-z0-9.-]+\\.[A-Za-z]{2,})$/",
          "explain": "로컬 파트와 최소 2자 TLD를 가진 도메인 파트를 각각 $1, $2로 캡처합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "선형 백트래킹 없는 단일 패스",
        "space": "O(1)",
        "spaceWhy": "상수 상태"
      },
      "pitfalls": [
        "비캡처 그룹 (?:...)과 달리 (...)는 결과 배열에 순서대로 담깁니다."
      ]
    },
    "code": "/^([A-Za-z0-9._%+-]+)@([A-Za-z0-9.-]+\\.[A-Za-z]{2,})$/",
    "skeleton": "/^([A-Za-z0-9._%+-]+)@([A-Za-z0-9.-]+\\.____)$/",
    "entryPoint": null,
    "audit": {
      "bugSummary": "TLD 점(.) 검증이 빠져 'user@localhost'가 통과됩니다.",
      "checklist": [
        "\\.[A-Za-z]{2,} 도메인 확장자 확인"
      ],
      "buggyCode": "/^([A-Za-z0-9._%+-]+)@([A-Za-z0-9.-]+)$/",
      "focusLine": 1
    },
    "tests": [
      {
        "name": "표준 이메일 캡처",
        "input": [
          "dev.ops@keyreflex.io"
        ],
        "expected": [
          "dev.ops",
          "keyreflex.io"
        ]
      },
      {
        "name": "플러스 태그 이메일",
        "input": [
          "a+b@sub.example.com"
        ],
        "expected": [
          "a+b",
          "sub.example.com"
        ]
      },
      {
        "name": "TLD 누락 거부",
        "input": [
          "invalid@localhost"
        ],
        "expected": null
      }
    ],
    "regexMode": "groups",
    "previewSamples": [
      "dev.ops@keyreflex.io",
      "invalid@localhost",
      "a+b@sub.example.com"
    ]
  },
  {
    "id": "rx_mid_log_timestamp_level",
    "title": "서버 로그 레벨·코드 파싱",
    "tier": 2,
    "level": "intermediate",
    "track": "data_query",
    "category": "Regex",
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "description": "'[ERROR] 503 upstream timeout' 형태 로그에서 레벨($1)과 3자리 상태 코드($2)를 캡처합니다.",
    "explanation": {
      "summary": "이스케이프된 대괄호(\\[ \\])와 공백(\\s+)으로 구조화 로그 필드를 뽑습니다.",
      "keyConcepts": [
        "이스케이프",
        "캡처 그룹",
        "로그 파싱"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "/^\\[(INFO|WARN|ERROR)\\]\\s+(\\d{3})\\b/",
          "explain": "허용된 로그 레벨 3종과 공백 뒤 3자리 상태 코드를 단어 경계까지 캡처합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "선형 백트래킹 없는 단일 패스",
        "space": "O(1)",
        "spaceWhy": "상수 상태"
      },
      "pitfalls": [
        "대괄호는 문자 클래스 메타문자이므로 리터럴 매칭 시 반드시 \\로 이스케이프합니다."
      ]
    },
    "code": "/^\\[(INFO|WARN|ERROR)\\]\\s+(\\d{3})\\b/",
    "skeleton": "/^\\[____\\]\\s+(\\d{3})\\b/",
    "entryPoint": null,
    "audit": {
      "bugSummary": "줄 끝($)을 붙여 뒤에 메시지가 붙은 실제 로그가 매칭 실패합니다.",
      "checklist": [
        "단어 경계(\\b)와 3자리(\\d{3}) 확인"
      ],
      "buggyCode": "/^\\[(INFO|WARN|ERROR)\\]\\s+(\\d+)$/",
      "focusLine": 1
    },
    "tests": [
      {
        "name": "ERROR 로그",
        "input": [
          "[ERROR] 503 upstream timeout"
        ],
        "expected": [
          "ERROR",
          "503"
        ]
      },
      {
        "name": "INFO 로그",
        "input": [
          "[INFO] 200 ok"
        ],
        "expected": [
          "INFO",
          "200"
        ]
      },
      {
        "name": "미허용 레벨",
        "input": [
          "[DEBUG] 200 skip"
        ],
        "expected": null
      }
    ],
    "regexMode": "groups",
    "previewSamples": [
      "[ERROR] 503 upstream timeout",
      "[INFO] 200 ok",
      "[DEBUG] 200 skip"
    ]
  },
  {
    "id": "rx_mid_collapse_spaces",
    "title": "다중 공백 단일 공백 치환",
    "tier": 2,
    "level": "intermediate",
    "track": "data_query",
    "category": "Regex",
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "description": "문장 내부의 연속 공백이나 탭(\\s+)을 단일 스페이스로 정규화합니다.",
    "explanation": {
      "summary": "치환 패턴에서 \\s+와 g 플래그를 조합해 텍스트 전처리를 수행합니다.",
      "keyConcepts": [
        "\\s+",
        "g 플래그",
        "정규화"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "/\\s+/g",
          "explain": "1개 이상의 공백·탭 문자를 모두 찾아 단일 공백으로 치환합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "선형 백트래킹 없는 단일 패스",
        "space": "O(1)",
        "spaceWhy": "상수 상태"
      },
      "pitfalls": [
        "\\s{2,} 대신 \\s+를 쓰면 탭(\\t) 1개도 일반 공백으로 통일됩니다."
      ]
    },
    "code": "/\\s+/g",
    "skeleton": "/____/g",
    "entryPoint": null,
    "audit": {
      "bugSummary": "일반 스페이스만 매칭되어 탭(\\t) 문자가 치환되지 않습니다.",
      "checklist": [
        "\\s+ 메타문자 사용 확인"
      ],
      "buggyCode": "/  +/g",
      "focusLine": 1
    },
    "tests": [
      {
        "name": "스페이스+탭 정리",
        "input": [
          "hello   world\t\tfoo"
        ],
        "expected": "hello world foo"
      },
      {
        "name": "단일 탭 치환",
        "input": [
          "a\tb c"
        ],
        "expected": "a b c"
      }
    ],
    "regexMode": "replace",
    "previewSamples": [
      "hello   world\t\tfoo",
      "a\tb   c"
    ],
    "replaceWith": " "
  },
  {
    "id": "rx_mid_extract_urls",
    "title": "본문 내 HTTP(S) URL 추출",
    "tier": 2,
    "level": "intermediate",
    "track": "data_query",
    "category": "Regex",
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "description": "텍스트에 섞인 http:// 또는 https:// URL을 공백·닫는 괄호 전까지 추출합니다.",
    "explanation": {
      "summary": "부정 문자 클래스 [^\\s)]+로 문장 부호 오염을 줄이는 실무 추출식입니다.",
      "keyConcepts": [
        "https?",
        "[^\\s)]+",
        "matchAll"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "/https?:\\/\\/[^\\s)]+/g",
          "explain": "http/https 프로토콜 뒤에 공백이나 닫는 괄호가 아닌 문자를 추출합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "선형 백트래킹 없는 단일 패스",
        "space": "O(1)",
        "spaceWhy": "상수 상태"
      },
      "pitfalls": [
        ".+ 같은 탐욕적 매칭은 한 줄의 모든 URL을 하나로 합쳐 버립니다."
      ]
    },
    "code": "/https?:\\/\\/[^\\s)]+/g",
    "skeleton": "/https?:\\/\\/____/g",
    "entryPoint": null,
    "audit": {
      "bugSummary": "탐욕적 .+ 사용으로 두 URL 사이 일반 텍스트까지 통째로 잡힙니다.",
      "checklist": [
        "부정 문자 클래스 [^\\s)]+ 확인"
      ],
      "buggyCode": "/https?:\\/\\/.+/g",
      "focusLine": 1
    },
    "tests": [
      {
        "name": "괄호 포함 2개 URL",
        "input": [
          "See (https://a.io/docs) and http://b.dev/api"
        ],
        "expected": [
          "https://a.io/docs",
          "http://b.dev/api"
        ]
      },
      {
        "name": "URL 없음",
        "input": [
          "ftp://only.old"
        ],
        "expected": []
      }
    ],
    "regexMode": "matchAll",
    "previewSamples": [
      "See (https://a.io/docs) and http://b.dev/api"
    ]
  },
  {
    "id": "rx_mid_uuid_v4",
    "title": "표준 UUID v4 형식 검증",
    "tier": 2,
    "level": "intermediate",
    "track": "data_query",
    "category": "Regex",
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "description": "8-4-4-4-12 구조와 버전 비트(4), variant 비트(8/9/a/b)를 검사합니다.",
    "explanation": {
      "summary": "RFC 4122 UUID v4 계약을 정확히 표현하는 검증식입니다.",
      "keyConcepts": [
        "i 플래그",
        "버전 니블",
        "UUID v4"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i",
          "explain": "대소문자 무시(i)로 표준 UUID v4의 5개 구간과 버전·variant 니블을 확인합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "선형 백트래킹 없는 단일 패스",
        "space": "O(1)",
        "spaceWhy": "상수 상태"
      },
      "pitfalls": [
        "버전 자리 '4'와 variant 자리 [89ab]를 놓치면 v1/임의 hex도 통과합니다."
      ]
    },
    "code": "/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i",
    "skeleton": "/^[0-9a-f]{8}-[0-9a-f]{4}-____-[0-9a-f]{12}$/i",
    "entryPoint": null,
    "audit": {
      "bugSummary": "버전(4)과 variant([89ab]) 제약이 빠져 UUID v1도 통과됩니다.",
      "checklist": [
        "버전 4 및 variant [89ab] 확인"
      ],
      "buggyCode": "/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i",
      "focusLine": 1
    },
    "tests": [
      {
        "name": "유효 UUID v4",
        "input": [
          "550e8400-e29b-41d4-a716-446655440000"
        ],
        "expected": true
      },
      {
        "name": "UUID v1 거부",
        "input": [
          "550e8400-e29b-11d4-a716-446655440000"
        ],
        "expected": false
      },
      {
        "name": "잘못된 variant 거부",
        "input": [
          "550e8400-e29b-41d4-7716-446655440000"
        ],
        "expected": false
      }
    ],
    "regexMode": "test",
    "previewSamples": [
      "550e8400-e29b-41d4-a716-446655440000",
      "550e8400-e29b-11d4-a716-446655440000"
    ]
  },
  {
    "id": "rx_adv_ipv4_strict",
    "title": "엄격한 IPv4 주소 검증 (0-255)",
    "tier": 3,
    "level": "advanced",
    "track": "data_query",
    "category": "Regex",
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "description": "각 옥텟이 선행 0 남용 없이 0~255 정수 범위인지 검증하는 IPv4 정규식입니다.",
    "explanation": {
      "summary": "250-255, 200-249, 0-199 3단 범위 분기로 정확한 바이트 경계를 검증합니다.",
      "keyConcepts": [
        "옥텟 분기",
        "비캡처 그룹",
        "네트워크 검증"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "/^(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}$/",
          "explain": "첫 옥텟과 점(.) 뒤 3개 옥텟이 모두 0~255 범위인지 검증합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "선형 백트래킹 없는 단일 패스",
        "space": "O(1)",
        "spaceWhy": "상수 상태"
      },
      "pitfalls": [
        "\\d{1,3}만 쓰면 999.999.999.999 같은 비정상 주소가 통과합니다."
      ]
    },
    "code": "/^(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}$/",
    "skeleton": "/^(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)____$/",
    "entryPoint": null,
    "audit": {
      "bugSummary": "범위 제한이 없어 256.0.0.1 및 999.999.999.999가 통과됩니다.",
      "checklist": [
        "0~255 옥텟 분기 확인"
      ],
      "buggyCode": "/^\\d{1,3}(?:\\.\\d{1,3}){3}$/",
      "focusLine": 1
    },
    "tests": [
      {
        "name": "사설 IPv4 통과",
        "input": [
          "192.168.0.1"
        ],
        "expected": true
      },
      {
        "name": "0.0.0.0 통과",
        "input": [
          "0.0.0.0"
        ],
        "expected": true
      },
      {
        "name": "256 거부",
        "input": [
          "256.0.0.1"
        ],
        "expected": false
      },
      {
        "name": "선행 0 거부",
        "input": [
          "10.01.0.1"
        ],
        "expected": false
      }
    ],
    "regexMode": "test",
    "previewSamples": [
      "192.168.0.1",
      "256.0.0.1",
      "0.0.0.0",
      "10.01.0.1"
    ]
  },
  {
    "id": "rx_adv_semver_parse",
    "title": "SemVer 버전 캡처 파싱",
    "tier": 3,
    "level": "advanced",
    "track": "data_query",
    "category": "Regex",
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "description": "선택적 'v' 접두사와 prerelease 태그를 포함한 SemVer 문자열에서 major($1), minor($2), patch($3)를 추출합니다.",
    "explanation": {
      "summary": "선행 0 금지(0|[1-9]\\d*) 규칙으로 공식 SemVer 2.0 계약을 준수합니다.",
      "keyConcepts": [
        "SemVer 2.0",
        "선행 0 금지",
        "캡처 그룹"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "/^v?(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:-[0-9A-Za-z.-]+)?$/",
          "explain": "major/minor/patch 3개 숫자를 캡처하고 선택적 -alpha.1 태그를 허용합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "선형 백트래킹 없는 단일 패스",
        "space": "O(1)",
        "spaceWhy": "상수 상태"
      },
      "pitfalls": [
        "v01.2.3 같은 선행 0 버전은 SemVer 2.0 규격 위반입니다."
      ]
    },
    "code": "/^v?(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:-[0-9A-Za-z.-]+)?$/",
    "skeleton": "/^v?____(?:-[0-9A-Za-z.-]+)?$/",
    "entryPoint": null,
    "audit": {
      "bugSummary": "\\d+ 사용으로 선행 0이 포함된 비규격 버전(v01.2.3)이 통과됩니다.",
      "checklist": [
        "0|[1-9]\\d* 선행 0 금지 확인"
      ],
      "buggyCode": "/^v?(\\d+)\\.(\\d+)\\.(\\d+)(?:-[0-9A-Za-z.-]+)?$/",
      "focusLine": 1
    },
    "tests": [
      {
        "name": "프리릴리즈 버전",
        "input": [
          "v2.2.0-rc.1"
        ],
        "expected": [
          "2",
          "2",
          "0"
        ]
      },
      {
        "name": "정식 버전",
        "input": [
          "1.0.0"
        ],
        "expected": [
          "1",
          "0",
          "0"
        ]
      },
      {
        "name": "선행 0 거부",
        "input": [
          "v01.2.3"
        ],
        "expected": null
      }
    ],
    "regexMode": "groups",
    "previewSamples": [
      "v2.2.0-rc.1",
      "1.0.0",
      "v01.2.3"
    ]
  },
  {
    "id": "rx_adv_bearer_redact",
    "title": "Bearer 토큰 로그 마스킹",
    "tier": 4,
    "level": "advanced",
    "track": "data_query",
    "category": "Regex",
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "description": "Authorization 로그 문자열 안의 Bearer 토큰 값을 'Bearer [REDACTED]'로 안전하게 치환합니다.",
    "explanation": {
      "summary": "대소문자 무시(i)와 전역(g) 플래그로 다양한 헤더 표기의 시크릿을 가립니다.",
      "keyConcepts": [
        "보안 로깅",
        "i/g 플래그",
        "마스킹"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "/Bearer\\s+[A-Za-z0-9._\\-+/=]+/gi",
          "explain": "Bearer 뒤 공백과 Base64/JWT 토큰 문자 구간을 모두 매칭해 치환합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "선형 백트래킹 없는 단일 패스",
        "space": "O(1)",
        "spaceWhy": "상수 상태"
      },
      "pitfalls": [
        "대소문자 무시 플래그(i)를 빼먹으면 'bearer ...' 소문자 헤더가 평문으로 유출됩니다."
      ]
    },
    "code": "/Bearer\\s+[A-Za-z0-9._\\-+/=]+/gi",
    "skeleton": "/Bearer\\s+____/gi",
    "entryPoint": null,
    "audit": {
      "bugSummary": "i 플래그가 없어 소문자 'bearer' 토큰이 마스킹되지 않고 유출됩니다.",
      "checklist": [
        "gi 플래그 확인"
      ],
      "buggyCode": "/Bearer\\s+[A-Za-z0-9._\\-+/=]+/g",
      "focusLine": 1
    },
    "tests": [
      {
        "name": "JWT 토큰 마스킹",
        "input": [
          "Authorization: Bearer eyJhb.Gci.sig"
        ],
        "expected": "Authorization: Bearer [REDACTED]"
      },
      {
        "name": "소문자 bearer 마스킹",
        "input": [
          "auth=bearer abc_123.xyz"
        ],
        "expected": "auth=Bearer [REDACTED]"
      }
    ],
    "regexMode": "replace",
    "previewSamples": [
      "Authorization: Bearer eyJhb.Gci.sig",
      "auth=bearer abc_123.xyz"
    ],
    "replaceWith": "Bearer [REDACTED]"
  },
  {
    "id": "rx_adv_lookahead_password",
    "title": "강한 비밀번호 정책 (Lookahead)",
    "tier": 4,
    "level": "advanced",
    "track": "data_query",
    "category": "Regex",
    "complexity": {
      "time": "O(N)",
      "space": "O(1)"
    },
    "description": "긍정 전방 탐색(?=)으로 길이 8 이상, 대문자·소문자·숫자 각 1개 이상 포함 여부를 한 번에 검사합니다.",
    "explanation": {
      "summary": "순서 무관 다중 조건을 (?=...) 전방 탐색으로 조합하는 고급 패턴입니다.",
      "keyConcepts": [
        "Positive Lookahead",
        "(?=...)",
        "보안 정책"
      ],
      "lineByLine": [
        {
          "line": 1,
          "code": "/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[A-Za-z\\d!@#$%^&*]{8,}$/",
          "explain": "소문자/대문자/숫자 존재 여부를 각각 전방 탐색하고 허용 문자 8자 이상을 검사합니다."
        }
      ],
      "complexity": {
        "time": "O(N)",
        "timeWhy": "선형 백트래킹 없는 단일 패스",
        "space": "O(1)",
        "spaceWhy": "상수 상태"
      },
      "pitfalls": [
        "전방 탐색은 문자를 소비하지 않으므로 반드시 뒤에 실제 길이 제약(.{8,}$)을 붙여야 합니다."
      ]
    },
    "code": "/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[A-Za-z\\d!@#$%^&*]{8,}$/",
    "skeleton": "/^____[A-Za-z\\d!@#$%^&*]{8,}$/",
    "entryPoint": null,
    "audit": {
      "bugSummary": "숫자 필수 전방 탐색((?=.*\\d))이 빠져 숫자 없는 비밀번호가 통과됩니다.",
      "checklist": [
        "소문자·대문자·숫자 3종 Lookahead 확인"
      ],
      "buggyCode": "/^(?=.*[a-z])(?=.*[A-Z])[A-Za-z\\d!@#$%^&*]{8,}$/",
      "focusLine": 1
    },
    "tests": [
      {
        "name": "정책 통과",
        "input": [
          "StrongPass1!"
        ],
        "expected": true
      },
      {
        "name": "숫자 누락 거부",
        "input": [
          "NoDigitsHere"
        ],
        "expected": false
      },
      {
        "name": "길이 미달 거부",
        "input": [
          "short1A"
        ],
        "expected": false
      }
    ],
    "regexMode": "test",
    "previewSamples": [
      "StrongPass1!",
      "NoDigitsHere",
      "short1A"
    ]
  }
];
})();
