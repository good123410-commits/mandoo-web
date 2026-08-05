"use client";

import { useState, useRef } from "react";
import { useWorkspace } from "@/components/workspace/WorkspaceContext";
import StageExportBar from "@/components/workspace/StageExportBar";
import {
  FolderOpen,
  FileCode,
  CheckCircle,
  Download,
  Plus,
  AtSign,
  X,
} from "lucide-react";

// 명령어별 실무형 마크다운 템플릿 본문
const TEMPLATE_AI_SPEC_FORM = `# AI 표준 제작 양식 (PRD)

## 1. 프로젝트 개요
- **서비스명:** (예: 만두웹)
- **한 줄 소개:** (예: AI 에이전트 전용 기획·빌드 플랫폼)
- **목적:** (해결하려는 문제와 기대 효과)
- **출시 목표일:** YYYY-MM-DD

## 2. 타겟 유저 (Persona)
| 구분 | 설명 |
|------|------|
| **메인 타겟** | (예: 1인 창업자, 비개발 기획자) |
| **서브 타겟** | (예: 주니어 개발자, 프리랜서) |
| **핵심 니즈** | (예: 빠른 MVP, AI 코딩 툴 연동) |
| **페인 포인트** | (예: 모호한 프롬프트, 코드 꼬임) |

## 3. 핵심 기능 정의서
| 우선순위 | 기능명 | 설명 | 성공 기준 |
|----------|--------|------|-----------|
| P0 | (필수 기능 1) | | |
| P0 | (필수 기능 2) | | |
| P1 | (중요 기능) | | |
| P2 | (추후 기능) | | |

## 4. 비기능 요구사항
- **성능:** (예: 페이지 로드 3초 이내)
- **보안:** (예: OAuth 2.0, HTTPS 필수)
- **호환:** (예: Chrome, Safari, 모바일 반응형)

## 5. 제외 범위 (Out of Scope)
- (이번 버전에서 하지 않을 것)
`;

const TEMPLATE_KAKAO_LOGIN_API = `# API 연동 명세 — 카카오 로그인

## 1. 개요
- **연동 대상:** 카카오 로그인 (Kakao OAuth 2.0)
- **공식 문서:** https://developers.kakao.com/docs/latest/ko/kakaologin/rest-api
- **인증 방식:** Authorization Code Grant

## 2. 환경변수 (.env)
\`\`\`env
NEXT_PUBLIC_KAKAO_JS_KEY=your_javascript_key
KAKAO_REST_API_KEY=your_rest_api_key
KAKAO_CLIENT_SECRET=your_client_secret
KAKAO_REDIRECT_URI=https://your-domain.com/auth/kakao/callback
\`\`\`

## 3. API 엔드포인트

### 3-1. 인가 코드 요청 (프론트 → 카카오)
- **URL:** \`GET https://kauth.kakao.com/oauth/authorize\`
- **Query:** \`client_id\`, \`redirect_uri\`, \`response_type=code\`

### 3-2. 토큰 발급 (백엔드 → 카카오)
- **URL:** \`POST https://kauth.kakao.com/oauth/token\`
- **Request Body (application/x-www-form-urlencoded):**
\`\`\`json
{
  "grant_type": "authorization_code",
  "client_id": "REST_API_KEY",
  "redirect_uri": "REDIRECT_URI",
  "code": "AUTHORIZATION_CODE"
}
\`\`\`
- **Response (200 OK):**
\`\`\`json
{
  "access_token": "xxx",
  "token_type": "bearer",
  "refresh_token": "xxx",
  "expires_in": 21599
}
\`\`\`

### 3-3. 사용자 정보 조회
- **URL:** \`GET https://kapi.kakao.com/v2/user/me\`
- **Header:** \`Authorization: Bearer {access_token}\`
- **Response (200 OK):**
\`\`\`json
{
  "id": 123456789,
  "kakao_account": {
    "email": "user@example.com",
    "profile": { "nickname": "닉네임" }
  }
}
\`\`\`

## 4. 에러 처리
| HTTP 코드 | 의미 | 대응 |
|-----------|------|------|
| 400 | 잘못된 요청 (code 만료 등) | 로그인 페이지로 리다이렉트 |
| 401 | 토큰 만료 | refresh_token으로 재발급 |
| 403 | 권한 없음 | 사용자에게 안내 메시지 |
`;

