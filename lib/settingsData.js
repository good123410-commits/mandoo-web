export const SETTINGS_TABS = [
  { id: "api-hub", label: "API 통합 연동", icon: "🔌" },
  { id: "account", label: "계정 및 프로필", icon: "👤" },
  { id: "terms", label: "약관 및 법적 고지", icon: "⚖️" },
  { id: "support", label: "고객 지원", icon: "📞" },
];

export const API_STORAGE_PREFIX = "mandooweb_settings_api_";
export const PROFILE_STORAGE_KEY = "mandooweb_settings_profile";

export const API_INTEGRATIONS = [
  {
    id: "naver",
    name: "네이버 개발자센터",
    description: "네이버 로그인, 검색 API 등 네이버 플랫폼 연동",
    accent: "bg-green-500/10 text-green-400 border-green-500/20",
    issueUrl: "https://developers.naver.com/apps/#/register",
    issueLabel: "네이버 Developers",
    fields: [
      { key: "clientId", label: "Client ID", type: "text", placeholder: "네이버 Client ID" },
      { key: "clientSecret", label: "Client Secret", type: "password", placeholder: "네이버 Client Secret" },
    ],
  },
  {
    id: "openai",
    name: "OpenAI (ChatGPT)",
    description: "GPT 모델 기반 AI 기획 도우미 및 텍스트 생성",
    accent: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    issueUrl: "https://platform.openai.com/api-keys",
    issueLabel: "OpenAI API Keys",
    fields: [
      { key: "apiKey", label: "API Key", type: "password", placeholder: "sk-..." },
    ],
  },
  {
    id: "anthropic",
    name: "Anthropic (Claude)",
    description: "Claude 모델 연동 — 긴 문서 기획서 분석에 적합",
    accent: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    issueUrl: "https://console.anthropic.com/settings/keys",
    issueLabel: "Anthropic Console",
    fields: [
      { key: "apiKey", label: "API Key", type: "password", placeholder: "sk-ant-..." },
    ],
  },
  {
    id: "notion",
    name: "Notion",
    description: "Notion Integration Token으로 워크스페이스 문서 동기화",
    accent: "bg-gray-500/10 text-gray-300 border-gray-500/20",
    issueUrl: "https://www.notion.so/my-integrations",
    issueLabel: "Notion Integrations",
    fields: [
      { key: "integrationToken", label: "Integration Token", type: "password", placeholder: "secret_..." },
    ],
  },
  {
    id: "tistory",
    name: "티스토리 / 블로그",
    description: "티스토리 Open API — 블로그 포스팅 및 콘텐츠 연동",
    accent: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    issueUrl: "https://www.tistory.com/guide/api/manage/register",
    issueLabel: "티스토리 API 관리",
    fields: [
      { key: "appId", label: "App ID", type: "text", placeholder: "티스토리 App ID" },
      { key: "secretKey", label: "Secret Key", type: "password", placeholder: "Secret Key" },
    ],
  },
  {
    id: "github",
    name: "GitHub",
    description: "Personal Access Token — 저장소 연동 및 스펙 패키지 푸시",
    accent: "bg-violet-500/10 text-violet-400 border-violet-500/20",
    issueUrl: "https://github.com/settings/tokens?type=beta",
    issueLabel: "GitHub PAT 발급",
    fields: [
      { key: "token", label: "Personal Access Token", type: "password", placeholder: "ghp_..." },
      { key: "username", label: "GitHub Username (선택)", type: "text", placeholder: "your-github-id" },
    ],
  },
];

export const TERMS_OF_SERVICE = `# 만두웹(mandooweb) 서비스 이용약관

**시행일:** 2026년 1월 1일  
**최종 수정일:** 2026년 8월 4일

## 제1조 (목적)
본 약관은 만두웹(이하 "회사")이 제공하는 AI 기획·빌드 플랫폼 서비스(이하 "서비스")의 이용과 관련하여 회사와 이용자 간의 권리, 의무 및 책임사항을 규정함을 목적으로 합니다.

## 제2조 (정의)
1. "서비스"란 기획서 작성, UI 레이아웃 구성, 백엔드 스키마 설계 및 AI 코딩 툴 연동 패키지 생성 기능을 포함하는 온라인 플랫폼을 말합니다.
2. "이용자"란 본 약관에 동의하고 서비스를 이용하는 회원 및 비회원을 말합니다.
3. "콘텐츠"란 이용자가 서비스 내에 작성·업로드·생성한 기획서, 설정, 파일 등 일체의 정보를 말합니다.

## 제3조 (약관의 효력 및 변경)
1. 본 약관은 서비스 화면에 게시하거나 기타 방법으로 이용자에게 공지함으로써 효력이 발생합니다.
2. 회사는 관련 법령을 위반하지 않는 범위에서 약관을 변경할 수 있으며, 변경 시 적용일 7일 전부터 공지합니다.

## 제4조 (서비스의 제공)
1. 회사는 다음 서비스를 제공합니다.
   - 스마트 기획 워크시트 및 템플릿 마켓플레이스
   - 프론트엔드 레이아웃 캔버스 및 UI 명세 추출
   - 백엔드 DB 스키마 및 환경변수 템플릿 관리
   - AI 코딩 툴(Cursor 등) 연동 스펙 패키지 내보내기
2. 서비스는 연중무휴 24시간 제공을 원칙으로 하나, 시스템 점검 등 불가피한 경우 일시 중단될 수 있습니다.

## 제5조 (이용자의 의무)
이용자는 다음 행위를 하여서는 안 됩니다.
- 타인의 정보 도용 및 허위 정보 등록
- 서비스 운영을 방해하는 행위
- 저작권 등 제3자의 권리를 침해하는 행위
- API 키 등 민감 정보의 불법적 공유

## 제6조 (면책)
회사는 천재지변, 불가항력, 이용자 귀책사유로 인한 서비스 이용 장애에 대해 책임을 지지 않습니다.

## 제7조 (분쟁 해결)
본 약관과 관련한 분쟁은 대한민국 법률에 따르며, 관할 법원은 회사 소재지 관할 법원으로 합니다.
`;

