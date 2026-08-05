"use client";

import { generateAnimationKeyframesCss } from "@/lib/canvasStyleOptions";

/** 캔버스 미리보기용 @keyframes (디자이너 전용) */
export default function CanvasAnimationStyles() {
  return (
    <style
      dangerouslySetInnerHTML={{
        __html: generateAnimationKeyframesCss(),
      }}
    />
  );
}
