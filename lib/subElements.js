/** Sub-element (Text Node) system for canvas components */

import {
  autoFitSubElement,
  expandComponentToFitChildren,
  syncComponentSizeToSub,
  shouldAutoFitSubElement,
} from "./textMeasure";
import { mergeStyleExtras } from "./canvasStyleOptions";

export const SUB_ELEMENT_TYPES = [
  { type: "text", label: "텍스트", icon: "T" },
  { type: "button", label: "버튼", icon: "◧" },
  { type: "badge", label: "배지/태그", icon: "◉" },
  { type: "input", label: "입력 필드", icon: "▭" },
  { type: "icon", label: "아이콘 박스", icon: "◇" },
  { type: "image", label: "이미지 박스", icon: "▣" },
];

const SUB_DEFAULTS = {
  text: {
    label: "텍스트",
    content: "텍스트를 입력하세요",
    width: 160,
    height: 28,
    styles: {
      textColor: "#f8fafc",
      backgroundColor: "transparent",
      fontSize: 14,
      fontWeight: "normal",
      borderRadius: 0,
      textAlign: "left",
      padding: 4,
    },
  },
  button: {
    label: "버튼",
    content: "버튼",
    width: 100,
    height: 36,
    styles: {
      textColor: "#ffffff",
      backgroundColor: "#f97316",
      fontSize: 13,
      fontWeight: "bold",
      borderRadius: 999,
      textAlign: "center",
      padding: 8,
    },
  },
  badge: {
    label: "배지",
    content: "NEW",
    width: 56,
    height: 22,
    styles: {
      textColor: "#ffffff",
      backgroundColor: "#8b5cf6",
      fontSize: 10,
      fontWeight: "bold",
      borderRadius: 999,
      textAlign: "center",
      padding: 4,
    },
  },
  input: {
    label: "입력 필드",
    content: "placeholder@email.com",
    width: 200,
    height: 36,
    styles: {
      textColor: "#94a3b8",
      backgroundColor: "#1e293b",
      fontSize: 13,
      fontWeight: "normal",
      borderRadius: 8,
      textAlign: "left",
      padding: 8,
    },
  },
  icon: {
    label: "아이콘",
    content: "★",
    width: 40,
    height: 40,
    styles: {
      textColor: "#f97316",
      backgroundColor: "#1e293b",
      fontSize: 20,
      fontWeight: "normal",
      borderRadius: 8,
      textAlign: "center",
      padding: 4,
    },
  },
  image: {
    label: "이미지",
    content: "IMG",
    width: 120,
    height: 80,
    styles: {
      textColor: "#64748b",
      backgroundColor: "#334155",
      fontSize: 11,
      fontWeight: "normal",
      borderRadius: 8,
      textAlign: "center",
      padding: 4,
    },
  },
};

