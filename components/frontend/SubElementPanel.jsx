"use client";

import { Plus, Trash2 } from "lucide-react";
import { COLOR_CHIPS } from "@/lib/canvasTypes";
import { SUB_ELEMENT_TYPES } from "@/lib/subElements";
import {
  FontSizeControl,
  BorderRadiusControl,
  ShadowControl,
  AnimationControl,
} from "./StyleControls";
import CollapsibleSection from "./CollapsibleSection";
import LayerListItem from "./LayerListItem";

export default function SubElementPanel({
  parent,
  subElement,
  onUpdateSub,
  onUpdateSubStyle,
  onDeleteSub,
}) {
  if (!subElement) return null;

  const { styles } = subElement;

  return (
    <CollapsibleSection
      title="서브 객체 속성"
      subtitle={`${subElement.label} · ${subElement.type}`}
      defaultOpen
      accent="violet"
    >
      <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] text-violet-400 font-bold uppercase">편집 중</p>
          <p className="text-xs text-white">{subElement.label}</p>
          <p className="text-[10px] text-gray-500">{subElement.type} · {subElement.role}</p>
        </div>
        <button
          type="button"
          onClick={() => onDeleteSub(parent.id, subElement.id)}
          className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20"
          title="서브 요소 삭제"
        >
          <Trash2 size={14} />
        </button>
      </div>

      <div>
        <label className="text-[11px] text-gray-500 mb-1 block">라벨 (패널 표시명)</label>
        <input
          value={subElement.label}
          onChange={(e) => onUpdateSub(parent.id, subElement.id, { label: e.target.value })}
          className="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-violet-500"
        />
      </div>

      <div>
        <label className="text-[11px] text-gray-500 mb-1 block">내용 / placeholder</label>
        <input
          value={subElement.content}
          onChange={(e) => onUpdateSub(parent.id, subElement.id, { content: e.target.value })}
          className="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-[11px] text-gray-500 mb-1 block">X ({subElement.x}px)</label>
          <input
            type="number"
            value={Math.round(subElement.x)}
            onChange={(e) =>
              onUpdateSub(parent.id, subElement.id, { x: Number(e.target.value) || 0 })
            }
            className="w-full bg-gray-950 border border-gray-800 rounded-lg px-2 py-1.5 text-sm text-white focus:outline-none focus:border-violet-500"
          />
        </div>
        <div>
          <label className="text-[11px] text-gray-500 mb-1 block">Y ({subElement.y}px)</label>
          <input
            type="number"
            value={Math.round(subElement.y)}
            onChange={(e) =>
              onUpdateSub(parent.id, subElement.id, { y: Number(e.target.value) || 0 })
            }
            className="w-full bg-gray-950 border border-gray-800 rounded-lg px-2 py-1.5 text-sm text-white focus:outline-none focus:border-violet-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-[11px] text-gray-500 mb-1 block">너비</label>
          <input
            type="number"
            min={20}
            value={subElement.width}
            onChange={(e) =>
              onUpdateSub(parent.id, subElement.id, {
                width: Math.max(20, Number(e.target.value) || 20),
              })
            }
            className="w-full bg-gray-950 border border-gray-800 rounded-lg px-2 py-1.5 text-sm text-white focus:outline-none focus:border-violet-500"
          />
        </div>
        <div>
          <label className="text-[11px] text-gray-500 mb-1 block">높이</label>
          <input
            type="number"
            min={16}
            value={subElement.height}
            onChange={(e) =>
              onUpdateSub(parent.id, subElement.id, {
                height: Math.max(16, Number(e.target.value) || 16),
              })
            }
            className="w-full bg-gray-950 border border-gray-800 rounded-lg px-2 py-1.5 text-sm text-white focus:outline-none focus:border-violet-500"
          />
        </div>
      </div>

      <div>
        <label className="text-[11px] text-gray-500 mb-2 block">글자색</label>
        <div className="flex flex-wrap gap-1.5">
          {COLOR_CHIPS.map((color) => (
            <button
              key={`sub-fg-${color}`}
              type="button"
              onClick={() => onUpdateSubStyle(parent.id, subElement.id, { textColor: color })}
              className={`w-6 h-6 rounded-md border-2 ${
                styles.textColor === color ? "border-violet-500 scale-110" : "border-gray-700"
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      <div>
        <label className="text-[11px] text-gray-500 mb-2 block">배경색</label>
        <div className="flex flex-wrap gap-1.5">
          {["transparent", ...COLOR_CHIPS].map((color) => (
            <button
              key={`sub-bg-${color}`}
              type="button"
              onClick={() => onUpdateSubStyle(parent.id, subElement.id, { backgroundColor: color })}
              className={`w-6 h-6 rounded-md border-2 ${
                styles.backgroundColor === color ? "border-violet-500 scale-110" : "border-gray-700"
              }`}
              style={{
                backgroundColor: color === "transparent" ? "#374151" : color,
              }}
              title={color}
            />
          ))}
        </div>
      </div>

      <div className="w-full">
        <FontSizeControl
          value={styles.fontSize}
          onChange={(fontSize) =>
            onUpdateSubStyle(parent.id, subElement.id, { fontSize })
          }
          accent="violet"
        />
      </div>

      <div className="w-full">
        <BorderRadiusControl
          value={styles.borderRadius}
          onChange={(borderRadius) =>
            onUpdateSubStyle(parent.id, subElement.id, { borderRadius })
          }
          accent="violet"
        />
      </div>

      <ShadowControl
        value={styles.boxShadow ?? "none"}
        onChange={(boxShadow) =>
          onUpdateSubStyle(parent.id, subElement.id, { boxShadow })
        }
        accent="violet"
      />

      <AnimationControl
        value={styles.animation ?? "none"}
        onChange={(animation) =>
          onUpdateSubStyle(parent.id, subElement.id, { animation })
        }
        accent="violet"
      />

      <div>
        <label className="text-[11px] text-gray-500 mb-1 block">정렬</label>
        <div className="flex gap-1">
          {["left", "center", "right"].map((align) => (
            <button
              key={align}
              type="button"
              onClick={() => onUpdateSubStyle(parent.id, subElement.id, { textAlign: align })}
              className={`flex-1 py-1.5 rounded-lg text-xs border ${
                styles.textAlign === align
                  ? "bg-violet-500/20 border-violet-500/40 text-violet-300"
                  : "bg-gray-950 border-gray-800 text-gray-400"
              }`}
            >
              {align === "left" ? "←" : align === "center" ? "↔" : "→"}
            </button>
          ))}
        </div>
      </div>
      </div>
    </CollapsibleSection>
  );
}

export function SubElementAddBar({
  parent,
  onAddSub,
  onSelectSub,
  onRenameSub,
  selectedSubId,
}) {
  if (!parent) return null;

  const children = parent.children ?? [];
  const count = children.length;

  return (
    <CollapsibleSection
      title="내부 요소"
      subtitle="텍스트 · 버튼 · 배지 등 서브 객체"
      count={count}
      defaultOpen
      accent="violet"
    >
      <div>
        <p className="text-[10px] text-gray-600 mb-2">요소 추가 (+)</p>
        <div className="flex flex-wrap gap-1">
          {SUB_ELEMENT_TYPES.map(({ type, label, icon }) => (
            <button
              key={type}
              type="button"
              onClick={() => onAddSub(parent.id, type)}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] bg-gray-800 border border-gray-700 text-gray-300 hover:border-violet-500/50 hover:text-violet-300"
            >
              <Plus size={10} />
              <span>{icon}</span>
              {label}
            </button>
          ))}
        </div>
      </div>

      {count > 0 && (
        <CollapsibleSection
          title="레이어 목록"
          subtitle="더블클릭으로 이름 변경"
          count={count}
          defaultOpen
          accent="gray"
          className="!border-gray-800/60"
        >
          <div className="space-y-1">
            {[...children].reverse().map((sub) => (
              <LayerListItem
                key={sub.id}
                sub={sub}
                selected={selectedSubId === sub.id}
                onSelect={onSelectSub}
                onRename={(label) => onRenameSub?.(parent.id, sub.id, label)}
              />
            ))}
          </div>
        </CollapsibleSection>
      )}
    </CollapsibleSection>
  );
}
