export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Acquisition",
    "유입 확대"
  ],
  [
    "Conversion & retention",
    "전환 및 재방문"
  ],
  [
    "Growth operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Preview the AIsa product suite",
    "ko": "AIsa 제품군 직접 둘러보기",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Open the catalog, docs, pricing and labs pages.",
      "Note the five products and their entry prices."
    ],
    "stepsKo": [
      "카탈로그와 문서, 요금, 랩스 페이지를 열어 본다.",
      "다섯 제품과 시작 가격을 메모한다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "api-key-test",
    "phase": 0,
    "start": 3,
    "end": 10,
    "kind": "testing",
    "en": "Get a key and call APIs",
    "ko": "API 키 발급 후 직접 호출해 보기",
    "channels": [
      "docs",
      "product"
    ],
    "steps": [
      "Call search, social and commerce endpoints with a real key.",
      "Record latency, cost and the errors the docs do not explain."
    ],
    "stepsKo": [
      "실제 키로 검색, 소셜, 커머스 엔드포인트를 호출한다.",
      "호출마다 지연과 비용, 문서에 없는 오류를 기록한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "icp-research",
    "phase": 0,
    "start": 5,
    "end": 26,
    "kind": "research",
    "en": "Interview agent builders about workflows",
    "ko": "에이전트 빌더 사용자 인터뷰 진행",
    "channels": [
      "gmail",
      "docs"
    ],
    "steps": [
      "Interview ten agent builders about their buying decisions.",
      "Define ideal customer profiles, jobs to be done and priority use cases."
    ],
    "stepsKo": [
      "에이전트 빌더 열 명에게 구매 기준을 묻는다.",
      "ICP와 JTBD, 우선 유스케이스를 정리한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "messaging-doc",
    "phase": 0,
    "start": 8,
    "end": 24,
    "kind": "documentation",
    "en": "Write the positioning and messaging doc",
    "ko": "포지셔닝 메시지 문서 작성",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Draft one message for developers and one for enterprise.",
      "Have product and engineering verify every technical claim."
    ],
    "stepsKo": [
      "개발자용과 엔터프라이즈용 메시지를 하나씩 쓴다.",
      "기술 문구는 제품과 엔지니어링의 확인을 받는다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "icp-research",
      "product-preview"
    ]
  },
  {
    "id": "signup-funnel",
    "phase": 2,
    "start": 12,
    "end": 34,
    "kind": "analytics",
    "en": "Instrument the signup funnel",
    "ko": "가입 퍼널 계측 세팅",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Track landing, key creation, first call and first top-up.",
      "Send events to PostHog and build one funnel dashboard."
    ],
    "stepsKo": [
      "랜딩, 키 발급, 첫 호출, 첫 충전을 추적한다.",
      "PostHog에 이벤트를 보내 퍼널 대시보드를 만든다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "api-key-test"
    ],
    "repeatEvery": 7
  },
  {
    "id": "weekly-review",
    "phase": 3,
    "start": 14,
    "end": 90,
    "kind": "monitoring",
    "en": "Review signup and activation numbers weekly",
    "ko": "매주 가입과 활성 지표 리뷰",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Check signups, first successful calls and top-ups.",
      "Turn findings into next week's targeting and messaging actions."
    ],
    "stepsKo": [
      "가입, 첫 성공 호출, 충전, 채널 비중을 확인한다.",
      "결과를 다음 주 타깃팅과 메시지 액션으로 바꾼다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "signup-funnel"
    ],
    "repeatEvery": 7
  },
  {
    "id": "quickstart-repo",
    "phase": 0,
    "start": 10,
    "end": 32,
    "kind": "building",
    "en": "Publish a starter repo of examples",
    "ko": "예제 모음 스타터 저장소 공개",
    "channels": [
      "github",
      "docs"
    ],
    "steps": [
      "Ship runnable examples for catalog and commerce calls.",
      "Add a README with a one-command setup."
    ],
    "stepsKo": [
      "카탈로그와 커머스 호출용 실행 예제를 올린다.",
      "한 줄 설치 안내를 README에 적는다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "api-key-test"
    ]
  },
  {
    "id": "community-seed",
    "phase": 1,
    "start": 16,
    "end": 60,
    "kind": "seeding",
    "en": "Share use cases in developer communities",
    "ko": "개발자 커뮤니티에 사례 공유",
    "channels": [
      "reddit",
      "discord"
    ],
    "steps": [
      "Post one useful example a week in Reddit and Discord.",
      "Answer questions about connecting agents to data and APIs."
    ],
    "stepsKo": [
      "매주 레딧과 디스코드에 예제 하나를 올린다.",
      "에이전트 데이터 접근 질문에 답한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "quickstart-repo",
      "messaging-doc"
    ],
    "repeatEvery": 7
  },
  {
    "id": "channel-audit",
    "phase": 1,
    "start": 3,
    "end": 16,
    "kind": "monitoring",
    "en": "Audit current developer channels",
    "ko": "현재 개발자 채널 현황 점검",
    "channels": [
      "x",
      "youtube",
      "analytics"
    ],
    "steps": [
      "List followers, post cadence and top posts on each channel.",
      "Mark which channels actually send qualified signups."
    ],
    "stepsKo": [
      "채널별 팔로워, 게시 빈도, 인기 글을 정리한다.",
      "유효 가입으로 이어지는 채널을 표시한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "demo-video",
    "phase": 1,
    "start": 12,
    "end": 42,
    "kind": "video",
    "en": "Record a three minute demo video",
    "ko": "3분 데모 영상 녹화",
    "channels": [
      "youtube"
    ],
    "steps": [
      "Show one agent going from question to a paid data call.",
      "Cut a short version for X and YouTube."
    ],
    "stepsKo": [
      "질문에서 유료 데이터 호출까지 에이전트를 보여준다.",
      "엑스와 유튜브용 짧은 버전을 편집한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "quickstart-repo"
    ]
  },
  {
    "id": "tutorial-first",
    "phase": 1,
    "start": 18,
    "end": 40,
    "kind": "documentation",
    "en": "Publish the first how-to tutorial",
    "ko": "첫 활용 튜토리얼 발행",
    "channels": [
      "docs"
    ],
    "steps": [
      "Write a step-by-step guide for one priority use case.",
      "Test the steps on a clean account before publishing."
    ],
    "stepsKo": [
      "우선 유스케이스 하나의 단계별 가이드를 쓴다.",
      "새 계정에서 단계를 따라 해 본 뒤 발행한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "messaging-doc"
    ]
  },
  {
    "id": "use-case-pages",
    "phase": 2,
    "start": 22,
    "end": 50,
    "kind": "growth",
    "en": "Ship use-case landing pages",
    "ko": "유스케이스 랜딩 페이지 출시",
    "channels": [
      "product"
    ],
    "steps": [
      "Build one page per priority use case with a live demo.",
      "Add a clear start-free call to action."
    ],
    "stepsKo": [
      "우선 유스케이스마다 라이브 데모가 있는 페이지를 만든다.",
      "무료로 시작하기 버튼을 명확히 둔다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "icp-research",
      "messaging-doc"
    ]
  },
  {
    "id": "launch-ph",
    "phase": 1,
    "start": 25,
    "end": 50,
    "kind": "campaign",
    "en": "Run a Product Hunt launch",
    "ko": "프로덕트헌트 런칭 실행",
    "channels": [
      "x",
      "discord"
    ],
    "steps": [
      "Prepare the gallery, first comment and launch-day replies.",
      "Coordinate a launch-day push with the founder."
    ],
    "stepsKo": [
      "갤러리 이미지, 첫 댓글, 당일 답변을 준비한다.",
      "창업자와 런칭 당일 홍보를 맞춘다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "demo-video",
      "use-case-pages"
    ]
  },
  {
    "id": "onboarding-test",
    "phase": 2,
    "start": 24,
    "end": 48,
    "kind": "experiment",
    "en": "Test a three-step setup checklist",
    "ko": "신규 키 온보딩 체크리스트 실험",
    "channels": [
      "product"
    ],
    "steps": [
      "Give half of new signups a three-step setup checklist.",
      "Compare first successful call rate after two weeks."
    ],
    "stepsKo": [
      "신규 가입자 절반에게 3단계 설치 체크리스트를 준다.",
      "2주 뒤 첫 성공 호출률을 비교한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "signup-funnel"
    ]
  },
  {
    "id": "creator-brief",
    "phase": 1,
    "start": 30,
    "end": 58,
    "kind": "partner",
    "en": "Brief technical creators on new demos",
    "ko": "테크 크리에이터에게 데모 브리핑",
    "channels": [
      "youtube",
      "gmail"
    ],
    "steps": [
      "Reach ten creators who already teach agent tools.",
      "Offer a demo and a simple brief with talking points."
    ],
    "stepsKo": [
      "에이전트 도구를 가르치는 크리에이터 열 명에게 연락한다.",
      "데모와 핵심 포인트를 담은 브리프를 보낸다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "demo-video"
    ]
  },
  {
    "id": "case-study",
    "phase": 2,
    "start": 35,
    "end": 62,
    "kind": "documentation",
    "en": "Write one customer case study",
    "ko": "고객 사례 연구 한 편 작성",
    "channels": [
      "gmail",
      "docs"
    ],
    "steps": [
      "Interview one active team about what they built.",
      "Publish a short case study with real workflows and numbers."
    ],
    "stepsKo": [
      "활발히 쓰는 팀 하나에 무엇을 만들었는지 묻는다.",
      "실제 워크플로와 수치가 담긴 짧은 사례를 발행한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "icp-research"
    ]
  },
  {
    "id": "ab-headline",
    "phase": 2,
    "start": 30,
    "end": 55,
    "kind": "experiment",
    "en": "A/B test two homepage headlines",
    "ko": "홈페이지 헤드라인 A/B 테스트",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Run two headline variants for three weeks.",
      "Pick the winner by signup rate, not clicks."
    ],
    "stepsKo": [
      "헤드라인 두 가지를 3주간 비교한다.",
      "클릭이 아니라 가입률로 승자를 고른다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "messaging-doc",
      "signup-funnel"
    ]
  },
  {
    "id": "paid-test",
    "phase": 1,
    "start": 40,
    "end": 62,
    "kind": "campaign",
    "en": "Test a small paid search campaign",
    "ko": "소액 검색 광고 캠페인 테스트",
    "channels": [
      "googleads",
      "analytics"
    ],
    "steps": [
      "Bid on three high-intent API and MCP keywords.",
      "Stop keywords that bring no key creation."
    ],
    "stepsKo": [
      "의도가 분명한 API와 MCP 키워드 세 개에 입찰한다.",
      "키 발급이 없는 키워드는 중단한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "use-case-pages",
      "ab-headline"
    ]
  },
  {
    "id": "launch-playbook",
    "phase": 3,
    "start": 45,
    "end": 70,
    "kind": "documentation",
    "en": "Document the repeatable launch playbook",
    "ko": "반복 가능한 런칭 플레이북 정리",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Write the checklist used for the first launch.",
      "Add owners, timelines and the metric each step moves."
    ],
    "stepsKo": [
      "첫 런칭에 쓴 체크리스트를 글로 남긴다.",
      "담당자, 일정, 각 단계의 지표를 붙인다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "launch-ph",
      "tutorial-first"
    ]
  },
  {
    "id": "monthly-planning",
    "phase": 3,
    "start": 60,
    "end": 90,
    "kind": "planning",
    "en": "Set next quarter growth priorities",
    "ko": "다음 분기 성장 우선순위 정리",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Compare channels on qualified signups and paid conversion.",
      "Pick three bets for the next quarter with the founder."
    ],
    "stepsKo": [
      "채널별 유효 가입과 유료 전환을 비교한다.",
      "창업자와 다음 분기 베팅 세 개를 고른다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "weekly-review",
      "launch-playbook",
      "paid-test"
    ],
    "repeatEvery": 30
  }
];

