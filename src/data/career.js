// For cross-border roles, the first place is the initial illustration.
/** @type {readonly {
 *   id: string, start: string, end?: string, company: string, role: string,
 *   places: ("seoul" | "metz" | "livange" | "france" | "luxembourg")[],
 *   skills: [string, string], description: string, project?: string
 * }[]} */
export const chapters = [
  {
    id: "3i",
    start: "2025-09",
    company: "3i",
    role: "Frontend Developer & AX Engineer",
    places: ["seoul"],
    skills: ["3D rendering", "AI adoption"],
    description:
      "At Enhans, I built interfaces for AI agents. Today I lead 3i’s rollout of Claude, build 3D viewers with Three.js and own the frontend of four Vue apps.",
    project: "3i",
  },
  {
    id: "enhans",
    start: "2024-03",
    end: "2025-09",
    company: "Enhans",
    role: "Frontend Developer",
    places: ["seoul"],
    skills: ["AI workflows", "Frontend architecture"],
    description:
      "I took AI products from architecture to deployment with React and Next.js. To help people follow what an AI agent was doing, I built interfaces that showed each step as it happened.",
    project: "enhans",
  },
  {
    id: "wcoding",
    start: "2023-03",
    end: "2023-11",
    company: "WCODING",
    role: "Full-stack Web Development Instructor",
    places: ["seoul"],
    skills: ["Curriculum design", "Mentoring"],
    description:
      "After leading developers in Europe, I moved into the classroom in Seoul. I designed a full-stack course for adults and helped students work through their own code in one-on-one reviews.",
  },
  {
    id: "redspher",
    start: "2021-02",
    end: "2023-03",
    company: "Redspher",
    role: "Full-stack Developer & Team Lead",
    places: ["luxembourg", "france"],
    skills: ["Team leadership", "Product planning"],
    description:
      "I started leading a team of three developers while still writing code. I worked with product owners to decide what to build next and mentored the team as we shipped it.",
    project: "redspher",
  },
  {
    id: "flash",
    start: "2017-02",
    end: "2021-02",
    company: "Flash Europe International",
    role: "Full-stack Developer",
    places: ["france", "luxembourg"],
    skills: ["React migration", "Node.js microservices"],
    description:
      "I learned how to modernize software people depended on every day. I moved PHP screens into React in stages, built Node.js services and improved how we tested and deployed changes.",
    project: "redspher",
  },
  {
    id: "opcoding",
    start: "2015-11",
    end: "2017-02",
    company: "OpCoding",
    role: "Full-stack Web Developer",
    places: ["metz"],
    skills: ["REST APIs", "Service design"],
    description:
      "I dug deeper into backend design, building a REST API in Laravel. In logistics, I learned to split authentication, location tracking and file storage into separate services.",
  },
  {
    id: "olkypay",
    start: "2015-03",
    end: "2015-11",
    company: "Olkypay",
    role: "Web Developer",
    places: ["livange"],
    skills: ["Web interfaces", "PHP & databases"],
    description:
      "My first job took me through the whole stack. I worked on online banking and payments, from the screens customers used to the Symfony code and MariaDB database behind them.",
  },
]

const koreanCareer = {
  "3i": {
    company: "쓰리아이 (3i)",
    role: "프론트엔드 개발자 · AX 엔지니어",
    skills: ["3D 렌더링", "전사 AI 도입"],
    description: "인핸스에서는 AI 에이전트의 인터페이스를 만들었습니다. 지금은 쓰리아이에서 전사 Claude 도입을 이끌고, Three.js로 3D 뷰어를 개발하며 Vue 앱 네 개의 프론트엔드를 혼자 맡고 있습니다.",
  },
  enhans: {
    company: "인핸스 (Enhans)",
    role: "프론트엔드 개발자",
    skills: ["AI 워크플로", "프론트엔드 설계"],
    description: "React와 Next.js로 AI 제품을 설계부터 배포까지 맡았습니다. 사용자가 AI 에이전트의 작업 과정을 따라갈 수 있도록 각 단계를 실시간으로 보여 주는 인터페이스를 만들었습니다.",
  },
  wcoding: {
    role: "풀스택 웹 개발 강사",
    skills: ["교육과정 설계", "멘토링"],
    description: "유럽에서 개발팀을 이끌다가 서울에서 강의를 시작했습니다. 성인을 위한 풀스택 개발 과정을 설계하고, 일대일 코드 리뷰를 통해 수강생들이 직접 작성한 코드에서 문제를 찾아 해결하도록 도왔습니다.",
  },
  redspher: {
    role: "풀스택 개발자 · 팀 리드",
    skills: ["개발팀 리딩", "제품 기획"],
    description: "직접 코드를 작성하면서 개발자 세 명으로 구성된 팀을 이끌기 시작했습니다. 제품 책임자와 함께 개발 우선순위를 정하고 기능을 출시하는 과정에서 팀원들을 멘토링했습니다.",
  },
  flash: {
    role: "풀스택 개발자",
    skills: ["React 전환", "Node.js 마이크로서비스"],
    description: "매일 쓰이는 서비스를 운영하면서 기술을 바꾸는 법을 배웠습니다. 기존 PHP 화면을 단계적으로 React로 옮기고 Node.js 마이크로서비스를 개발하며 테스트와 배포 방식을 개선했습니다.",
  },
  opcoding: {
    role: "풀스택 웹 개발자",
    skills: ["REST API", "서비스 설계"],
    description: "Laravel로 REST API를 만들며 백엔드 설계를 깊이 익혔습니다. 물류 시스템에서는 인증, 위치 추적, 파일 저장 기능을 각각 독립된 서비스로 나누는 법을 배웠습니다.",
  },
  olkypay: {
    role: "웹 개발자",
    skills: ["웹 인터페이스", "PHP와 데이터베이스"],
    description: "첫 직장에서 인터넷 뱅킹과 결제 서비스를 개발했습니다. 고객이 보는 화면부터 Symfony로 작성한 서버 코드와 MariaDB 데이터베이스까지 두루 다뤘습니다.",
  },
}

export function careerChapters(locale) {
  const ko = locale === "ko"
  const monthName = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" })
  const month = (date) => ko ? Number(date.slice(5)) + "월" : monthName.format(new Date(date))
  const full = (date) => ko ? date.slice(0, 4) + "년 " + month(date) : month(date) + " " + date.slice(0, 4)

  return chapters.map((chapter) => {
    const { start, end } = chapter
    const year = start.slice(0, 4)
    const sameYear = year === end?.slice(0, 4)
    const from = sameYear && !ko ? month(start) : full(start)
    const until = end ? (sameYear && ko ? month(end) : full(end)) : (ko ? "현재" : "Present")
    return {
      ...chapter,
      ...(ko ? koreanCareer[chapter.id] : {}),
      year,
      month: month(start),
      date: from + " — " + until,
    }
  })
}
