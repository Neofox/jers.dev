import type { galleryLoaders } from "../scripts/demo-loaders.js"
interface Entry {
  slug: string
  name: string
  topic: [string, string]
  description: [string, string]
  demo?: keyof typeof galleryLoaders
  repository?: string
  article?: string
  portrait?: string
}
export const collections: { id: string; name: string; entries: Entry[] }[] = [
  {
    id: "side-projects",
    name: "Personal",
    entries: [
      {
        slug: "bedroom-air",
        name: "Bedroom Air",
        topic: ["Electronics · ESP32 · Raspberry Pi", "전자 회로 · ESP32 · 라즈베리 파이"],
        description: [
          "I built a CO₂ monitor with an ESP32 and a Raspberry Pi. Drag through a sample night, then compare the previous night.",
          "ESP32와 라즈베리 파이로 만든 CO₂ 모니터입니다. 슬라이더로 예시 기록을 살펴보고 전날과 비교해 보세요.",
        ],
        demo: "air",
        repository: "https://github.com/Neofox/bedroom-air",
      },
      {
        slug: "translater",
        name: "Translater",
        topic: ["Korean translation & tone", "한국어 번역과 말투"],
        description: [
          "I built this for everyday English and Korean conversations. Switch from a friend to a colleague and see how the Korean changes.",
          "영어와 한국어로 대화할 때 쓰려고 만들었습니다. 대상을 바꾸고 말투 차이를 확인해 보세요.",
        ],
        demo: "translater",
        article: "/work/side-projects/translater/",
        portrait: "translater",
      },
      {
        slug: "neoharness",
        name: "Neoharness",
        topic: ["An Elixir agent runtime", "Elixir 기반 에이전트 런타임"],
        description: [
          "I built an agent runtime in Elixir. Send a sample message and open the tool calls to see how the agent updates its memory.",
          "Elixir로 에이전트 런타임을 만들었습니다. 예시 메시지를 보낸 뒤 도구 호출을 열어 메모리 업데이트를 살펴보세요.",
        ],
        demo: "neoharness",
        article: "/work/side-projects/neoharness/",
        portrait: "neoharness",
      },
      {
        slug: "kaltoe-timer",
        name: "Kaltoe Timer",
        topic: ["A workday timer for Mac & Linux", "맥과 리눅스용 근무 타이머"],
        description: [
          "I built this menu bar timer for flexible workdays. Move the clock past lunch or switch to a shorter workday.",
          "유연 근무를 위한 메뉴 막대 타이머입니다. 시간을 바꾸거나 단축 근무를 선택해 보세요.",
        ],
        demo: "kaltoe",
        article: "/work/side-projects/kaltoe-timer/",
        portrait: "kaltoe-timer",
      },
      {
        slug: "gleamstral",
        name: "Gleamstral",
        topic: ["A typed Mistral client for Gleam", "Gleam 기반 Mistral 클라이언트"],
        description: [
          "I built a typed Mistral client in Gleam. Adjust the request and decode a sample reply.",
          "Gleam으로 타입 안전한 Mistral 클라이언트를 개발했습니다. 요청을 조정하고 예시 응답을 확인해 보세요.",
        ],
        demo: "gleamstral",
        article: "/work/side-projects/gleamstral/",
        portrait: "gleamstral",
      },
      {
        slug: "jscheam",
        name: "jscheam",
        topic: ["JSON Schema generation in Gleam", "Gleam으로 JSON 스키마 만들기"],
        description: [
          "I built a Gleam library for generating JSON Schema. Try this small illustration of how a field changes a schema.",
          "Gleam으로 JSON 스키마를 생성하는 라이브러리를 만들었습니다. 예시 필드를 바꿔 보세요.",
        ],
        demo: "schema",
        repository: "https://github.com/Neofox/jscheam",
      },
    ],
  },
  {
    id: "3i",
    name: "3i",
    entries: [
      {
        slug: "beamo",
        name: "Beamo",
        topic: ["Measure a space in 3D", "3D 공간 측정"],
        description: [
          "I build Beamo’s digital twin viewer. Measure between two points or draw a box to find its volume.",
          "Beamo의 디지털 트윈 뷰어를 개발합니다. 두 점 사이의 거리를 재거나 상자를 그려 부피를 확인해 보세요.",
        ],
        demo: "beamo",
        article: "/work/beamo/",
        portrait: "3i",
      },
      {
        slug: "pivo-meet",
        name: "Pivo Meet",
        topic: ["Control a camera remotely", "원격 카메라 제어"],
        description: [
          "I built the remote controls for Pivo Meet. Grant camera control, then try steering the pod from the coach’s view.",
          "Pivo Meet의 원격 제어 기능을 개발했습니다. 카메라 제어 권한을 허용한 뒤 코치 화면에서 조작해 보세요.",
        ],
        demo: "meet",
        article: "/work/pivo-meet/",
        portrait: "3i",
      },
      {
        slug: "pivo-cloud",
        name: "Pivo Cloud",
        topic: ["Manage a video library", "영상 라이브러리 관리"],
        description: [
          "Explore a sample video library. Select a recording to see what you can do with it.",
          "예시 영상 라이브러리입니다. 녹화 파일을 선택하고 사용 가능한 기능을 살펴보세요.",
        ],
        demo: "cloud",
        article: "/work/pivo-cloud/",
        portrait: "3i",
      },
      {
        slug: "pivo-coaches",
        name: "Pivo Coaches",
        topic: ["Find an equestrian coach", "승마 코치 검색"],
        description: [
          "Search the coach catalog I built. Combine filters to narrow down the results.",
          "제가 개발한 코치 목록에서 필터를 조합해 조건에 맞는 코치를 찾아보세요.",
        ],
        demo: "coaches",
        article: "/work/pivo-coaches/",
        portrait: "3i",
      },
      {
        slug: "pivo-cs-qa",
        name: "Pivo CS / QA",
        topic: ["Triage a support report", "고객 문의 조사"],
        description: [
          "I built an internal tool for support and QA. Open a fictional report and follow the investigation.",
          "고객 지원과 QA를 위한 사내 도구를 만들었습니다. 가상의 제보를 열고 조사 과정을 따라가 보세요.",
        ],
        demo: "cs",
        article: "/work/pivo-cs-qa/",
        portrait: "3i",
      },
      {
        slug: "ai-at-3i",
        name: "AI at 3i",
        topic: ["MCP integrations & team adoption", "MCP 연동과 전사 도입"],
        description: [
          "I lead Claude adoption across engineering and HR. I built MCP integrations for Google Workspace and internal systems and developed skills and plugins for our teams.",
          "개발팀과 인사팀의 Claude 도입을 이끌고 있습니다. 사내 시스템과 Google Workspace를 MCP로 연결하고 스킬과 플러그인을 개발했습니다.",
        ],
        article: "/#work/3i/ax",
        portrait: "3i",
      },
    ],
  },
  {
    id: "enhans",
    name: "Enhans",
    entries: [
      {
        slug: "act-1",
        name: "ACT-1",
        topic: ["Follow a browser agent", "웹 에이전트 관찰"],
        description: [
          "I built the interface for ACT-1. Step through a simulated browser session to see how it reports each action.",
          "ACT-1의 인터페이스를 개발했습니다. 브라우저 예시를 한 단계씩 실행하며 동작 기록을 확인해 보세요.",
        ],
        demo: "enhansAct",
        article: "/work/enhans/act-1/",
        portrait: "enhans",
      },
      {
        slug: "aiap",
        name: "AIAP",
        topic: ["Connect translation steps", "번역 워크플로 구성"],
        description: [
          "I built a visual workflow editor. Run a translation and see how a failed step affects the output.",
          "시각적 워크플로 편집기를 만들었습니다. 번역을 실행하고 단계가 실패하면 결과에 어떤 영향을 주는지 확인해 보세요.",
        ],
        demo: "enhansWorkflow",
        article: "/work/enhans/aiap/",
        portrait: "enhans",
      },
      {
        slug: "select-llm",
        name: "Select LLM",
        topic: ["Compare model responses", "모델 응답 비교"],
        description: [
          "Compare sample answers side by side and see how the evaluation criteria change the ranking.",
          "예시 답변을 나란히 비교하고 평가 기준에 따라 순위가 어떻게 달라지는지 확인해 보세요.",
        ],
        demo: "enhansCompare",
        article: "/work/enhans/select-llm/",
        portrait: "enhans",
      },
      {
        slug: "action-recorder",
        name: "Action Recorder",
        topic: ["Annotate browser actions", "브라우저 동작 기록과 주석"],
        description: [
          "Step through a recording and annotate the actions you want to keep.",
          "녹화를 단계별로 확인하고 남기고 싶은 동작에 주석을 달아 보세요.",
        ],
        demo: "enhansRecorder",
        article: "/work/enhans/action-recorder/",
        portrait: "enhans",
      },
    ],
  },
  {
    id: "redspher",
    name: "Redspher",
    entries: [
      {
        slug: "rubiwin",
        name: "Rubiwin",
        topic: ["Pricing rules for carriers", "운송사 요금 규칙"],
        description: [
          "I worked on carrier pricing. The portal reads rules from a CSV and recommends a price when an offer matches a rule.",
          "운송 요금 기능을 개발했습니다. CSV 요금 규칙과 일치하는 견적에 가격을 제안합니다.",
        ],
        article: "/#work/rubiwin/rubiwin",
        portrait: "rubiwin",
      },
      {
        slug: "supplier-portal",
        name: "Supplier Portal",
        topic: ["Bids, orders & real-time chat", "입찰, 주문 및 실시간 채팅"],
        description: [
          "I led a team and worked across React, TypeScript and Node.js on transport orders, carrier bidding and live chat.",
          "운송 주문, 입찰, 실시간 채팅을 개발하는 팀을 이끌며 React, TypeScript, Node.js로 개발했습니다.",
        ],
        article: "/#work/rubiwin/supplier",
        portrait: "rubiwin",
      },
    ],
  },
]
