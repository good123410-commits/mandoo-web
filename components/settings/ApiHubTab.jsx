"use client";

import { useEffect, useState } from "react";
import { ExternalLink, Save, CheckCircle2 } from "lucide-react";
import { API_INTEGRATIONS, API_STORAGE_PREFIX } from "@/lib/settingsData";

function loadIntegrationValues(id) {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(`${API_STORAGE_PREFIX}${id}`);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function isIntegrationConnected(integration, values) {
  return integration.fields.every((field) => values[field.key]?.trim());
}

function IntegrationCard({ integration }) {
  const [values, setValues] = useState({});
  const [saved, setSaved] = useState(false);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const stored = loadIntegrationValues(integration.id);
    setValues(stored);
    setConnected(isIntegrationConnected(integration, stored));
  }, [integration]);

  const handleChange = (key, value) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    localStorage.setItem(
      `${API_STORAGE_PREFIX}${integration.id}`,
      JSON.stringify(values)
    );
    setConnected(isIntegrationConnected(integration, values));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="relative bg-gray-900 border border-gray-800 rounded-2xl p-5 flex flex-col gap-4 hover:border-gray-700 transition-colors">
      {connected && (
        <div className="absolute top-4 right-4 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-semibold border border-emerald-500/30">
          <CheckCircle2 size={11} />
          연동 완료 🟢
        </div>
      )}

      <div className="pr-24">
        <span
          className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-medium border mb-2 ${integration.accent}`}
        >
          {integration.name}
        </span>
        <p className="text-xs text-gray-400 leading-relaxed">
          {integration.description}
        </p>
        {integration.id === "github" && values.username?.trim() && (
          <p className="text-[11px] text-violet-400 mt-2 font-mono">
            연동 계정: @{values.username.trim()}
          </p>
        )}
      </div>

      <div className="space-y-3">
        {integration.fields.map((field) => (
          <div key={field.key}>
            <label className="text-[11px] text-gray-500 mb-1 block">
              {field.label}
            </label>
            <input
              type={field.type}
              value={values[field.key] || ""}
              onChange={(e) => handleChange(field.key, e.target.value)}
              placeholder={field.placeholder}
              className="w-full bg-gray-950 border border-gray-800 rounded-xl px-3 py-2 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-orange-500/60 font-mono"
              autoComplete="off"
            />
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 pt-1 mt-auto">
        <a
          href={integration.issueUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-gray-950 border border-gray-800 text-gray-300 hover:text-white hover:border-gray-600 transition-colors"
        >
          API 발급받으러 가기
          <ExternalLink size={12} />
        </a>
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-orange-500 hover:bg-orange-600 text-white transition-colors"
        >
          <Save size={12} />
          {saved ? "저장됨!" : "저장하기"}
        </button>
      </div>
    </div>
  );
}

export default function ApiHubTab() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-white">API 통합 연동 센터</h2>
        <p className="text-sm text-gray-400 mt-1">
          외부 서비스 API 키를 등록하면 기획·빌드 워크플로우에서 바로 활용할 수
          있습니다. 모든 키는 브라우저 localStorage에만 저장됩니다.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {API_INTEGRATIONS.map((integration) => (
          <IntegrationCard key={integration.id} integration={integration} />
        ))}
      </div>
    </div>
  );
}
