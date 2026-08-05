import { normalizeComponents } from "./canvasTypes";
import { normalizeSubElement } from "./subElements";
import {
  getActivePage,
  getActiveComponents,
  getCanvasSize,
} from "./frontendPages";
import {
  getFontById,
  generateFontCssBlock,
  generateTailwindFontConfig,
  generateTailwindV4FontTheme,
} from "./fontCatalog";
import {
  resolveBoxShadow,
  animationCssForCodegen,
  animationTailwindForCodegen,
  generateAnimationKeyframesCss,
} from "./canvasStyleOptions";

function esc(str) {
  return String(str)
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')
    .replace(/\n/g, "\\n");
}

function subStyleObjectToString(styles) {
  const shadow = resolveBoxShadow(styles.boxShadow ?? "none");
  const anim = animationCssForCodegen(styles.animation ?? "none");
  const obj = {
    color: styles.textColor,
    backgroundColor:
      styles.backgroundColor === "transparent" ? undefined : styles.backgroundColor,
    fontSize: `${styles.fontSize}px`,
    fontWeight: styles.fontWeight,
    borderRadius: `${styles.borderRadius}px`,
    padding: `${styles.padding}px`,
    textAlign: styles.textAlign,
    boxShadow: shadow !== "none" ? shadow : undefined,
    animation: anim || undefined,
  };
  return Object.entries(obj)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => {
      const key = k.replace(/([A-Z])/g, "-$1").toLowerCase();
      return `${key}: ${typeof v === "number" ? v : `"${v}"`}`;
    })
    .join("; ");
}

function subTailwindClasses(styles) {
  const tw = animationTailwindForCodegen(styles.animation ?? "none");
  return tw ? ` ${tw.trim()}` : "";
}

function generateSubElementJsx(sub) {
  const s = normalizeSubElement(sub);
  const styleStr = subStyleObjectToString(s.styles);
  const twClass = subTailwindClasses(s.styles).trim();
  const classAttr = twClass ? ` className="${twClass}"` : "";
  const posStyle = `position: "absolute", left: ${s.x}, top: ${s.y}, width: ${s.width}, height: ${s.height}`;

  if (s.type === "button") {
    return `        <button data-sub-id="${s.id}" data-role="${s.role}"${classAttr} style={{ ${posStyle}, ${styleStr} }}>${esc(s.content)}</button>`;
  }
  if (s.type === "input") {
    return `        <input data-sub-id="${s.id}" placeholder="${esc(s.content)}" readOnly${classAttr} style={{ ${posStyle}, ${styleStr} }} />`;
  }
  if (s.type === "badge") {
    return `        <span data-sub-id="${s.id}" data-role="${s.role}"${classAttr} style={{ ${posStyle}, ${styleStr}, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>${esc(s.content)}</span>`;
  }
  if (s.type === "icon" || s.type === "image") {
    return `        <div data-sub-id="${s.id}" data-type="${s.type}"${classAttr} style={{ ${posStyle}, ${styleStr}, display: "flex", alignItems: "center", justifyContent: "center" }}>${esc(s.content)}</div>`;
  }
  return `        <span data-sub-id="${s.id}" data-role="${s.role}"${classAttr} style={{ ${posStyle}, ${styleStr}, display: "flex", alignItems: "center" }}>${esc(s.content)}</span>`;
}

function containerStyleString(styles) {
  const bg =
    styles.backgroundColor === "transparent" ? undefined : styles.backgroundColor;
  const shadow = resolveBoxShadow(styles.boxShadow ?? "none");
  const anim = animationCssForCodegen(styles.animation ?? "none");
  const parts = [
    bg ? `backgroundColor: "${bg}"` : null,
    `borderRadius: ${styles.borderRadius}px`,
    `padding: ${styles.padding}px`,
    shadow !== "none" ? `boxShadow: "${shadow}"` : null,
    anim ? `animation: "${anim}"` : null,
  ].filter(Boolean);
  return parts.join("; ");
}

function containerTailwindClasses(styles) {
  return animationTailwindForCodegen(styles.animation ?? "none").trim();
}

export function generateElementJsx(el) {
  const children = (el.children ?? []).map(generateSubElementJsx).join("\n");
  const containerStyle = containerStyleString(el.styles);
  const twClass = containerTailwindClasses(el.styles);
  const className = twClass ? `relative ${twClass}` : "relative";
  const sizeStyle = `width: ${el.width}px, minHeight: ${el.height}px`;
  const tag =
    el.type === "header"
      ? "header"
      : el.type === "hero"
        ? "section"
        : el.type === "footer"
          ? "footer"
          : el.type === "button"
            ? "button"
            : "div";

  return `      <${tag} className="${className}" data-id="${el.id}" data-type="${el.type}" style={{ ${sizeStyle}, ${containerStyle} }}>
${children || "        {/* no sub-elements */}"}
      </${tag}>`;
}