export function createSubElement(type, overrides = {}) {
  const def = SUB_DEFAULTS[type] || SUB_DEFAULTS.text;
  return {
    id: `sub-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    type,
    role: overrides.role ?? "custom",
    label: overrides.label ?? def.label,
    content: overrides.content ?? def.content,
    x: overrides.x ?? 12,
    y: overrides.y ?? 12,
    width: overrides.width ?? def.width,
    height: overrides.height ?? def.height,
    styles: mergeStyleExtras({ ...def.styles, ...(overrides.styles || {}) }),
  };
}

export function normalizeSubElement(sub, index = 0) {
  const type = sub.type ?? "text";
  const def = SUB_DEFAULTS[type] || SUB_DEFAULTS.text;
  return {
    id: sub.id ?? `sub-${index}-${Date.now()}`,
    type,
    role: sub.role ?? "custom",
    label: sub.label ?? def.label,
    content: sub.content ?? sub.text ?? def.content,
    x: sub.x ?? 12,
    y: sub.y ?? 12,
    width: sub.width ?? def.width,
    height: sub.height ?? def.height,
    styles: mergeStyleExtras({ ...def.styles, ...(sub.styles || {}) }),
  };
}

/** 레거시 text/subtext → children 마이그레이션 */
export function buildDefaultChildren(comp) {
  const type = comp.type;
  const text = comp.text ?? comp.label ?? "";
  const subtext = comp.subtext ?? "";
  const w = comp.width ?? 400;
  const h = comp.height ?? 120;
  const base = comp.styles ?? {};

  const textStyle = (extra = {}) =>
    mergeStyleExtras({
      textColor: base.textColor ?? "#f8fafc",
      backgroundColor: "transparent",
      fontSize: base.fontSize ?? 14,
      fontWeight: base.fontWeight ?? "normal",
      borderRadius: 0,
      textAlign: "left",
      padding: 4,
      ...extra,
    });

  switch (type) {
    case "header":
      return [
        createSubElement("text", {
          role: "title",
          label: "메인 타이틀",
          content: text,
          x: 12,
          y: Math.max(4, (h - 28) / 2),
          width: Math.min(w * 0.45, w - 24),
          height: 28,
          styles: textStyle({ fontWeight: "bold", fontSize: base.fontSize ?? 16 }),
        }),
        createSubElement("text", {
          role: "nav",
          label: "네비게이션",
          content: subtext,
          x: w * 0.48,
          y: Math.max(4, (h - 24) / 2),
          width: w * 0.48,
          height: 24,
          styles: textStyle({ fontSize: 12, textAlign: "right", fontWeight: "normal" }),
        }),
      ];
    case "hero":
      return [
        createSubElement("text", {
          role: "title",
          label: "메인 타이틀",
          content: text,
          x: 20,
          y: 16,
          width: w - 40,
          height: 40,
          styles: textStyle({ fontWeight: "bold", fontSize: base.fontSize ?? 24 }),
        }),
        createSubElement("text", {
          role: "subtitle",
          label: "서브 타이틀",
          content: subtext,
          x: 20,
          y: 58,
          width: w - 40,
          height: 28,
          styles: textStyle({ fontSize: 14, fontWeight: "normal" }),
        }),
        createSubElement("button", {
          role: "cta",
          label: "CTA 버튼",
          content: "시작하기",
          x: 20,
          y: Math.min(h - 48, 100),
          width: 120,
          height: 36,
          styles: {
            textColor: "#fff",
            backgroundColor: "#f97316",
            fontSize: 13,
            fontWeight: "bold",
            borderRadius: 999,
            textAlign: "center",
            padding: 8,
          },
        }),
      ];
    case "card":
      return [
        createSubElement("text", {
          role: "title",
          label: "카드 제목",
          content: text,
          x: 12,
          y: 12,
          width: w - 24,
          height: 24,
          styles: textStyle({ fontWeight: "bold" }),
        }),
        createSubElement("text", {
          role: "body",
          label: "설명 텍스트",
          content: subtext,
          x: 12,
          y: 40,
          width: w - 24,
          height: 40,
          styles: textStyle({ fontSize: 12, fontWeight: "normal" }),
        }),
      ];
    case "button":
      return [
        createSubElement("button", {
          role: "cta",
          label: "버튼 텍스트",
          content: text,
          x: 0,
          y: 0,
          width: w,
          height: h,
          styles: {
            textColor: base.textColor ?? "#fff",
            backgroundColor: base.backgroundColor ?? "#f97316",
            fontSize: base.fontSize ?? 14,
            fontWeight: base.fontWeight ?? "bold",
            borderRadius: base.borderRadius ?? 999,
            textAlign: "center",
            padding: base.padding ?? 8,
          },
        }),
      ];
    case "footer":
      return [
        createSubElement("text", {
          role: "body",
          label: "푸터 텍스트",
          content: text,
          x: 12,
          y: Math.max(4, (h - 24) / 2),
          width: w - 24,
          height: 24,
          styles: textStyle({
            fontSize: base.fontSize ?? 12,
            textAlign: "center",
          }),
        }),
      ];
    default:
      return [
        createSubElement("text", {
          role: "body",
          label: "본문",
          content: text,
          x: 8,
          y: 8,
          width: w - 16,
          height: h - 16,
          styles: textStyle(),
        }),
      ];
  }
}

export function normalizeChildren(comp) {
  if (Array.isArray(comp.children) && comp.children.length > 0) {
    return comp.children.map(normalizeSubElement);
  }
  return buildDefaultChildren(comp);
}

export function syncLegacyTextFromChildren(comp) {
  const children = comp.children ?? [];
  const title = children.find((c) => c.role === "title");
  const subtitle = children.find((c) => c.role === "subtitle" || c.role === "body");
  return {
    text: title?.content ?? comp.text ?? "",
    subtext: subtitle?.content ?? comp.subtext ?? "",
  };
}

export function updateSubElement(components, componentId, subId, patch) {
  return components.map((c) => {
    if (c.id !== componentId) return c;
    const children = (c.children ?? []).map((s) =>
      s.id === subId ? { ...s, ...patch } : s
    );
    const updated = { ...c, children };
    return { ...updated, ...syncLegacyTextFromChildren(updated) };
  });
}

export function updateSubElementStyles(components, componentId, subId, stylePatch) {
  return components.map((c) => {
    if (c.id !== componentId) return c;
    const children = (c.children ?? []).map((s) =>
      s.id === subId ? { ...s, styles: { ...s.styles, ...stylePatch } } : s
    );
    const updated = { ...c, children };
    return { ...updated, ...syncLegacyTextFromChildren(updated) };
  });
}

export function addSubElement(components, componentId, subType) {
  return components.map((c) => {
    if (c.id !== componentId) return c;
    const count = (c.children ?? []).length;
    const sub = createSubElement(subType, {
      x: 16 + count * 8,
      y: 16 + count * 8,
      label: SUB_ELEMENT_TYPES.find((t) => t.type === subType)?.label ?? "요소",
    });
    return { ...c, children: [...(c.children ?? []), sub] };
  });
}

export function deleteSubElement(components, componentId, subId) {
  return components.map((c) => {
    if (c.id !== componentId) return c;
    const children = (c.children ?? []).filter((s) => s.id !== subId);
    const updated = { ...c, children };
    return { ...updated, ...syncLegacyTextFromChildren(updated) };
  });
}

export function findSubElement(comp, subId) {
  return (comp?.children ?? []).find((s) => s.id === subId) ?? null;
}

/** 텍스트 변경·폰트 크기 변경 시 박스 자동 리사이즈 */
export function applyAutoFitToSub(components, componentId, subId, fontFamily) {
  return components.map((c) => {
    if (c.id !== componentId) return c;

    let children = (c.children ?? []).map((s) => {
      if (s.id !== subId) return s;
      if (!shouldAutoFitSubElement(s)) return s;
      return autoFitSubElement(s, fontFamily);
    });

    const sub = children.find((s) => s.id === subId);
    let updated = { ...c, children, ...syncLegacyTextFromChildren({ ...c, children }) };

    if (sub && shouldAutoFitSubElement(sub)) {
      updated = syncComponentSizeToSub(updated, sub);
      if (updated.type !== "button" && updated.type !== "text") {
        updated = expandComponentToFitChildren(updated);
      }
    }

    return updated;
  });
}

export function updateSubElementWithAutoFit(
  components,
  componentId,
  subId,
  patch,
  fontFamily
) {
  const next = updateSubElement(components, componentId, subId, patch);
  const sub = findSubElement(
    next.find((c) => c.id === componentId),
    subId
  );
  if (!sub || !shouldAutoFitSubElement(sub)) return next;

  const isManualSize = "width" in patch || "height" in patch;
  const isPositionOnly =
    ("x" in patch || "y" in patch) &&
    !("content" in patch) &&
    !isManualSize;

  if (isPositionOnly) return next;
  if (isManualSize && !("content" in patch)) return next;

  return applyAutoFitToSub(next, componentId, subId, fontFamily);
}

export function updateSubElementStylesWithAutoFit(
  components,
  componentId,
  subId,
  stylePatch,
  fontFamily
) {
  const next = updateSubElementStyles(components, componentId, subId, stylePatch);
  if (
    stylePatch.fontSize != null ||
    stylePatch.fontWeight != null ||
    stylePatch.padding != null
  ) {
    return applyAutoFitToSub(next, componentId, subId, fontFamily);
  }
  return next;
}

export function duplicateSubElement(components, componentId, subId, offset = { x: 12, y: 12 }) {
  return components.map((c) => {
    if (c.id !== componentId) return c;
    const sub = (c.children ?? []).find((s) => s.id === subId);
    if (!sub) return c;
    const cloned = {
      ...sub,
      id: `sub-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      x: (sub.x ?? 0) + offset.x,
      y: (sub.y ?? 0) + offset.y,
      styles: { ...sub.styles },
    };
    const children = [...(c.children ?? []), cloned];
    return { ...c, children, ...syncLegacyTextFromChildren({ ...c, children }) };
  });
}