const TEMPLATE_INPUT_BLOCK = `# 실무 입력 폼 블록 — API 키 / 설정 입력

## 1. 화면 목적
- 사용자가 외부 API 키, Client ID, DB 접속 정보 등을 **안전하게 입력**하고 프로젝트에 매핑한다.

## 2. UI 구조 (와이어프레임 설명)
\`\`\`
┌─────────────────────────────────────┐
│  [블록 제목: API 키 설정]            │
├─────────────────────────────────────┤
│  라벨: API Key                       │
│  [________________________] (password)│
│  라벨: Client ID                     │
│  [________________________]          │
│  라벨: Secret (선택)                 │
│  [________________________] (password)│
│  [ 저장 ]  [ 취소 ]                  │
└─────────────────────────────────────┘
\`\`\`

## 3. 상태 관리 (State) 기획
| State 키 | 타입 | 초기값 | 설명 |
|----------|------|--------|------|
| \`apiKey\` | string | \`""\` | API 키 입력값 |
| \`clientId\` | string | \`""\` | Client ID |
| \`isSaving\` | boolean | \`false\` | 저장 중 로딩 |
| \`errors\` | object | \`{}\` | 필드별 검증 에러 |

## 4. 유효성 검증 규칙
- API Key: 필수, 최소 10자
- Client ID: 필수, 영문+숫자
- Secret: 선택, 입력 시 마스킹 표시

## 5. 저장 후 동작
- 성공: 토스트 "저장되었습니다" + .env 템플릿에 반영
- 실패: 필드 하단에 에러 메시지 표시
`;

const TEMPLATE_DB_SCHEMA = `# DB 스키마 설계서

## 1. 개요
- **DB 종류:** (예: PostgreSQL / Supabase)
- **인코딩:** UTF-8

## 2. 테이블 정의

### users (사용자)
| 컬럼명 | 타입 | PK | NULL | 기본값 | 설명 |
|--------|------|----|------|--------|------|
| id | uuid | ✓ | NO | gen_random_uuid() | 사용자 ID |
| email | varchar(255) | | NO | | 이메일 (unique) |
| name | varchar(100) | | YES | | 표시 이름 |
| avatar_url | text | | YES | | 프로필 이미지 URL |
| created_at | timestamptz | | NO | now() | 생성일시 |
| updated_at | timestamptz | | NO | now() | 수정일시 |

### projects (프로젝트)
| 컬럼명 | 타입 | PK | NULL | 기본값 | 설명 |
|--------|------|----|------|--------|------|
| id | uuid | ✓ | NO | gen_random_uuid() | 프로젝트 ID |
| user_id | uuid | | NO | | FK → users.id |
| title | varchar(200) | | NO | | 프로젝트명 |
| content | text | | YES | | 기획서 본문 (markdown) |
| created_at | timestamptz | | NO | now() | |
| updated_at | timestamptz | | NO | now() | |

## 3. 관계 (ERD 요약)
- \`users\` 1 ── N \`projects\`

## 4. 인덱스
- \`users(email)\` UNIQUE
- \`projects(user_id)\` INDEX
`;

const TEMPLATE_CURSOR_PROMPT = `# Cursor AI 시스템 프롬프트 (개발 지시서)

\`\`\`markdown
## Context
You are building a web application based on the following specification.
Read all attached docs/ files before writing any code.

## Tech Stack
- Frontend: Next.js (App Router), Tailwind CSS, shadcn/ui
- Backend: Next.js API Routes or Supabase
- DB: Supabase (PostgreSQL)
- Deploy: Vercel

## Requirements (must implement)
1. (기능 1 — 구체적으로)
2. (기능 2 — 구체적으로)
3. (기능 3 — 구체적으로)

## File Structure Convention
- Pages: app/[route]/page.jsx
- Components: components/
- API: app/api/[route]/route.js
- Spec docs: docs/*.md

## Rules
- Follow existing code style in the repo
- Do not invent APIs not in the spec
- Ask before adding new dependencies
- Write TypeScript/JSX with clear prop types where applicable

## Deliverables
- Working UI matching the planning spec
- Environment variables documented in .env.example
- README update if setup steps change
\`\`\`

## 사용 방법
1. 위 블록 내용을 Cursor 채팅 또는 .cursorrules에 붙여넣기
2. docs/ 폴더의 기획서·API·DB 스키마 파일을 @로 첨부
3. "위 스펙대로 구현해줘"라고 요청
`;

