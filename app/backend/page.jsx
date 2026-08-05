"use client";

import { useState } from "react";
import { useWorkspace } from "@/components/workspace/WorkspaceContext";
import StageExportBar from "@/components/workspace/StageExportBar";
import ExportHub from "@/components/workspace/ExportHub";
import {
  Database,
  Key,
  Plus,
  Trash2,
  CheckCircle,
} from "lucide-react";

export default function BackendPage() {
  const { project, updateBackend, hydrated } = useWorkspace();
  const { schemas, envVars, naverApi, authOptions } = project.backend;

  const [newSchemaName, setNewSchemaName] = useState("");
  const [newSchemaCols, setNewSchemaCols] = useState("");

  const handleAddSchema = () => {
    if (!newSchemaName) return;
    updateBackend({
      schemas: [
        ...schemas,
        {
          id: Date.now(),
          name: newSchemaName,
          columns: newSchemaCols || "id (PK), created_at",
        },
      ],
    });
    setNewSchemaName("");
    setNewSchemaCols("");
  };

  const handleDeleteSchema = (id) => {
    updateBackend({ schemas: schemas.filter((s) => s.id !== id) });
  };

  const handleEnvChange = (id, value) => {
    updateBackend({
      envVars: envVars.map((e) => (e.id === id ? { ...e, value } : e)),
    });
  };

  if (!hydrated) {
    return (
      <div className="max-w-6xl mx-auto p-12 text-center text-gray-500 text-sm">
        워크스페이스 불러오는 중...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-gray-900 border border-gray-800 p-6 rounded-2xl">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-medium border border-emerald-500/20">
            3단계: 백엔드 작업
          </div>
          <h1 className="text-2xl font-bold text-white">
            백엔드 구조 및 환경 설정
          </h1>
          <p className="text-sm text-gray-400">
            DB 스키마, 네이버 API, .env 템플릿을 구성하고 최종 패키지를
            내보냅니다.
          </p>
        </div>
        <StageExportBar stage="backend" />
      </div>

      {/* 네이버 API 상태 */}
      {(naverApi.clientId || authOptions.naver) && (
        <div className="flex items-center gap-2 px-4 py-2.5 bg-green-500/10 border border-green-500/20 rounded-xl text-green-400 text-sm">
          <CheckCircle size={16} />
          네이버 API 연동됨 — 로그인: {naverApi.loginEnabled ? "ON" : "OFF"} /
          검색: {naverApi.searchEnabled ? "ON" : "OFF"}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-gray-800 pb-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Database size={18} className="text-emerald-400" />
              데이터베이스 테이블 스키마
            </h3>
            <span className="text-xs text-gray-400">
              총 <strong className="text-emerald-400">{schemas.length}개</strong>
            </span>
          </div>

          <div className="space-y-3">
            {schemas.map((schema) => (
              <div
                key={schema.id}
                className="bg-gray-950 border border-gray-800 p-4 rounded-xl flex items-center justify-between"
              >
                <div>
                  <div className="text-sm font-bold text-orange-400 font-mono">
                    {schema.name}
                  </div>
                  <div className="text-xs text-gray-400 font-mono">
                    {schema.columns}
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteSchema(schema.id)}
                  className="p-2 text-gray-500 hover:text-red-400"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>

          <div className="space-y-3 pt-3 border-t border-gray-800">
            <input
              type="text"
              placeholder="테이블 이름"
              value={newSchemaName}
              onChange={(e) => setNewSchemaName(e.target.value)}
              className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
            />
            <input
              type="text"
              placeholder="컬럼 구조"
              value={newSchemaCols}
              onChange={(e) => setNewSchemaCols(e.target.value)}
              className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
            />
            <button
              onClick={handleAddSchema}
              className="w-full bg-gray-800 hover:bg-gray-700 text-gray-200 py-2.5 rounded-xl text-xs font-semibold border border-gray-700 flex items-center justify-center gap-2"
            >
              <Plus size={14} />
              스키마 추가
            </button>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-gray-800 pb-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Key size={18} className="text-amber-400" />
              환경변수 (.env.example)
            </h3>
          </div>

          <div className="space-y-3">
            {envVars.map((env) => (
              <div
                key={env.id}
                className="bg-gray-950 border border-gray-800 p-4 rounded-xl space-y-2"
              >
                <div className="text-xs font-mono text-amber-400 font-bold">
                  {env.key}
                </div>
                <input
                  value={env.value}
                  onChange={(e) => handleEnvChange(env.id, e.target.value)}
                  className="w-full bg-gray-900 border border-gray-800 rounded-lg px-3 py-1.5 text-xs font-mono text-gray-300 focus:outline-none focus:border-orange-500"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <ExportHub />
    </div>
  );
}
