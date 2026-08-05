"use client";

import { useState, useEffect } from "react";
import {
  X,
  Upload,
  Send,
  FolderOpen,
  CheckCircle2,
  Plus,
  Copy,
} from "lucide-react";
import { useWorkspace } from "./WorkspaceContext";
import { CREATOR_TEMPLATES, instantiateCreatorTemplate } from "@/lib/creatorTemplates";

const PLANNING_TEMPLATES = [
  {
    id: "landing",
    label: "랜딩 페이지형",
    emoji: "🌐",
    content: `# 랜딩 페이지 기획서

## 히어로 섹션
- **헤드라인:** (한 줄 슬로건)
- **서브카피:** (2~3줄 설명)
- **CTA 버튼:** "무료로 시작하기"

## 기능 소개 (3단 카드)
1. (기능 1)
2. (기능 2)
3. (기능 3)

## FAQ / 푸터
- 자주 묻는 질문 3~5개
- 회사 정보, 이용약관 링크
`,
  },
  {
    id: "saas",
    label: "SaaS 대시보드형",
    emoji: "📊",
    content: `# SaaS 대시보드 기획서

## 레이아웃
- 좌측: 접이식 사이드바 네비게이션
- 상단: 검색 + 알림 + 프로필
- 메인: KPI 카드 4개 + 차트 + 최근 활동 테이블

## 핵심 화면
- [ ] 대시보드 홈
- [ ] 프로젝트/워크스페이스 목록
- [ ] 설정 / 빌링
`,
  },
  {
    id: "commerce",
    label: "커머스(쇼핑몰)형",
    emoji: "🛒",
    content: `# 커머스 쇼핑몰 기획서

## 사용자 플로우
1. 메인 → 카테고리 탐색 → 상품 상세
2. 장바구니 → 결제 → 주문 완료

## 필수 기능
- 상품 목록 / 필터 / 정렬
- 장바구니, 찜하기
- PG 결제 연동 (토스/아임포트)
- 주문 내역 / 배송 조회
`,
  },
  {
    id: "blog",
    label: "블로그/포트폴리오형",
    emoji: "✍️",
    content: `# 블로그 / 포트폴리오 기획서

## 구조
- 홈: 최근 글 + 소개
- 글 목록 (태그/카테고리 필터)
- 글 상세 (마크다운 렌더)
- About / Contact

## CMS 연동 (선택)
- Notion API / MDX 파일 기반
`,
  },
];

const FRONTEND_COMPONENTS = [
  { id: "hero", label: "Hero Section", desc: "메인 히어로 배너" },
  { id: "card", label: "Card Grid", desc: "3단 카드 UI" },
  { id: "table", label: "Data Table", desc: "정렬·필터 테이블" },
  { id: "footer", label: "Footer", desc: "하단 푸터" },
  { id: "button", label: "Button Group", desc: "CTA 버튼 세트" },
];

const LAYOUT_PRESETS = [
  { id: "single", label: "1단 싱글 페이지", desc: "풀-width 콘텐츠" },
  { id: "sidebar", label: "2단 사이드바 대시보드", desc: "Nav + Main" },
];

const BACKEND_TABLES = [
  { name: "users", cols: "id (PK), email, name, created_at" },
  { name: "posts", cols: "id (PK), user_id (FK), title, content, created_at" },
  { name: "payments", cols: "id (PK), user_id (FK), amount, status, paid_at" },
];

const API_ROUTES = [
  { method: "POST", path: "/api/auth/login", desc: "로그인" },
  { method: "POST", path: "/api/auth/logout", desc: "로그아웃" },
  { method: "GET", path: "/api/users/me", desc: "내 정보 조회" },
  { method: "GET", path: "/api/posts", desc: "게시글 목록" },
  { method: "POST", path: "/api/posts", desc: "게시글 생성" },
  { method: "PATCH", path: "/api/posts/[id]", desc: "게시글 수정" },
  { method: "DELETE", path: "/api/posts/[id]", desc: "게시글 삭제" },
];

const AUTH_OPTIONS = [
  { id: "kakao", label: "카카오 로그인", checked: false },
  { id: "google", label: "구글 로그인", checked: false },
  { id: "jwt", label: "JWT 토큰 인증", checked: true },
  { id: "session", label: "세션 쿠키 인증", checked: false },
];

