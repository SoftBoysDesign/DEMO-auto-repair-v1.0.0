"use client";

import { useState } from "react";
import { useLayout, layoutConfigs, LayoutProfile } from "./LayoutContext";

// Icons for each layout
const layoutIcons: Record<LayoutProfile, JSX.Element> = {
  classic: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="12" y1="8" x2="12" y2="16" />
      <line x1="8" y1="12" x2="16" y2="12" />
    </svg>
  ),
  modern: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="8" height="18" rx="2" />
      <rect x="13" y="3" width="8" height="8" rx="2" />
      <rect x="13" y="13" width="8" height="8" rx="2" />
    </svg>
  ),
  bold: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5" />
      <circle cx="12" cy="12" r="3" fill="currentColor" />
    </svg>
  ),
};

// Visual preview colors for each layout
const layoutPreviewColors: Record<LayoutProfile, { bg: string; accent: string }> = {
  classic: { bg: "bg-slate-100", accent: "bg-slate-600" },
  modern: { bg: "bg-gradient-to-r from-blue-50 to-purple-50", accent: "bg-blue-500" },
  bold: { bg: "bg-gradient-to-r from-orange-100 to-pink-100", accent: "bg-gradient-to-r from-orange-500 to-pink-500" },
};

export default function LayoutSwitcher() {
  const { layout, setLayout } = useLayout();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 left-4 z-50">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 rounded-full bg-card shadow-lg border border-border flex items-center justify-center hover:scale-105 transition-transform"
        aria-label="Change layout style"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="14" y="14" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
        </svg>
      </button>

      {/* Layout Selector */}
      {isOpen && (
        <div className="absolute bottom-16 left-0 bg-card rounded-lg shadow-xl border border-border p-3 min-w-[260px]">
          <p className="text-xs text-muted-foreground mb-2 font-medium">Layout Style</p>
          <div className="space-y-2">
            {(Object.keys(layoutConfigs) as LayoutProfile[]).map((key) => {
              const config = layoutConfigs[key];
              const preview = layoutPreviewColors[key];
              return (
                <button
                  key={key}
                  onClick={() => {
                    setLayout(key);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 p-2 rounded-md transition-colors ${
                    layout === key
                      ? "bg-primary/10 border border-primary"
                      : "hover:bg-muted border border-transparent"
                  }`}
                >
                  {/* Layout Preview */}
                  <div className={`w-10 h-10 rounded-md ${preview.bg} flex items-center justify-center relative overflow-hidden`}>
                    {/* Mini layout visualization */}
                    {key === "classic" && (
                      <div className="flex flex-col items-center gap-0.5">
                        <div className={`w-6 h-1 ${preview.accent} rounded-full`} />
                        <div className="w-4 h-0.5 bg-slate-400 rounded-full" />
                        <div className="flex gap-0.5 mt-0.5">
                          <div className="w-2 h-2 bg-slate-300 rounded-sm" />
                          <div className="w-2 h-2 bg-slate-300 rounded-sm" />
                          <div className="w-2 h-2 bg-slate-300 rounded-sm" />
                        </div>
                      </div>
                    )}
                    {key === "modern" && (
                      <div className="flex gap-0.5 w-full h-full p-1">
                        <div className="w-1/2 flex flex-col gap-0.5">
                          <div className={`h-2 ${preview.accent} rounded-sm`} />
                          <div className="h-1 bg-blue-300 rounded-sm" />
                        </div>
                        <div className="w-1/2 bg-blue-200 rounded-sm" />
                      </div>
                    )}
                    {key === "bold" && (
                      <div className="relative w-full h-full">
                        <div className={`absolute inset-0 ${preview.accent} opacity-60`} />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-4 h-2 bg-white rounded-sm" />
                        </div>
                        <div className="absolute top-1 right-1 w-2 h-2 bg-white/50 rounded-full blur-sm" />
                      </div>
                    )}
                  </div>

                  {/* Layout Info */}
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{config.name}</span>
                      {layout === key && (
                        <span className="text-[10px] bg-primary text-primary-foreground px-1.5 py-0.5 rounded">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{config.description}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Info */}
          <div className="mt-3 pt-3 border-t border-border">
            <p className="text-[10px] text-muted-foreground">
              Switch between layout styles to preview different visual treatments.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
