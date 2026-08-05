"use client";

import VisualDesigner from "@/components/frontend/VisualDesigner";

export default function FrontendCanvasPage() {
  return (
    <div className="flex-1 flex flex-col min-h-0 h-full overflow-hidden">
      <VisualDesigner />
    </div>
  );
}
