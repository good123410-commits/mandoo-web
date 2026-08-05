import { createCanvasElement, normalizeComponents } from "./canvasTypes";
import { createDefaultPages, normalizeFrontendPages } from "./frontendPages";

export const PROJECT_STORAGE_KEY = "mandooweb_project_v1";
export const PROJECT_VERSION = 1;

export const DEFAULT_WORKSHEET_CONTENT = `# 만두웹 기획서 초안 (Lv1)

## 1. 프로젝트 개요
- **목적:** Cursor AI 코딩 툴을 위한 최적의 스펙 패키지 빌드
- **타겟:** AI 기반 풀스택 개발을 원하는 빌더

## 2. 핵심 기능 요구사항
- [ ] 로컬 폴더 연동 및 구조 분석
- [ ] @ / 슬래시 명령어를 통한 외부 API 가이드 호출
- [ ] 3단계 프론트엔드 캔버스 드래그 앤 드롭
- [ ] 원클릭 ZIP 패키징 (기획서 + DB 스키마 + API 명세)
`;

export function createDefaultProject() {
  const now = new Date().toISOString();
  return {
    version: PROJECT_VERSION,
    projectName: "만두웹 프로젝트",
    folderPath: "",
    updatedAt: now,
    createdAt: now,
    planning: {
      worksheets: [
        {
          id: "worksheet-1",
          title: "기획서 초안 (Lv1)",
          content: DEFAULT_WORKSHEET_CONTENT,
        },
      ],
      activeWorksheetId: "worksheet-1",
    },
    frontend: {
      pages: createDefaultPages(),
      activePageId: "page-1",
      selectedComponentId: null,
      selectedSubElementId: null,
      selectedComponentIds: [],
      selectedDevice: "pc",
      designerTab: "canvas",
      fontId: "pretendard",
      appliedTemplateId: null,
      paletteOpen: false,
      propertiesOpen: false,
      dockOpen: false,
      dockTab: null,
      codePanelOpen: false,
      theme: { primary: "#f97316", secondary: "#1e293b" },
      naverMap: {
        clientId: "",
        lat: 37.5665,
        lng: 126.978,
        zoom: 14,
        enabled: false,
      },
    },
    backend: {
      schemas: [
        {
          id: 1,
          name: "users",
          columns: "id (PK), email, password_hash, created_at",
        },
        {
          id: 2,
          name: "projects",
          columns: "id (PK), user_id (FK), title, spec_data, updated_at",
        },
      ],
      envVars: [
        {
          id: 1,
          key: "NEXT_PUBLIC_API_URL",
          value: "https://api.mandooweb.com",
        },
        {
          id: 2,
          key: "DATABASE_URL",
          value: "postgresql://user:password@localhost:5432/mandoo",
        },
      ],
      authOptions: {
        kakao: false,
        google: false,
        jwt: true,
        session: false,
        naver: false,
      },
      naverApi: {
        clientId: "",
        clientSecret: "",
        searchEnabled: true,
        loginEnabled: true,
      },
    },
  };
}

export function mergeProject(saved) {
  const defaults = createDefaultProject();
  const pageData = normalizeFrontendPages(saved?.frontend, defaults.frontend.pages);

  return {
    ...defaults,
    ...saved,
    planning: { ...defaults.planning, ...saved?.planning },
    frontend: {
      ...defaults.frontend,
      ...saved?.frontend,
      ...pageData,
      fontId: saved?.frontend?.fontId ?? defaults.frontend.fontId,
      designerTab: saved?.frontend?.designerTab ?? defaults.frontend.designerTab,
      appliedTemplateId:
        saved?.frontend?.appliedTemplateId ?? defaults.frontend.appliedTemplateId,
      paletteOpen: saved?.frontend?.paletteOpen ?? defaults.frontend.paletteOpen,
      propertiesOpen:
        saved?.frontend?.propertiesOpen ?? defaults.frontend.propertiesOpen,
      dockOpen: saved?.frontend?.dockOpen ?? defaults.frontend.dockOpen,
      dockTab: saved?.frontend?.dockTab ?? defaults.frontend.dockTab,
      codePanelOpen:
        saved?.frontend?.codePanelOpen ?? defaults.frontend.codePanelOpen,
      selectedSubElementId:
        saved?.frontend?.selectedSubElementId ?? defaults.frontend.selectedSubElementId,
      selectedComponentIds:
        saved?.frontend?.selectedComponentIds ??
        (saved?.frontend?.selectedComponentId
          ? [saved.frontend.selectedComponentId]
          : defaults.frontend.selectedComponentIds),
      theme: { ...defaults.frontend.theme, ...saved?.frontend?.theme },
      naverMap: { ...defaults.frontend.naverMap, ...saved?.frontend?.naverMap },
    },
    backend: {
      ...defaults.backend,
      ...saved?.backend,
      authOptions: {
        ...defaults.backend.authOptions,
        ...saved?.backend?.authOptions,
      },
      naverApi: { ...defaults.backend.naverApi, ...saved?.backend?.naverApi },
    },
  };
}
