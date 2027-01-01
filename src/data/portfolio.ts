export const site = {
  mark: "Full-stack Developer",
  role: "프론트엔드 · 풀스택 개발자",
  headline: ["0에서 1을,", "직접 만듭니다"],
  description:
    "스타트업에서 0→1 제품을 기획부터 출시·운영까지 직접 만드는 6년차 프론트엔드·풀스택 개발자입니다.",
  githubUrl: "https://github.com/maniabang",
  // email: "madmanno@naver.com",
  ogImage: "/opengraph-image",
} as const;

export const interviews = [
  {
    q: "어떤 일을 하는 사람인가요?",
    a: "스타트업에서 아직 없던 제품을 0→1로 만드는 사람입니다. theTent의 영상 제작 스튜디오를 기획해 출시·운영하고 있고, AIHOW 고입 서비스는 첫 커밋부터 직접 만들었습니다. Next.js·TypeScript로 화면부터 서버·데이터까지 구현합니다. 필요하면 촬영 현장에도 나가 문제를 확인하고, 그 자리에서 쓸 도구를 만들어 운영합니다. 최근에는 PM을 겸하며 요구사항과 우선순위도 함께 정했습니다.",
  },
  {
    q: "일에서 가장 중요하게 생각하는 것은?",
    a: "사용자의 작업이 처음부터 끝까지 끊기지 않는 제품 흐름을 중요하게 생각합니다. AIHOW에서는 학교 선택부터 모의면접까지, theTent에서는 촬영본·에셋 준비부터 분석 승인, 생성·편집·결과 공유까지 연결했습니다. 사람이 검토할 지점과 자동화할 지점을 구분하고, 실패했을 때도 기존 작업을 이어갈 수 있도록 설계합니다.",
  },
  {
    q: "강점은 무엇인가요?",
    a: "기획과 구현 사이의 빈틈을 줄이는 것이 강점입니다. 사용자 흐름과 운영 정책을 구체화하고, 데이터·UI·검증 기준까지 연결해 팀이 실행할 수 있는 형태로 만들며, 결과를 빠르게 확인하고 다음 우선순위로 이어갑니다.",
  },
  {
    q: "나중에 고친 기술 결정이 있나요?",
    a: "AIHOW 음성 면접에서 답변 녹음이 끝날 때마다 마이크 연결을 끊고, 다음 답변에서 다시 열게 했습니다. 이후 질문 소리가 중간에 작아진다는 문제가 나왔고, 잦은 장치 전환을 유력한 원인으로 봤습니다. 면접 동안 연결을 하나로 유지하고 녹음만 켜고 끄도록 바꾼 뒤, 이 흐름을 브라우저 테스트로 남겼습니다.",
  },
  {
    q: "설계에서 어떤 트레이드오프를 선택했나요?",
    a: "theTent의 영상 목록은 대표 이미지를 별도 워커가 미리 만들어 두는 방식을 택했습니다. 워커와 저장 상태를 관리하는 부담은 늘지만, 목록을 열 때마다 영상을 읽지 않아도 됩니다. 비공개 결과물이라 공개 CDN 캐시 대신 요청마다 권한을 확인하도록 해, 속도 일부를 양보하고 접근 통제를 지켰습니다.",
  },
] as const;

