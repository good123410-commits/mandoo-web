/** 스마트 스냅 · 가이드라인 */

export const SNAP_THRESHOLD = 8;

function edges(c) {
  return {
    left: c.x,
    right: c.x + c.width,
    top: c.y,
    bottom: c.y + c.height,
    cx: c.x + c.width / 2,
    cy: c.y + c.height / 2,
  };
}

/**
 * @returns {{ x: number, y: number, guides: Array<{ orientation: 'v'|'h', position: number }> }}
 */
export function snapPosition(
  moving,
  nextPos,
  allComponents,
  excludeIds = [],
  canvasWidth = 1280
) {
  const w = moving.width ?? 100;
  const h = moving.height ?? 48;
  let x = nextPos.x;
  let y = nextPos.y;

  const movingEdges = {
    left: x,
    right: x + w,
    top: y,
    bottom: y + h,
    cx: x + w / 2,
    cy: y + h / 2,
  };

  const guides = [];
  const others = allComponents.filter((c) => !excludeIds.includes(c.id));

  const xTargets = [0, canvasWidth / 2, canvasWidth];
  const yTargets = [0];

  for (const o of others) {
    const e = edges(o);
    xTargets.push(e.left, e.right, e.cx);
    yTargets.push(e.top, e.bottom, e.cy);
  }

  let bestDx = SNAP_THRESHOLD + 1;
  let snapX = x;
  for (const target of xTargets) {
    for (const [edge, val] of [
      ["left", movingEdges.left],
      ["right", movingEdges.right],
      ["cx", movingEdges.cx],
    ]) {
      const d = Math.abs(val - target);
      if (d < bestDx && d <= SNAP_THRESHOLD) {
        bestDx = d;
        if (edge === "left") snapX = target;
        else if (edge === "right") snapX = target - w;
        else snapX = target - w / 2;
        guides.push({ orientation: "v", position: target });
      }
    }
  }

  let bestDy = SNAP_THRESHOLD + 1;
  let snapY = y;
  for (const target of yTargets) {
    for (const [edge, val] of [
      ["top", movingEdges.top],
      ["bottom", movingEdges.bottom],
      ["cy", movingEdges.cy],
    ]) {
      const d = Math.abs(val - target);
      if (d < bestDy && d <= SNAP_THRESHOLD) {
        bestDy = d;
        if (edge === "top") snapY = target;
        else if (edge === "bottom") snapY = target - h;
        else snapY = target - h / 2;
        guides.push({ orientation: "h", position: target });
      }
    }
  }

  return {
    x: Math.max(0, Math.round(snapX)),
    y: Math.max(0, Math.round(snapY)),
    guides,
  };
}

/** 그리드 스냅 (24px) */
export function snapToGrid(value, grid = 24) {
  return Math.round(value / grid) * grid;
}
