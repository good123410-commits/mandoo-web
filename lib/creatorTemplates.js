import { normalizeCanvasElement } from "./canvasTypes";

/** 크리에이터 등록 템플릿 — 컴포넌트 스펙 + 메타 */
export const CREATOR_TEMPLATES = [
  {
    id: "landing-startup",
    title: "스타트업 랜딩",
    creator: "@mandoo_studio",
    category: "landing",
    description: "히어로 + 3단 기능 카드 + CTA",
    preview: {
      gradient: "from-orange-500 via-amber-500 to-yellow-400",
      emoji: "🚀",
    },
    theme: { primary: "#f97316", secondary: "#0f172a" },
    fontId: "pretendard",
    components: [
      { type: "header", x: 24, y: 24, text: "StartupCo", subtext: "Product · Pricing · Login", width: 512, height: 52, styles: { backgroundColor: "#0f172a", textColor: "#fff", fontSize: 16, fontWeight: "bold", borderRadius: 8, padding: 12 } },
      { type: "hero", x: 24, y: 88, text: "아이디어를 5분 만에 MVP로", subtext: "코드 없이 기획하고 AI로 바로 빌드하세요.", width: 512, height: 160, styles: { backgroundColor: "#1e293b", textColor: "#fff", fontSize: 22, fontWeight: "bold", borderRadius: 12, padding: 20 } },
      { type: "card", x: 24, y: 264, text: "빠른 기획", subtext: "템플릿으로 즉시 시작", width: 160, height: 100, styles: { backgroundColor: "#334155", textColor: "#e2e8f0", fontSize: 13, fontWeight: "normal", borderRadius: 10, padding: 12 } },
      { type: "card", x: 200, y: 264, text: "비주얼 디자인", subtext: "드래그 앤 드롭 UI", width: 160, height: 100, styles: { backgroundColor: "#334155", textColor: "#e2e8f0", fontSize: 13, fontWeight: "normal", borderRadius: 10, padding: 12 } },
      { type: "card", x: 376, y: 264, text: "코드 추출", subtext: "React/Tailwind 자동 생성", width: 160, height: 100, styles: { backgroundColor: "#334155", textColor: "#e2e8f0", fontSize: 13, fontWeight: "normal", borderRadius: 10, padding: 12 } },
      { type: "button", x: 200, y: 380, text: "무료로 시작하기", width: 160, height: 40, styles: { backgroundColor: "#f97316", textColor: "#fff", fontSize: 14, fontWeight: "bold", borderRadius: 999, padding: 10 } },
      { type: "footer", x: 24, y: 440, text: "© 2026 StartupCo", width: 512, height: 40, styles: { backgroundColor: "#0f172a", textColor: "#64748b", fontSize: 11, fontWeight: "normal", borderRadius: 6, padding: 10 } },
    ],
  },
  {
    id: "ecommerce-shop",
    title: "쇼핑몰 메인",
    creator: "@shop_creator",
    category: "commerce",
    description: "프로모 배너 + 상품 카드 그리드",
    preview: {
      gradient: "from-rose-500 via-pink-500 to-fuchsia-500",
      emoji: "🛒",
    },
    theme: { primary: "#ec4899", secondary: "#18181b" },
    fontId: "noto-sans-kr",
    components: [
      { type: "header", x: 24, y: 20, text: "MANDOO SHOP", subtext: "신상 · 베스트 · 세일", width: 512, height: 48, styles: { backgroundColor: "#18181b", textColor: "#fda4af", fontSize: 15, fontWeight: "bold", borderRadius: 0, padding: 12 } },
      { type: "hero", x: 24, y: 76, text: "여름 시즌 UP TO 50%", subtext: "8/4 ~ 8/31 한정 특가", width: 512, height: 120, styles: { backgroundColor: "#be123c", textColor: "#fff", fontSize: 20, fontWeight: "bold", borderRadius: 8, padding: 16 } },
      { type: "card", x: 24, y: 212, text: "만두 굿즈 티셔츠", subtext: "₩29,000", width: 160, height: 110, styles: { backgroundColor: "#27272a", textColor: "#fafafa", fontSize: 13, fontWeight: "normal", borderRadius: 8, padding: 12 } },
      { type: "card", x: 200, y: 212, text: "에코백", subtext: "₩19,000", width: 160, height: 110, styles: { backgroundColor: "#27272a", textColor: "#fafafa", fontSize: 13, fontWeight: "normal", borderRadius: 8, padding: 12 } },
      { type: "card", x: 376, y: 212, text: "스티커 팩", subtext: "₩9,000", width: 160, height: 110, styles: { backgroundColor: "#27272a", textColor: "#fafafa", fontSize: 13, fontWeight: "normal", borderRadius: 8, padding: 12 } },
      { type: "button", x: 200, y: 340, text: "장바구니 보기", width: 160, height: 40, styles: { backgroundColor: "#ec4899", textColor: "#fff", fontSize: 13, fontWeight: "bold", borderRadius: 8, padding: 10 } },
      { type: "footer", x: 24, y: 400, text: "고객센터 · 배송안내 · 이용약관", width: 512, height: 36, styles: { backgroundColor: "#09090b", textColor: "#71717a", fontSize: 10, fontWeight: "normal", borderRadius: 0, padding: 8 } },
    ],
  },
  {
    id: "portfolio-creative",
    title: "포트폴리오",
    creator: "@creative_lab",
    category: "portfolio",
    description: "미니멀 크리에이터 포트폴리오",
    preview: {
      gradient: "from-violet-600 via-purple-500 to-indigo-400",
      emoji: "✨",
    },
    theme: { primary: "#8b5cf6", secondary: "#0c0a09" },
    fontId: "space-grotesk",
    components: [
      { type: "header", x: 24, y: 24, text: "JANE DOE", subtext: "Work · About · Contact", width: 512, height: 44, styles: { backgroundColor: "transparent", textColor: "#a78bfa", fontSize: 14, fontWeight: "bold", borderRadius: 0, padding: 8 } },
      { type: "hero", x: 24, y: 80, text: "UI/UX Designer", subtext: "브랜드와 프로덕트를 연결합니다.", width: 512, height: 140, styles: { backgroundColor: "#1c1917", textColor: "#fafaf9", fontSize: 26, fontWeight: "bold", borderRadius: 0, padding: 24 } },
      { type: "card", x: 24, y: 236, text: "Project Alpha", subtext: "Fintech App Redesign", width: 248, height: 100, styles: { backgroundColor: "#292524", textColor: "#e7e5e4", fontSize: 14, fontWeight: "bold", borderRadius: 4, padding: 14 } },
      { type: "card", x: 288, y: 236, text: "Project Beta", subtext: "E-commerce UX", width: 248, height: 100, styles: { backgroundColor: "#292524", textColor: "#e7e5e4", fontSize: 14, fontWeight: "bold", borderRadius: 4, padding: 14 } },
      { type: "text", x: 24, y: 352, text: "Selected clients: Google, Nike, Spotify", width: 512, height: 32, styles: { backgroundColor: "transparent", textColor: "#78716c", fontSize: 12, fontWeight: "normal", borderRadius: 0, padding: 4 } },
      { type: "footer", x: 24, y: 400, text: "hello@janedoe.design", width: 512, height: 32, styles: { backgroundColor: "transparent", textColor: "#57534e", fontSize: 11, fontWeight: "normal", borderRadius: 0, padding: 4 } },
    ],
  },
  {
    id: "blog-magazine",
    title: "블로그 매거진",
    creator: "@content_pro",
    category: "blog",
    description: "글 목록 + 히어로 아티클",
    preview: {
      gradient: "from-emerald-500 via-teal-500 to-cyan-500",
      emoji: "✍️",
    },
    theme: { primary: "#14b8a6", secondary: "#134e4a" },
    fontId: "nanum-square",
    components: [
      { type: "header", x: 24, y: 20, text: "Mandoo Blog", subtext: "Tech · Design · Life", width: 512, height: 48, styles: { backgroundColor: "#042f2e", textColor: "#5eead4", fontSize: 15, fontWeight: "bold", borderRadius: 8, padding: 12 } },
      { type: "hero", x: 24, y: 80, text: "AI 시대의 기획 방법론", subtext: "2026.08.04 · 5 min read", width: 512, height: 130, styles: { backgroundColor: "#115e59", textColor: "#fff", fontSize: 20, fontWeight: "bold", borderRadius: 10, padding: 18 } },
      { type: "card", x: 24, y: 224, text: "Cursor로 MVP 만들기", subtext: "실전 가이드", width: 512, height: 72, styles: { backgroundColor: "#134e4a", textColor: "#ccfbf1", fontSize: 14, fontWeight: "normal", borderRadius: 8, padding: 12 } },
      { type: "card", x: 24, y: 308, text: "Tailwind v4 마이그레이션", subtext: "체크리스트", width: 512, height: 72, styles: { backgroundColor: "#134e4a", textColor: "#ccfbf1", fontSize: 14, fontWeight: "normal", borderRadius: 8, padding: 12 } },
      { type: "footer", x: 24, y: 400, text: "Subscribe · RSS · Archive", width: 512, height: 36, styles: { backgroundColor: "#042f2e", textColor: "#99f6e4", fontSize: 10, fontWeight: "normal", borderRadius: 6, padding: 8 } },
    ],
  },
  {
    id: "saas-dashboard",
    title: "SaaS 대시보드",
    creator: "@saas_design",
    category: "dashboard",
    description: "2단 레이아웃 + KPI 카드",
    preview: {
      gradient: "from-blue-600 via-indigo-600 to-blue-400",
      emoji: "📊",
    },
    theme: { primary: "#3b82f6", secondary: "#1e3a8a" },
    fontId: "inter",
    components: [
      { type: "header", x: 24, y: 16, text: "Dashboard", subtext: "🔔 Profile", width: 512, height: 44, styles: { backgroundColor: "#1e3a8a", textColor: "#bfdbfe", fontSize: 14, fontWeight: "bold", borderRadius: 6, padding: 10 } },
      { type: "card", x: 24, y: 72, text: "MAU 12,450", subtext: "+8.2% vs last month", width: 160, height: 80, styles: { backgroundColor: "#1d4ed8", textColor: "#fff", fontSize: 14, fontWeight: "bold", borderRadius: 8, padding: 12 } },
      { type: "card", x: 200, y: 72, text: "Revenue $84K", subtext: "+12% growth", width: 160, height: 80, styles: { backgroundColor: "#1d4ed8", textColor: "#fff", fontSize: 14, fontWeight: "bold", borderRadius: 8, padding: 12 } },
      { type: "card", x: 376, y: 72, text: "Churn 2.1%", subtext: "-0.3% improved", width: 160, height: 80, styles: { backgroundColor: "#1d4ed8", textColor: "#fff", fontSize: 14, fontWeight: "bold", borderRadius: 8, padding: 12 } },
      { type: "hero", x: 24, y: 168, text: "Recent Activity", subtext: "Chart placeholder area", width: 512, height: 180, styles: { backgroundColor: "#172554", textColor: "#93c5fd", fontSize: 16, fontWeight: "bold", borderRadius: 10, padding: 16 } },
      { type: "footer", x: 24, y: 364, text: "Settings · Billing · Log out", width: 512, height: 32, styles: { backgroundColor: "#0f172a", textColor: "#64748b", fontSize: 10, fontWeight: "normal", borderRadius: 4, padding: 6 } },
    ],
  },
  {
    id: "restaurant-local",
    title: "로컬 비즈니스",
    creator: "@local_biz",
    category: "local",
    description: "음식점 / 매장 소개 페이지",
    preview: {
      gradient: "from-amber-600 via-orange-500 to-red-400",
      emoji: "🍜",
    },
    theme: { primary: "#ea580c", secondary: "#431407" },
    fontId: "pretendard",
    components: [
      { type: "header", x: 24, y: 20, text: "🥟 만두당", subtext: "메뉴 · 위치 · 예약", width: 512, height: 48, styles: { backgroundColor: "#431407", textColor: "#fed7aa", fontSize: 16, fontWeight: "bold", borderRadius: 8, padding: 12 } },
      { type: "hero", x: 24, y: 80, text: "직접 빚은 수제 만두", subtext: "매일 아침 신선한 재료로", width: 512, height: 140, styles: { backgroundColor: "#9a3412", textColor: "#fff", fontSize: 22, fontWeight: "bold", borderRadius: 12, padding: 20 } },
      { type: "card", x: 24, y: 236, text: "김치만두", subtext: "₩8,000", width: 160, height: 90, styles: { backgroundColor: "#7c2d12", textColor: "#ffedd5", fontSize: 13, fontWeight: "normal", borderRadius: 8, padding: 10 } },
      { type: "card", x: 200, y: 236, text: "새우만두", subtext: "₩9,000", width: 160, height: 90, styles: { backgroundColor: "#7c2d12", textColor: "#ffedd5", fontSize: 13, fontWeight: "normal", borderRadius: 8, padding: 10 } },
      { type: "card", x: 376, y: 236, text: "왕만두", subtext: "₩10,000", width: 160, height: 90, styles: { backgroundColor: "#7c2d12", textColor: "#ffedd5", fontSize: 13, fontWeight: "normal", borderRadius: 8, padding: 10 } },
      { type: "button", x: 200, y: 340, text: "예약하기", width: 160, height: 40, styles: { backgroundColor: "#ea580c", textColor: "#fff", fontSize: 14, fontWeight: "bold", borderRadius: 999, padding: 10 } },
      { type: "footer", x: 24, y: 400, text: "서울시 강남구 · 02-1234-5678", width: 512, height: 36, styles: { backgroundColor: "#431407", textColor: "#fdba74", fontSize: 10, fontWeight: "normal", borderRadius: 6, padding: 8 } },
    ],
  },
];

export function getCreatorTemplate(id) {
  return CREATOR_TEMPLATES.find((t) => t.id === id) ?? null;
}

export function instantiateCreatorTemplate(template) {
  const baseId = Date.now();
  const components = template.components.map((raw, i) =>
    normalizeCanvasElement(
      {
        ...raw,
        id: baseId + i,
        memo: `템플릿: ${template.title}`,
      },
      i
    )
  );

  return {
    components,
    theme: { ...template.theme },
    fontId: template.fontId,
    appliedTemplateId: template.id,
  };
}
