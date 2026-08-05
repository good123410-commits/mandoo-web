"use client";

import { useState, useEffect, useRef, useCallback } from "react";

const TYPE_LABELS = {
  text: "텍스트",
  button: "버튼",
  badge: "배지",
  input: "입력",
  icon: "아이콘",
  image: "이미지",
};

export default function LayerListItem({ sub, selected, onSelect, onRename }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(sub.label);
  const inputRef = useRef(null);
  const skipBlurCommitRef = useRef(false);

  useEffect(() => {
    if (!editing) setDraft(sub.label);
  }, [sub.label, editing]);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  const commit = useCallback(() => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== sub.label) {
      onRename(trimmed);
    } else {
      setDraft(sub.label);
    }
    setEditing(false);
  }, [draft, onRename, sub.label]);

  const cancel = useCallback(() => {
    setDraft(sub.label);
    setEditing(false);
  }, [sub.label]);

  const typeLabel = TYPE_LABELS[sub.type] ?? sub.type;

  if (editing) {
    return (
      <div
        className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg border ${
          selected
            ? "bg-violet-500/15 border-violet-500/40"
            : "bg-gray-950 border-gray-700"
        }`}
      >
        <span className="shrink-0 text-[9px] uppercase tracking-wide text-gray-600 w-12">
          {sub.type}
        </span>
        <input
          ref={inputRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={() => {
            if (skipBlurCommitRef.current) {
              skipBlurCommitRef.current = false;
              return;
            }
            commit();
          }}
          onKeyDown={(e) => {
            e.stopPropagation();
            if (e.key === "Enter") {
              e.preventDefault();
              skipBlurCommitRef.current = true;
              commit();
            }
            if (e.key === "Escape") {
              e.preventDefault();
              skipBlurCommitRef.current = true;
              cancel();
            }
          }}
          onMouseDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
          className="flex-1 min-w-0 bg-gray-900 border border-violet-500/50 rounded px-2 py-0.5 text-[11px] text-white focus:outline-none focus:ring-1 focus:ring-violet-500"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(sub.id)}
      onDoubleClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setEditing(true);
      }}
      title="클릭: 선택 · 더블클릭: 이름 변경"
      className={`w-full flex items-center gap-2 text-left px-2 py-1.5 rounded-lg text-[11px] border transition-colors ${
        selected
          ? "bg-violet-500/15 border-violet-500/40 text-violet-300"
          : "bg-gray-950 border-gray-800 text-gray-400 hover:text-white hover:border-gray-700"
      }`}
    >
      <span className="shrink-0 text-[9px] uppercase tracking-wide opacity-50 w-12 truncate">
        {sub.type}
      </span>
      <span className="flex-1 min-w-0 truncate">
        <span className="text-gray-600">{typeLabel}</span>
        <span className="mx-1 text-gray-700">·</span>
        <span className={selected ? "text-violet-200" : "text-gray-300"}>{sub.label}</span>
      </span>
    </button>
  );
}
