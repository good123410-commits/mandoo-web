/** @typedef {{ backgroundColor: string; textColor: string; fontSize: number; fontWeight: string; borderRadius: number; padding: number; boxShadow?: string; animation?: string; }} CanvasStyles */

import { normalizeChildren, syncLegacyTextFromChildren } from "./subElements";
import { mergeStyleExtras } from "./canvasStyleOptions";

export const COLOR_CHIPS = [
  "#f97316", "#ef4444", "#eab308", "#22c55e", "#3b82f6",
  "#8b5cf6", "#ec4899", "#1e293b", "#0f172a", "#ffffff",
  "#f8fafc", "#94a3b8",
];

export const PALETTE_ITEMS = [
  { type: "header", label: "헤더 / Navbar", icon: "▤", desc: "상단 네비게이션" },
  { type: "hero", label: "히어로 배너", icon: "▥", desc: "메인 히어로 섹션" },
  { type: "button", label: "버튼", icon: "◧", desc: "CTA 버튼" },
  { type: "card", label: "카드 UI", icon: "▢", desc: "콘텐츠 카드" },
  { type: "text", label: "텍스트", icon: "T", desc: "본문 텍스트" },
  { type: "footer", label: "푸터", icon: "▬", desc: "하단 푸터" },
];

const DEFAULTS = {
  header: {
    text: "만두웹",
    subtext: "Home · Features · Pricing",
    width: 520,
    height: 56,
    styles: {
      backgroundColor: "#1e293b",
      textColor: "#f8fafc",
      fontSize: 16,
      fontWeight: "bold",
      borderRadius: 8,
      padding: 12,
    },
  },
  hero: {
    text: "당신의 아이디어를 현실로",
    subtext: "AI 코딩 툴을 위한 완벽한 스펙 패키지를 5분 만에.",
    width: 520,
    height: 180,
    styles: {
      backgroundColor: "#0f172a",
      textColor: "#ffffff",
      fontSize: 24,
      fontWeight: "bold",
      borderRadius: 12,
      padding: 24,
    },
  },
  button: {
    text: "시작하기",
    subtext: "",
    width: 160,
    height: 44,
    styles: {
      backgroundColor: "#f97316",
      textColor: "#ffffff",
      fontSize: 14,
      fontWeight: "bold",
      borderRadius: 999,
      padding: 12,
    },
  },
  card: {
    text: "기능 카드 제목",
    subtext: "서비스의 핵심 가치를 설명하는 짧은 문장.",
    width: 240,
    height: 120,
    styles: {
      backgroundColor: "#1e293b",
      textColor: "#e2e8f0",
      fontSize: 14,
      fontWeight: "normal",
      borderRadius: 12,
      padding: 16,
    },
  },
  text: {
    text: "본문 텍스트를 여기에 입력하세요.",
    subtext: "",
    width: 400,
    height: 48,
    styles: {
      backgroundColor: "transparent",
      textColor: "#cbd5e1",
      fontSize: 14,
      fontWeight: "normal",
      borderRadius: 0,
      padding: 8,
    },
  },
  footer: {
    text: "© 2026 만두웹. All rights reserved.",
    subtext: "",
    width: 520,
    height: 48,
    styles: {
      backgroundColor: "#0f172a",
      textColor: "#64748b",
      fontSize: 12,
      fontWeight: "normal",
      borderRadius: 8,
      padding: 12,
    },
  },
};

export function createCanvasElement(type, x = 24, y = 24) {
  const def = DEFAULTS[type] || DEFAULTS.text;
  const base = {
    id: Date.now() + Math.random(),
    type,
    x,
    y,
    width: def.width,
    height: def.height,
    text: def.text,
    subtext: def.subtext,
    styles: { ...def.styles },
    memo: "",
  };
  const children = normalizeChildren(base);
  return { ...base, children, ...syncLegacyTextFromChildren({ ...base, children }) };
}

export function normalizeCanvasElement(comp, index = 0) {
  const type = mapLegacyType(comp.type);
  const def = DEFAULTS[type] || DEFAULTS.text;
  const base = {
    id: comp.id ?? Date.now() + index,
    type,
    x: comp.x ?? 24,
    y: comp.y ?? 24 + index * 100,
    width: comp.width ?? def.width,
    height: comp.height ?? def.height,
    text: comp.text ?? comp.label ?? def.text,
    subtext: comp.subtext ?? "",
    styles: mergeStyleExtras({
      ...def.styles,
      ...(comp.styles || {}),
    }),
    memo: comp.memo ?? "",
    groupId: comp.groupId ?? null,
  };
  const children = normalizeChildren({ ...base, children: comp.children });
  return { ...base, children, ...syncLegacyTextFromChildren({ ...base, children }) };
}

function mapLegacyType(type) {
  const map = {
    Navbar: "header",
    Header: "header",
    HeroSection: "hero",
    Hero: "hero",
    ButtonGroup: "button",
    Button: "button",
    CardGrid: "card",
    Card: "card",
    Footer: "footer",
    DataTable: "card",
    Sidebar: "card",
    MainContent: "card",
    Text: "text",
  };
  return map[type] || type?.toLowerCase?.() || "text";
}

export function normalizeComponents(components) {
  if (!Array.isArray(components)) return [];
  return components.map(normalizeCanvasElement);
}

/** 시각적 배치 순서 (위→아래, 같으면 왼→오) */
export function getVisualOrder(components) {
  return [...components].sort((a, b) => a.y - b.y || a.x - b.x);
}

function swapVisualPositions(components, idA, idB) {
  const a = components.find((c) => c.id === idA);
  const b = components.find((c) => c.id === idB);
  if (!a || !b || idA === idB) return components;

  const next = components.map((c) => {
    if (c.id === idA) return { ...c, y: b.y };
    if (c.id === idB) return { ...c, y: a.y };
    return c;
  });

  const idxA = next.findIndex((c) => c.id === idA);
  const idxB = next.findIndex((c) => c.id === idB);
  [next[idxA], next[idxB]] = [next[idxB], next[idxA]];
  return next;
}

export function moveComponent(components, id, direction) {
  const order = getVisualOrder(components);
  const idx = order.findIndex((c) => c.id === id);
  if (idx === -1) return components;
  const swapIdx = direction === "up" ? idx - 1 : idx + 1;
  if (swapIdx < 0 || swapIdx >= order.length) return components;
  return swapVisualPositions(components, order[idx].id, order[swapIdx].id);
}

/** 드래그 핸들로 특정 요소 위/아래로 재배치 */
export function reorderComponentToTarget(components, dragId, targetId) {
  if (!dragId || !targetId || dragId === targetId) return components;

  const order = getVisualOrder(components);
  const ySlots = order.map((c) => c.y);

  const fromIdx = order.findIndex((c) => c.id === dragId);
  const toIdx = order.findIndex((c) => c.id === targetId);
  if (fromIdx === -1 || toIdx === -1) return components;

  const reordered = [...order];
  const [item] = reordered.splice(fromIdx, 1);
  reordered.splice(toIdx, 0, item);

  const byId = Object.fromEntries(
    reordered.map((el, i) => [el.id, { ...el, y: ySlots[i] ?? el.y }])
  );

  return reordered.map((el) => byId[el.id]);
}

export function updateComponent(components, id, patch) {
  return components.map((c) => (c.id === id ? { ...c, ...patch } : c));
}

export function updateComponentStyles(components, id, stylePatch) {
  return components.map((c) =>
    c.id === id ? { ...c, styles: { ...c.styles, ...stylePatch } } : c
  );
}
