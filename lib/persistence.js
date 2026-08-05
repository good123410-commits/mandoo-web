import {
  PROJECT_STORAGE_KEY,
  createDefaultProject,
  mergeProject,
} from "./projectDefaults";

let saveTimer = null;

export function loadProject() {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(PROJECT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return mergeProject(parsed);
  } catch {
    return null;
  }
}

export function saveProject(project) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(
      PROJECT_STORAGE_KEY,
      JSON.stringify({ ...project, updatedAt: new Date().toISOString() })
    );
  } catch (e) {
    console.warn("[mandooweb] Failed to save project:", e);
  }
}

export function saveProjectDebounced(project, delayMs = 400) {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveProject(project);
    saveTimer = null;
  }, delayMs);
}

export function clearProjectData() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(PROJECT_STORAGE_KEY);
}

export function getDefaultProjectIfEmpty() {
  return loadProject() ?? createDefaultProject();
}