// `@` / `/` 입력 시 뜨는 스마트 팝업 — 각 항목에 template 본문 연결
const SMART_POPUP_ITEMS = [
  {
    id: "ai-spec-form",
    label: "AI 표준 제작 양식 폼",
    value: "@ai-spec-form",
    template: TEMPLATE_AI_SPEC_FORM,
  },
  {
    id: "api-shortcut",
    label: "API 연동 숏컷 (카카오 로그인)",
    value: "@kakao-login-api",
    template: TEMPLATE_KAKAO_LOGIN_API,
  },
  {
    id: "input-block",
    label: "실무 입력 폼 블록 (API 키)",
    value: "@api-key-input-block",
    template: TEMPLATE_INPUT_BLOCK,
  },
  {
    id: "db-schema",
    label: "DB 스키마 자동 생성",
    value: "/db-schema",
    template: TEMPLATE_DB_SCHEMA,
  },
  {
    id: "cursor-prompt",
    label: "Cursor AI 프롬프트 변환",
    value: "/cursor-prompt",
    template: TEMPLATE_CURSOR_PROMPT,
  },
];

const DEFAULT_WORKSHEET_CONTENT = `# 만두웹 기획서 초안 (Lv1)

## 1. 프로젝트 개요
- **목적:** Cursor AI 코딩 툴을 위한 최적의 스펙 패키지 빌드
- **타겟:** AI 기반 풀스택 개발을 원하는 빌더

## 2. 핵심 기능 요구사항
- [ ] 로컬 폴더 연동 및 구조 분석
- [ ] @ / 슬래시 명령어를 통한 외부 API 가이드 호출
- [ ] 3단계 프론트엔드 캔버스 드래그 앤 드롭
- [ ] 원클릭 ZIP 패키징 (기획서 + DB 스키마 + API 명세)
`;

