"use client";

import { Download } from "lucide-react";
import { useWorkspace } from "./WorkspaceContext";
import { exportStageSnapshot } from "@/lib/exportHub";

const STAGE_LABELS = {
  planning: "기획서 스냅샷 (.md)",
  frontend: "UI 스펙 스냅샷 (.json)",
  backend: "백엔드 스냅샷 (.sql + .env)",
};

export default function StageExportBar({ stage }) {
  const { project } = useWorkspace();

  return (
    <button
      type="button"
      onClick={() => exportStageSnapshot(project, stage)}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-800 hover:bg-gray-700 text-gray-300 border border-gray-700 transition-colors"
    >
      <Download size={13} />
      {STAGE_LABELS[stage]}
    </button>
  );
}
