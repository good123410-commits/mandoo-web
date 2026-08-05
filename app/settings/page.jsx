"use client";

import { useState } from "react";
import { Settings } from "lucide-react";
import { SETTINGS_TABS } from "@/lib/settingsData";
import ApiHubTab from "@/components/settings/ApiHubTab";
import AccountTab from "@/components/settings/AccountTab";
import TermsTab from "@/components/settings/TermsTab";
import SupportTab from "@/components/settings/SupportTab";

const TAB_CONTENT = {
  "api-hub": ApiHubTab,
  account: AccountTab,
  terms: TermsTab,
  support: SupportTab,
};

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("api-hub");
  const ActivePanel = TAB_CONTENT[activeTab];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* 헤더 */}
      <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-gray-500/10 text-gray-300 text-xs font-medium border border-gray-500/20">
              <Settings size={12} />
              Settings Center
            </div>
            <h1 className="text-2xl font-bold text-white">
              종합 설정 및 API 통합 연동 센터
            </h1>
            <p className="text-sm text-gray-400">
              API 키 연동, 계정 관리, 약관 확인, 고객 지원을 한곳에서
              처리하세요.
            </p>
          </div>
        </div>

        {/* 탭 네비게이션 */}
        <nav
          className="flex flex-wrap gap-1.5 mt-6 pt-5 border-t border-gray-800"
          role="tablist"
          aria-label="설정 탭"
        >
          {SETTINGS_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all border ${
                  isActive
                    ? "bg-orange-500/15 border-orange-500/30 text-orange-300 shadow-sm"
                    : "bg-gray-950/60 border-transparent text-gray-400 hover:text-white hover:bg-gray-800 hover:border-gray-700"
                }`}
              >
                <span aria-hidden>{tab.icon}</span>
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* 탭 콘텐츠 */}
      <div
        role="tabpanel"
        className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 md:p-8 min-h-[480px]"
      >
        {ActivePanel && <ActivePanel />}
      </div>
    </div>
  );
}
