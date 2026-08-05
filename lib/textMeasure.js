/** 텍스트 서브 객체 박스 크기 측정 (Auto-Resize) */

const TEXT_AUTO_TYPES = new Set(["text", "button", "badge", "input"]);

export function shouldAutoFitSubElement(sub) {
  return TEXT_AUTO_TYPES.has(sub?.type);
}

let measureCanvas = null;

function getMeasureContext(fontFamily = "Pretendard, sans-serif") {
  if (typeof document === "undefined") return null;
  if (!measureCanvas) measureCanvas = document.createElement("canvas");
  const ctx = measureCanvas.getContext("2d");
  if (!ctx) return null;
  return { ctx, fontFamily };
}

export function measureSubElementBox(sub, fontFamily = "Pretendard, sans-serif") {
  const padding = (sub.styles?.padding ?? 4) * 2;
  const fontSize = sub.styles?.fontSize ?? 14;
  const fontWeight = sub.styles?.fontWeight === "bold" ? "bold" : "normal";
  const content = sub.content ?? "";
  const lines = content.split("\n").length ? content.split("\n") : [""];

  const lineHeight = fontSize * 1.35;

  if (typeof document !== "undefined") {
    const ctx = getMeasureContext(fontFamily)?.ctx;
    if (ctx) {
      ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
      let maxW = 0;
      for (const line of lines) {
        maxW = Math.max(maxW, ctx.measureText(line || " ").width);
      }
      return {
        width: Math.max(24, Math.ceil(maxW + padding + 6)),
        height: Math.max(20, Math.ceil(lines.length * lineHeight + padding)),
      };
    }
  }

  const charW = fontSize * (fontWeight === "bold" ? 0.62 : 0.55);
  const maxLen = Math.max(...lines.map((l) => l.length), 1);
  return {
    width: Math.max(24, Math.ceil(maxLen * charW + padding + 6)),
    height: Math.max(20, Math.ceil(lines.length * lineHeight + padding)),
  };
}

export function autoFitSubElement(sub, fontFamily) {
  if (!shouldAutoFitSubElement(sub)) return sub;
  const { width, height } = measureSubElementBox(sub, fontFamily);
  return { ...sub, width, height };
}

/** 자식 서브 요소에 맞춰 부모 컨테이너 확장 */
export function expandComponentToFitChildren(comp) {
  const padding = comp.styles?.padding ?? 12;
  let maxRight = 0;
  let maxBottom = 0;

  for (const sub of comp.children ?? []) {
    maxRight = Math.max(maxRight, (sub.x ?? 0) + (sub.width ?? 0));
    maxBottom = Math.max(maxBottom, (sub.y ?? 0) + (sub.height ?? 0));
  }

  if (maxRight === 0 && maxBottom === 0) return comp;

  return {
    ...comp,
    width: Math.max(comp.width ?? 48, Math.ceil(maxRight + padding)),
    height: Math.max(comp.height ?? 28, Math.ceil(maxBottom + padding)),
  };
}

/** 단일 텍스트/버튼 컴포넌트 — 부모 크기를 서브에 동기화 */
export function syncComponentSizeToSub(comp, sub) {
  if (!sub) return comp;
  if (comp.type === "button" || comp.type === "text") {
    const children = (comp.children ?? []).map((s) =>
      s.id === sub.id
        ? { ...s, x: 0, y: 0, width: sub.width, height: sub.height }
        : s
    );
    return {
      ...comp,
      width: sub.width,
      height: sub.height,
      children,
    };
  }
  return expandComponentToFitChildren(comp);
}
