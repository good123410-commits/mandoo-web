"use client";

import { useState } from "react";
import { FileText, Shield, Package, ExternalLink } from "lucide-react";
import {
  TERMS_OF_SERVICE,
  PRIVACY_POLICY,
  OPEN_SOURCE_LICENSES,
} from "@/lib/settingsData";

const POLICY_SECTIONS = [
  {
    id: "terms",
    label: "서비스 이용약관",
    icon: FileText,
    iconColor: "text-orange-400",
    content: TERMS_OF_SERVICE,
  },
  {
    id: "privacy",
    label: "개인정보 처리방침",
    icon: Shield,
    iconColor: "text-blue-400",
    content: PRIVACY_POLICY,
  },
  {
    id: "oss",
    label: "오픈소스 라이선스",
    icon: Package,
    iconColor: "text-emerald-400",
    content: null,
  },
];

function MarkdownBox({ content }) {
  return (
    <div className="h-80 overflow-y-auto rounded-xl bg-gray-950 border border-gray-800 p-4">
      <pre className="text-xs text-gray-300 whitespace-pre-wrap leading-relaxed font-sans">
        {content}
      </pre>
    </div>
  );
}

export default function TermsTab() {
  const [activeSection, setActiveSection] = useState("terms");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-white">약관 및 법적 고지</h2>
        <p className="text-sm text-gray-400 mt-1">
          서비스 이용약관, 개인정보 처리방침 및 오픈소스 고지를 확인하세요.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {POLICY_SECTIONS.map(({ id, label, icon: Icon, iconColor }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveSection(id)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-all border ${
              activeSection === id
                ? "bg-orange-500/15 border-orange-500/30 text-orange-300"
                : "bg-gray-900 border-gray-800 text-gray-400 hover:text-white hover:border-gray-700"
            }`}
          >
            <Icon size={14} className={iconColor} />
            {label}
          </button>
        ))}
      </div>

      {activeSection === "terms" && (
        <section className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <FileText size={16} className="text-orange-400" />
            서비스 이용약관
          </h3>
          <MarkdownBox content={TERMS_OF_SERVICE} />
        </section>
      )}

      {activeSection === "privacy" && (
        <section className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Shield size={16} className="text-blue-400" />
            개인정보 처리방침
          </h3>
          <MarkdownBox content={PRIVACY_POLICY} />
          <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-300">
            API Key 등 민감 설정은 이용자 브라우저에만 저장되며, 서버로
            전송되지 않을 수 있습니다.
          </div>
        </section>
      )}

      {activeSection === "oss" && (
        <section className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Package size={16} className="text-emerald-400" />
            오픈소스 라이선스 고지
          </h3>
          <p className="text-xs text-gray-400">
            본 서비스는 다음 오픈소스 라이브러리를 사용합니다.
          </p>
          <div className="space-y-2">
            {OPEN_SOURCE_LICENSES.map((lib) => (
              <div
                key={lib.name}
                className="flex items-center justify-between p-3 rounded-xl bg-gray-950 border border-gray-800"
              >
                <div>
                  <span className="text-sm font-medium text-white">
                    {lib.name}
                  </span>
                  <span className="text-[10px] text-gray-500 ml-2">
                    v{lib.version}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-gray-800 text-gray-400">
                    {lib.license}
                  </span>
                  <a
                    href={lib.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-orange-400 transition-colors"
                  >
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
