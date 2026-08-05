"use client";

import { useRef, useCallback, useState, useEffect } from "react";
import CanvasElementView from "./CanvasElementView";
import SnapGuides from "./SnapGuides";
import CanvasAnimationStyles from "./CanvasAnimationStyles";
import { getVisualOrder } from "@/lib/canvasTypes";
import { getCanvasSize } from "@/lib/frontendPages";
import { snapPosition } from "@/lib/canvasSnap";

const MIN_WIDTH = 48;
const MIN_HEIGHT = 28;

export default function VisualCanvas({
  components,
  selectedId,
  selectedIds = [],
  selectedSubId,
  device,
  fontFamily,
  onSelect,
  onDrop,
  onBatchPositionChange,
  onResizeChange,
  onReorderToTarget,
  onDelete,
  onSubPositionChange,
  onSubResizeChange,
  onSubDelete,
  onDuplicateComponent,
  onDuplicateSub,
  onMousePosition,
  canvasFocusRef,
  onInteractionStart,
  resolveMoveIds,
  onMoveComplete,
  isSpacePanning,
  onElementContextMenu,
  onSubContextMenu,
  onCanvasContextMenu,
}) {
  const canvasRef = useRef(null);
  const dragRef = useRef(null);
  const componentsRef = useRef(components);
  componentsRef.current = components;
  const [dragState, setDragState] = useState(null);
  const [snapGuides, setSnapGuides] = useState([]);

  const effectiveSelectedIds =
    selectedIds.length > 0 ? selectedIds : selectedId ? [selectedId] : [];

  useEffect(() => {
    if (canvasFocusRef) canvasFocusRef.current = canvasRef.current;
  }, [canvasFocusRef]);

  const trackMouse = useCallback(
    (e) => {
      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return;
      onMousePosition?.({
        x: Math.max(0, e.clientX - rect.left),
        y: Math.max(0, e.clientY - rect.top),
      });
    },
    [onMousePosition]
  );

  const { width: canvasWidth, minHeight: canvasMinHeight } = getCanvasSize(device);

  const getDropPosition = useCallback((clientX, clientY) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return { x: 24, y: 24 };
    return {
      x: Math.max(8, Math.min(clientX - rect.left, rect.width - 80)),
      y: Math.max(8, clientY - rect.top),
    };
  }, []);

  const getCanvasY = useCallback((clientY) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return 0;
    return clientY - rect.top;
  }, []);

  const findReorderTarget = useCallback(
    (dragId, clientY) => {
      const y = getCanvasY(clientY);
      const order = getVisualOrder(components).filter((c) => c.id !== dragId);
      if (order.length === 0) return null;

      for (const el of order) {
        const mid = el.y + (el.height ?? 48) / 2;
        if (y < mid) return el.id;
      }
      return order[order.length - 1].id;
    },
    [components, getCanvasY]
  );

  const endDrag = useCallback(() => {
    dragRef.current = null;
    setDragState(null);
    setSnapGuides([]);
  }, []);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const type = e.dataTransfer.getData("application/canvas-type");
    if (!type) return;
    const pos = getDropPosition(e.clientX, e.clientY);
    onDrop(type, pos.x, pos.y);
  };

  const handleMoveStart = (e, id) => {
    if (e.button !== 0) return;
    if (isSpacePanning?.() || e.getModifierState?.("Space")) return;
    e.preventDefault();
    let el = components.find((c) => c.id === id);
    if (!el) return;

    let dragId = id;
    let altDuplicate = false;

    if (e.altKey && onDuplicateComponent) {
      const dup = onDuplicateComponent(el);
      if (dup) {
        dragId = dup.id;
        el = dup;
        altDuplicate = true;
      }
    } else {
      onInteractionStart?.();
    }

    let moveIds = [dragId];
    if (!altDuplicate) {
      moveIds = resolveMoveIds?.(dragId) ?? [dragId];
    }
    const origins = {};
    moveIds.forEach((mid) => {
      if (mid === dragId && altDuplicate) {
        origins[mid] = { x: el.x, y: el.y };
        return;
      }
      const c = components.find((x) => x.id === mid);
      if (c) origins[mid] = { x: c.x, y: c.y };
    });

    dragRef.current = {
      mode: "move",
      id: dragId,
      moveIds,
      origins,
      startX: e.clientX,
      startY: e.clientY,
      origX: el.x,
      origY: el.y,
      altDuplicate,
    };
    setDragState({ id: dragId, mode: "move" });

    const handlePointerMove = (ev) => {
      if (!dragRef.current || dragRef.current.mode !== "move") return;
      const dx = ev.clientX - dragRef.current.startX;
      const dy = ev.clientY - dragRef.current.startY;
      const rawX = Math.max(0, dragRef.current.origX + dx);
      const rawY = Math.max(0, dragRef.current.origY + dy);

      const moving =
        componentsRef.current.find((c) => c.id === dragRef.current.id) ?? el;
      const snapped = snapPosition(
        moving,
        { x: rawX, y: rawY },
        componentsRef.current,
        dragRef.current.moveIds,
        canvasWidth
      );
      setSnapGuides(snapped.guides);

      const snapDx = snapped.x - dragRef.current.origX;
      const snapDy = snapped.y - dragRef.current.origY;

      const updates = {};
      dragRef.current.moveIds.forEach((mid) => {
        const o = dragRef.current.origins[mid];
        if (!o) return;
        updates[mid] = {
          x: Math.max(0, o.x + snapDx),
          y: Math.max(0, o.y + snapDy),
        };
      });
      dragRef.current.lastSnapped = { x: snapped.x, y: snapped.y };
      onBatchPositionChange?.(updates);
    };

    const handlePointerUp = () => {
      document.removeEventListener("mousemove", handlePointerMove);
      document.removeEventListener("mouseup", handlePointerUp);
      if (dragRef.current?.mode === "move") {
        onMoveComplete?.({
          id: dragRef.current.id,
          from: { x: dragRef.current.origX, y: dragRef.current.origY },
          to: dragRef.current.lastSnapped ?? {
            x: dragRef.current.origX,
            y: dragRef.current.origY,
          },
          altDuplicate: dragRef.current.altDuplicate,
        });
      }
      endDrag();
    };

    document.addEventListener("mousemove", handlePointerMove);
    document.addEventListener("mouseup", handlePointerUp);
  };

  const handleResizeStart = (e, id, direction) => {
    if (e.button !== 0) return;
    if (isSpacePanning?.() || e.getModifierState?.("Space")) return;
    e.preventDefault();
    e.stopPropagation();
    const el = components.find((c) => c.id === id);
    if (!el) return;

    onInteractionStart?.();

    dragRef.current = {
      mode: "resize",
      id,
      direction,
      startX: e.clientX,
      startY: e.clientY,
      origW: el.width,
      origH: el.height,
      origX: el.x,
    };
    setDragState({ id, mode: "resize" });

    const handlePointerMove = (ev) => {
      if (!dragRef.current || dragRef.current.mode !== "resize") return;
      const dx = ev.clientX - dragRef.current.startX;
      const dy = ev.clientY - dragRef.current.startY;
      const { direction: dir, origW, origH } = dragRef.current;
      const patch = {};

      if (dir === "e" || dir === "se") {
        patch.width = Math.max(
          MIN_WIDTH,
          Math.min(canvasWidth - dragRef.current.origX, origW + dx)
        );
      }
      if (dir === "s" || dir === "se") {
        patch.height = Math.max(MIN_HEIGHT, origH + dy);
      }

      onResizeChange(dragRef.current.id, patch);
    };

    const handlePointerUp = () => {
      document.removeEventListener("mousemove", handlePointerMove);
      document.removeEventListener("mouseup", handlePointerUp);
      endDrag();
    };

    document.addEventListener("mousemove", handlePointerMove);
    document.addEventListener("mouseup", handlePointerUp);
  };

  const handleReorderStart = (e, id) => {
    if (e.button !== 0) return;
    if (isSpacePanning?.() || e.getModifierState?.("Space")) return;
    e.preventDefault();
    e.stopPropagation();

    onInteractionStart?.();

    dragRef.current = { mode: "reorder", id };
    setDragState({ id, mode: "reorder", hoverTargetId: null });

    const handlePointerMove = (ev) => {
      if (!dragRef.current || dragRef.current.mode !== "reorder") return;
      const hoverTargetId = findReorderTarget(dragRef.current.id, ev.clientY);
      setDragState({
        id: dragRef.current.id,
        mode: "reorder",
        hoverTargetId,
      });
    };

    const handlePointerUp = (ev) => {
      document.removeEventListener("mousemove", handlePointerMove);
      document.removeEventListener("mouseup", handlePointerUp);
      if (dragRef.current?.mode === "reorder") {
        const targetId = findReorderTarget(dragRef.current.id, ev.clientY);
        if (targetId && targetId !== dragRef.current.id) {
          onReorderToTarget(dragRef.current.id, targetId);
        }
      }
      endDrag();
    };

    document.addEventListener("mousemove", handlePointerMove);
    document.addEventListener("mouseup", handlePointerUp);
  };

  const handleSubMoveStart = (e, componentId, subId) => {
    if (e.button !== 0) return;
    if (isSpacePanning?.() || e.getModifierState?.("Space")) return;
    e.preventDefault();
    e.stopPropagation();
    const comp = components.find((c) => c.id === componentId);
    let sub = comp?.children?.find((s) => s.id === subId);
    if (!sub || !comp) return;

    let dragSubId = subId;
    let dragComp = comp;

    if (e.altKey && onDuplicateSub) {
      const result = onDuplicateSub(componentId, subId);
      if (result) {
        dragSubId = result.subId;
        dragComp = result.component;
        sub = dragComp.children?.find((s) => s.id === dragSubId);
        if (!sub) return;
      }
    } else {
      onInteractionStart?.();
    }

    dragRef.current = {
      mode: "subMove",
      componentId: dragComp.id,
      subId: dragSubId,
      startX: e.clientX,
      startY: e.clientY,
      origX: sub.x,
      origY: sub.y,
      maxX: dragComp.width - sub.width,
      maxY: dragComp.height - sub.height,
    };

    const handlePointerMove = (ev) => {
      if (!dragRef.current || dragRef.current.mode !== "subMove") return;
      const dx = ev.clientX - dragRef.current.startX;
      const dy = ev.clientY - dragRef.current.startY;
      onSubPositionChange(dragRef.current.componentId, dragRef.current.subId, {
        x: Math.max(0, Math.min(dragRef.current.maxX, dragRef.current.origX + dx)),
        y: Math.max(0, Math.min(dragRef.current.maxY, dragRef.current.origY + dy)),
      });
    };

    const handlePointerUp = () => {
      document.removeEventListener("mousemove", handlePointerMove);
      document.removeEventListener("mouseup", handlePointerUp);
      endDrag();
    };

    document.addEventListener("mousemove", handlePointerMove);
    document.addEventListener("mouseup", handlePointerUp);
  };

  const handleSubResizeStart = (e, componentId, subId, direction) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    const comp = components.find((c) => c.id === componentId);
    const sub = comp?.children?.find((s) => s.id === subId);
    if (!sub || !comp) return;

    onInteractionStart?.();

    dragRef.current = {
      mode: "subResize",
      componentId,
      subId,
      direction,
      startX: e.clientX,
      startY: e.clientY,
      origW: sub.width,
      origH: sub.height,
      origX: sub.x,
      maxW: comp.width - sub.x,
    };

    const handlePointerMove = (ev) => {
      if (!dragRef.current || dragRef.current.mode !== "subResize") return;
      const dx = ev.clientX - dragRef.current.startX;
      const dy = ev.clientY - dragRef.current.startY;
      const patch = {};
      if (direction === "se" || direction === "e") {
        patch.width = Math.max(20, Math.min(dragRef.current.maxW, dragRef.current.origW + dx));
      }
      if (direction === "se" || direction === "s") {
        patch.height = Math.max(16, dragRef.current.origH + dy);
      }
      onSubResizeChange(dragRef.current.componentId, dragRef.current.subId, patch);
    };

    const handlePointerUp = () => {
      document.removeEventListener("mousemove", handlePointerMove);
      document.removeEventListener("mouseup", handlePointerUp);
      endDrag();
    };

    document.addEventListener("mousemove", handlePointerMove);
    document.addEventListener("mouseup", handlePointerUp);
  };

  return (
    <div
      ref={canvasRef}
      tabIndex={0}
      role="application"
      aria-label="UI 디자인 캔버스"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onMouseMove={trackMouse}
      onMouseDown={(e) => {
        if (isSpacePanning?.() || e.getModifierState?.("Space")) return;
        canvasRef.current?.focus({ preventScroll: true });
        trackMouse(e);
      }}
      onClick={(e) => {
        if (e.target === canvasRef.current) onSelect(null, null);
      }}
      onContextMenu={(e) => {
        if (e.target === canvasRef.current) {
          e.preventDefault();
          onCanvasContextMenu?.(e);
        }
      }}
      className="relative shrink-0 bg-white rounded-lg overflow-visible shadow-2xl shadow-black/40 ring-1 ring-gray-200/10 outline-none focus:ring-2 focus:ring-orange-500/30"
      style={{
        width: canvasWidth,
        minHeight: canvasMinHeight,
        fontFamily: fontFamily || undefined,
        backgroundImage:
          "linear-gradient(rgba(0,0,0,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,.035) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <CanvasAnimationStyles />
      <SnapGuides
        guides={snapGuides}
        canvasWidth={canvasWidth}
        canvasHeight={canvasMinHeight}
      />

      {components.length === 0 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 pointer-events-none">
          <p className="text-sm font-medium">캔버스가 비어 있습니다</p>
          <p className="text-xs mt-1 opacity-70">
            팔레트에서 드래그하거나 + 페이지 탭으로 작업창을 추가하세요
          </p>
        </div>
      )}

      {components.map((el, index) => (
        <CanvasElementView
          key={el.id}
          element={el}
          index={index}
          selected={effectiveSelectedIds.includes(el.id)}
          isPrimary={selectedId === el.id}
          multiSelected={effectiveSelectedIds.length > 1}
          selectedSubId={selectedId === el.id ? selectedSubId : null}
          isDragging={dragState?.id === el.id && dragState?.mode !== "subMove"}
          isResizing={dragState?.mode === "resize" && dragState?.id === el.id}
          isReorderTarget={
            dragState?.mode === "reorder" &&
            dragState?.hoverTargetId === el.id &&
            dragState?.id !== el.id
          }
          onSelect={onSelect}
          onSelectSub={(compId, subId, opts) => onSelect(compId, subId, opts)}
          onElementContextMenu={onElementContextMenu}
          onSubContextMenu={onSubContextMenu}
          onMoveStart={handleMoveStart}
          onResizeStart={handleResizeStart}
          onReorderStart={handleReorderStart}
          onDelete={onDelete}
          onSubMoveStart={handleSubMoveStart}
          onSubResizeStart={handleSubResizeStart}
          onSubDelete={onSubDelete}
        />
      ))}
    </div>
  );
}