function PanelShell({ title, children, onClose, flush = false }) {
  return (
    <div className="flex flex-col flex-1 min-h-0 bg-gray-950">
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-gray-800/80 shrink-0">
        <h3 className="text-xs font-bold text-white truncate pr-2">{title}</h3>
        <button
          type="button"
          onClick={onClose}
          aria-label="패널 닫기"
          className="p-1 rounded-md text-gray-500 hover:text-white hover:bg-gray-800 transition-colors shrink-0"
        >
          <X size={14} />
        </button>
      </div>
      <div
        className={`flex-1 min-h-0 ${flush ? "flex flex-col" : "overflow-y-auto p-3"}`}
      >
        {children}
      </div>
    </div>
  );
}

function PlanningTemplateMarketplace({ dispatch, onClose }) {
  return (
    <PanelShell title="🚀 원클릭 템플릿 마켓플레이스" onClose={onClose}>
      <p className="text-xs text-gray-400 mb-4">
        프리셋을 클릭하면 기획 에디터에 즉시 불러옵니다.
      </p>
      <div className="grid grid-cols-1 gap-2">
        {PLANNING_TEMPLATES.map((tpl) => (
          <button
            key={tpl.id}
            type="button"
            onClick={() => {
              dispatch("load-template", { content: tpl.content, title: tpl.label });
              onClose();
            }}
            className="flex items-center gap-3 p-3 rounded-xl bg-gray-950 border border-gray-800 hover:border-orange-500/50 text-left transition-all group"
          >
            <span className="text-2xl">{tpl.emoji}</span>
            <span className="text-sm font-medium text-gray-200 group-hover:text-orange-300">
              {tpl.label}
            </span>
          </button>
        ))}
      </div>
    </PanelShell>
  );
}

function PlanningDocumentUpload({ dispatch, onClose }) {
  const [fileName, setFileName] = useState("");
  const [preview, setPreview] = useState("");

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    const ext = file.name.split(".").pop()?.toLowerCase();
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = String(ev.target?.result || "");
      setPreview(text.slice(0, 500));
      dispatch("load-document", {
        content: `# ${file.name}\n\n${text}`,
        title: file.name.replace(/\.[^.]+$/, ""),
      });
    };
    if (ext === "md" || ext === "txt") {
      reader.readAsText(file);
    } else {
      setPreview(`(${ext?.toUpperCase()} 파일 — 텍스트 추출은 .md, .txt 지원)`);
      dispatch("load-document", {
        content: `# ${file.name}\n\n(업로드됨: ${file.name})\n\n본문 파싱은 .md, .txt 형식을 권장합니다.`,
        title: file.name.replace(/\.[^.]+$/, ""),
      });
    }
  };

  return (
    <PanelShell title="📂 내 문서 / 로컬 파일 연동" onClose={onClose}>
      <label className="flex flex-col items-center justify-center gap-2 p-8 border-2 border-dashed border-gray-700 rounded-xl cursor-pointer hover:border-orange-500/50 transition-colors">
        <Upload size={28} className="text-gray-500" />
        <span className="text-sm text-gray-300">파일 선택 (.hwp, .docx, .txt, .md)</span>
        <input
          type="file"
          accept=".hwp,.docx,.txt,.md"
          className="hidden"
          onChange={handleFile}
        />
      </label>
      {fileName && (
        <div className="mt-4 p-3 rounded-xl bg-gray-950 border border-gray-800">
          <p className="text-xs text-orange-400 font-mono mb-2">{fileName}</p>
          <pre className="text-[10px] text-gray-500 whitespace-pre-wrap max-h-32 overflow-y-auto">
            {preview}
          </pre>
        </div>
      )}
    </PanelShell>
  );
}

