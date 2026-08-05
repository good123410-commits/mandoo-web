"use client";

import { Download, Star, User } from "lucide-react";
import {
  CREATOR_TEMPLATES,
  instantiateCreatorTemplate,
} from "@/lib/creatorTemplates";
import { getFontById } from "@/lib/fontCatalog";

export default function TemplateMarketplace({ onApply, appliedTemplateId }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-white">크리에이터 템플릿 마켓</h2>
        <p className="text-sm text-gray-400 mt-1">
          크리에이터가 등록한 콘셉트 템플릿을 선택하면 비주얼 캔버스에 즉시
          적용됩니다.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {CREATOR_TEMPLATES.map((tpl) => {
          const isApplied = appliedTemplateId === tpl.id;
          const font = getFontById(tpl.fontId);

          return (
            <article
              key={tpl.id}
              className={`rounded-2xl border overflow-hidden transition-all ${
                isApplied
                  ? "border-orange-500/50 ring-1 ring-orange-500/30"
                  : "border-gray-800 hover:border-gray-700"
              } bg-gray-900`}
            >
              {/* 미리보기 */}
              <div
                className={`h-36 bg-gradient-to-br ${tpl.preview.gradient} relative flex items-center justify-center`}
              >
                <span className="text-5xl drop-shadow-lg">{tpl.preview.emoji}</span>
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-gray-900/90 to-transparent" />
                <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-black/40 text-[10px] text-white font-medium backdrop-blur">
                  {tpl.category}
                </span>
                {isApplied && (
                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-orange-500 text-[10px] text-white font-bold">
                    적용됨 ✓
                  </span>
                )}
              </div>

              <div className="p-4 space-y-3">
                <div>
                  <h3 className="text-sm font-bold text-white">{tpl.title}</h3>
                  <p className="text-xs text-gray-400 mt-0.5">{tpl.description}</p>
                </div>

                <div className="flex items-center justify-between text-[10px] text-gray-500">
                  <span className="flex items-center gap-1">
                    <User size={11} />
                    {tpl.creator}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star size={11} className="text-amber-400" />
                    {tpl.components.length} blocks
                  </span>
                </div>

                <div className="flex items-center gap-2 text-[10px] text-gray-500">
                  <span className="px-2 py-0.5 rounded bg-gray-800 border border-gray-700">
                    {font.label}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-gray-800 border border-gray-700">
                    {tpl.theme.primary}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const inst = instantiateCreatorTemplate(tpl);
                    onApply(inst, tpl.id);
                  }}
                  className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    isApplied
                      ? "bg-gray-800 text-orange-300 border border-orange-500/30 hover:bg-gray-700"
                      : "bg-orange-500 hover:bg-orange-600 text-white"
                  }`}
                >
                  <Download size={14} />
                  {isApplied ? "다시 가져오기" : "이 템플릿 가져오기"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
