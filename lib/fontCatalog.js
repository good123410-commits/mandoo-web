/** 웹 폰트 카탈로그 — Font-to-Code 시스템 */

export const WEB_FONTS = [
  {
    id: "pretendard",
    label: "Pretendard",
    category: "korean",
    preview: "가나다 ABC 123",
    cssImport:
      "@import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css');",
    fontFamily: "'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
    tailwindKey: "pretendard",
    tailwindStack: "'Pretendard', 'sans-serif'",
  },
  {
    id: "nanum-square",
    label: "나눔스퀘어",
    category: "korean",
    preview: "가나다 ABC 123",
    cssImport:
      "@import url('https://hangeul.pstatic.net/hangeul_static/css/nanum-square/nanum-square.css');",
    fontFamily: "'NanumSquare', 'Nanum Square', sans-serif",
    tailwindKey: "nanum-square",
    tailwindStack: "'NanumSquare', 'Nanum Square', sans-serif",
  },
  {
    id: "noto-sans-kr",
    label: "Noto Sans KR",
    category: "korean",
    preview: "가나다 ABC 123",
    cssImport:
      "@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&display=swap');",
    fontFamily: "'Noto Sans KR', sans-serif",
    tailwindKey: "noto-sans-kr",
    tailwindStack: "'Noto Sans KR', sans-serif",
  },
  {
    id: "inter",
    label: "Inter",
    category: "trendy",
    preview: "The quick brown fox",
    cssImport:
      "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');",
    fontFamily: "'Inter', sans-serif",
    tailwindKey: "inter",
    tailwindStack: "'Inter', sans-serif",
  },
  {
    id: "poppins",
    label: "Poppins",
    category: "trendy",
    preview: "The quick brown fox",
    cssImport:
      "@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');",
    fontFamily: "'Poppins', sans-serif",
    tailwindKey: "poppins",
    tailwindStack: "'Poppins', sans-serif",
  },
  {
    id: "space-grotesk",
    label: "Space Grotesk",
    category: "trendy",
    preview: "The quick brown fox",
    cssImport:
      "@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap');",
    fontFamily: "'Space Grotesk', sans-serif",
    tailwindKey: "space-grotesk",
    tailwindStack: "'Space Grotesk', sans-serif",
  },
  {
    id: "jetbrains-mono",
    label: "JetBrains Mono",
    category: "mono",
    preview: "const code = true;",
    cssImport:
      "@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap');",
    fontFamily: "'JetBrains Mono', monospace",
    tailwindKey: "jetbrains-mono",
    tailwindStack: "'JetBrains Mono', monospace",
  },
  {
    id: "system",
    label: "시스템 기본",
    category: "free",
    preview: "System UI Font",
    cssImport: "/* System font — no import required */",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    tailwindKey: "system",
    tailwindStack: "system-ui, sans-serif",
  },
];

export function getFontById(id) {
  return WEB_FONTS.find((f) => f.id === id) ?? WEB_FONTS[0];
}

export function generateFontCssBlock(fontId) {
  const font = getFontById(fontId);
  return `/* mandooweb Font-to-Code — ${font.label} */
${font.cssImport}

body {
  font-family: ${font.fontFamily};
}`;
}

export function generateTailwindFontConfig(fontId) {
  const font = getFontById(fontId);
  return `/** @type {import('tailwindcss').Config} */
/* mandooweb Font-to-Code — ${font.label} */
module.exports = {
  theme: {
    extend: {
      fontFamily: {
        sans: [${font.tailwindStack}],
        mandoo: [${font.tailwindStack}],
      },
    },
  },
};`;
}

export function generateTailwindV4FontTheme(fontId) {
  const font = getFontById(fontId);
  return `@theme inline {
  --font-sans: ${font.fontFamily};
  --font-mandoo: ${font.fontFamily};
}`;
}

export function generateFontSetupSnippet(fontId) {
  const font = getFontById(fontId);
  return `${font.cssImport}

/* globals.css 또는 layout에 추가 */
/* ${generateTailwindV4FontTheme(fontId)} */`;
}
