import { createCanvasElement, normalizeComponents } from "./canvasTypes";

export const CANVAS_SIZES = {
  pc: { width: 1280, minHeight: 960 },
  mobile: { width: 390, minHeight: 844 },
};

export function createPage(name = "새 페이지", components = []) {
  return {
    id: `page-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name,
    components: normalizeComponents(components),
  };
}

export function createDefaultPages() {
  const main = createPage("메인화면", [
    createCanvasElement("header", 24, 24),
    createCanvasElement("hero", 24, 96),
  ]);
  main.id = "page-1";
  return [main];
}

export function normalizePage(page, index = 0) {
  return {
    id: page.id ?? `page-${index + 1}`,
    name: page.name ?? `페이지 ${index + 1}`,
    components: normalizeComponents(page.components ?? []),
  };
}

/** 레거시 `components` 배열 → pages 구조로 마이그레이션 */
export function normalizeFrontendPages(savedFrontend, defaultPages) {
  if (Array.isArray(savedFrontend?.pages) && savedFrontend.pages.length > 0) {
    const pages = savedFrontend.pages.map(normalizePage);
    return {
      pages,
      activePageId:
        savedFrontend.activePageId && pages.some((p) => p.id === savedFrontend.activePageId)
          ? savedFrontend.activePageId
          : pages[0].id,
    };
  }

  const legacyComponents = normalizeComponents(
    savedFrontend?.components ?? defaultPages[0]?.components ?? []
  );
  const main = createPage("메인화면", legacyComponents);
  main.id = "page-1";
  return { pages: [main], activePageId: main.id };
}

export function getActivePage(frontend) {
  const pages = frontend.pages ?? [];
  if (pages.length === 0) return null;
  return pages.find((p) => p.id === frontend.activePageId) ?? pages[0];
}

export function getActiveComponents(frontend) {
  return normalizeComponents(getActivePage(frontend)?.components ?? []);
}

export function countAllComponents(frontend) {
  return (frontend.pages ?? []).reduce(
    (sum, p) => sum + (p.components?.length ?? 0),
    0
  );
}

export function updatePageComponents(frontend, pageId, components) {
  return {
    pages: (frontend.pages ?? []).map((p) =>
      p.id === pageId ? { ...p, components: normalizeComponents(components) } : p
    ),
  };
}

export function addPage(frontend, name) {
  const label =
    name ?? `페이지 ${(frontend.pages?.length ?? 0) + 1}`;
  const page = createPage(label);
  return {
    pages: [...(frontend.pages ?? []), page],
    activePageId: page.id,
    selectedComponentId: null,
  };
}

export function renamePage(frontend, pageId, name) {
  const trimmed = name.trim();
  if (!trimmed) return {};
  return {
    pages: (frontend.pages ?? []).map((p) =>
      p.id === pageId ? { ...p, name: trimmed } : p
    ),
  };
}

export function deletePage(frontend, pageId) {
  const pages = frontend.pages ?? [];
  if (pages.length <= 1) return {};
  const next = pages.filter((p) => p.id !== pageId);
  const activePageId =
    frontend.activePageId === pageId ? next[0].id : frontend.activePageId;
  return {
    pages: next,
    activePageId,
    selectedComponentId: null,
  };
}

export function setActivePage(frontend, pageId) {
  if (!(frontend.pages ?? []).some((p) => p.id === pageId)) return {};
  return {
    activePageId: pageId,
    selectedComponentId: null,
    selectedSubElementId: null,
  };
}

export function applyTemplateToActivePage(frontend, instance, templateId) {
  const pageId = frontend.activePageId ?? frontend.pages?.[0]?.id;
  if (!pageId) return {};
  return {
    pages: (frontend.pages ?? []).map((p) =>
      p.id === pageId
        ? { ...p, components: normalizeComponents(instance.components) }
        : p
    ),
    theme: instance.theme,
    fontId: instance.fontId,
    appliedTemplateId: templateId,
    designerTab: "canvas",
    selectedComponentId: null,
    propertiesOpen: false,
  };
}

export function getCanvasSize(device) {
  return device === "mobile" ? CANVAS_SIZES.mobile : CANVAS_SIZES.pc;
}
