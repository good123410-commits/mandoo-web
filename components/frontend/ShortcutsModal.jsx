"use client";

import { useState, useEffect } from "react";
import { X, RotateCcw } from "lucide-react";
import {
  DEFAULT_SHORTCUTS,
  formatShortcutKeys,
  loadShortcutBindings,
  saveShortcutOverrides,
  bindingsToOverrides,
} from "@/lib/designerShortcuts";

export default function ShortcutsModal({ open, onClose }) {
  const [bindings, setBindings] = useState(DEFAULT_SHORTCUTS);
  const [editingId, setEditingId] = useState(null);
  const [captureKeys, setCaptureKeys] = useState([]);

  useEffect(() => {
    if (open) setBindings(loadShortcutBindings());
  }, [open]);

  useEffect(() => {
    if (!editingId) return;

    const onKeyDown = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.key === "Escape") {
        setEditingId(null);
        setCaptureKeys([]);
        return;
      }
      const parts = [];
      if (e.ctrlKey || e.metaKey) parts.push("Ctrl");
      if (e.shiftKey) parts.push("Shift");
      const k = e.key;
      if (!["Control", "Meta", "Shift", "Alt"].includes(k)) {
        parts.push(k.length === 1 ? k.toUpperCase() : k);
      }
      if (parts.filter((p) => p !== "Ctrl" && p !== "Shift").length === 0) return;
      setCaptureKeys(parts);
    };

    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [editingId]);

  if (!open) return null;

  const handleSaveCapture = () => {
    if (!editingId || captureKeys.length === 0) return;
    setBindings((prev) =>
      prev.map((b) => (b.id === editingId ? { ...b, keys: captureKeys } : b))
    );
    setEditingId(null);
    setCaptureKeys([]);
  };

  const handleApply = () => {
    saveShortcutOverrides(bindingsToOverrides(bindings));
    onClose();
  };

  const handleReset = () => {
    saveShortcutOverrides({});
    setBindings(DEFAULT_SHORTCUTS);
  };

  const categories = [...new Set(bindings.map((b) => b.category))];

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="닫기"
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-lg bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl overflow-hidden">
        <header className="flex items-center justify-between px-5 py-4 border-b border-gray-800">
          <div>
            <h2 className="text-sm font-bold text-white">단축키 매니저</h2>
            <p className="text-[11px] text-gray-500 mt-0.5">클릭 후 원하는 키 조합을 입력하세요</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-gray-800"
          >
            <X size={16} />
          </button>
        </header>

        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {categories.map((cat) => (
            <div key={cat}>
              <p className="text-[10px] font-bold text-gray-500 uppercase mb-2">{cat}</p>
              <div className="space-y-1">
                {bindings
                  .filter((b) => b.category === cat)
                  .map((binding) => (
                    <div
                      key={binding.id}
                      className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg bg-gray-950 border border-gray-800"
                    >
                      <span className="text-[12px] text-gray-300">{binding.label}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(binding.id);
                          setCaptureKeys(binding.keys);
                        }}
                        className={`min-w-[7rem] px-2 py-1 rounded-md text-[11px] font-mono border transition-colors ${
                          editingId === binding.id
                            ? "border-orange-500 bg-orange-500/10 text-orange-300"
                            : "border-gray-700 bg-gray-800 text-gray-400 hover:text-white"
                        }`}
                      >
                        {editingId === binding.id && captureKeys.length > 0
                          ? formatShortcutKeys(captureKeys)
                          : formatShortcutKeys(binding.keys)}
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          ))}

          {editingId && (
            <div className="flex items-center justify-between gap-2 p-3 rounded-lg bg-orange-500/10 border border-orange-500/30">
              <span className="text-[11px] text-orange-300">키 입력 중… Esc 취소</span>
              <button
                type="button"
                onClick={handleSaveCapture}
                className="px-3 py-1 rounded-md text-[11px] font-medium bg-orange-500 text-white"
              >
                적용
              </button>
            </div>
          )}
        </div>

        <footer className="flex items-center justify-between gap-2 px-5 py-3 border-t border-gray-800 bg-gray-950/80">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] text-gray-400 hover:text-white border border-gray-700"
          >
            <RotateCcw size={12} />
            기본값
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="px-4 py-1.5 rounded-lg text-[11px] font-semibold bg-orange-500 hover:bg-orange-600 text-white"
          >
            저장하고 닫기
          </button>
        </footer>
      </div>
    </div>
  );
}
