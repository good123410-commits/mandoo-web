"use client";
import DesignerDrawer from "@/components/frontend/DesignerDrawer"; // (경로는 프로젝트 구조에 맞게 확인해 주세요)
import { useState, useMemo, useCallback, useRef } from "react";
import { useWorkspace } from "@/components/workspace/WorkspaceContext";
import StageExportBar from "@/components/workspace/StageExportBar";
import CanvasPalette from "./CanvasPalette";
import VisualCanvas from "./VisualCanvas";
import PropertiesPanel from "./PropertiesPanel";
import TemplateMarketplace from "./TemplateMarketplace";
import DesignerDock from "./DesignerDock";
import ShortcutsModal from "./ShortcutsModal";
import CanvasContextMenu from "./CanvasContextMenu";
import PageTabs from "./PageTabs";
import AlignToolbar from "./AlignToolbar";
import {
  createCanvasElement,
  moveComponent,
  reorderComponentToTarget,
  updateComponent,
  updateComponentStyles,
} from "@/lib/canvasTypes";
import {
  updateSubElement,
  updateSubElementWithAutoFit,
  updateSubElementStylesWithAutoFit,
  addSubElement,
  deleteSubElement,
  duplicateSubElement,
  findSubElement,
} from "@/lib/subElements";
import {
  cloneComponent,
  cloneSubElement,
  setCanvasClipboard,
  getCanvasClipboard,
} from "@/lib/canvasClipboard";
import { useCanvasHistory } from "@/hooks/useCanvasHistory";
import { useDesignerShortcuts } from "@/hooks/useDesignerShortcuts";
import { useCanvasPanning } from "@/hooks/useCanvasPanning";
import {
  getEffectiveSelection,
  toggleSelection,
  selectAllComponentIds,
} from "@/lib/canvasSelection";
import {
  alignComponents,
  distributeComponents,
  getSelectionBounds,
} from "@/lib/canvasAlign";
import {
  groupComponents,
  ungroupComponents,
  getGroupMemberIds,
} from "@/lib/canvasGroups";
import {
  addPage,
  renamePage,
  deletePage,
  setActivePage,
  getActivePage,
  getActiveComponents,
  updatePageComponents,
  applyTemplateToActivePage,
} from "@/lib/frontendPages";
import {
  generateUiSpec,
  generateReactPage,
  generateCodePreview,
  generateFontCodeBundle,
} from "@/lib/codeGenerator";
import { getFontById } from "@/lib/fontCatalog";
import { downloadTextFile } from "@/lib/exportHub";
import {
  Layout,
  Monitor,
  Smartphone,
  Code,
  Eye,
  FileJson,
  Store,
  PenTool,
  PanelLeft,
  ChevronDown,
  ChevronUp,
  Keyboard,
} from "lucide-react";