function mapPageComponents(components) {
  return normalizeComponents(components).sort((a, b) => a.y - b.y || a.x - b.x);
}

export function generateReactPage(project) {
  const frontend = project.frontend;
  const activePage = getActivePage(frontend);
  const components = mapPageComponents(activePage?.components ?? []);
  const theme = frontend.theme;
  const font = getFontById(frontend.fontId ?? "pretendard");
  const canvasSize = getCanvasSize(frontend.selectedDevice);

  const body = components.map((el) => generateElementJsx(el)).join("\n\n");
  const keyframesCss = generateAnimationKeyframesCss();

  return `"use client";

// Auto-generated by mandooweb Visual Designer v2.3 (Shadow + Animation)
// Project: ${project.projectName}
// Page: ${activePage?.name ?? "Main"}
// Font: ${font.label}
// Generated: ${new Date().toISOString()}

/* Font setup — add to globals.css:
${font.cssImport}
*/

/* Animation keyframes — also embedded below via <style> tag */

export default function GeneratedCanvasPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: ${JSON.stringify(keyframesCss)} }} />
    <div
      className="min-h-screen bg-gray-950 font-mandoo"
      style={{
        fontFamily: ${JSON.stringify(font.fontFamily)},
        "--color-primary": "${theme.primary}",
        "--color-secondary": "${theme.secondary}",
      }}
    >
      <div className="relative mx-auto" style={{ width: ${canvasSize.width}, minHeight: ${canvasSize.minHeight} }}>
${body || "        {/* Drop components on the canvas to generate code */}"}
      </div>
    </div>
    </>
  );
}
`;
}

export function generateFontCodeBundle(project) {
  const fontId = project.frontend.fontId ?? "pretendard";
  const font = getFontById(fontId);
  return `/* ========== CSS @import ========== */
${generateFontCssBlock(fontId)}

/* ========== tailwind.config.js fontFamily ========== */
${generateTailwindFontConfig(fontId)}

/* ========== Tailwind v4 @theme inline ========== */
${generateTailwindV4FontTheme(fontId)}

/* Active font: ${font.label} (${font.id}) */`;
}

function subElementSpec(sub, order) {
  const s = normalizeSubElement(sub);
  return {
    id: s.id,
    order,
    type: s.type,
    role: s.role,
    label: s.label,
    content: s.content,
    position: { x: s.x, y: s.y },
    size: { width: s.width, height: s.height },
    styles: {
      ...s.styles,
      boxShadowCss: resolveBoxShadow(s.styles.boxShadow ?? "none"),
      animationCss: animationCssForCodegen(s.styles.animation ?? "none"),
      animationTailwind: animationTailwindForCodegen(s.styles.animation ?? "none"),
    },
  };
}

function componentSpec(c, order) {
  return {
    id: c.id,
    order,
    type: c.type,
    position: { x: c.x, y: c.y },
    size: { width: c.width, height: c.height },
    content: { text: c.text, subtext: c.subtext },
    styles: {
      ...c.styles,
      boxShadowCss: resolveBoxShadow(c.styles.boxShadow ?? "none"),
      animationCss: animationCssForCodegen(c.styles.animation ?? "none"),
      animationTailwind: animationTailwindForCodegen(c.styles.animation ?? "none"),
    },
    memo: c.memo,
    children: (c.children ?? []).map((sub, i) => subElementSpec(sub, i)),
  };
}

export function generateUiSpec(project) {
  const frontend = project.frontend;
  const pages = frontend.pages ?? [];
  const canvasSize = getCanvasSize(frontend.selectedDevice);
  const activeComponents = getActiveComponents(frontend);

  return JSON.stringify(
    {
      version: "2.3",
      projectName: project.projectName,
      device: frontend.selectedDevice,
      theme: frontend.theme,
      font: getFontById(frontend.fontId ?? "pretendard"),
      appliedTemplateId: frontend.appliedTemplateId ?? null,
      naverMap: frontend.naverMap,
      activePageId: frontend.activePageId,
      selectedSubElementId: frontend.selectedSubElementId ?? null,
      canvas: {
        width: canvasSize.width,
        minHeight: canvasSize.minHeight,
        unit: "px",
      },
      pages: pages.map((page) => ({
        id: page.id,
        name: page.name,
        components: mapPageComponents(page.components).map((c, order) =>
          componentSpec(c, order)
        ),
      })),
      activePage: {
        id: frontend.activePageId,
        name: getActivePage(frontend)?.name,
        components: activeComponents.map((c, order) => componentSpec(c, order)),
      },
      generatedAt: new Date().toISOString(),
    },
    null,
    2
  );
}

export function generateCodePreview(project) {
  return `${generateReactPage(project)}

/* --- Font-to-Code Setup --- */
${generateFontCodeBundle(project)}`;
}
