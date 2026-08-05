/** 디자이너 단축키 정의 · 커스텀 저장 */

export const SHORTCUT_STORAGE_KEY = "mandooweb_designer_shortcuts_v1";

export const DEFAULT_SHORTCUTS = [
  { id: "undo", label: "실행 취소", keys: ["Ctrl", "Z"], category: "편집" },
  { id: "copy", label: "복사", keys: ["Ctrl", "C"], category: "편집" },
  { id: "paste", label: "붙여넣기", keys: ["Ctrl", "V"], category: "편집" },
  { id: "duplicate", label: "간격 반복 복제", keys: ["Ctrl", "D"], category: "편집" },
  { id: "selectAll", label: "전체 선택", keys: ["Ctrl", "A"], category: "선택" },
  { id: "delete", label: "삭제", keys: ["Delete"], category: "편집" },
  { id: "deleteAlt", label: "삭제 (Backspace)", keys: ["Backspace"], category: "편집" },
  { id: "group", label: "그룹화", keys: ["Ctrl", "G"], category: "정렬" },
  { id: "ungroup", label: "그룹 해제", keys: ["Ctrl", "Shift", "G"], category: "정렬" },
];

const ACTION_MAP = {
  undo: "undo",
  copy: "copy",
  paste: "paste",
  duplicate: "duplicatePattern",
  selectAll: "selectAll",
  delete: "delete",
  deleteAlt: "delete",
  group: "group",
  ungroup: "ungroup",
};

export function getActionForShortcutId(id) {
  return ACTION_MAP[id] ?? null;
}

export function formatShortcutKeys(keys = []) {
  const isMac =
    typeof navigator !== "undefined" &&
    /Mac|iPhone|iPad/i.test(navigator.platform ?? navigator.userAgent);
  return keys
    .map((k) => {
      if (k === "Ctrl") return isMac ? "⌘" : "Ctrl";
      if (k === "Shift") return isMac ? "⇧" : "Shift";
      return k;
    })
    .join(" + ");
}

export function loadShortcutBindings() {
  if (typeof window === "undefined") return DEFAULT_SHORTCUTS;
  try {
    const raw = localStorage.getItem(SHORTCUT_STORAGE_KEY);
    if (!raw) return DEFAULT_SHORTCUTS;
    const overrides = JSON.parse(raw);
    return DEFAULT_SHORTCUTS.map((s) =>
      overrides[s.id] ? { ...s, keys: overrides[s.id] } : s
    );
  } catch {
    return DEFAULT_SHORTCUTS;
  }
}

export function saveShortcutOverrides(overrides) {
  if (typeof window === "undefined") return;
  localStorage.setItem(SHORTCUT_STORAGE_KEY, JSON.stringify(overrides));
}

export function bindingsToOverrides(bindings) {
  const overrides = {};
  bindings.forEach((b) => {
    const def = DEFAULT_SHORTCUTS.find((d) => d.id === b.id);
    if (def && JSON.stringify(def.keys) !== JSON.stringify(b.keys)) {
      overrides[b.id] = b.keys;
    }
  });
  return overrides;
}

function normalizeKey(e) {
  if (e.key === " ") return "Space";
  if (e.key === "Meta") return "Ctrl";
  if (e.key.length === 1) return e.key.toUpperCase();
  return e.key;
}

export function eventMatchesBinding(e, keys = []) {
  const needsCtrl = keys.includes("Ctrl");
  const needsShift = keys.includes("Shift");
  const mod = e.metaKey || e.ctrlKey;
  const mainKeys = keys.filter((k) => k !== "Ctrl" && k !== "Shift");

  if (needsCtrl !== mod) return false;
  if (needsShift !== e.shiftKey) return false;
  if (mainKeys.length === 0) return false;

  const pressed = normalizeKey(e);
  return mainKeys.some((k) => k.toLowerCase() === pressed.toLowerCase());
}

export function findMatchingAction(e, bindings = DEFAULT_SHORTCUTS) {
  for (const binding of bindings) {
    if (eventMatchesBinding(e, binding.keys)) {
      return getActionForShortcutId(binding.id);
    }
  }
  return null;
}
