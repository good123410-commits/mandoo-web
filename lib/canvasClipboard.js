/** 캔버스 Copy / Paste 클립보드 */

let clipboard = null;

export function setCanvasClipboard(item) {
  clipboard = item ? JSON.parse(JSON.stringify(item)) : null;
}

export function getCanvasClipboard() {
  return clipboard ? JSON.parse(JSON.stringify(clipboard)) : null;
}

export function cloneSubElement(sub, offset = { x: 12, y: 12 }) {
  return {
    ...sub,
    id: `sub-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    x: (sub.x ?? 0) + offset.x,
    y: (sub.y ?? 0) + offset.y,
    styles: { ...sub.styles },
  };
}

export function cloneComponent(comp, offset = { x: 24, y: 24 }) {
  const newId = Date.now() + Math.random();
  const children = (comp.children ?? []).map((sub) => ({
    ...sub,
    id: `sub-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    styles: { ...sub.styles },
  }));

  return {
    ...comp,
    id: newId,
    x: (comp.x ?? 0) + offset.x,
    y: (comp.y ?? 0) + offset.y,
    styles: { ...comp.styles },
    children,
    memo: comp.memo ?? "",
    groupId: null,
  };
}

export function cloneSubIntoComponent(comp, sub, offset = { x: 12, y: 12 }) {
  const cloned = cloneSubElement(sub, offset);
  return {
    ...comp,
    children: [...(comp.children ?? []), cloned],
  };
}
