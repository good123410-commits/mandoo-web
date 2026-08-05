"use client";

import { Trash2, ChevronUp, ChevronDown, Palette } from "lucide-react";
import { COLOR_CHIPS } from "@/lib/canvasTypes";
import { findSubElement } from "@/lib/subElements";
import SubElementPanel, { SubElementAddBar } from "./SubElementPanel";
import FontSelector from "./FontSelector";
import AlignToolbar from "./AlignToolbar";
import {
  FontSizeControl,
  BorderRadiusControl,
  ShadowControl,
  AnimationControl,
} from "./StyleControls";
import CollapsibleSection from "./CollapsibleSection";

export default function PropertiesPanel({
  view = "elements",
  element,
  multiSelectCount = 0,
  selectedSubId,
  fontId,
  onFontChange,
  onUpdate,
  onUpdateStyle,
  onDelete,
  onMove,
  onUpdateSub,
  onUpdateSubStyle,
  onDeleteSub,
  onAddSub,
  onSelectSub,
  onAlign,
}) {
  if (view === "align") {
    if (multiSelectCount >= 2) {
      return (
        <div className="space-y-4">
          <p className="text-sm text-orange-300 font-medium">{multiSelectCount}개 선택</p>
          <AlignToolbar count={multiSelectCount} onAlign={onAlign} compact />
          <p className="text-[11px] text-gray-500">⌘G 그룹화 · 드래그로 일괄 이동</p>
        </div>
      );
    }
    return (
      <div className="text-center py-8 text-gray-500 text-[12px]">
        2개 이상 객체를 선택하면 정렬 도구가 활성화됩니다.
      </div>
    );
  }

  if (view === "font") {
    return (
      <div className="space-y-4">
        <FontSelector fontId={fontId} onChange={onFontChange} />
        {element && selectedSubId && (() => {
          const sub = findSubElement(element, selectedSubId);
          if (!sub) return null;
          return (
            <div className="space-y-3 pt-2 border-t border-gray-800">
              <p className="text-[10px] text-violet-400 font-bold uppercase">서브 텍스트</p>
              <FontSizeControl
                value={sub.styles.fontSize}
                onChange={(fontSize) =>
                  onUpdateSubStyle(element.id, sub.id, { fontSize })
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
                      onClick={() =>
                        onUpdateSubStyle(element.id, sub.id, { textAlign: align })
                      }
                      className={`flex-1 py-1.5 rounded-lg text-xs border ${
                        sub.styles.textAlign === align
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
          );
        })()}
        {!element && (
          <p className="text-[11px] text-gray-500">객체를 선택한 뒤 우클릭으로 패널을 여세요.</p>
        )}
      </div>
    );
  }

  if (!element) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[160px] text-center p-4">
        <Palette size={24} className="text-gray-600 mb-2" />
        <p className="text-[12px] text-gray-500">객체를 우클릭하여 패널을 여세요</p>
      </div>
    );
  }

  const subElement = selectedSubId ? findSubElement(element, selectedSubId) : null;
  const { styles } = element;

  if (view === "layers") {
    return (
      <div className="space-y-3">
        <ElementHeader
          element={element}
          subElement={subElement}
          onMove={onMove}
          onDelete={onDelete}
        />
        <SubElementAddBar
          parent={element}
          onAddSub={onAddSub}
          onSelectSub={onSelectSub}
          onRenameSub={(compId, subId, label) =>
            onUpdateSub(compId, subId, { label: label.trim() || "레이어" })
          }
          selectedSubId={selectedSubId}
        />
        {subElement && (
          <SubElementPanel
            parent={element}
            subElement={subElement}
            onUpdateSub={onUpdateSub}
            onUpdateSubStyle={onUpdateSubStyle}
            onDeleteSub={onDeleteSub}
          />
        )}
      </div>
    );
  }

  if (view === "color") {
    return (
      <div className="space-y-4">
        <ElementHeader element={element} subElement={subElement} compact />
        <div>
          <label className="text-[11px] text-gray-500 mb-2 block">컨테이너 배경</label>
          <ColorChips
            colors={COLOR_CHIPS}
            value={styles.backgroundColor}
            onChange={(c) => onUpdateStyle(element.id, { backgroundColor: c })}
            accent="orange"
          />
        </div>
        {subElement && (
          <>
            <div>
              <label className="text-[11px] text-gray-500 mb-2 block">글자색</label>
              <ColorChips
                colors={COLOR_CHIPS}
                value={subElement.styles.textColor}
                onChange={(c) =>
                  onUpdateSubStyle(element.id, subElement.id, { textColor: c })
                }
                accent="violet"
              />
            </div>
            <div>
              <label className="text-[11px] text-gray-500 mb-2 block">서브 배경</label>
              <ColorChips
                colors={["transparent", ...COLOR_CHIPS]}
                value={subElement.styles.backgroundColor}
                onChange={(c) =>
                  onUpdateSubStyle(element.id, subElement.id, { backgroundColor: c })
                }
                accent="violet"
                transparentLabel
              />
            </div>
          </>
        )}
        <ShadowControl
          value={
            subElement
              ? subElement.styles.boxShadow ?? "none"
              : styles.boxShadow ?? "none"
          }
          onChange={(boxShadow) =>
            subElement
              ? onUpdateSubStyle(element.id, subElement.id, { boxShadow })
              : onUpdateStyle(element.id, { boxShadow })
          }
          accent={subElement ? "violet" : "orange"}
        />
      </div>
    );
  }

  if (view === "animation") {
    return (
      <div className="space-y-4">
        <ElementHeader element={element} subElement={subElement} compact />
        <AnimationControl
          value={
            subElement ? subElement.styles.animation ?? "none" : styles.animation ?? "none"
          }
          onChange={(animation) =>
            subElement
              ? onUpdateSubStyle(element.id, subElement.id, { animation })
              : onUpdateStyle(element.id, { animation })
          }
          accent={subElement ? "violet" : "orange"}
        />
        {!subElement && (
          <p className="text-[10px] text-gray-600">컨테이너 등장 애니메이션 · JSON/React에 반영</p>
        )}
      </div>
    );
  }

  /* elements view */
  return (
    <div className="space-y-4">
      <ElementHeader
        element={element}
        subElement={subElement}
        onMove={onMove}
        onDelete={onDelete}
      />
      <CollapsibleSection title="크기 · 모양" defaultOpen accent="orange">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] text-gray-500 mb-1 block">너비 ({element.width}px)</label>
              <input
                type="number"
                min={48}
                max={1280}
                value={element.width}
                onChange={(e) =>
                  onUpdate(element.id, {
                    width: Math.max(48, Number(e.target.value) || 48),
                  })
                }
                className="w-full bg-gray-950 border border-gray-800 rounded-lg px-2 py-1.5 text-sm text-white focus:outline-none focus:border-orange-500"
              />
            </div>
            <div>
              <label className="text-[11px] text-gray-500 mb-1 block">높이 ({element.height}px)</label>
              <input
                type="number"
                min={28}
                max={2000}
                value={element.height}
                onChange={(e) =>
                  onUpdate(element.id, {
                    height: Math.max(28, Number(e.target.value) || 28),
                  })
                }
                className="w-full bg-gray-950 border border-gray-800 rounded-lg px-2 py-1.5 text-sm text-white focus:outline-none focus:border-orange-500"
              />
            </div>
          </div>
          <BorderRadiusControl
            value={styles.borderRadius}
            onChange={(borderRadius) => onUpdateStyle(element.id, { borderRadius })}
            accent="orange"
          />
        </div>
      </CollapsibleSection>
      <div>
        <label className="text-[11px] text-gray-500 mb-1 block">메모 (AI 전달용)</label>
        <textarea
          value={element.memo}
          onChange={(e) => onUpdate(element.id, { memo: e.target.value })}
          rows={3}
          className="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-xs text-gray-300 focus:outline-none focus:border-orange-500 resize-none"
          placeholder="이벤트, 링크, 인터랙션 메모..."
        />
      </div>
    </div>
  );
}

function ElementHeader({ element, subElement, onMove, onDelete, compact }) {
  return (
    <div className={`flex items-center justify-between ${compact ? "" : "pb-2 border-b border-gray-800"}`}>
      <div>
        <p className="text-xs font-bold text-white uppercase">{element.type}</p>
        {!compact && (
          <p className="text-[10px] text-gray-500">
            {subElement ? subElement.label : "컨테이너"}
          </p>
        )}
      </div>
      {onMove && onDelete && (
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => onMove(element.id, "up")}
            className="p-1.5 rounded-lg bg-gray-800 text-gray-400 hover:text-white"
          >
            <ChevronUp size={14} />
          </button>
          <button
            type="button"
            onClick={() => onMove(element.id, "down")}
            className="p-1.5 rounded-lg bg-gray-800 text-gray-400 hover:text-white"
          >
            <ChevronDown size={14} />
          </button>
          <button
            type="button"
            onClick={() => onDelete(element.id)}
            className="p-1.5 rounded-lg bg-red-500/10 text-red-400"
          >
            <Trash2 size={14} />
          </button>
        </div>
      )}
    </div>
  );
}

function ColorChips({ colors, value, onChange, accent, transparentLabel }) {
  const ring = accent === "violet" ? "border-violet-500" : "border-orange-500";
  return (
    <div className="flex flex-wrap gap-1.5">
      {colors.map((color) => (
        <button
          key={color}
          type="button"
          onClick={() => onChange(color)}
          title={color}
          className={`w-6 h-6 rounded-md border-2 ${
            value === color ? `${ring} scale-110` : "border-gray-700"
          }`}
          style={{
            backgroundColor:
              color === "transparent" ? "#374151" : color,
          }}
        />
      ))}
    </div>
  );
}
