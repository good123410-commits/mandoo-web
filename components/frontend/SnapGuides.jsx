"use client";

export default function SnapGuides({ guides, canvasWidth, canvasHeight }) {
  if (!guides?.length) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-[100] overflow-hidden rounded-lg">
      {guides.map((g, i) =>
        g.orientation === "v" ? (
          <div
            key={`v-${i}-${g.position}`}
            className="absolute top-0 bottom-0 w-px bg-fuchsia-500 shadow-[0_0_6px_rgba(217,70,239,0.8)]"
            style={{ left: g.position }}
          />
        ) : (
          <div
            key={`h-${i}-${g.position}`}
            className="absolute left-0 right-0 h-px bg-fuchsia-500 shadow-[0_0_6px_rgba(217,70,239,0.8)]"
            style={{ top: g.position, width: canvasWidth }}
          />
        )
      )}
    </div>
  );
}
