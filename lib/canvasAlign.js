/** 정렬 · 분배 유틸 */

export function getSelectionBounds(components, ids) {
  const sel = components.filter((c) => ids.includes(c.id));
  if (sel.length === 0) return null;

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  for (const c of sel) {
    minX = Math.min(minX, c.x);
    minY = Math.min(minY, c.y);
    maxX = Math.max(maxX, c.x + c.width);
    maxY = Math.max(maxY, c.y + c.height);
  }

  return { minX, minY, maxX, maxY, width: maxX - minX, height: maxY - minY };
}

export function alignComponents(components, ids, mode) {
  if (ids.length < 2) return components;
  const bounds = getSelectionBounds(components, ids);
  if (!bounds) return components;

  return components.map((c) => {
    if (!ids.includes(c.id)) return c;

    switch (mode) {
      case "left":
        return { ...c, x: bounds.minX };
      case "centerH":
        return { ...c, x: bounds.minX + (bounds.width - c.width) / 2 };
      case "right":
        return { ...c, x: bounds.maxX - c.width };
      case "top":
        return { ...c, y: bounds.minY };
      case "centerV":
        return { ...c, y: bounds.minY + (bounds.height - c.height) / 2 };
      case "bottom":
        return { ...c, y: bounds.maxY - c.height };
      default:
        return c;
    }
  });
}

export function distributeComponents(components, ids, axis) {
  if (ids.length < 3) return components;
  const sel = components
    .filter((c) => ids.includes(c.id))
    .sort((a, b) => (axis === "h" ? a.x - b.x : a.y - b.y));

  if (axis === "h") {
    const first = sel[0];
    const last = sel[sel.length - 1];
    const totalSpan = last.x + last.width - first.x;
    const itemsWidth = sel.reduce((s, c) => s + c.width, 0);
    const gap = (totalSpan - itemsWidth) / (sel.length - 1);
    let cursor = first.x;
    const posMap = {};
    sel.forEach((c, i) => {
      posMap[c.id] = cursor;
      cursor += c.width + gap;
    });
    return components.map((c) =>
      posMap[c.id] != null ? { ...c, x: Math.round(posMap[c.id]) } : c
    );
  }

  const first = sel[0];
  const last = sel[sel.length - 1];
  const totalSpan = last.y + last.height - first.y;
  const itemsHeight = sel.reduce((s, c) => s + c.height, 0);
  const gap = (totalSpan - itemsHeight) / (sel.length - 1);
  let cursor = first.y;
  const posMap = {};
  sel.forEach((c) => {
    posMap[c.id] = cursor;
    cursor += c.height + gap;
  });
  return components.map((c) =>
    posMap[c.id] != null ? { ...c, y: Math.round(posMap[c.id]) } : c
  );
}
