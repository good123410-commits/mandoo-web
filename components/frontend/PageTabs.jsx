"use client";

import { useState, useRef, useEffect } from "react";
import { Plus, X } from "lucide-react";

export default function PageTabs({
  pages,
  activePageId,
  onSelect,
  onAdd,
  onRename,
  onDelete,
}) {
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (editingId && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editingId]);

  const startEdit = (page) => {
    setEditingId(page.id);
    setEditName(page.name);
  };

  const commitEdit = () => {
    if (editingId) {
      onRename(editingId, editName);
      setEditingId(null);
    }
  };

  return (
    <div className="shrink-0 flex items-center gap-1 px-2 py-1.5 border-t border-gray-800 bg-gray-900/95 overflow-x-auto">
      <span className="text-[10px] text-gray-600 font-medium px-2 shrink-0 uppercase tracking-wide">
        Pages
      </span>

      {pages.map((page) => {
        const isActive = page.id === activePageId;
        const isEditing = editingId === page.id;

        return (
          <div
            key={page.id}
            className={`group flex items-center shrink-0 rounded-lg border transition-all ${
              isActive
                ? "bg-orange-500/15 border-orange-500/40"
                : "bg-gray-800/50 border-gray-700/50 hover:border-gray-600"
            }`}
          >
            {isEditing ? (
              <input
                ref={inputRef}
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                onBlur={commitEdit}
                onKeyDown={(e) => {
                  if (e.key === "Enter") commitEdit();
                  if (e.key === "Escape") setEditingId(null);
                }}
                className="w-28 px-2.5 py-1.5 text-[11px] bg-gray-950 text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500"
              />
            ) : (
              <button
                type="button"
                onClick={() => onSelect(page.id)}
                onDoubleClick={() => startEdit(page)}
                className={`px-3 py-1.5 text-[11px] font-medium transition-colors ${
                  isActive ? "text-orange-300" : "text-gray-400 hover:text-white"
                }`}
                title="더블클릭하여 이름 변경"
              >
                {page.name}
                <span className="ml-1.5 text-[9px] opacity-50">
                  ({page.components?.length ?? 0})
                </span>
              </button>
            )}

            {pages.length > 1 && !isEditing && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(page.id);
                }}
                className="p-1 mr-0.5 rounded opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all"
                title="페이지 삭제"
              >
                <X size={11} />
              </button>
            )}
          </div>
        );
      })}

      <button
        type="button"
        onClick={onAdd}
        className="shrink-0 flex items-center justify-center w-8 h-8 rounded-lg border border-dashed border-gray-600 text-gray-500 hover:text-orange-400 hover:border-orange-500/50 hover:bg-orange-500/5 transition-all"
        title="새 작업창 추가"
      >
        <Plus size={14} />
      </button>
    </div>
  );
}
