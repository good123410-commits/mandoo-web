/** 컴포넌트 그룹화 */

export function groupComponents(components, ids) {
  if (ids.length < 2) return components;
  const groupId = `grp-${Date.now()}`;
  return components.map((c) =>
    ids.includes(c.id) ? { ...c, groupId } : c
  );
}

export function ungroupComponents(components, ids) {
  const groupIds = new Set(
    components.filter((c) => ids.includes(c.id) && c.groupId).map((c) => c.groupId)
  );
  if (groupIds.size === 0) {
    return components.map((c) =>
      ids.includes(c.id) ? { ...c, groupId: null } : c
    );
  }
  return components.map((c) =>
    groupIds.has(c.groupId) ? { ...c, groupId: null } : c
  );
}

export function getGroupMemberIds(components, componentId) {
  const comp = components.find((c) => c.id === componentId);
  if (!comp?.groupId) return [componentId];
  return components.filter((c) => c.groupId === comp.groupId).map((c) => c.id);
}

export function moveComponentsByDelta(components, ids, dx, dy) {
  return components.map((c) =>
    ids.includes(c.id)
      ? { ...c, x: Math.max(0, c.x + dx), y: Math.max(0, c.y + dy) }
      : c
  );
}