export const skillGroups = [
  {
    title: "프론트엔드",
    items: [
      {
        name: "Next.js 16",
        desc: "App Router 기반 AI 제작 도구와 교육 서비스를 설계하고, 서버 API·인증·비동기 작업 흐름을 제품 UI와 연결했습니다.",
      },
      {
        name: "React 19",
        desc: "Movie Studio·타임라인·실시간 생성 결과처럼 상태가 복잡한 작업 화면을 컴포넌트와 Hook으로 구조화했습니다.",
      },
      {
        name: "TypeScript",
        desc: "컷·에셋·생성 작업·MCP 도구의 데이터 계약을 타입과 검증 스키마로 연결하고, 리비전 충돌과 중복 요청을 제어했습니다.",
      },
      {
        name: "WebSocket",
        desc: "시세·오더북 스트림 수신·재연결·헬스체크를 구현하고 Public/Private 흐름을 BFF와 분리했습니다.",
      },
      {
        name: "BFF 패턴",
        desc: "CSRF·API 키 보호·Rate Limiting이 있는 서버 레이어로 민감 주문·계정 API를 프록시합니다.",
      },
      {
        name: "Three.js · Konva",
        desc: "프리비즈와 편집 작업에서 공간·캔버스 기반 인터랙션을 제품 흐름에 연결했습니다.",
      },
      {
        name: "Vue.js",
        desc: "Vue 2 포털을 Next.js 15로 전환하는 작업에 참여해 Lighthouse 점수를 78에서 98로 높였습니다.",
      },
    ],
  },
  {
    title: "빌드·배포",
    items: [
      { name: "Vite", desc: "ESM 기반 빠른 개발 서버로 생산성을 높였습니다." },
      { name: "Turbopack", desc: "Next.js 개발 환경에서 빌드/번들 피드백 속도를 점검했습니다." },
      { name: "GitHub Actions", desc: "커밋/배포 흐름을 자동화하고 빌드 오류를 빠르게 재현·수정했습니다." },
      { name: "Vercel", desc: "Git 연동 자동 배포로 개발 워크플로우를 최적화했습니다." },
      { name: "Railway Worker", desc: "장시간 AI 작업의 체크포인트·재개 흐름을 구현하고, 웹과 워커의 빌드·배포를 분리해 관련 변경만 배포하도록 구성했습니다." },
      { name: "Playwright", desc: "생성·인증·결제·편집의 핵심 사용자 흐름을 브라우저 테스트로 검증했습니다." },
      { name: "AWS", desc: "프로덕션 빌드를 EC2에 배포하며 운영 환경을 경험했습니다." },
    ],
  },
  {
    title: "스타일링",
    items: [
      {
        name: "Tailwind CSS 4",
        desc: "시장 인텔리전스 대시보드에서 Radix UI와 함께 데이터 카드·어드민 UI를 구성했습니다.",
      },
      {
        name: "SCSS Modules",
        desc: "트레이딩 터미널에서 화면별 스타일을 캡슐화해 유지보수성을 확보했습니다.",
      },
      {
        name: "Radix UI",
        desc: "접근성 있는 프리미티브로 대시보드·어드민 인터랙션을 구성했습니다.",
      },
      {
        name: "GSAP · Lottie",
        desc: "랜딩과 학습 화면의 스크롤·전환 모션을 반응형으로 구현했습니다.",
      },
    ],
  },
  {
    title: "데이터·상태",
    items: [
      {
        name: "TanStack Query v5",
        desc: "서버 상태 캐싱·무효화·mutation으로 실시간·집계 데이터 UX를 안정화했습니다.",
      },
      {
        name: "Zustand",
        desc: "사이드바·필터·테이블 등 UI 상태를 WS/Query 서버 상태와 분리했습니다.",
      },
      {
        name: "Lightweight Charts",
        desc: "캔들·스파크라인·매크로 시계열을 가볍고 빠르게 렌더링합니다.",
      },
      {
        name: "Supabase",
        desc: "인증·Postgres·RLS·생성 작업·크레딧 원장을 연결하고, 공동 제작의 원본 접근 권한·검수 승인·데이터 복구 정책을 구현했습니다.",
      },
      {
        name: "Python · SQLite",
        desc: "촬영 현장에서 영상을 분류·복사·전달하는 도구를 만들고, FFmpeg로 영상 정보를 읽어 처리했습니다.",
      },
      {
        name: "PostgreSQL · Prisma",
        desc: "고입 준비 서비스의 학교·자소서·면접 데이터를 모델링하고 스키마와 마이그레이션을 관리했습니다.",
      },
    ],
  },
  {
    title: "AI·결제",
    items: [
      {
        name: "MCP",
        desc: "외부 AI 도구에서 컷 설정·에셋 재사용·생성 요청까지 이어지는 서버를 만들고 로컬 Blender와 연결했습니다.",
      },
      {
        name: "Gemini · OpenAI",
        desc: "자소서 분석, 근거 기반 질문 생성, 음성 모의면접과 결과 리포트에 적용했습니다.",
      },
      {
        name: "Claude Code",
        desc: "구현·테스트·리뷰에 일상적으로 활용하고, 결과는 테스트와 실제 화면으로 직접 검증합니다.",
      },
      {
        name: "PortOne · PayPal",
        desc: "결제·구독 흐름과 구독·취소 웹훅을 연동해 서비스의 이용 상태와 동기화했습니다.",
      },
    ],
  },
] as const;