export default function PlanningPage() {
  const { project, updatePlanning, setProjectMeta, hydrated } = useWorkspace();
  const { worksheets, activeWorksheetId } = project.planning;
  const folderPath = project.folderPath;

  const activeWorksheet = worksheets.find((ws) => ws.id === activeWorksheetId);

  // 스마트 팝업 상태: 좌표 계산 없이 '트리거 문자가 있었던 위치'만 기억한다.
  const [showSmartPopup, setShowSmartPopup] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [triggerIndex, setTriggerIndex] = useState(-1);
  const textareaRef = useRef(null);

  const filteredPopupItems = SMART_POPUP_ITEMS.filter(
    (item) =>
      item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.value.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 워크시트 내용을 갱신하는 공통 헬퍼
  const updateActiveWorksheetContent = (newContent) => {
    updatePlanning({
      worksheets: worksheets.map((ws) =>
        ws.id === activeWorksheetId ? { ...ws, content: newContent } : ws
      ),
    });
  };

  // 텍스트 변경 시마다 '@' 또는 '/' 트리거를 감지해 팝업을 열고 닫는다.
  const handleContentChange = (e) => {
    const newValue = e.target.value;
    const cursorPos = e.target.selectionStart;
    updateActiveWorksheetContent(newValue);

    const textBeforeCursor = newValue.substring(0, cursorPos);
    const atIdx = textBeforeCursor.lastIndexOf("@");
    const slashIdx = textBeforeCursor.lastIndexOf("/");
    const idx = Math.max(atIdx, slashIdx);

    if (idx !== -1) {
      const charBeforeTrigger = idx === 0 ? " " : textBeforeCursor[idx - 1];
      const query = textBeforeCursor.substring(idx + 1);
      const isValidStart = idx === 0 || /\s/.test(charBeforeTrigger);
      const hasNoSpaceAfter = !/\s/.test(query);

      if (isValidStart && hasNoSpaceAfter) {
        setTriggerIndex(idx);
        setSearchQuery(query);
        setShowSmartPopup(true);
        setHighlightedIndex(0);
        return;
      }
    }

    setShowSmartPopup(false);
    setSearchQuery("");
    setTriggerIndex(-1);
  };

  // 팝업이 떠 있을 때 키보드 네비게이션 처리
  const handleKeyDown = (e) => {
    if (!showSmartPopup) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        filteredPopupItems.length ? (prev + 1) % filteredPopupItems.length : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        filteredPopupItems.length
          ? (prev - 1 + filteredPopupItems.length) % filteredPopupItems.length
          : 0
      );
    } else if (e.key === "Enter" || e.key === "Tab") {
      if (filteredPopupItems.length > 0) {
        e.preventDefault();
        handleSelectItem(filteredPopupItems[highlightedIndex] || filteredPopupItems[0]);
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      closePopup();
    }
  };

  const closePopup = () => {
    setShowSmartPopup(false);
    setSearchQuery("");
    setTriggerIndex(-1);
  };

  // 팝업 항목 선택 시 해당 항목의 풍성한 마크다운 템플릿 전체를 에디터에 삽입
  const handleSelectItem = (item) => {
    const textarea = textareaRef.current;
    if (!activeWorksheet || !textarea || triggerIndex === -1) return;

    const cursorPos = textarea.selectionStart;
    const content = activeWorksheet.content;
    const insertBody = item.template || item.value;

    const before = content.substring(0, triggerIndex);
    const after = content.substring(cursorPos);
    const needsLeadingNewline = before.length > 0 && !before.endsWith("\n");
    const needsTrailingNewline = after.length > 0 && !after.startsWith("\n");

    const newContent =
      before +
      (needsLeadingNewline ? "\n\n" : "") +
      insertBody +
      (needsTrailingNewline ? "\n\n" : "") +
      after;

    updateActiveWorksheetContent(newContent);
    closePopup();

    requestAnimationFrame(() => {
      const insertStart =
        before.length + (needsLeadingNewline ? 2 : 0);
      const insertEnd = insertStart + insertBody.length;
      textarea.focus();
      textarea.setSelectionRange(insertEnd, insertEnd);
    });
  };

  const handleFolderSelect = () => {
    setProjectMeta({ folderPath: "F:/git/mandooweb (연동됨)" });
  };

  const handleAddWorksheet = () => {
    const nextNumber = worksheets.length + 1;
    const newWorksheet = {
      id: `worksheet-${Date.now()}`,
      title: `새 워크시트 ${nextNumber}`,
      content: `# 새 워크시트 ${nextNumber}\n\n내용을 작성하세요.`,
    };
    updatePlanning({
      worksheets: [...worksheets, newWorksheet],
      activeWorksheetId: newWorksheet.id,
    });
  };

  const handleDeleteWorksheet = (id, e) => {
    e.stopPropagation();
    if (worksheets.length <= 1) return;

    const index = worksheets.findIndex((ws) => ws.id === id);
    const nextWorksheets = worksheets.filter((ws) => ws.id !== id);
    const nextIndex = Math.min(index, nextWorksheets.length - 1);

    updatePlanning({
      worksheets: nextWorksheets,
      activeWorksheetId: nextWorksheets[nextIndex].id,
    });
  };

  if (!hydrated) {
    return (
      <div className="max-w-6xl mx-auto p-12 text-center text-gray-500 text-sm">
        워크스페이스 불러오는 중...
      </div>
    );
  }

  const handleDownloadMarkdown = () => {
    if (!activeWorksheet) return;

    const blob = new Blob([activeWorksheet.content], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `mandooweb_planning_spec_${activeWorksheet.title.replace(/\s/g, "_")}.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* 상단 타이틀 및 제어 패널 */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-gray-900 border border-gray-800 p-6 rounded-2xl">
        <div className="space-y-1 flex-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-blue-500/10 text-blue-400 text-xs font-medium border border-blue-500/20">
            1단계: 기획작업
          </div>
          <h1 className="text-2xl font-bold text-white">스마트 기획 워크시트</h1>
          <p className="text-sm text-gray-400">
            로컬 프로젝트 폴더를 매핑하고, 마크다운과 명령어(`@`, `/`)를 활용해
            정교한 기획 스펙을 작성합니다.
          </p>
        </div>

        {/* 액션 버튼 그룹 */}
        <div className="flex items-center gap-3">
          <StageExportBar stage="planning" />
          <button
            onClick={handleFolderSelect}
            className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-gray-200 px-4 py-2.5 rounded-xl text-sm font-medium border border-gray-700 transition-all cursor-pointer"
          >
            <FolderOpen size={16} className="text-orange-400" />
            <span>{folderPath ? "폴더 변경" : "로컬 폴더 연동"}</span>
          </button>

          <button
            onClick={handleDownloadMarkdown}
            className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-orange-500/20 cursor-pointer"
          >
            <Download size={16} />
            <span>기획서(.md) 내보내기</span>
          </button>
        </div>
      </div>

      {/* 연동된 폴더 경로 표시 바 */}
      {folderPath && (
        <div className="flex items-center gap-2 px-4 py-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-sm">
          <CheckCircle size={16} />
          <span>
            매핑된 워크스페이스 경로: <strong>{folderPath}</strong>
          </span>
        </div>
      )}

      {/* 메인 마크다운 에디터 영역 */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl flex flex-col overflow-hidden shadow-xl relative">
        <div className="flex items-center justify-between px-4 py-3 bg-gray-950/50 border-b border-gray-800 text-xs text-gray-400 font-mono">
          <div className="flex items-center gap-2">
            <FileCode size={14} className="text-orange-400" />
            <span>{activeWorksheet ? `${activeWorksheet.title}.md` : "spec_document.md"}</span>
          </div>
          <span className="flex items-center gap-1">
            <AtSign size={12} className="text-orange-400" />팁: @ 또는 / 를 입력해 보세요
          </span>
        </div>

        <textarea
          ref={textareaRef}
          value={activeWorksheet ? activeWorksheet.content : ""}
          onChange={handleContentChange}
          onKeyDown={handleKeyDown}
          onBlur={() => setTimeout(closePopup, 150)}
          className="w-full h-[500px] bg-gray-900 text-gray-200 p-5 font-mono text-sm leading-relaxed resize-none focus:outline-none focus:ring-0"
          placeholder="기획 내용을 작성하세요. '@'를 누르면 AI 표준 양식을, '/'를 누르면 시스템 명령어를 호출할 수 있습니다."
        />

        {/* '@' / '/' 스마트 팝업: 좌표 계산 없이 에디터 좌측 하단에 고정으로 플로팅 */}
        {showSmartPopup && filteredPopupItems.length > 0 && (
          <div className="absolute bottom-4 left-4 z-20 w-80 max-h-64 overflow-y-auto bg-gray-800 border border-gray-700 rounded-xl shadow-2xl p-1.5">
            <div className="px-2.5 py-1.5 text-[11px] uppercase tracking-wide text-gray-500 font-semibold">
              AI 표준 양식 / API 숏컷
            </div>
            {filteredPopupItems.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault(); // textarea blur로 인한 팝업 닫힘 방지
                  handleSelectItem(item);
                }}
                onMouseEnter={() => setHighlightedIndex(index)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between gap-2 ${
                  index === highlightedIndex
                    ? "bg-orange-500/20 text-orange-300"
                    : "text-gray-200 hover:bg-gray-700"
                }`}
              >
                <span>{item.label}</span>
                <span className="text-xs font-mono text-gray-500">{item.value}</span>
              </button>
            ))}
          </div>
        )}

        {/* 하단 워크시트 관리 바: '+' 버튼으로 워크시트 동적 추가 */}
        <div
          className="flex items-center gap-1.5 px-3 py-2.5 bg-gray-950/50 border-t border-gray-800 overflow-x-auto"
          role="tablist"
          aria-label="기획서 워크시트 탭"
        >
          {worksheets.map((ws) => {
            const isActive = activeWorksheetId === ws.id;
            const canDelete = worksheets.length > 1;

            return (
              <div
                key={ws.id}
                role="tab"
                aria-selected={isActive}
                tabIndex={0}
                onClick={() => updatePlanning({ activeWorksheetId: ws.id })}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    updatePlanning({ activeWorksheetId: ws.id });
                  }
                }}
                className={`group shrink-0 flex items-center gap-0.5 pl-3 pr-1 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer select-none ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-gray-800/80 text-gray-400 hover:bg-gray-700 hover:text-gray-200"
                }`}
              >
                <span className="truncate max-w-[160px]">{ws.title}</span>
                {canDelete && (
                  <button
                    type="button"
                    onClick={(e) => handleDeleteWorksheet(ws.id, e)}
                    aria-label={`${ws.title} 탭 닫기`}
                    className={`ml-0.5 p-0.5 rounded opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-150 ${
                      isActive
                        ? "text-white/60 hover:text-white hover:bg-blue-500/40"
                        : "text-gray-500 hover:text-gray-200 hover:bg-gray-600/80"
                    }`}
                  >
                    <X size={12} strokeWidth={2.5} />
                  </button>
                )}
              </div>
            );
          })}
          <button
            onClick={handleAddWorksheet}
            title="새 워크시트 추가"
            className="shrink-0 w-7 h-7 flex items-center justify-center rounded-lg bg-gray-800 text-gray-300 hover:bg-orange-500 hover:text-white transition-all"
          >
            <Plus size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
