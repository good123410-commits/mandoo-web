"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
} from "react";
import { createDefaultProject } from "@/lib/projectDefaults";
import { loadProject, saveProjectDebounced } from "@/lib/persistence";
import { createCanvasElement } from "@/lib/canvasTypes";
import {
  getActivePage,
  updatePageComponents,
  applyTemplateToActivePage,
} from "@/lib/frontendPages";
import {
  getCreatorTemplate,
  instantiateCreatorTemplate,
  CREATOR_TEMPLATES,
} from "@/lib/creatorTemplates";

const SUB_SIDEBAR_COLLAPSED_KEY = "mandooweb_sub_sidebar_collapsed";
export const LAST_WORKSPACE_PATH_KEY = "mandooweb_last_workspace_path";
export const SUB_SIDEBAR_MIN_WIDTH = 220;
export const SUB_SIDEBAR_MAX_WIDTH = 560;
export const SUB_SIDEBAR_DEFAULT_WIDTH = 260;

const WorkspaceContext = createContext(null);

export function WorkspaceProvider({ children }) {
  const [hydrated, setHydrated] = useState(false);
  const [project, setProject] = useState(createDefaultProject);
  const [activeSubPanel, setActiveSubPanel] = useState(null);
  const [subSidebarWidth, setSubSidebarWidth] = useState(
    SUB_SIDEBAR_DEFAULT_WIDTH
  );
  const [subSidebarCollapsed, setSubSidebarCollapsedState] = useState(false);
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState(null);
  const projectRef = useRef(project);

  projectRef.current = project;

  useEffect(() => {
    const saved = localStorage.getItem(SUB_SIDEBAR_COLLAPSED_KEY);
    if (saved === "1") setSubSidebarCollapsedState(true);
  }, []);

  const setSubSidebarCollapsed = useCallback((value) => {
    setSubSidebarCollapsedState(value);
    localStorage.setItem(SUB_SIDEBAR_COLLAPSED_KEY, value ? "1" : "0");
  }, []);

  const toggleSubSidebarCollapsed = useCallback(() => {
    setSubSidebarCollapsedState((c) => {
      const next = !c;
      localStorage.setItem(SUB_SIDEBAR_COLLAPSED_KEY, next ? "1" : "0");
      return next;
    });
  }, []);

  useEffect(() => {
    const loaded = loadProject();
    if (loaded) setProject(loaded);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveProjectDebounced(project);
    setLastSavedAt(new Date().toISOString());
  }, [project, hydrated]);

  const setProjectMeta = useCallback((patch) => {
    setProject((p) => ({
      ...p,
      ...patch,
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const updatePlanning = useCallback((patch) => {
    setProject((p) => ({
      ...p,
      planning: { ...p.planning, ...patch },
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const updateFrontend = useCallback((patch) => {
    setProject((p) => ({
      ...p,
      frontend: { ...p.frontend, ...patch },
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const updateBackend = useCallback((patch) => {
    setProject((p) => ({
      ...p,
      backend: { ...p.backend, ...patch },
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const openSubPanel = useCallback((panelId) => {
    setActiveSubPanel(panelId);
  }, []);

  const closeSubPanel = useCallback(() => {
    setActiveSubPanel(null);
  }, []);

  const dispatchPanelAction = useCallback((action, payload) => {
    const p = projectRef.current;

    switch (action) {
      case "load-template":
      case "load-document": {
        const newWorksheet = {
          id: `worksheet-${Date.now()}`,
          title: payload.title || "불러온 문서",
          content: payload.content,
        };
        setProject((prev) => ({
          ...prev,
          planning: {
            ...prev.planning,
            worksheets: [...prev.planning.worksheets, newWorksheet],
            activeWorksheetId: newWorksheet.id,
          },
          updatedAt: new Date().toISOString(),
        }));
        break;
      }
      case "folder-connect":
        setProjectMeta({ folderPath: `${payload.path} (연동됨)` });
        break;
      case "add-component": {
        const typeMap = {
          hero: "hero",
          card: "card",
          table: "card",
          footer: "footer",
          button: "button",
        };
        const canvasType = typeMap[payload.id] || "text";
        setProject((prev) => {
          const pageId = prev.frontend.activePageId ?? prev.frontend.pages?.[0]?.id;
          const active = getActivePage(prev.frontend);
          const count = active?.components?.length ?? 0;
          const el = createCanvasElement(canvasType, 40, 24 + count * 24);
          return {
            ...prev,
            frontend: {
              ...prev.frontend,
              ...updatePageComponents(prev.frontend, pageId, [
                ...(active?.components ?? []),
                el,
              ]),
              selectedComponentId: el.id,
            },
            updatedAt: new Date().toISOString(),
          };
        });
        break;
      }
      case "apply-layout": {
        const presets = {
          single: [
            ["header", 24, 24],
            ["hero", 24, 96],
            ["card", 24, 300],
            ["footer", 24, 440],
          ],
          sidebar: [
            ["header", 24, 24],
            ["card", 24, 96],
            ["card", 280, 96],
            ["footer", 24, 440],
          ],
        };
        const layout = presets[payload.id];
        if (layout) {
          setProject((prev) => {
            const pageId = prev.frontend.activePageId ?? prev.frontend.pages?.[0]?.id;
            const nextComponents = layout.map(([type, x, y], i) => {
              const el = createCanvasElement(type, x, y);
              return { ...el, id: Date.now() + i };
            });
            return {
              ...prev,
              frontend: {
                ...prev.frontend,
                ...updatePageComponents(prev.frontend, pageId, nextComponents),
                selectedComponentId: null,
              },
              updatedAt: new Date().toISOString(),
            };
          });
        }
        break;
      }
      case "update-theme":
        setProject((prev) => ({
          ...prev,
          frontend: {
            ...prev.frontend,
            theme: { ...prev.frontend.theme, ...payload },
          },
          updatedAt: new Date().toISOString(),
        }));
        break;
      case "update-naver-map":
        setProject((prev) => ({
          ...prev,
          frontend: {
            ...prev.frontend,
            naverMap: { ...prev.frontend.naverMap, ...payload },
          },
          updatedAt: new Date().toISOString(),
        }));
        break;
      case "add-schemas":
        setProject((prev) => {
          const existing = new Set(prev.backend.schemas.map((s) => s.name));
          const toAdd = payload
            .filter((table) => !existing.has(table.name))
            .map((table, index) => ({
              id: Date.now() + index,
              name: table.name,
              columns: table.cols,
            }));
          return {
            ...prev,
            backend: {
              ...prev.backend,
              schemas: [...prev.backend.schemas, ...toAdd],
            },
            updatedAt: new Date().toISOString(),
          };
        });
        break;
      case "update-auth-options":
        setProject((prev) => ({
          ...prev,
          backend: {
            ...prev.backend,
            authOptions: { ...prev.backend.authOptions, ...payload },
          },
          updatedAt: new Date().toISOString(),
        }));
        break;
      case "update-naver-api":
        setProject((prev) => ({
          ...prev,
          backend: {
            ...prev.backend,
            naverApi: { ...prev.backend.naverApi, ...payload },
          },
          updatedAt: new Date().toISOString(),
        }));
        break;
      case "sync-env-vars":
        setProject((prev) => ({
          ...prev,
          backend: { ...prev.backend, envVars: payload },
          updatedAt: new Date().toISOString(),
        }));
        break;
      case "open-template-market":
        setProject((prev) => ({
          ...prev,
          frontend: { ...prev.frontend, designerTab: "market" },
          updatedAt: new Date().toISOString(),
        }));
        break;
      case "apply-creator-template": {
        const tpl =
          payload.instance ??
          (payload.templateId
            ? instantiateCreatorTemplate(getCreatorTemplate(payload.templateId))
            : null);
        if (!tpl) break;
        setProject((prev) => ({
          ...prev,
          frontend: {
            ...prev.frontend,
            ...applyTemplateToActivePage(prev.frontend, tpl, tpl.appliedTemplateId),
          },
          updatedAt: new Date().toISOString(),
        }));
        break;
      }
      default:
        break;
    }
  }, [setProjectMeta]);

  return (
    <WorkspaceContext.Provider
      value={{
        hydrated,
        project,
        setProject,
        setProjectMeta,
        updatePlanning,
        updateFrontend,
        updateBackend,
        activeSubPanel,
        openSubPanel,
        closeSubPanel,
        dispatchPanelAction,
        subSidebarWidth,
        setSubSidebarWidth,
        subSidebarCollapsed,
        setSubSidebarCollapsed,
        toggleSubSidebarCollapsed,
        workspaceOpen,
        setWorkspaceOpen,
        lastSavedAt,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error("useWorkspace must be used within WorkspaceProvider");
  }
  return ctx;
}