export type Project = {
  title: string;
  summary: string;
  stack: string[];
  achievements: string[];
  link?: { label: string; href: string };
  note?: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  /** 타임라인에서 한눈에 보이는 한 줄 포커스 */
  focus: string;
  projects: Project[];
};

export const careerSpan = {
  from: "2021",
  to: "현재",
  label: "커리어 타임라인",
} as const;

export const experiences: Experience[] = [
  {
    company: "이제이비전",
    role: "풀스택 개발 · PM 겸임",
    period: "2026.07 ~ 재직중",
    focus: "AI 교육 · 생성형 콘텐츠 제품의 개발과 운영",
    projects: [
      {
        title: "괴담동아리 · AI 영상 제작 및 협업 워크플로우",
        summary:
          "괴담동아리의 시나리오·스토리보드·컷 제작·레퍼런스·협업 일정을 연결하는 제작 환경을 기획하고 개발하고 있습니다. 제작 워크플로우 기획 총괄로서 팀의 요구사항과 우선순위·검수 기준을 정하고, 핵심 화면·데이터 구조·자동화까지 직접 구현합니다.",
        stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "MCP", "Blender", "Playwright"],
        achievements: [
          "제작팀의 피드백을 요구사항과 개발 우선순위로 정리하고, 작품·회차·씬·컷별 작업 단계와 확인 기준을 설계",
          "시나리오·스토리보드·컷 편집·영상 생성이 같은 제작 프롬프트를 사용하도록 연결하고, 샷 구성과 화자별 대사를 보존하는 편집 흐름 구현",
          "인물·배경·소품 등 회차별 레퍼런스를 분류하고, 파일명 태그·이미지 및 영상 미리보기·컷별 에셋 선택을 연결해 자료 확인과 재사용 지원",
          "공유 편집에서 레퍼런스 저장 충돌을 제어하고, 백그라운드 동기화·입력 복구를 통해 제작자의 편집 내용과 에셋 연결 보존",
          "MCP와 로컬 Blender를 연결해 프리비즈 장면·카메라를 조정하고, 렌더 이미지를 지정 회차의 배경·에셋 레퍼런스에 저장하는 흐름 구현·검증",
          "공유 일정 로드맵·작업 티켓·진행 상태를 기획·구현하고, 일정 저장과 동기화를 연결해 제작 진행 상황을 함께 확인할 수 있도록 구성",
        ],
        note: "역할: 풀스택 개발 · 제작 워크플로우 기획 총괄 / 진행 중",
      },
      {
        title: "theTent AI Studio · 생성형 콘텐츠 제작 플랫폼",
        summary:
          "비개발 제작자가 촬영본·이미지·음성·시나리오를 연결해 영상을 만들고 검수·편집·납품할 수 있는 자체 AI 제작 플랫폼을 기획하고 개발했습니다. 제품 오너로서 컷 단위 제작 흐름과 운영 정책을 정의하고, 모델 오케스트레이션·MCP 자동화·협업 이력·운영 도구까지 직접 구현했습니다.",
        stack: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Supabase",
          "Railway Worker",
          "Three.js",
          "Konva",
          "Playwright",
          "MCP",
          "AI Orchestration",
          "Generative Engine",
          "Media Worker",
          "Stripe · PortOne",
        ],
        achievements: [
          "영상 제작 스튜디오를 0→1로 기획·개발해 실제 서비스로 출시하고 운영",
          "복수의 이미지·영상 생성 기술을 공통 작업 규격으로 추상화한 자체 모델 오케스트레이션 엔진 설계·구현",
          "촬영표·시나리오·원본 영상·에셋·생성 결과를 컷 단위로 연결하고, 편집·견적 확인·생성·검수·다운로드를 한 작업 흐름으로 제품화",
          "MCP에서 컷 프롬프트·설정 저장, 보관함 에셋 재사용, 참조 준비 확인과 사용자 승인 후 생성 요청까지 이어지는 경로를 구현해 반복적인 화면 조작 축소",
          "고유 에셋 ID와 정확한 파일명 태그를 연결하고, 참조 재사용·누락 검사·리비전 충돌 검증으로 오연결과 기존 편집본 덮어쓰기 방지",
          "대본·참조·샷 분석안을 검토·승인한 뒤 생성하도록 단계를 분리하고, 영상 구간의 프레임 오프셋과 오디오 동기화를 보존하는 검수 흐름 구현",
          "팀원 간 Draft→Final 전환과 결과 공유를 원본 작업 ID에 연결해 생성자·접근 권한·비용 부담 정책을 유지하고 결과물까지 추적 가능하도록 구현",
          "생성자별 이력 필터와 과거 내역 페이지네이션을 제공하고, 컷 번호·처리 상태를 상단 목록에 모아 공동 제작 현황을 확인하는 UI 구현",
          "결과 이력 지연 로딩·독립 메타데이터 병렬 조회·비동기 포스터 워커로 컷 편집과 대규모 영상 목록의 조회 병목 개선",
          "촬영본과 컷의 연결 상태를 점검하고 누락된 연결을 복구",
          "작업자·웹/MCP 요청 경로·상태·처리 이력을 조회하는 통합 운영 모니터와 Slack 잔액 경보를 구축하고, 생성 실패·누락 환불의 복구 흐름 안정화",
          "웹·워커 분리, 중복 실행 방지, 실패 복구·장애 모니터링을 통해 AI 영상 생성 서버의 운영 안정성 개선",
        ],
        link: { label: "thetent.ai", href: "https://www.thetent.ai/kr" },
        note: "직접 기여한 부분: 영상 제작 스튜디오 화면, MCP 서버와 Blender 연결, 대표 이미지 워커 / 팀 프로젝트",
      },
      {
        title: "촬영 데스크 · 촬영 현장 운영 도구",
        summary:
          "여러 카메라로 찍은 영상을 테이크별로 묶고 OK 컷을 골라 전달하는 작업을 돕는 도구입니다. 직접 만들어 촬영 현장에서 운영했습니다.",
        stack: ["Python", "SQLite", "FFmpeg", "Google Apps Script", "Google Sheets", "Google Drive"],
        achievements: [
          "촬영 시각을 기준으로 카메라별 영상을 한 테이크로 묶고, 씬·컷·테이크 번호와 파일명을 자동으로 정리",
          "원본과 복사본의 SHA-256 값을 비교해 복사 오류를 확인하고, OK 영상을 Google Drive로 자동 전달",
          "현장에서 나온 요청에 맞춰 메모·컷 수정 기능과 Google Sheets 양방향 동기화를 추가",
          "촬영 3일 동안 카메라 6대의 테이크 1,021개·영상 3,632개를 정리하고, OK 영상 전달 1,489건 완료",
        ],
        note: "역할: 현장 요구사항 확인 · 개발 · 현장 운영",
      },
      {
        title: "AIHOW 고입 준비 서비스",
        summary:
          "0→1 단계부터 기획과 개발을 맡은 제품입니다. 학생의 학교 선택부터 자소서 분석, 3인 패널 모의면접, 결과 확인까지 이어지는 AI 기반 고입 준비 서비스를 제품 오너로 설계하고 개발하고 있습니다.",
        stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "Prisma", "Google Gemini", "OpenAI", "Tailwind CSS 4", "GSAP"],
        achievements: [
          "학생·어드민·슈퍼어드민의 역할과 핵심 제품 흐름 정의",
          "자소서 근거 기반 질문 생성과 이전 회차 질문 중복을 줄이는 면접 문항 선택 구조 설계",
          "베타 참여 계정별 이용 횟수·만료·세션 제한과 서버 정책을 분리해 안전한 운영 기반 구축",
          "면접 완료·파이널 노트 생성 실패 시 저장 결과를 보존하고 해당 단계만 재시도하도록 안정화",
          "진행·완료·중도 종료·처리 실패를 확인하는 운영 대시보드와 휴먼 검수 기준 구현",
          "초기 테마 깜빡임과 자소서 분석 상태 폴링을 개선하고 핵심 흐름을 단위·브라우저 테스트로 검증",
        ],
      },
    ],
  },
  {
    company: "에이엠매니지먼트",
    role: "프론트엔드 개발",
    period: "2025.12 ~ 2026.07",
    focus: "실시간 트레이딩 · 시장 인텔리전스",
    projects: [
      {
        title: "가상자산 시장 인텔리전스 대시보드 & 뉴스레터",
        summary:
          "실시간 코인 시세·매크로 지표·ETF 플로우·RSS 뉴스 큐레이션을 하나의 대시보드로 통합하고, Spark 공개 랜딩·뉴스레터 구독·발송·유료 결제까지 이어지는 운영 흐름을 구현했습니다.",
        stack: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "TanStack Query v5",
          "Supabase",
          "PayPal Webhooks",
          "Tailwind CSS 4",
          "Lightweight Charts",
          "Anthropic AI",
          "Resend",
        ],
        achievements: [
          "Spark 공개 랜딩(일시 비공개) — 구독 유입·온보딩 CTA 구성",
          "Pulse 대시보드 — 실시간 시세·스파크라인, AI 시장 요약, 섹터별 뉴스 피드 통합",
          "Macro · ETF — FRED 지표·ETF AUM·기업 BTC 보유량 시각화",
          "PayPal 구독·취소 웹훅으로 Supabase 구독 상태 동기화",
          "unstable_cache + ISR로 영역별 갱신 주기 분리",
        ],
        link: {
          label: "Spark 공개 페이지",
          href: "https://github.com/maniabang/",
        },
      },
      {
        title: "멀티거래소 가상자산 트레이딩 터미널",
        summary:
          "REST·TanStack Query로 대시보드·전략·자산 데이터를 캐싱하고, WebSocket 시세/오더북과 BFF 보안 레이어를 결합한 프로덕션 트레이딩 웹 앱을 담당했습니다.",
        stack: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "WebSocket",
          "BFF",
          "TanStack Query v5",
          "Zustand",
          "SCSS Modules",
          "Chart.js",
          "Lightweight Charts",
        ],
        achievements: [
          "next/dynamic lazy-load로 LCP·TTI 단축",
          "WS 틱 리렌더 병목을 memo · Map 룩업 · useMemo로 해소",
          "Public/Private 데이터 흐름을 BFF로 분리해 키/세션 보호",
        ],
      },
      {
        title: "고객 자산 운용 포털 Navigator",
        summary:
          "로그인·회원가입부터 오버뷰(AUM·지갑), 전략 성과 대시보드, 거래 내역, PDF 리포트, 문의까지 고객 자산 조회·리포팅 접점을 하나의 웹앱으로 구성했습니다.",
        stack: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "TanStack Query v5",
          "Zustand",
          "Chart.js",
          "Lightweight Charts",
          "react-pdf",
        ],
        achievements: [
          "axios client_api + TanStack Query로 집계·히스토리 API 캐싱",
          "datepicker·필터·테이블 UI 상태를 서버 데이터와 분리",
          "Chart.js / Lightweight Charts · react-pdf로 성과·리포트 UX 구성",
        ],
      },
    ],
  },
  {
    company: "㈜인텔리코드",
    role: "Data Service팀 / 사원",
    period: "2023.10 ~ 2025.12",
    focus: "레거시 모던화 · 실시간 선거 시스템",
    projects: [
      {
        title: "대기업 전자제품 제조사 웹 포털 — Legacy 모던 마이그레이션",
        summary:
          "Vue.js 2 + Bootstrap 4 → Next.js 15 + TypeScript + Tailwind로 전환하는 레거시 모던화에 참여했습니다.",
        stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "React Query", "Zustand", "Chart.js"],
        achievements: [
          "프레임워크·타입·상태 관리 현대화 (Vuex → Zustand + React Query)",
          "Lighthouse 78 → 98 (+20점) 성능 개선",
          "RBAC·실시간 데이터 시각화 대시보드 구축",
        ],
        note: "퇴사 시점 기준 마이그레이션 약 50% 진행",
      },
      {
        title: "필리핀 선거관리위원회 · CCS Web Portal",
        summary:
          "필리핀 전역 디지털 전자투표 SPA와 실시간 선거 결과 공개 포털 UI/UX를 개발·배포했습니다.",
        stack: ["React (Vite)", "Redux", "React Query", "MUI v5", "Vue 2", "Chart.js"],
        achievements: [
          "Redux Toolkit + React Query 하이브리드 상태 관리",
          "5단계 지역 계층 구조 모니터링 최적화",
          "전국 선거 공식 시스템 개발 참여",
        ],
        link: {
          label: "선거 결과 포털",
          href: "https://2025electionresults.comelec.gov.ph/dashboard",
        },
      },
      {
        title: "MEDIA WORKSTATION",
        summary:
          "선거 데이터 운영용 미디어 워크스테이션을 프론트엔드 단독으로 설계·구현했습니다.",
        stack: [
          "React (Vite)",
          "TypeScript",
          "MUI v5",
          "Redux Toolkit",
          "React Query",
          "react-virtuoso",
          "Sentry",
        ],
        achievements: [
          "가상 스크롤로 대용량 로그/목록 성능 최적화",
          "Router 가드·에러 바운더리·Sentry로 장애 대응 체계 구축",
        ],
      },
      {
        title: "L사 커뮤니티 플랫폼 (라이프집)",
        summary: "일상 기록과 콘텐츠 공유를 위한 SNS형 웹 플랫폼을 구축·유지보수했습니다.",
        stack: ["React", "TypeScript", "TinyMCE", "Zustand", "Dropzone", "AWS S3"],
        achievements: [
          "TinyMCE 커스터마이징·이미지 자동 압축 훅",
          "AWS S3 업로드·리사이즈 최적화",
        ],
        link: { label: "lifezip.kr", href: "https://lifezip.kr" },
      },
      {
        title: "대기업 하드웨어 성능 시각화",
        summary: "AG Grid 기반으로 하드웨어 설계·성능 데이터를 효율적으로 조회·관리하는 UI를 제공했습니다.",
        stack: ["React", "AG Grid", "TypeScript"],
        achievements: [
          "대용량 테이블 필터·정렬 UX 구성",
          "복잡한 측정 데이터를 읽기 쉬운 관리 화면으로 정리",
        ],
      },
    ],
  },
  {
    company: "㈜제이앤퍼스트",
    role: "개발부 / 대리",
    period: "2021.11 ~ 2023.09",
    focus: "글로벌 CMS · Line 협력사 eCommerce",
    projects: [
      {
        title: "Line 협력사 eCommerce · CMS",
        summary:
          "글로벌 Line 협력사에서 Monary CMS, WDM 백오피스, Wallet Campaign CMS 등 금융·이벤트 관리 시스템을 개발했습니다.",
        stack: ["React", "Next.js", "react-hook-form", "Yup", "Lottie"],
        achievements: [
          "동적 배열 폼·중첩 객체 유효성 검사 최적화",
          "My Dashboard Next.js 리팩토링으로 초기 로딩 단축",
        ],
      },
    ],
  },
];

export const sideProjects = [
  {
    title: "돌싱 데이팅앱",
    status: "개발 중",
    summary:
      "소개팅 기반 매칭 플랫폼. Next.js PWA로 Supabase 인증과 실시간 기능을 포함한 실사용 수준 서비스를 구현 중입니다.",
    stack: ["Next.js", "TypeScript", "Supabase", "React Query", "Zustand", "PWA", "Vercel"],
    href: "https://github.com/maniabang/matchmate-cursor-app",
    images: [
      "/images/matchmate_1.png",
      "/images/matchmate_2.png",
      "/images/matchmate_3.png",
      "/images/matchmate_4.png",
    ],
  },
  {
    title: "Travel Record Flutter App",
    status: "사이드",
    summary:
      "출입국 증명서 OCR로 국가/날짜를 추출하고, 여행 기록 저장과 항공권 최저가 검색까지 이어지는 Flutter 앱입니다.",
    stack: ["Flutter", "google_ml_kit", "Riverpod", "Hive", "Dio", "OCR"],
    href: "https://github.com/maniabang/flutter",
    images: [
      "/images/travel_1.PNG",
      "/images/travel_2.PNG",
      "/images/travel_3.PNG",
      "/images/travel_4.PNG",
    ],
  },
] as const;
