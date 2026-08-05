/** 그림자 · 애니메이션 프리셋 및 스타일 헬퍼 */

export const FONT_SIZE_MIN = 8;
export const FONT_SIZE_MAX = 128;

export const DEFAULT_STYLE_EXTRAS = {
  boxShadow: "none",
  animation: "none",
};

export const SHADOW_PRESETS = [
  { id: "none", label: "없음", value: "none", preview: "shadow-none" },
  {
    id: "soft",
    label: "부드러운",
    value: "0 2px 8px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.06)",
  },
  {
    id: "medium",
    label: "중간",
    value: "0 4px 14px rgba(0,0,0,0.12), 0 8px 24px rgba(0,0,0,0.1)",
  },
  {
    id: "strong",
    label: "강한",
    value: "0 8px 24px rgba(0,0,0,0.2), 0 16px 48px rgba(0,0,0,0.18)",
  },
  {
    id: "neon",
    label: "네온",
    value:
      "0 0 12px rgba(249,115,22,0.55), 0 0 28px rgba(249,115,22,0.35), 0 0 48px rgba(249,115,22,0.15)",
  },
];

export const ANIMATION_PRESETS = [
  {
    id: "none",
    label: "없음",
    css: null,
    tailwind: "",
    keyframes: null,
  },
  {
    id: "fade-in",
    label: "페이드 인",
    css: "mandoo-fade-in 0.65s ease-out both",
    tailwind: "animate-[fadeIn_0.65s_ease-out_both]",
    keyframes: `@keyframes mandoo-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}`,
  },
  {
    id: "slide-up",
    label: "위로 슬라이드",
    css: "mandoo-slide-up 0.6s ease-out both",
    tailwind: "animate-[slideUp_0.6s_ease-out_both]",
    keyframes: `@keyframes mandoo-slide-up {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}`,
  },
  {
    id: "bounce",
    label: "통통 튀기",
    css: "mandoo-bounce-in 0.75s cubic-bezier(0.34, 1.56, 0.64, 1) both",
    tailwind: "animate-[bounceIn_0.75s_cubic-bezier(0.34,1.56,0.64,1)_both]",
    keyframes: `@keyframes mandoo-bounce-in {
  0% { opacity: 0; transform: scale(0.85) translateY(12px); }
  60% { opacity: 1; transform: scale(1.04) translateY(-4px); }
  100% { opacity: 1; transform: scale(1) translateY(0); }
}`,
  },
  {
    id: "zoom-in",
    label: "확대",
    css: "mandoo-zoom-in 0.55s ease-out both",
    tailwind: "animate-[zoomIn_0.55s_ease-out_both]",
    keyframes: `@keyframes mandoo-zoom-in {
  from { opacity: 0; transform: scale(0.88); }
  to { opacity: 1; transform: scale(1); }
}`,
  },
];

export function resolveBoxShadow(presetId) {
  const preset = SHADOW_PRESETS.find((p) => p.id === presetId);
  return preset?.value ?? "none";
}

export function resolveAnimationPreset(presetId) {
  return (
    ANIMATION_PRESETS.find((p) => p.id === presetId) ?? ANIMATION_PRESETS[0]
  );
}

export function mergeStyleExtras(styles = {}) {
  return {
    ...DEFAULT_STYLE_EXTRAS,
    ...styles,
    boxShadow: styles.boxShadow ?? DEFAULT_STYLE_EXTRAS.boxShadow,
    animation: styles.animation ?? DEFAULT_STYLE_EXTRAS.animation,
  };
}

export function generateAnimationKeyframesCss() {
  return ANIMATION_PRESETS.filter((p) => p.keyframes)
    .map((p) => p.keyframes)
    .join("\n");
}

export function animationCssForCodegen(presetId) {
  const preset = resolveAnimationPreset(presetId);
  return preset.css;
}

export function animationTailwindForCodegen(presetId) {
  const preset = resolveAnimationPreset(presetId);
  return preset.tailwind;
}
