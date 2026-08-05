"use client";

import { useEffect, useRef, useCallback } from "react";

/** Space+드래그 · 휠클릭 드래그로 스크롤 영역 패닝 */
export function useCanvasPanning(scrollRef, enabled = true) {
  const panRef = useRef(null);

  const isSpacePanning = useCallback(() => {
    return Boolean(panRef.current?.spaceHeld);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = scrollRef.current;
    if (!el) return;

    const setCursor = (cursor) => {
      el.style.cursor = cursor;
    };

    const onKeyDown = (e) => {
      if (e.code !== "Space" || e.repeat) return;
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (e.target?.isContentEditable) return;
      e.preventDefault();
      panRef.current = { ...(panRef.current ?? {}), spaceHeld: true };
      if (!panRef.current?.dragging) setCursor("grab");
    };

    const onKeyUp = (e) => {
      if (e.code !== "Space") return;
      const wasDragging = panRef.current?.dragging;
      panRef.current = null;
      if (!wasDragging) setCursor("");
    };

    const onMouseDown = (e) => {
      if (e.button === 1) {
        e.preventDefault();
        panRef.current = {
          spaceHeld: false,
          dragging: true,
          startX: e.clientX,
          startY: e.clientY,
          scrollLeft: el.scrollLeft,
          scrollTop: el.scrollTop,
        };
        setCursor("grabbing");
      } else if (panRef.current?.spaceHeld && e.button === 0) {
        e.preventDefault();
        panRef.current = {
          ...panRef.current,
          dragging: true,
          startX: e.clientX,
          startY: e.clientY,
          scrollLeft: el.scrollLeft,
          scrollTop: el.scrollTop,
        };
        setCursor("grabbing");
      }
    };

    const onMouseMove = (e) => {
      const pan = panRef.current;
      if (!pan?.dragging) return;
      el.scrollLeft = pan.scrollLeft - (e.clientX - pan.startX);
      el.scrollTop = pan.scrollTop - (e.clientY - pan.startY);
    };

    const onMouseUp = () => {
      const pan = panRef.current;
      if (!pan?.dragging) return;
      if (pan.spaceHeld) {
        panRef.current = { spaceHeld: true, dragging: false };
        setCursor("grab");
      } else {
        panRef.current = null;
        setCursor("");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    el.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      el.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      setCursor("");
    };
  }, [enabled, scrollRef]);

  return { isSpacePanning };
}
