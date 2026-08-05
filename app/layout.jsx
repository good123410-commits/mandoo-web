"use client";

import "./globals.css";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cloud, User, Layers, Settings, Home } from "lucide-react";
import { WorkspaceProvider, useWorkspace, LAST_WORKSPACE_PATH_KEY } from "@/components/workspace/WorkspaceContext";
import SubSidebar from "@/components/workspace/SubSidebar";
import { isWorkspaceRoute } from "@/lib/subSidebarConfig";

const NAV_ITEMS = [
  { href: "/", label: "홈 화면", icon: Home, short: "홈" },
  {
    href: "/planning",
    label: "작업하기",
    icon: Layers,
    short: "작업",
    workspace: true,
  },
  { href: "/settings", label: "설정", icon: Settings, short: "설정" },
];

function AutoSaveIndicator({ compact = false }) {
  const { hydrated, lastSavedAt, project } = useWorkspace();
  if (!hydrated) return null;

  const time = lastSavedAt
    ? new Date(lastSavedAt).toLocaleTimeString("ko-KR", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  if (compact) {
    return (
      <div className="flex items-center gap-1.5 text-[9px] text-gray-500 truncate" title={project.projectName}>
        <Cloud size={11} className="text-emerald-500/70 shrink-0" />
        <span className="truncate">{time ? `저장 ${time}` : "자동 저장"}</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 text-[10px] text-gray-500 px-1">
      <Cloud size={12} className="text-emerald-500/70 shrink-0" />
      <span className="truncate">
        {project.projectName}
        {time ? ` · ${time}` : ""}
      </span>
    </div>
  );
}

function AccountButton({ compact = false }) {
  return (
    <button
      type="button"
      onClick={() => alert("로그인/회원가입 모달 창이 열릴 예정입니다!")}
      className={`flex items-center gap-2 w-full bg-gray-800/80 hover:bg-gray-700 text-gray-200 rounded-lg text-sm font-medium border border-gray-700 transition-all cursor-pointer ${
        compact ? "justify-center px-3 py-2" : "px-3 py-2.5"
      }`}
    >
      <User size={compact ? 18 : 16} className="shrink-0" />
      {!compact && <span className="truncate">계정 / 로그인</span>}
      {compact && <span className="sr-only">계정 / 로그인</span>}
    </button>
  );
}

function getLastWorkspacePath() {
  if (typeof window === "undefined") return "/planning";
  return localStorage.getItem(LAST_WORKSPACE_PATH_KEY) || "/planning";
}

function MainNav() {
  const pathname = usePathname();
  const { toggleSubSidebarCollapsed } = useWorkspace();
  const inWorkspace = isWorkspaceRoute(pathname);

  const navClass = (active) =>
    `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium border ${
      active
        ? "bg-orange-500/15 text-orange-300 border-orange-500/20"
        : "text-gray-300 hover:bg-gray-800 hover:text-white border-transparent"
    }`;

  return (
    <>
      {/* Desktop — 좌측 사이드바 */}
      <aside className="hidden md:flex w-64 bg-gray-900 border-r border-gray-800 flex-col shrink-0 h-full min-h-0">
        <div className="shrink-0 px-4 pt-5 pb-4">
          <Link href="/" className="flex items-center gap-2 px-1">
            <span className="text-2xl font-black bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
              🥟 mandooweb
            </span>
          </Link>
        </div>

        <nav className="flex-1 min-h-0 overflow-y-auto px-3 space-y-1">
          {NAV_ITEMS.map(({ href, label, icon: Icon, workspace, short }) => {
            const isActive = workspace
              ? inWorkspace
              : href === "/"
                ? pathname === "/"
                : pathname.startsWith(href);

            if (workspace && inWorkspace) {
              return (
                <button
                  key={href}
                  type="button"
                  onClick={toggleSubSidebarCollapsed}
                  title="워크스페이스 네비게이션 접기/펼치기 (현재 단계 유지)"
                  className={`w-full ${navClass(isActive)}`}
                >
                  <Icon size={18} className="shrink-0" />
                  <span className="truncate">{label}</span>
                </button>
              );
            }

            const targetHref = workspace ? getLastWorkspacePath() : href;

            return (
              <Link key={href} href={targetHref} className={navClass(isActive)}>
                <Icon size={18} className="shrink-0" />
                <span className="truncate">{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="shrink-0 mt-auto border-t border-gray-800 p-3 space-y-2.5">
          <AutoSaveIndicator />
          <AccountButton />
          <p className="text-[10px] text-gray-600 text-center pt-0.5">v1.0.0 · 3-Stage</p>
        </div>
      </aside>

      {/* Mobile — 하단 네비게이션 */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 flex items-stretch border-t border-gray-800 bg-gray-900/95 backdrop-blur pb-[max(0px,env(safe-area-inset-bottom))]">
        {NAV_ITEMS.map(({ href, label, icon: Icon, workspace, short }) => {
          const isActive = workspace
            ? inWorkspace
            : href === "/"
              ? pathname === "/"
              : pathname.startsWith(href);

          if (workspace && inWorkspace) {
            return (
              <button
                key={href}
                type="button"
                onClick={toggleSubSidebarCollapsed}
                className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-medium ${
                  isActive ? "text-orange-400" : "text-gray-500"
                }`}
              >
                <Icon size={20} />
                <span>{short ?? label}</span>
              </button>
            );
          }

          const targetHref = workspace ? getLastWorkspacePath() : href;

          return (
            <Link
              key={href}
              href={targetHref}
              className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-medium transition-colors ${
                isActive ? "text-orange-400" : "text-gray-500"
              }`}
            >
              <Icon size={20} />
              <span>{short ?? label}</span>
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => alert("로그인/회원가입 모달 창이 열릴 예정입니다!")}
          className="flex-1 flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-medium text-gray-500"
          aria-label="계정 / 로그인"
        >
          <User size={20} />
          <span>계정</span>
        </button>
      </nav>
    </>
  );
}

function LayoutInner({ children }) {
  const pathname = usePathname();
  const inWorkspace = isWorkspaceRoute(pathname);
  const isCanvas = pathname.startsWith("/frontend");

  return (
    <div className="flex flex-1 min-w-0 min-h-0 h-full w-full overflow-hidden">
      <MainNav />
      <SubSidebar />
      <main
        className={`flex-1 min-w-0 min-h-0 bg-gray-950 ${
          inWorkspace ? "overflow-hidden flex flex-col" : "overflow-y-auto p-6 md:p-8 pb-20 md:pb-8"
        }`}
      >
        {inWorkspace ? (
          isCanvas ? (
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden">{children}</div>
          ) : (
            <div className="flex-1 min-h-0 overflow-y-auto p-6 md:p-8">{children}</div>
          )
        ) : (
          children
        )}
      </main>
    </div>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body className="bg-gray-950 text-gray-100 flex h-[100dvh] w-full overflow-hidden">
        <WorkspaceProvider>
          <LayoutInner>{children}</LayoutInner>
        </WorkspaceProvider>
      </body>
    </html>
  );
}
