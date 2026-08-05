"use client";

import { useState } from "react";
import {
  Package,
  Copy,
  CheckCircle2,
  Bot,
  Code2,
  Terminal,
  ChevronDown,
} from "lucide-react";
import { useWorkspace } from "./WorkspaceContext";
import {
  downloadProjectZip,
  generateCursorPrompt,
  generateVSCodePrompt,
  generateClaudeCodePrompt,
  copyToClipboard,
} from "@/lib/exportHub";
import { countAllComponents } from "@/lib/frontendPages";

const AI_TOOLS = [
  {
    id: "cursor",
    label: "Cursor",
    icon: Bot,
    color: "text-orange-400",
    desc: "시스템 프롬프트 클립보드 복사",
    generate: generateCursorPrompt,
  },
  {
    id: "vscode",
    label: "VS Code",
    icon: Code2,
    color: "text-blue-400",
    desc: "Copilot 맞춤 JSON 컨텍스트 복사",
    generate: generateVSCodePrompt,
  },
  {
    id: "claude",
    label: "Claude Code",
    icon: Terminal,
    color: "text-amber-400",
    desc: "CLI 실행용 마크다운 프롬프트 복사",
    generate: generateClaudeCodePrompt,
  },
];

export default function ExportHub() {
  const { project } = useWorkspace();
  const [activeTool, setActiveTool] = useState("cursor");
  const [copied, setCopied] = useState(false);
  const [zipping, setZipping] = useState(false);

  const tool = AI_TOOLS.find((t) => t.id === activeTool) ?? AI_TOOLS[0];
  const preview = tool.generate(project).slice(0, 600);

  const handleCopy = async () => {
    const ok = await copyToClipboard(tool.generate(project));
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleZip = async () => {
    setZipping(true);
    try {
      await downloadProjectZip(project);
    } finally {
      setZipping(false);
    }
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-6">
      <div>
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Package size={18} className="text-orange-400" />
          Export Hub — 최종 내보내기
        </h3>
        <p className="text-xs text-gray-400 mt-1">
          1·2·3단계 데이터가 통합된 풀스택 스펙 패키지를 내보냅니다.
        </p>
      </div>

      {/* ZIP 다운로드 */}
      <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-white">
              📦 원클릭 프로젝트 ZIP 패키지
            </p>
            <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
              planning.md · ui-spec.json · schema.sql · .env.example ·
              README.md · AI 프롬프트 포함
            </p>
          </div>
          <button
            type="button"
            onClick={handleZip}
            disabled={zipping}
            className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white text-sm font-semibold transition-colors"
          >
            <Package size={16} />
            {zipping ? "생성 중..." : "ZIP 다운로드"}
          </button>
        </div>
        <div className="flex flex-wrap gap-2 text-[10px]">
          {[
            `${project.planning.worksheets.length} worksheets`,
            `${countAllComponents(project.frontend)} components · ${project.frontend.pages?.length ?? 1} pages`,
            `${project.backend.schemas.length} tables`,
          ].map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-full bg-gray-800 text-gray-400 border border-gray-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* 멀티 AI 내보내기 */}
      <div className="space-y-3">
        <p className="text-sm font-semibold text-white">
          🤖 멀티 AI 코딩 툴 연동 내보내기
        </p>

        <div className="flex flex-wrap gap-2">
          {AI_TOOLS.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTool(t.id)}
                className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                  activeTool === t.id
                    ? "bg-orange-500/15 border-orange-500/30 text-orange-200"
                    : "bg-gray-950 border-gray-800 text-gray-400 hover:text-white"
                }`}
              >
                <Icon size={14} className={t.color} />
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-white">{tool.label}</p>
              <p className="text-[10px] text-gray-500">{tool.desc}</p>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-xs text-gray-200 border border-gray-700 transition-colors"
            >
              {copied ? (
                <>
                  <CheckCircle2 size={13} className="text-emerald-400" />
                  복사됨!
                </>
              ) : (
                <>
                  <Copy size={13} />
                  클립보드 복사
                </>
              )}
            </button>
          </div>
          <pre className="text-[10px] font-mono text-gray-400 bg-gray-900 p-3 rounded-lg border border-gray-800 max-h-40 overflow-y-auto whitespace-pre-wrap">
            {preview}...
          </pre>
          {activeTool === "cursor" && (
            <p className="text-[10px] text-gray-500 flex items-center gap-1">
              <ChevronDown size={12} />
              Cursor → Rules 또는 Chat에 붙여넣기
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