const roadmapVersion = "20261222-aisa-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'aisa-growth-strategy-v1';
    const revisionKey = 'aisa-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Day-one orientation: walk every AIsa product page, the pricing page, docs and Labs, and note what each product does and its entry price.",
    "briefKo": "첫날 오리엔테이션. AIsa의 모든 제품 페이지와 요금, 문서, 랩스를 훑고 제품별 기능과 시작 가격을 메모한다.",
    "kpi": "All five products and plans reviewed and summarized",
    "kpiKo": "제품 5종과 요금제 검토 요약 완료",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "api-key-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Create a developer key, call the catalog, social and commerce APIs, and record latency, cost and the errors the docs do not explain.",
    "briefKo": "개발자 키를 만들어 카탈로그, 소셜, 커머스 API를 호출하고 지연과 비용, 문서에 없는 오류를 기록한다.",
    "kpi": "A successful paid call on at least three products, with a cost and latency log",
    "kpiKo": "제품 3종 이상 유료 호출 성공과 비용·지연 기록",
    "gate": "Do not write messaging until three products have returned live results.",
    "gateKo": "제품 3종에서 실제 응답을 받기 전에는 메시지를 쓰지 않는다.",
    "url": "/market-research/search"
  },
  "icp-research": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Interview AI developers, technical founders, startups and enterprise AI teams about workflows, buying decisions and unmet needs, then define ideal customer profiles, jobs to be done and priority use cases.",
    "briefKo": "AI 개발자, 기술 창업자, 스타트업, 엔터프라이즈 AI 팀을 인터뷰해 워크플로, 구매 기준, 미충족 수요를 정리하고 ICP와 JTBD, 우선 유스케이스를 정의한다.",
    "kpi": "10 interviews and a one-page ICP with three priority use cases",
    "kpiKo": "인터뷰 10건과 우선 유스케이스 3개를 담은 ICP 1장",
    "gate": "Positioning and page copy come after at least eight interviews are logged.",
    "gateKo": "인터뷰 8건이 기록되기 전에는 포지셔닝과 페이지 카피를 쓰지 않는다.",
    "url": "/market-research/opportunities"
  },
  "messaging-doc": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write product messaging for individual developers, technical buyers and enterprise decision-makers, and have product and engineering verify every technical detail.",
    "briefKo": "개별 개발자, 기술 구매자, 엔터프라이즈 의사결정자를 위한 제품 메시지를 쓰고 기술 문구는 제품과 엔지니어링의 확인을 받는다.",
    "kpi": "One positioning doc with approved messages for three audiences",
    "kpiKo": "세 대상별 승인 메시지를 담은 포지셔닝 문서 1부",
    "gate": "Messages go to pages only after engineering signs off on the technical claims.",
    "gateKo": "기술 문구에 엔지니어링 승인이 난 뒤에만 페이지에 반영한다.",
    "url": "/market-research/competitors"
  },
  "signup-funnel": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Instrument landing, key creation, first successful call, usage and paid conversion in PostHog, and build one funnel dashboard the team reviews weekly.",
    "briefKo": "랜딩, 키 발급, 첫 성공 호출, 사용량, 유료 전환을 PostHog에 계측하고 팀이 매주 보는 퍼널 대시보드를 만든다.",
    "kpi": "One live funnel dashboard covering landing to paid conversion",
    "kpiKo": "랜딩부터 유료 전환까지 담은 퍼널 대시보드 1개 운영",
    "gate": "No experiment starts until the funnel events are live for both arms.",
    "gateKo": "퍼널 이벤트가 양쪽 실험군에 모두 찍히기 전에는 실험을 시작하지 않는다.",
    "url": "/"
  },
  "weekly-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Every week, review qualified signups, activation, usage, paid conversion and customer feedback, and turn the findings into next week's targeting, messaging and distribution actions.",
    "briefKo": "매주 유효 가입, 활성화, 사용량, 유료 전환, 고객 피드백을 검토하고 다음 주 타깃팅과 메시지, 배포 액션으로 바꾼다.",
    "kpi": "A weekly review note with decisions and owners",
    "kpiKo": "결정과 담당자가 적힌 주간 리뷰 노트",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "quickstart-repo": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build a reusable library of examples that shows how each major capability solves a customer problem, starting with runnable quickstarts that use the MCP server, SDK and a key.",
    "briefKo": "주요 기능이 고객 문제를 어떻게 푸는지 보여 주는 재사용 예제 모음을 만들고, MCP 서버와 SDK, API 키를 쓰는 실행 가능한 퀵스타트부터 공개한다.",
    "kpi": "A public repo with at least five runnable examples",
    "kpiKo": "실행 가능한 예제 5개 이상을 담은 공개 저장소",
    "gate": "Every example runs from a clean environment before it is listed.",
    "gateKo": "깨끗한 환경에서 실행되는 예제만 목록에 올린다.",
    "url": "/market-research/search"
  },
  "community-seed": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Share one useful example a week in Reddit, Discord and Hacker News threads about agent workflows, and answer questions about connecting agents to data and APIs.",
    "briefKo": "에이전트 워크플로를 다루는 레딧, 디스코드, 해커뉴스 스레드에 매주 유용한 예제 하나를 공유하고 에이전트와 데이터·API 연결 질문에 답한다.",
    "kpi": "Qualified signups attributed to community threads",
    "kpiKo": "커뮤니티 스레드에서 발생한 유효 가입 수",
    "gate": "Skip any thread where a generic plug would be off-topic.",
    "gateKo": "홍보성 댓글이 어색한 스레드에는 참여하지 않는다.",
    "url": "/market-research/channels"
  },
  "channel-audit": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Audit the channels the posting names, from X and LinkedIn to GitHub, Hacker News, Reddit, YouTube, Product Hunt and Discord, and mark which ones actually send qualified signups.",
    "briefKo": "공고에 나온 X, 링크드인, 깃허브, 해커뉴스, 레딧, 유튜브, 프로덕트헌트, 디스코드 채널의 현황과 실제 유효 가입 기여도를 점검한다.",
    "kpi": "A channel scorecard with followers, cadence and signup quality per channel",
    "kpiKo": "채널별 팔로워, 게시 빈도, 가입 품질을 담은 채널 스코어카드",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "demo-video": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Record a demo that shows one agent going from a question to a first successful API or tool call, then cut a short version for X and YouTube.",
    "briefKo": "질문에서 첫 API 또는 도구 호출까지 에이전트가 해내는 과정을 데모로 녹화하고 엑스와 유튜브용 짧은 버전을 편집한다.",
    "kpi": "One demo video and one short cut, published",
    "kpiKo": "데모 영상 1편과 숏클립 1편 발행",
    "gate": "Publish only after the demo runs without edits on a fresh account.",
    "gateKo": "새 계정에서 편집 없이 재현되는 데모만 공개한다.",
    "url": "/market-research/search"
  },
  "tutorial-first": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn a priority use case into a step-by-step tutorial with a working example, screenshots and copyable prompts, and list it in the docs and Academy.",
    "briefKo": "우선 유스케이스를 실행 예제, 화면 캡처, 복붙용 프롬프트가 있는 단계별 튜토리얼로 만들고 문서와 아카데미에 올린다.",
    "kpi": "Tutorial published and tagged to one use case",
    "kpiKo": "유스케이스 태그를 단 튜토리얼 1편 발행",
    "gate": "A reader with no key must finish the tutorial without asking for help.",
    "gateKo": "키가 없는 독자도 도움 없이 튜토리얼을 끝낼 수 있어야 한다.",
    "url": "/market-research/opportunities"
  },
  "use-case-pages": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Ship one landing page per priority use case with a live demo, a tutorial link and messaging for its audience, and keep the technical claims verified by engineering.",
    "briefKo": "우선 유스케이스마다 라이브 데모, 튜토리얼 링크, 대상별 메시지를 갖춘 랜딩 페이지를 내보내고 기술 문구는 엔지니어링 검증을 받는다.",
    "kpi": "Qualified signup rate on use-case pages",
    "kpiKo": "유스케이스 페이지의 유효 가입 전환율",
    "gate": "No page ships without a working demo and verified limits.",
    "gateKo": "작동하는 데모와 검증된 한계 설명이 없는 페이지는 올리지 않는다.",
    "url": "/"
  },
  "launch-ph": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Lead a launch on Product Hunt and the named developer channels with a demo, a first comment that explains the customer problem and a launch-day reply rota.",
    "briefKo": "데모와 고객 문제를 설명하는 첫 댓글, 당일 답변 로테이션을 준비해 프로덕트헌트와 주요 개발자 채널에서 런칭을 이끈다.",
    "kpi": "Qualified signups on launch day and the week after",
    "kpiKo": "런칭 당일과 다음 주의 유효 가입 수",
    "gate": "Launch waits until the demo, quickstart and use-case page are all live.",
    "gateKo": "데모, 퀵스타트, 유스케이스 페이지가 모두 공개된 뒤에 런칭한다.",
    "url": "/market-research/channels"
  },
  "onboarding-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run a simple test where half of new signups get a three-step checklist from signup to first successful call, then compare activation after two weeks.",
    "briefKo": "신규 가입자 절반에게 가입부터 첫 성공 호출까지 3단계 체크리스트를 제공하고 2주 뒤 활성화를 비교한다.",
    "kpi": "First successful API or tool call rate within seven days",
    "kpiKo": "7일 내 첫 성공 API 또는 도구 호출 비율",
    "gate": "Stop the test early if one arm leads by a clear margin or support volume jumps.",
    "gateKo": "한쪽 우위가 뚜렷하거나 문의량이 급증하면 조기 종료한다.",
    "url": "/"
  },
  "creator-brief": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Work with technical creators and open-source communities: offer a demo, a clear brief and a tracking code to creators who already teach agents, and track signups by creator.",
    "briefKo": "에이전트를 이미 가르치는 기술 크리에이터와 오픈소스 커뮤니티에 데모와 브리프, 추적 코드를 제공하고 크리에이터별 가입을 측정한다.",
    "kpi": "Qualified signups per creator and cost per signup",
    "kpiKo": "크리에이터별 유효 가입 수와 가입당 비용",
    "gate": "Only brief creators whose audience matches the priority use cases.",
    "gateKo": "우선 유스케이스와 대상이 맞는 크리에이터에게만 제안한다.",
    "url": "/creator-scout"
  },
  "case-study": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Interview one active team about what they built with AIsa and publish a short case study with real workflows and measured results.",
    "briefKo": "AIsa로 무엇을 만들었는지 활발한 팀 하나를 인터뷰하고 실제 워크플로와 측정 결과를 담은 짧은 사례를 발행한다.",
    "kpi": "One published case study with customer-approved numbers",
    "kpiKo": "고객이 승인한 수치를 담은 사례 1편 발행",
    "gate": "Publish only with written approval from the customer.",
    "gateKo": "고객의 서면 승인을 받은 뒤에만 발행한다.",
    "url": "/market-research/opportunities"
  },
  "ab-headline": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A/B test two homepage headlines that state the same promise in different words, and pick the winner on qualified signup rate rather than clicks.",
    "briefKo": "같은 약속을 다르게 표현한 홈페이지 헤드라인 두 개를 A/B 테스트하고 클릭이 아니라 유효 가입률로 승자를 고른다.",
    "kpi": "Qualified signup rate by variant",
    "kpiKo": "변형별 유효 가입 전환율",
    "gate": "Do not call a winner before each arm has at least two weeks of traffic.",
    "gateKo": "각 실험군에 2주 이상 트래픽이 쌓이기 전에는 승자를 정하지 않는다.",
    "url": "/"
  },
  "paid-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test a small paid search campaign on high-intent API, MCP and agent data keywords, and stop any keyword that does not produce key creation.",
    "briefKo": "의도가 높은 API, MCP, 에이전트 데이터 키워드에 소액 검색 광고를 집행하고 키 발급으로 이어지지 않는 키워드는 중단한다.",
    "kpi": "Cost per key creation and cost per paid conversion",
    "kpiKo": "키 발급당 비용과 유료 전환당 비용",
    "gate": "Cap spend at a small monthly test budget fixed with the founder.",
    "gateKo": "월 테스트 예산을 창업자와 정한 소액으로 제한한다.",
    "url": "/market-research/search"
  },
  "launch-playbook": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Document the repeatable launch and distribution process from research to measurement, with checklists, owners and the metric each step moves.",
    "briefKo": "리서치부터 측정까지 이어지는 반복 가능한 런칭·배포 프로세스를 체크리스트, 담당자, 단계별 지표와 함께 문서화한다.",
    "kpi": "One playbook and a running cadence of one launch per release",
    "kpiKo": "플레이북 1부와 릴리스별 런칭 주기 운영",
    "gate": "Only lock a step into the playbook after the team has run it twice.",
    "gateKo": "팀이 두 번 실행해 본 단계만 플레이북에 넣는다.",
    "url": "/market-research/channels"
  },
  "monthly-planning": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Use the funnel and channel results to choose which messages and channels drive signup, activation and paid conversion, and set three growth priorities for the next quarter.",
    "briefKo": "퍼널과 채널 결과로 어떤 메시지와 채널이 가입, 활성화, 유료 전환을 이끄는지 판단하고 다음 분기 성장 우선순위 세 가지를 정한다.",
    "kpi": "Three funded priorities for the next quarter",
    "kpiKo": "다음 분기 우선순위 3개 확정",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  }
};
