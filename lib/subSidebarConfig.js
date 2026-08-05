export const WORKSPACE_ROUTES = ["/planning", "/frontend", "/backend"];

export const WORKSPACE_STAGES = [
  {
    id: "planning",
    step: 1,
    emoji: "📂",
    label: "1단계: 기획작업",
    shortLabel: "기획작업",
    href: "/planning",
    accent: "text-blue-400",
    activeBg: "bg-blue-500/15 border-blue-500/30 text-blue-200",
    items: [
      {
        id: "template-marketplace",
        icon: "🚀",
        label: "원클릭 템플릿 마켓플레이스",
        description: "랜딩·SaaS·커머스·블로그 프리셋",
      },
      {
        id: "document-upload",
        icon: "📂",
        label: "내 문서 / 로컬 파일 연동",
        description: "hwp, docx, txt, md 업로드",
      },
      {
        id: "ai-assistant",
        icon: "💬",
        label: "AI 기획 도우미",
        description: "대화형 기획서 자동 작성",
      },
      {
        id: "folder-mapping",
        icon: "🔗",
        label: "로컬 폴더 매핑 관리",
        description: "프로젝트 디렉토리 연동",
      },
    ],
  },
  {
    id: "frontend",
    step: 2,
    emoji: "🎨",
    label: "2단계: 프론트엔드 디자인",
    shortLabel: "프론트엔드",
    href: "/frontend",
    accent: "text-amber-400",
    activeBg: "bg-amber-500/15 border-amber-500/30 text-amber-200",
    items: [
      {
        id: "creator-template-market",
        icon: "🏪",
        label: "템플릿 마켓",
        description: "크리에이터 등록 UI 템플릿",
      },
      {
        id: "component-palette",
        icon: "🧩",
        label: "컴포넌트 팔레트",
        description: "히어로, 카드, 테이블, 푸터 등",
      },
      {
        id: "color-system",
        icon: "🎨",
        label: "컬러 시스템 & 폰트",
        description: "Tailwind 테마 자동 생성",
      },
      {
        id: "layout-preset",
        icon: "📐",
        label: "캔버스 레이아웃 프리셋",
        description: "1단·2단 대시보드 구조",
      },
      {
        id: "naver-map-widget",
        icon: "🗺️",
        label: "네이버 지도 위젯",
        description: "지도 API 키 및 좌표 설정",
      },
    ],
  },
  {
    id: "backend",
    step: 3,
    emoji: "⚙️",
    label: "3단계: 백엔드 작업",
    shortLabel: "백엔드",
    href: "/backend",
    accent: "text-emerald-400",
    activeBg: "bg-emerald-500/15 border-emerald-500/30 text-emerald-200",
    items: [
      {
        id: "naver-api-settings",
        icon: "🟢",
        label: "네이버 로그인/검색 API",
        description: "Client ID·Secret 및 연동 옵션",
      },
      {
        id: "db-schema-tool",
        icon: "🗄️",
        label: "DB 스키마 설계 툴",
        description: "User, Post, Payment 테이블",
      },
      {
        id: "api-endpoints",
        icon: "🔌",
        label: "API 엔드포인트 목록",
        description: "REST API / Server Action",
      },
      {
        id: "env-deploy",
        icon: "📦",
        label: "배포 및 .env 관리",
        description: "Supabase, Vercel 연동",
      },
    ],
  },
];

export function isWorkspaceRoute(pathname) {
  return WORKSPACE_ROUTES.some((r) => pathname.startsWith(r));
}

export function getStageFromPathname(pathname) {
  return WORKSPACE_STAGES.find((s) => pathname.startsWith(s.href)) ?? null;
}

/** @deprecated use getStageFromPathname */
export function getSectionFromPathname(pathname) {
  const stage = getStageFromPathname(pathname);
  if (!stage) return null;
  return { id: stage.id, label: stage.shortLabel, href: stage.href, items: stage.items };
}

export const SUB_SIDEBAR_SECTIONS = Object.fromEntries(
  WORKSPACE_STAGES.map((s) => [
    s.id,
    { id: s.id, label: s.shortLabel, href: s.href, items: s.items },
  ])
);