function PlanningAiAssistant({ dispatch, onClose }) {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "어떤 서비스를 만들고 싶으신가요? 간단히 설명해 주세요." },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setInput("");

    const generated = `# AI 생성 기획서 초안

## 서비스 아이디어
${userMsg}

## 1. 프로젝트 개요
- **목적:** (위 아이디어 기반 MVP)
- **타겟:** 1인 창업자 / 비개발 기획자

## 2. 핵심 기능 (P0)
- [ ] 사용자 인증 (소셜 로그인)
- [ ] 메인 대시보드
- [ ] (기능 3)

## 3. 다음 단계
- 프론트엔드 캔버스에서 UI 배치
- 백엔드에서 DB 스키마 정의
`;
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "기획서 초안을 생성했습니다. 에디터에 적용할까요?",
        },
      ]);
      dispatch("load-template", { content: generated, title: "AI 기획서 초안" });
    }, 600);
  };

  return (
    <PanelShell title="💬 AI 기획 도우미" onClose={onClose} flush>
      <div className="flex flex-col flex-1 min-h-0 p-3 gap-3">
        <div className="flex-1 min-h-0 overflow-y-auto space-y-2">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`text-xs p-2.5 rounded-lg leading-relaxed ${
                msg.role === "user"
                  ? "bg-orange-500/10 text-orange-200 ml-2"
                  : "bg-gray-900 text-gray-300 mr-2"
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>
        <div className="flex gap-2 shrink-0 pt-1 border-t border-gray-800/80">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="이런 서비스 만들고 싶어..."
            className="flex-1 bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-orange-500"
          />
          <button
            type="button"
            onClick={handleSend}
            className="p-2 rounded-lg bg-orange-500 text-white hover:bg-orange-600 transition-colors shrink-0"
          >
            <Send size={14} />
          </button>
        </div>
      </div>
    </PanelShell>
  );
}

function PlanningFolderMapping({ dispatch, onClose }) {
  const [path, setPath] = useState("F:/git/mandooweb");
  const [connected, setConnected] = useState(false);

  const handleConnect = () => {
    setConnected(true);
    dispatch("folder-connect", { path });
  };

  return (
    <PanelShell title="🔗 로컬 폴더 매핑 관리" onClose={onClose}>
      <div className="space-y-4">
        <div>
          <label className="text-xs text-gray-400 mb-1.5 block">프로젝트 경로</label>
          <input
            value={path}
            onChange={(e) => setPath(e.target.value)}
            className="w-full bg-gray-950 border border-gray-800 rounded-xl px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-orange-500"
          />
        </div>
        <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
          <input
            type="checkbox"
            checked={connected}
            onChange={(e) => setConnected(e.target.checked)}
            className="rounded border-gray-600"
          />
          폴더 연동 활성화
        </label>
        <button
          type="button"
          onClick={handleConnect}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-sm font-medium text-white border border-gray-700 transition-colors"
        >
          <FolderOpen size={16} className="text-orange-400" />
          경로 매핑 적용
        </button>
        {connected && (
          <div className="flex items-center gap-2 text-xs text-emerald-400">
            <CheckCircle2 size={14} />
            연동됨: {path}
          </div>
        )}
      </div>
    </PanelShell>
  );
}

function FrontendComponentPalette({ dispatch, onClose }) {
  return (
    <PanelShell title="🧩 컴포넌트 팔레트" onClose={onClose}>
      <div className="space-y-2">
        {FRONTEND_COMPONENTS.map((comp) => (
          <button
            key={comp.id}
            type="button"
            onClick={() => {
              dispatch("add-component", comp);
              onClose();
            }}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-gray-950 border border-gray-800 hover:border-amber-500/50 text-left transition-all group"
          >
            <div>
              <span className="text-sm font-medium text-gray-200 group-hover:text-amber-300">
                {comp.label}
              </span>
              <p className="text-[10px] text-gray-500">{comp.desc}</p>
            </div>
            <Plus size={14} className="text-gray-500 group-hover:text-amber-400" />
          </button>
        ))}
      </div>
    </PanelShell>
  );
}

function FrontendCreatorTemplateMarket({ dispatch, onClose }) {
  return (
    <PanelShell title="🏪 크리에이터 템플릿 마켓" onClose={onClose}>
      <p className="text-xs text-gray-400 mb-3">
        템플릿을 선택하면 캔버스에 즉시 적용됩니다.
      </p>
      <div className="space-y-2 max-h-80 overflow-y-auto">
        {CREATOR_TEMPLATES.map((tpl) => (
          <button
            key={tpl.id}
            type="button"
            onClick={() => {
              dispatch("apply-creator-template", {
                instance: instantiateCreatorTemplate(tpl),
              });
              onClose();
            }}
            className="w-full flex items-center gap-3 p-2.5 rounded-xl bg-gray-950 border border-gray-800 hover:border-orange-500/40 text-left transition-all"
          >
            <span className="text-xl">{tpl.preview.emoji}</span>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-gray-200 truncate">
                {tpl.title}
              </p>
              <p className="text-[10px] text-gray-500">{tpl.creator}</p>
            </div>
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => {
          dispatch("open-template-market");
          onClose();
        }}
        className="w-full mt-3 py-2 rounded-xl bg-gray-800 text-xs text-gray-300 border border-gray-700 hover:text-white"
      >
        전체 마켓 화면 열기 →
      </button>
    </PanelShell>
  );
}

function FrontendColorSystem({ dispatch, onClose }) {
  const { project, updateFrontend } = useWorkspace();
  const { primary, secondary } = project.frontend.theme;
  const tailwindSnippet = `@theme inline {
  --color-primary: ${primary};
  --color-secondary: ${secondary};
}`;

  return (
    <PanelShell title="🎨 컬러 시스템 & 폰트" onClose={onClose}>
      <div className="space-y-4">
        <div>
          <label className="text-xs text-gray-400 mb-1 block">메인 컬러</label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={primary}
              onChange={(e) =>
                dispatch("update-theme", { primary: e.target.value })
              }
              className="w-10 h-10 rounded cursor-pointer"
            />
            <span className="text-xs font-mono text-gray-400">{primary}</span>
          </div>
        </div>
        <div>
          <label className="text-xs text-gray-400 mb-1 block">서브 컬러</label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={secondary}
              onChange={(e) =>
                dispatch("update-theme", { secondary: e.target.value })
              }
              className="w-10 h-10 rounded cursor-pointer"
            />
            <span className="text-xs font-mono text-gray-400">{secondary}</span>
          </div>
        </div>
        <pre className="text-[10px] font-mono text-gray-400 bg-gray-950 p-3 rounded-xl border border-gray-800 overflow-x-auto">
          {tailwindSnippet}
        </pre>
        <div>
          <label className="text-xs text-gray-400 mb-1 block">프로젝트 폰트</label>
          <select
            value={project.frontend.fontId ?? "pretendard"}
            onChange={(e) => updateFrontend({ fontId: e.target.value })}
            className="w-full bg-gray-950 border border-gray-800 rounded-lg px-2 py-1.5 text-xs text-white"
          >
            <option value="pretendard">Pretendard</option>
            <option value="nanum-square">나눔스퀘어</option>
            <option value="noto-sans-kr">Noto Sans KR</option>
            <option value="inter">Inter</option>
            <option value="poppins">Poppins</option>
          </select>
        </div>
      </div>
    </PanelShell>
  );
}

function FrontendLayoutPreset({ dispatch, onClose }) {
  return (
    <PanelShell title="📐 캔버스 레이아웃 프리셋" onClose={onClose}>
      <div className="space-y-2">
        {LAYOUT_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => {
              dispatch("apply-layout", preset);
              onClose();
            }}
            className="w-full p-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-amber-500/50 text-left transition-all"
          >
            <span className="text-sm font-medium text-white">{preset.label}</span>
            <p className="text-[10px] text-gray-500 mt-1">{preset.desc}</p>
          </button>
        ))}
      </div>
    </PanelShell>
  );
}

function FrontendNaverMapWidget({ dispatch, onClose }) {
  const { project } = useWorkspace();
  const map = project.frontend.naverMap;

  return (
    <PanelShell title="🗺️ 네이버 지도 위젯" onClose={onClose}>
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-xs text-gray-300">
          <input
            type="checkbox"
            checked={map.enabled}
            onChange={(e) =>
              dispatch("update-naver-map", { enabled: e.target.checked })
            }
            className="rounded border-gray-600"
          />
          캔버스에 지도 위젯 포함
        </label>
        <div>
          <label className="text-[11px] text-gray-500 mb-1 block">
            NCP Client ID
          </label>
          <input
            value={map.clientId}
            onChange={(e) =>
              dispatch("update-naver-map", { clientId: e.target.value })
            }
            placeholder="네이버 지도 Client ID"
            className="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-amber-500"
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[11px] text-gray-500 mb-1 block">위도</label>
            <input
              type="number"
              step="0.0001"
              value={map.lat}
              onChange={(e) =>
                dispatch("update-naver-map", { lat: Number(e.target.value) })
              }
              className="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
            />
          </div>
          <div>
            <label className="text-[11px] text-gray-500 mb-1 block">경도</label>
            <input
              type="number"
              step="0.0001"
              value={map.lng}
              onChange={(e) =>
                dispatch("update-naver-map", { lng: Number(e.target.value) })
              }
              className="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>
        <a
          href="https://www.ncloud.com/product/applicationService/maps"
          target="_blank"
          rel="noopener noreferrer"
          className="block text-center text-[10px] text-amber-400 hover:underline"
        >
          네이버 클라우드 Maps API 발급 ↗
        </a>
      </div>
    </PanelShell>
  );
}

function BackendNaverApiSettings({ dispatch, onClose }) {
  const { project } = useWorkspace();
  const api = project.backend.naverApi;

  return (
    <PanelShell title="🟢 네이버 로그인/검색 API" onClose={onClose}>
      <div className="space-y-3">
        <div>
          <label className="text-[11px] text-gray-500 mb-1 block">
            Client ID
          </label>
          <input
            value={api.clientId}
            onChange={(e) =>
              dispatch("update-naver-api", { clientId: e.target.value })
            }
            className="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-emerald-500"
          />
        </div>
        <div>
          <label className="text-[11px] text-gray-500 mb-1 block">
            Client Secret
          </label>
          <input
            type="password"
            value={api.clientSecret}
            onChange={(e) =>
              dispatch("update-naver-api", { clientSecret: e.target.value })
            }
            className="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-emerald-500"
          />
        </div>
        <label className="flex items-center gap-2 text-xs text-gray-300">
          <input
            type="checkbox"
            checked={api.loginEnabled}
            onChange={(e) => {
              dispatch("update-naver-api", { loginEnabled: e.target.checked });
              dispatch("update-auth-options", { naver: e.target.checked });
            }}
            className="rounded border-gray-600"
          />
          네이버 로그인 연동
        </label>
        <label className="flex items-center gap-2 text-xs text-gray-300">
          <input
            type="checkbox"
            checked={api.searchEnabled}
            onChange={(e) =>
              dispatch("update-naver-api", { searchEnabled: e.target.checked })
            }
            className="rounded border-gray-600"
          />
          네이버 검색 API 연동
        </label>
        <a
          href="https://developers.naver.com/apps/#/register"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1 py-2 rounded-lg bg-gray-900 border border-gray-800 text-[10px] text-emerald-400 hover:border-emerald-500/40"
        >
          API 발급받으러 가기 ↗
        </a>
      </div>
    </PanelShell>
  );
}

function BackendDbSchemaTool({ dispatch, onClose }) {
  return (
    <PanelShell title="🗄️ DB 스키마 설계 툴" onClose={onClose}>
      <p className="text-xs text-gray-400 mb-3">기본 테이블 뼈대를 한 번에 추가합니다.</p>
      <div className="space-y-2 mb-4">
        {BACKEND_TABLES.map((table) => (
          <div
            key={table.name}
            className="p-3 rounded-xl bg-gray-950 border border-gray-800"
          >
            <span className="text-sm font-mono text-emerald-400">{table.name}</span>
            <p className="text-[10px] text-gray-500 font-mono mt-1">{table.cols}</p>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => {
          dispatch("add-schemas", BACKEND_TABLES);
          onClose();
        }}
        className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-sm font-medium text-white transition-colors"
      >
        전체 테이블 에디터에 추가
      </button>
    </PanelShell>
  );
}

function BackendApiEndpoints({ onClose }) {
  return (
    <PanelShell title="🔌 API 엔드포인트 목록" onClose={onClose}>
      <div className="space-y-2">
        {API_ROUTES.map((route, i) => (
          <div
            key={i}
            className="flex items-center gap-2 p-2.5 rounded-xl bg-gray-950 border border-gray-800"
          >
            <span
              className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                route.method === "GET"
                  ? "bg-blue-500/20 text-blue-400"
                  : route.method === "POST"
                    ? "bg-green-500/20 text-green-400"
                    : route.method === "PATCH"
                      ? "bg-amber-500/20 text-amber-400"
                      : "bg-red-500/20 text-red-400"
              }`}
            >
              {route.method}
            </span>
            <span className="text-xs font-mono text-gray-300 flex-1">{route.path}</span>
            <span className="text-[10px] text-gray-500">{route.desc}</span>
          </div>
        ))}
      </div>
    </PanelShell>
  );
}

