/** 다중 선택 헬퍼 */

export function normalizeSelection(selectedIds, primaryId) {
  const ids = Array.isArray(selectedIds) ? [...selectedIds] : [];
  if (primaryId && !ids.includes(primaryId)) ids.push(primaryId);
  return [...new Set(ids)];
}

export function getEffectiveSelection(selectedIds, primaryId) {
  const ids = normalizeSelection(selectedIds, null);
  if (ids.length > 0) return ids;
  return primaryId ? [primaryId] : [];
}

export function toggleSelection(selectedIds, id, multi) {
  const ids = [...(selectedIds ?? [])];
  if (!multi) return [id];
  const idx = ids.indexOf(id);
  if (idx >= 0) ids.splice(idx, 1);
  else ids.push(id);
  return ids;
}

export function selectAllComponentIds(components) {
  return components.map((c) => c.id);
}
