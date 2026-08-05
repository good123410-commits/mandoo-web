"use client";

import { useEffect, useState } from "react";
import { findMatchingAction, loadShortcutBindings } from "@/lib/designerShortcuts";

function isEditableTarget(target) {
  if (!target || typeof target !== "object") return false;
  const el = target;
  const tag = el.tagName?.toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") return true;
  if (el.isContentEditable) return true;
  return false;
}

const HANDLERS = {
  undo: "onUndo",
  copy: "onCopy",
  paste: "onPaste",
  duplicatePattern: "onDuplicatePattern",
  selectAll: "onSelectAll",
  delete: "onDelete",
  group: "onGroup",
  ungroup: "onUngroup",
};

export function useDesignerShortcuts({
  enabled,
  onUndo,
  onCopy,
  onPaste,
  onGroup,
  onUngroup,
  onSelectAll,
  onDelete,
  onDuplicatePattern,
}) {
  const [bindings, setBindings] = useState(() => loadShortcutBindings());

  useEffect(() => {
    if (!enabled) return;
    setBindings(loadShortcutBindings());
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const callbacks = {
      onUndo,
      onCopy,
      onPaste,
      onGroup,
      onUngroup,
      onSelectAll,
      onDelete,
      onDuplicatePattern,
    };

    const handler = (e) => {
      if (isEditableTarget(e.target)) return;
      const action = findMatchingAction(e, bindings);
      if (!action) return;
      const prop = HANDLERS[action];
      const fn = callbacks[prop];
      if (!fn) return;
      e.preventDefault();
      fn();
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [
    enabled,
    bindings,
    onUndo,
    onCopy,
    onPaste,
    onGroup,
    onUngroup,
    onSelectAll,
    onDelete,
    onDuplicatePattern,
  ]);
}