function BackendAuthSecurity({ onClose }) {
  const [options, setOptions] = useState(AUTH_OPTIONS);

  const toggle = (id) => {
    setOptions((prev) =>
      prev.map((o) => (o.id === id ? { ...o, checked: !o.checked } : o))
    );
  };

  return (
    <PanelShell title="🔐 인증 및 보안 설정" onClose={onClose}>
      <div className="space-y-2">
        {options.map((opt) => (
          <label
            key={opt.id}
            className="flex items-center gap-3 p-3 rounded-xl bg-gray-950 border border-gray-800 cursor-pointer hover:border-emerald-500/30"
          >
            <input
              type="checkbox"
              checked={opt.checked}
              onChange={() => toggle(opt.id)}
              className="rounded border-gray-600"
            />
            <span className="text-sm text-gray-200">{opt.label}</span>
          </label>
        ))}
      </div>
    </PanelShell>
  );
}

function BackendEnvDeploy({ onClose }) {
  const envTemplate = `NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
DATABASE_URL=
KAKAO_REST_API_KEY=
GOOGLE_CLIENT_ID=
JWT_SECRET=
VERCEL_URL=`;

  const copyEnv = () => {
    navigator.clipboard?.writeText(envTemplate);
  };

  return (
    <PanelShell title="📦 배포 및 .env 관리" onClose={onClose}>
      <div className="space-y-3 mb-4">
        {["Supabase", "Firebase", "Vercel"].map((svc) => (
          <div
            key={svc}
            className="p-3 rounded-xl bg-gray-950 border border-gray-800 text-sm text-gray-300"
          >
            {svc} 연동 가이드 → docs/env-{svc.toLowerCase()}.md
          </div>
        ))}
      </div>
      <pre className="text-[10px] font-mono text-gray-400 bg-gray-950 p-3 rounded-xl border border-gray-800 mb-2 overflow-x-auto">
        {envTemplate}
      </pre>
      <button
        type="button"
        onClick={copyEnv}
        className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-xs text-gray-200 border border-gray-700"
      >
        <Copy size={14} />
        .env 템플릿 복사
      </button>
    </PanelShell>
  );
}

const PANEL_MAP = {
  "template-marketplace": PlanningTemplateMarketplace,
  "document-upload": PlanningDocumentUpload,
  "ai-assistant": PlanningAiAssistant,
  "folder-mapping": PlanningFolderMapping,
  "creator-template-market": FrontendCreatorTemplateMarket,
  "component-palette": FrontendComponentPalette,
  "color-system": FrontendColorSystem,
  "layout-preset": FrontendLayoutPreset,
  "naver-map-widget": FrontendNaverMapWidget,
  "naver-api-settings": BackendNaverApiSettings,
  "db-schema-tool": BackendDbSchemaTool,
  "api-endpoints": BackendApiEndpoints,
  "env-deploy": BackendEnvDeploy,
};

/** 서브 사이드바 내부에 인라인으로 렌더링되는 패널 콘텐츠 */
export function SubPanelContent({ panelId }) {
  const { closeSubPanel, dispatchPanelAction } = useWorkspace();

  if (!panelId) return null;

  const PanelComponent = PANEL_MAP[panelId];
  if (!PanelComponent) return null;

  return (
    <PanelComponent dispatch={dispatchPanelAction} onClose={closeSubPanel} />
  );
}