export const PRIVACY_POLICY = `# 개인정보 처리방침

**만두웹(mandooweb)** 은 이용자의 개인정보를 중요하게 생각하며, 「개인정보 보호법」 등 관련 법령을 준수합니다.

## 1. 수집하는 개인정보 항목
| 구분 | 수집 항목 | 수집 목적 |
|------|-----------|-----------|
| 회원가입 | 이메일, 닉네임, 비밀번호(암호화) | 회원 식별 및 서비스 제공 |
| 소셜 로그인 | 제공처 고유 ID, 이메일(선택) | 간편 로그인 및 계정 연동 |
| API 연동 | API Key, Token (로컬 저장) | 외부 서비스 연동 기능 제공 |
| 문의 접수 | 이메일, 문의 내용 | 고객 지원 및 버그 대응 |

## 2. 개인정보의 보유 및 이용 기간
- 회원 탈퇴 시 지체 없이 파기합니다. 단, 관련 법령에 따라 보존이 필요한 경우 해당 기간 동안 보관합니다.
- API Key 등 민감 설정값은 이용자 브라우저 localStorage에 저장되며, 서버로 전송되지 않을 수 있습니다.

## 3. 개인정보의 제3자 제공
회사는 이용자의 동의 없이 개인정보를 제3자에게 제공하지 않습니다. 다만, 법령에 의한 경우는 예외로 합니다.

## 4. 이용자의 권리
이용자는 언제든지 개인정보 열람, 정정, 삭제, 처리 정지를 요청할 수 있습니다.

## 5. 개인정보 보호책임자
- 담당: 만두웹 운영팀
- 문의: support@mandooweb.com (예정)

## 6. 개인정보 수집·이용 동의
서비스 이용 시 위 내용을 확인하였으며, 개인정보 수집·이용에 동의합니다.
`;

export const OPEN_SOURCE_LICENSES = [
  { name: "Next.js", version: "16.x", license: "MIT", url: "https://github.com/vercel/next.js" },
  { name: "React", version: "19.x", license: "MIT", url: "https://github.com/facebook/react" },
  { name: "Tailwind CSS", version: "4.x", license: "MIT", url: "https://github.com/tailwindlabs/tailwindcss" },
  { name: "Lucide React", version: "1.x", license: "ISC", url: "https://github.com/lucide-icons/lucide" },
  { name: "clsx", version: "2.x", license: "MIT", url: "https://github.com/lukeed/clsx" },
  { name: "tailwind-merge", version: "3.x", license: "MIT", url: "https://github.com/dcastil/tailwind-merge" },
];

export const ANNOUNCEMENTS = [
  {
    id: "v1-alpha",
    date: "2026-08-04",
    tag: "Release",
    title: "v1.0.0 Alpha — 종합 설정 센터 오픈",
    summary: "API Hub, 계정 관리, 약관, 고객 지원 탭이 추가되었습니다.",
  },
  {
    id: "sub-sidebar",
    date: "2026-08-04",
    tag: "Feature",
    title: "2차 서브 사이드바 및 리사이즈 기능",
    summary: "기획/프론트/백엔드 워크스페이스 도구가 좌측 패널에 통합되었습니다.",
  },
  {
    id: "planning-tabs",
    date: "2026-08-04",
    tag: "Improvement",
    title: "기획 워크시트 탭 삭제 기능",
    summary: "Notion 스타일 탭 닫기 UI가 추가되었습니다.",
  },
  {
    id: "templates",
    date: "2026-07-28",
    tag: "Feature",
    title: "원클릭 템플릿 마켓플레이스",
    summary: "랜딩, SaaS, 커머스, 블로그 프리셋을 에디터에 즉시 불러올 수 있습니다.",
  },
];

export const GUIDE_LINK = {
  label: "처음이신가요? 5분 만에 기획서 뽑는 법 가이드",
  url: "https://github.com/mandooweb/docs/quick-start-guide",
  description: "만두웹 기획 워크플로우를 5분 안에 익히는 퀵스타트 가이드",
};