export default function VisualDesigner() {
  const { project, updateFrontend, hydrated } = useWorkspace();
  const frontend = project.frontend;
  const {
    pages = [],
    activePageId,
    selectedDevice,
    theme,
    fontId = "pretendard",
    designerTab = "canvas",
    appliedTemplateId,
    paletteOpen = false,
    dockOpen = false,
    dockTab = null,
    codePanelOpen = false,
  } = frontend;
  const selectedId = frontend.selectedComponentId ?? null;
  const selectedSubId = frontend.selectedSubElementId ?? null;
  const selectedComponentIds = frontend.selectedComponentIds ?? [];
  const font = getFontById(fontId);

  const activePage = useMemo(() => getActivePage(frontend), [frontend]);
  const components = useMemo(() => getActiveComponents(frontend), [frontend]);

  const selectedElement = components.find((c) => c.id === selectedId) ?? null;
  const [codeTab, setCodeTab] = useState("preview");
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [contextMenu, setContextMenu] = useState(null);
  const liveCode = useMemo(() => generateCodePreview(project), [project]);

  const mousePosRef = useRef({ x: 80, y: 80 });
  const canvasFocusRef = useRef(null);
  const scrollRef = useRef(null);
  const dupPatternRef = useRef({ dx: 24, dy: 24 });
  const componentsRef = useRef(components);
  componentsRef.current = components;
  const { pushHistory, undo } = useCanvasHistory(activePageId, components);
  const { isSpacePanning } = useCanvasPanning(
    scrollRef,
    designerTab === "canvas" && hydrated,
  );

  const effectiveSelection = useMemo(
    () => getEffectiveSelection(selectedComponentIds, selectedId),
    [selectedComponentIds, selectedId],
  );

  const applyComponents = useCallback(
    (next, { recordHistory = true } = {}) => {
      componentsRef.current = next;
      if (recordHistory) pushHistory();
      const pageId = activePageId ?? pages[0]?.id;
      if (!pageId) return;
      updateFrontend(updatePageComponents(frontend, pageId, next));
    },
    [activePageId, frontend, pages, pushHistory, updateFrontend],
  );

  const liveUpdate = useCallback(
    (next) => applyComponents(next, { recordHistory: false }),
    [applyComponents],
  );

  const handleUndo = useCallback(() => {
    const prev = undo();
    if (!prev) return;
    const pageId = activePageId ?? pages[0]?.id;
    if (!pageId) return;
    updateFrontend(updatePageComponents(frontend, pageId, prev));
  }, [activePageId, frontend, pages, undo, updateFrontend]);

  const handleCopy = useCallback(() => {
    if (selectedSubId && selectedElement) {
      const sub = findSubElement(selectedElement, selectedSubId);
      if (sub)
        setCanvasClipboard({ kind: "sub", parentId: selectedId, data: sub });
      return;
    }

    const ids = getEffectiveSelection(selectedComponentIds, selectedId);
    if (ids.length > 1) {
      setCanvasClipboard({
        kind: "components",
        data: components.filter((c) => ids.includes(c.id)),
      });
      return;
    }

    if (selectedElement) {
      setCanvasClipboard({ kind: "component", data: selectedElement });
    }
  }, [
    components,
    selectedComponentIds,
    selectedElement,
    selectedId,
    selectedSubId,
  ]);

  const handlePaste = useCallback(() => {
    const item = getCanvasClipboard();
    if (!item) return;

    pushHistory();
    const anchor = mousePosRef.current ?? { x: 80, y: 80 };

    if (item.kind === "components" && Array.isArray(item.data)) {
      const bounds = getSelectionBounds(
        item.data,
        item.data.map((c) => c.id),
      );
      const cloned = item.data.map((c) => {
        const cl = cloneComponent(c, { x: 0, y: 0 });
        cl.x = Math.max(0, anchor.x + (c.x - (bounds?.minX ?? 0)));
        cl.y = Math.max(0, anchor.y + (c.y - (bounds?.minY ?? 0)));
        return cl;
      });
      applyComponents([...components, ...cloned], { recordHistory: false });
      const newIds = cloned.map((c) => c.id);
      updateFrontend({
        selectedComponentIds: newIds,
        selectedComponentId: newIds[0] ?? null,
        selectedSubElementId: null,
      });
      return;
    }

    if (item.kind === "component") {
      const cloned = cloneComponent(item.data, { x: 0, y: 0 });
      cloned.x = Math.max(0, anchor.x - cloned.width / 2);
      cloned.y = Math.max(0, anchor.y - 20);
      applyComponents([...components, cloned], { recordHistory: false });
      updateFrontend({
        selectedComponentId: cloned.id,
        selectedComponentIds: [cloned.id],
        selectedSubElementId: null,
      });
      return;
    }

    if (item.kind === "sub") {
      const targetParentId = selectedId ?? item.parentId;
      const parent = components.find((c) => c.id === targetParentId);
      if (!parent) return;

      const sub = cloneSubElement(item.data, { x: 0, y: 0 });
      sub.x = Math.max(8, anchor.x - parent.x - sub.width / 2);
      sub.y = Math.max(8, anchor.y - parent.y - 10);

      const next = components.map((c) =>
        c.id === parent.id
          ? { ...c, children: [...(c.children ?? []), sub] }
          : c,
      );
      applyComponents(next, { recordHistory: false });
      updateFrontend({
        selectedComponentId: parent.id,
        selectedComponentIds: [parent.id],
        selectedSubElementId: sub.id,
      });
    }
  }, [applyComponents, components, pushHistory, selectedId, updateFrontend]);

  const handleDuplicateComponent = useCallback(
    (source) => {
      pushHistory();
      const cloned = cloneComponent(source, { x: 0, y: 0 });
      applyComponents([...components, cloned], { recordHistory: false });
      updateFrontend({
        selectedComponentId: cloned.id,
        selectedComponentIds: [cloned.id],
        selectedSubElementId: null,
      });
      return cloned;
    },
    [applyComponents, components, pushHistory, updateFrontend],
  );

  const handleDuplicateSub = useCallback(
    (componentId, subId) => {
      pushHistory();
      const next = duplicateSubElement(components, componentId, subId, {
        x: 0,
        y: 0,
      });
      const comp = next.find((c) => c.id === componentId);
      const newSub = comp?.children?.slice(-1)[0];
      if (!newSub) return null;
      applyComponents(next, { recordHistory: false });
      updateFrontend({
        selectedComponentId: componentId,
        selectedSubElementId: newSub.id,
      });
      return { componentId, subId: newSub.id, component: comp };
    },
    [applyComponents, components, pushHistory, updateFrontend],
  );

  const handleDuplicatePattern = useCallback(() => {
    const ids = getEffectiveSelection(selectedComponentIds, selectedId);
    if (ids.length === 0) return;

    pushHistory();
    const { dx, dy } = dupPatternRef.current;
    const cloned = ids
      .map((id) => {
        const src = components.find((c) => c.id === id);
        return src ? cloneComponent(src, { x: dx, y: dy }) : null;
      })
      .filter(Boolean);

    if (cloned.length === 0) return;

    applyComponents([...components, ...cloned], { recordHistory: false });
    const newIds = cloned.map((c) => c.id);
    updateFrontend({
      selectedComponentIds: newIds,
      selectedComponentId: newIds[0],
      selectedSubElementId: null,
    });
  }, [
    applyComponents,
    components,
    pushHistory,
    selectedComponentIds,
    selectedId,
    updateFrontend,
  ]);

  const handleMoveComplete = useCallback(({ from, to, altDuplicate }) => {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    if (dx !== 0 || dy !== 0) {
      dupPatternRef.current = { dx, dy };
    } else if (altDuplicate) {
      dupPatternRef.current = { dx: 24, dy: 24 };
    }
  }, []);

  const handleGroup = useCallback(() => {
    const ids = getEffectiveSelection(selectedComponentIds, selectedId);
    if (ids.length < 2) return;
    pushHistory();
    applyComponents(groupComponents(components, ids), { recordHistory: false });
  }, [
    applyComponents,
    components,
    pushHistory,
    selectedComponentIds,
    selectedId,
  ]);

  const handleUngroup = useCallback(() => {
    const ids = getEffectiveSelection(selectedComponentIds, selectedId);
    if (ids.length === 0) return;
    pushHistory();
    applyComponents(ungroupComponents(components, ids), {
      recordHistory: false,
    });
  }, [
    applyComponents,
    components,
    pushHistory,
    selectedComponentIds,
    selectedId,
  ]);

  const handleSelectAll = useCallback(() => {
    const ids = selectAllComponentIds(components);
    updateFrontend({
      selectedComponentIds: ids,
      selectedComponentId: ids[0] ?? null,
      selectedSubElementId: null,
    });
  }, [components, updateFrontend]);

  const handleDeleteSelected = useCallback(() => {
    if (selectedSubId && selectedId) {
      pushHistory();
      applyComponents(deleteSubElement(components, selectedId, selectedSubId), {
        recordHistory: false,
      });
      updateFrontend({ selectedSubElementId: null });
      return;
    }

    const ids = getEffectiveSelection(selectedComponentIds, selectedId);
    if (ids.length === 0) return;

    pushHistory();
    applyComponents(
      components.filter((c) => !ids.includes(c.id)),
      { recordHistory: false },
    );
    updateFrontend({
      selectedComponentId: null,
      selectedSubElementId: null,
      selectedComponentIds: [],
    });
  }, [
    applyComponents,
    components,
    pushHistory,
    selectedComponentIds,
    selectedId,
    selectedSubId,
    updateFrontend,
  ]);

  const handleAlign = useCallback(
    (mode) => {
      const ids = getEffectiveSelection(selectedComponentIds, selectedId);
      if (ids.length < 2) return;
      pushHistory();
      let next = components;
      if (mode === "distributeH")
        next = distributeComponents(components, ids, "h");
      else if (mode === "distributeV")
        next = distributeComponents(components, ids, "v");
      else next = alignComponents(components, ids, mode);
      applyComponents(next, { recordHistory: false });
    },
    [
      applyComponents,
      components,
      pushHistory,
      selectedComponentIds,
      selectedId,
    ],
  );

  const resolveMoveIds = useCallback(
    (id) => {
      const sel = getEffectiveSelection(selectedComponentIds, selectedId);
      if (sel.length > 1 && sel.includes(id)) return sel;
      return getGroupMemberIds(components, id);
    },
    [components, selectedComponentIds, selectedId],
  );

  const handleBatchPositionChange = useCallback(
    (updates) => {
      const current = componentsRef.current;
      const next = current.map((c) =>
        updates[c.id] ? { ...c, ...updates[c.id] } : c,
      );
      componentsRef.current = next;
      liveUpdate(next);
    },
    [liveUpdate],
  );

  useDesignerShortcuts({
    enabled: designerTab === "canvas" && hydrated,
    onUndo: handleUndo,
    onCopy: handleCopy,
    onPaste: handlePaste,
    onGroup: handleGroup,
    onUngroup: handleUngroup,
    onSelectAll: handleSelectAll,
    onDelete: handleDeleteSelected,
    onDuplicatePattern: handleDuplicatePattern,
  });

  const openDock = useCallback(
    (tab = "elements") => {
      updateFrontend({ dockOpen: true, dockTab: tab });
    },
    [updateFrontend],
  );

  const handleDockTabClick = useCallback(
    (tab) => {
      if (dockOpen && dockTab === tab) {
        updateFrontend({ dockOpen: false, dockTab: null });
      } else {
        updateFrontend({ dockOpen: true, dockTab: tab });
      }
    },
    [dockOpen, dockTab, updateFrontend],
  );

  const handleContextMenuOpen = useCallback(
    (e, { componentId = null, subId = null } = {}) => {
      e.preventDefault();
      if (componentId != null) {
        updateFrontend({
          selectedComponentId: componentId,
          selectedComponentIds: [componentId],
          selectedSubElementId: subId,
        });
      }
      setContextMenu({
        x: e.clientX,
        y: e.clientY,
        hasSelection: componentId != null,
        hasSub: subId != null,
      });
    },
    [updateFrontend],
  );

  const handleAdd = (type, x, y) => {
    const el = createCanvasElement(
      type,
      x ?? 24,
      y ?? 24 + components.length * 20,
    );
    applyComponents([...components, el]);
    updateFrontend({
      selectedComponentId: el.id,
      selectedComponentIds: [el.id],
      selectedSubElementId: null,
    });
  };

  const handleSelect = useCallback(
    (id, subId = null, opts = {}) => {
      if (subId != null && id != null) {
        updateFrontend({
          selectedComponentId: id,
          selectedComponentIds: [id],
          selectedSubElementId: subId,
        });
        return;
      }

      if (id == null) {
        updateFrontend({
          selectedComponentId: null,
          selectedSubElementId: null,
          selectedComponentIds: [],
        });
        return;
      }

      const multi = opts.multi;
      const nextIds = toggleSelection(selectedComponentIds, id, multi);
      updateFrontend({
        selectedComponentId: id,
        selectedSubElementId: null,
        selectedComponentIds: nextIds,
      });
    },
    [selectedComponentIds, updateFrontend],
  );

  const handleSelectSub = useCallback(
    (subId) => {
      if (!selectedId) return;
      updateFrontend({
        selectedSubElementId: subId,
      });
    },
    [selectedId, updateFrontend],
  );

  const handleDelete = useCallback(
    (id) => {
      applyComponents(components.filter((c) => c.id !== id));
      if (selectedId === id || selectedComponentIds.includes(id)) {
        const remaining = selectedComponentIds.filter((sid) => sid !== id);
        updateFrontend({
          selectedComponentId: remaining[0] ?? null,
          selectedComponentIds: remaining,
          selectedSubElementId: null,
        });
      }
    },
    [
      applyComponents,
      components,
      selectedComponentIds,
      selectedId,
      updateFrontend,
    ],
  );

  const handleAddSub = useCallback(
    (componentId, subType) => {
      const next = addSubElement(components, componentId, subType);
      applyComponents(next);
      const added = next
        .find((c) => c.id === componentId)
        ?.children?.slice(-1)[0];
      updateFrontend({
        selectedComponentId: componentId,
        selectedSubElementId: added?.id ?? null,
      });
    },
    [applyComponents, components, updateFrontend],
  );

  const handleDeleteSub = useCallback(
    (componentId, subId) => {
      applyComponents(deleteSubElement(components, componentId, subId));
      if (selectedSubId === subId) {
        updateFrontend({ selectedSubElementId: null });
      }
    },
    [applyComponents, components, selectedSubId, updateFrontend],
  );

  const handleApplyTemplate = (instance, templateId) => {
    updateFrontend(applyTemplateToActivePage(frontend, instance, templateId));
  };

  if (!hydrated) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-500 text-sm">
        워크스페이스 불러오는 중...
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full min-h-0 bg-[#0a0a0c]">
      {/* Toolbar */}
      <div className="shrink-0 flex flex-wrap items-center gap-2 px-3 py-2 border-b border-gray-800 bg-gray-900/90 backdrop-blur">
        <div className="inline-flex items-center gap-2 px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 text-[10px] font-medium border border-amber-500/20">
          2단계
        </div>

        <div className="flex gap-0.5 p-0.5 bg-gray-950 rounded-lg border border-gray-800">
          <button
            type="button"
            onClick={() => updateFrontend({ designerTab: "canvas" })}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
              designerTab === "canvas"
                ? "bg-orange-500 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <PenTool size={12} />
            캔버스
          </button>
          <button
            type="button"
            onClick={() => updateFrontend({ designerTab: "market" })}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
              designerTab === "market"
                ? "bg-orange-500 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Store size={12} />
            마켓
          </button>
        </div>

        {designerTab === "canvas" && (
          <>
            <div className="w-px h-5 bg-gray-800 hidden sm:block" />
            <button
              type="button"
              onClick={() => updateFrontend({ paletteOpen: !paletteOpen })}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-all ${
                paletteOpen
                  ? "bg-orange-500/20 border-orange-500/40 text-orange-300"
                  : "bg-gray-800 border-gray-700 text-gray-300 hover:text-white"
              }`}
            >
              <PanelLeft size={13} />
              <span className="hidden sm:inline">팔레트</span>
            </button>
            <button
              type="button"
              onClick={() => setShortcutsOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border bg-gray-800 border-gray-700 text-gray-300 hover:text-white transition-all"
            >
              <Keyboard size={13} />
              <span className="hidden sm:inline">단축키</span>
            </button>
          </>
        )}

        <div className="flex-1" />

        <div className="flex flex-wrap items-center gap-1.5">
          {designerTab === "canvas" && (
            <div className="flex bg-gray-950 p-0.5 rounded-lg border border-gray-800">
              <button
                type="button"
                onClick={() => updateFrontend({ selectedDevice: "pc" })}
                className={`flex items-center gap-1 px-2 py-1 rounded-md text-[10px] ${
                  selectedDevice === "pc"
                    ? "bg-orange-500 text-white"
                    : "text-gray-400"
                }`}
              >
                <Monitor size={12} /> PC
              </button>
              <button
                type="button"
                onClick={() => updateFrontend({ selectedDevice: "mobile" })}
                className={`flex items-center gap-1 px-2 py-1 rounded-md text-[10px] ${
                  selectedDevice === "mobile"
                    ? "bg-orange-500 text-white"
                    : "text-gray-400"
                }`}
              >
                <Smartphone size={12} /> Mobile
              </button>
            </div>
          )}
          <StageExportBar stage="frontend" />
          <button
            type="button"
            onClick={() =>
              downloadTextFile(
                "ui-spec.json",
                generateUiSpec(project),
                "application/json",
              )
            }
            className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-[10px] font-medium bg-gray-800 text-gray-200 border border-gray-700"
          >
            <FileJson size={12} />
            JSON
          </button>
          <button
            type="button"
            onClick={() =>
              downloadTextFile(
                "GeneratedCanvasPage.jsx",
                generateReactPage(project),
                "text/plain",
              )
            }
            className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-[10px] font-semibold bg-orange-500 hover:bg-orange-600 text-white"
          >
            <Code size={12} />
            추출
          </button>
        </div>
      </div>

      {designerTab === "market" ? (
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <TemplateMarketplace
            onApply={handleApplyTemplate}
            appliedTemplateId={appliedTemplateId}
          />
        </div>
      ) : (
        <div className="relative flex-1 min-h-0 flex flex-col">
          <div className="relative flex-1 min-h-0 overflow-hidden">
            <DesignerDrawer
              side="left"
              open={paletteOpen}
              onClose={() => updateFrontend({ paletteOpen: false })}
              title="컴포넌트 팔레트"
              icon={Layout}
              width={280}
            >
              <CanvasPalette onAdd={(type) => handleAdd(type)} />
            </DesignerDrawer>

            <div className="flex flex-1 min-h-0 min-w-0">
              <div className="flex-1 min-w-0 flex flex-col overflow-hidden">
                {/* Expanded canvas workspace */}
                <div className="flex flex-1 flex-col overflow-hidden min-h-0">
                  <div className="shrink-0 flex flex-wrap items-center gap-3 px-3 py-1.5 border-b border-gray-800/50 bg-gray-900/30">
                    <span className="text-[10px] text-gray-500">
                      {activePage?.name ?? "페이지"} · {components.length}개 ·
                      우클릭 속성 · Space 패닝
                    </span>
                    <AlignToolbar
                      count={effectiveSelection.length}
                      onAlign={handleAlign}
                      inline
                    />
                    <span className="ml-auto text-[10px] font-mono text-orange-400/70">
                      {theme.primary}
                    </span>
                  </div>

                  <div
                    ref={scrollRef}
                    className="flex-1 overflow-auto bg-[#141416]"
                  >
                    <div className="min-w-full min-h-full flex items-start justify-center p-4 md:p-8">
                      <VisualCanvas
                        components={components}
                        selectedId={selectedId}
                        selectedIds={selectedComponentIds}
                        selectedSubId={selectedSubId}
                        device={selectedDevice}
                        fontFamily={font.fontFamily}
                        canvasFocusRef={canvasFocusRef}
                        isSpacePanning={isSpacePanning}
                        resolveMoveIds={resolveMoveIds}
                        onMoveComplete={handleMoveComplete}
                        onMousePosition={(pos) => {
                          mousePosRef.current = pos;
                        }}
                        onInteractionStart={pushHistory}
                        onSelect={handleSelect}
                        onDrop={(type, x, y) => handleAdd(type, x, y)}
                        onBatchPositionChange={handleBatchPositionChange}
                        onResizeChange={(id, size) =>
                          liveUpdate(updateComponent(components, id, size))
                        }
                        onReorderToTarget={(dragId, targetId) =>
                          liveUpdate(
                            reorderComponentToTarget(
                              components,
                              dragId,
                              targetId,
                            ),
                          )
                        }
                        onDelete={handleDelete}
                        onSubPositionChange={(compId, subId, pos) =>
                          liveUpdate(
                            updateSubElement(components, compId, subId, pos),
                          )
                        }
                        onSubResizeChange={(compId, subId, size) =>
                          liveUpdate(
                            updateSubElement(components, compId, subId, size),
                          )
                        }
                        onSubDelete={handleDeleteSub}
                        onDuplicateComponent={handleDuplicateComponent}
                        onDuplicateSub={handleDuplicateSub}
                        onCanvasContextMenu={(e) =>
                          handleContextMenuOpen(e, {})
                        }
                        onElementContextMenu={(e, componentId) =>
                          handleContextMenuOpen(e, { componentId })
                        }
                        onSubContextMenu={(e, componentId, subId) =>
                          handleContextMenuOpen(e, { componentId, subId })
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>

              <DesignerDock
                activeTab={dockTab}
                dockOpen={dockOpen}
                onTabClick={handleDockTabClick}
                onClose={() =>
                  updateFrontend({ dockOpen: false, dockTab: null })
                }
              >
                <PropertiesPanel
                  view={dockTab ?? "elements"}
                  element={
                    effectiveSelection.length === 1 ? selectedElement : null
                  }
                  multiSelectCount={effectiveSelection.length}
                  selectedSubId={selectedSubId}
                  fontId={fontId}
                  onFontChange={(id) => updateFrontend({ fontId: id })}
                  onUpdate={(id, patch) =>
                    applyComponents(updateComponent(components, id, patch))
                  }
                  onUpdateStyle={(id, stylePatch) =>
                    applyComponents(
                      updateComponentStyles(components, id, stylePatch),
                    )
                  }
                  onDelete={handleDelete}
                  onMove={(id, dir) =>
                    applyComponents(moveComponent(components, id, dir))
                  }
                  onUpdateSub={(compId, subId, patch) =>
                    applyComponents(
                      updateSubElementWithAutoFit(
                        components,
                        compId,
                        subId,
                        patch,
                        font.fontFamily,
                      ),
                    )
                  }
                  onUpdateSubStyle={(compId, subId, stylePatch) =>
                    applyComponents(
                      updateSubElementStylesWithAutoFit(
                        components,
                        compId,
                        subId,
                        stylePatch,
                        font.fontFamily,
                      ),
                    )
                  }
                  onDeleteSub={handleDeleteSub}
                  onAddSub={handleAddSub}
                  onSelectSub={handleSelectSub}
                  onAlign={handleAlign}
                />
              </DesignerDock>
            </div>

            <ShortcutsModal
              open={shortcutsOpen}
              onClose={() => setShortcutsOpen(false)}
            />
            <CanvasContextMenu
              state={contextMenu}
              onClose={() => setContextMenu(null)}
              onOpenDock={(tab) => {
                if (tab === "palette") {
                  updateFrontend({ paletteOpen: true });
                } else {
                  openDock(tab);
                }
                setContextMenu(null);
              }}
              onDelete={() => {
                handleDeleteSelected();
                setContextMenu(null);
              }}
              onDuplicate={
                selectedId
                  ? () => {
                      handleDuplicatePattern();
                      setContextMenu(null);
                    }
                  : undefined
              }
            />
          </div>

          {/* Figma-style page tabs */}
          <PageTabs
            pages={pages}
            activePageId={activePageId}
            onSelect={(id) => updateFrontend(setActivePage(frontend, id))}
            onAdd={() => updateFrontend(addPage(frontend))}
            onRename={(id, name) =>
              updateFrontend(renamePage(frontend, id, name))
            }
            onDelete={(id) => updateFrontend(deletePage(frontend, id))}
          />

          {/* Code panel */}
          <div className="shrink-0 border-t border-gray-800 bg-gray-900/90">
            <button
              type="button"
              onClick={() => updateFrontend({ codePanelOpen: !codePanelOpen })}
              className="w-full flex items-center justify-between px-4 py-2 text-left hover:bg-gray-800/50 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Eye size={13} className="text-emerald-400" />
                <span className="text-[11px] font-bold text-white">
                  Code Generation Engine
                </span>
                <span className="text-[10px] text-gray-500 hidden sm:inline">
                  · {pages.length} pages · 실시간 반영
                </span>
              </div>
              {codePanelOpen ? (
                <ChevronDown size={14} className="text-gray-500" />
              ) : (
                <ChevronUp size={14} className="text-gray-500" />
              )}
            </button>

            {codePanelOpen && (
              <div className="border-t border-gray-800">
                <div className="flex items-center gap-1 px-4 py-2 border-b border-gray-800/60">
                  {[
                    { id: "preview", label: "React/Tailwind" },
                    { id: "json", label: "JSON Spec" },
                    { id: "font", label: "Font-to-Code" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCodeTab(tab.id)}
                      className={`px-2.5 py-1 rounded-md text-[10px] font-medium ${
                        codeTab === tab.id
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "text-gray-500 hover:text-gray-300"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <pre className="p-4 text-[11px] font-mono text-gray-300 bg-gray-950 max-h-44 overflow-auto leading-relaxed">
                  {codeTab === "preview" && liveCode}
                  {codeTab === "json" && generateUiSpec(project)}
                  {codeTab === "font" && generateFontCodeBundle(project)}
                </pre>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
