"use client";

import { Type } from "lucide-react";
import { WEB_FONTS, getFontById } from "@/lib/fontCatalog";

export default function FontSelector({ fontId, onChange }) {
  const current = getFontById(fontId);

  return (
    <div className="space-y-3 pb-4 mb-4 border-b border-gray-800">
      <div className="flex items-center gap-2">
        <Type size={14} className="text-violet-400" />
        <span className="text-xs font-bold text-white">Font-to-Code</span>
      </div>

      <select
        value={fontId}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-violet-500"
      >
        <optgroup label="한글 프리 폰트">
          {WEB_FONTS.filter((f) => f.category === "korean").map((f) => (
            <option key={f.id} value={f.id}>
              {f.label}
            </option>
          ))}
        </optgroup>
        <optgroup label="트렌디 웹 폰트">
          {WEB_FONTS.filter((f) => f.category === "trendy").map((f) => (
            <option key={f.id} value={f.id}>
              {f.label}
            </option>
          ))}
        </optgroup>
        <optgroup label="기타">
          {WEB_FONTS.filter((f) => ["mono", "free"].includes(f.category)).map(
            (f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            )
          )}
        </optgroup>
      </select>

      <div
        className="p-3 rounded-xl bg-gray-950 border border-gray-800 text-center"
        style={{ fontFamily: current.fontFamily }}
      >
        <p className="text-sm text-gray-200">{current.preview}</p>
        <p className="text-[10px] text-gray-500 mt-1">{current.label} 미리보기</p>
      </div>
    </div>
  );
}
