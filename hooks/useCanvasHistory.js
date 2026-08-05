"use client";

import { useRef, useCallback, useEffect } from "react";

const MAX_HISTORY = 60;

export function useCanvasHistory(activePageId, components) {
  const storeRef = useRef({});
  const componentsRef = useRef(components);
  componentsRef.current = components;

  const getStack = useCallback((pageId) => {
    if (!pageId) return { past: [], future: [] };
    if (!storeRef.current[pageId]) {
      storeRef.current[pageId] = { past: [], future: [] };
    }
    return storeRef.current[pageId];
  }, []);

  useEffect(() => {
    if (activePageId && !storeRef.current[activePageId]) {
      storeRef.current[activePageId] = { past: [], future: [] };
    }
  }, [activePageId]);

  const pushHistory = useCallback(() => {
    const stack = getStack(activePageId);
    stack.past.push(JSON.stringify(componentsRef.current));
    if (stack.past.length > MAX_HISTORY) stack.past.shift();
    stack.future = [];
  }, [activePageId, getStack]);

  const undo = useCallback(() => {
    const stack = getStack(activePageId);
    if (stack.past.length === 0) return null;
    stack.future.push(JSON.stringify(componentsRef.current));
    return JSON.parse(stack.past.pop());
  }, [activePageId, getStack]);

  const canUndo = useCallback(() => {
    return getStack(activePageId).past.length > 0;
  }, [activePageId, getStack]);

  return { pushHistory, undo, canUndo };
}
