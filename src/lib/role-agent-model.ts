type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "use-case-research",
    "name": [
      "Customer research loop",
      "고객 리서치 루프"
    ],
    "steps": [
      "Interview AI developers, technical founders and enterprise teams, tag each pain to a product and log the use case that should lead go-to-market.",
      "AI 개발자, 기술 창업자, 엔터프라이즈 팀을 인터뷰하고 불편을 제품에 연결해 우선 유스케이스를 기록한다."
    ],
    "measurement": [
      "Interviews per month and priority use cases shipped from them",
      "월 인터뷰 수와 인터뷰에서 나온 우선 유스케이스 수"
    ],
    "channels": [
      "gmail",
      "docs",
      "slack"
    ]
  },
  {
    "id": "demo-content",
    "name": [
      "Demo and tutorial engine",
      "데모·튜토리얼 제작 루프"
    ],
    "steps": [
      "Turn each priority use case into a runnable demo, tutorial and short video, then refresh them whenever an API or limit changes.",
      "우선 유스케이스마다 실행 데모, 튜토리얼, 짧은 영상을 만들고 API나 한계가 바뀔 때 갱신한다."
    ],
    "measurement": [
      "Demos and tutorials published per month and the activation lift they add",
      "월 발행 데모·튜토리얼 수와 활성화 기여도"
    ],
    "channels": [
      "github",
      "docs",
      "youtube"
    ]
  },
  {
    "id": "launch-distribution",
    "name": [
      "Developer launch loop",
      "개발자 채널 런칭 루프"
    ],
    "steps": [
      "Plan one launch per release, adapt the story to X, LinkedIn, GitHub, Hacker News, Reddit, YouTube, Product Hunt and Discord, then count qualified signups by channel.",
      "릴리스마다 런칭을 기획해 X, 링크드인, 깃허브, 해커뉴스, 레딧, 유튜브, 프로덕트헌트, 디스코드에 맞게 각색하고 채널별 유효 가입을 센다."
    ],
    "measurement": [
      "Qualified signups per launch and per channel",
      "런칭별·채널별 유효 가입 수"
    ],
    "channels": [
      "x",
      "reddit",
      "youtube"
    ]
  },
  {
    "id": "funnel-measurement",
    "name": [
      "Signup to first call loop",
      "가입에서 첫 호출까지 측정 루프"
    ],
    "steps": [
      "Track qualified signups, activation, usage, paid conversion and customer feedback weekly, and feed the findings into targeting, messaging and distribution.",
      "유효 가입, 활성화, 사용량, 유료 전환, 고객 피드백을 매주 추적하고 결과를 타깃팅과 메시지, 배포에 반영한다."
    ],
    "measurement": [
      "Time from signup to first successful API or tool call and paid conversion rate",
      "가입에서 첫 성공 API 또는 도구 호출까지 걸린 시간과 유료 전환율"
    ],
    "channels": [
      "analytics",
      "slack"
    ]
  },
  {
    "id": "messaging-tests",
    "name": [
      "Messaging experiment loop",
      "메시지 실험 루프"
    ],
    "steps": [
      "Write two message variants for a product page or email, test them on live traffic, and keep the winner in the positioning doc.",
      "제품 페이지나 이메일 메시지를 두 가지로 써서 실제 트래픽에 실험하고 이긴 문구를 포지셔닝 문서에 남긴다."
    ],
    "measurement": [
      "Qualified signup rate by variant",
      "변형별 유효 가입 전환율"
    ],
    "channels": [
      "experiment",
      "analytics",
      "webflow"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "product-preview": "use-case-research",
  "api-key-test": "demo-content",
  "icp-research": "use-case-research",
  "messaging-doc": "messaging-tests",
  "signup-funnel": "funnel-measurement",
  "weekly-review": "funnel-measurement",
  "quickstart-repo": "demo-content",
  "community-seed": "launch-distribution",
  "channel-audit": "launch-distribution",
  "demo-video": "demo-content",
  "tutorial-first": "demo-content",
  "use-case-pages": "messaging-tests",
  "launch-ph": "launch-distribution",
  "onboarding-test": "funnel-measurement",
  "creator-brief": "launch-distribution",
  "case-study": "use-case-research",
  "ab-headline": "messaging-tests",
  "paid-test": "launch-distribution",
  "launch-playbook": "launch-distribution",
  "monthly-planning": "funnel-measurement"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
