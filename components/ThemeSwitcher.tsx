"use client";

import { useState, useEffect } from "react";

// Speed Service Auto palettes from brand.json
const palettes = {
  "industrial-professional": {
    name: "Industrial Professional",
    colors: {
      "--primary": "199 100% 15%",
      "--primary-foreground": "0 0% 100%",
      "--secondary": "353 86% 54%",
      "--secondary-foreground": "0 0% 100%",
      "--accent": "39 90% 51%",
      "--accent-foreground": "0 0% 10%",
      "--background": "0 0% 100%",
      "--foreground": "210 29% 24%",
      "--muted": "210 40% 96%",
      "--muted-foreground": "215 16% 47%",
      "--card": "0 0% 100%",
      "--card-foreground": "210 29% 24%",
      "--border": "214 32% 91%",
      "--input": "214 32% 91%",
      "--ring": "199 100% 15%",
    },
  },
  "modern-trust": {
    name: "Modern Trust",
    colors: {
      "--primary": "169 100% 21%",
      "--primary-foreground": "0 0% 100%",
      "--secondary": "19 95% 56%",
      "--secondary-foreground": "0 0% 100%",
      "--accent": "41 100% 48%",
      "--accent-foreground": "0 0% 10%",
      "--background": "38 33% 95%",
      "--foreground": "0 0% 20%",
      "--muted": "38 25% 90%",
      "--muted-foreground": "0 0% 36%",
      "--card": "38 33% 95%",
      "--card-foreground": "0 0% 20%",
      "--border": "38 20% 85%",
      "--input": "38 20% 85%",
      "--ring": "169 100% 21%",
    },
  },
  "bold-energy": {
    name: "Bold Energy",
    colors: {
      "--primary": "358 100% 57%",
      "--primary-foreground": "0 0% 100%",
      "--secondary": "210 10% 22%",
      "--secondary-foreground": "0 0% 100%",
      "--accent": "27 91% 55%",
      "--accent-foreground": "0 0% 10%",
      "--background": "0 0% 100%",
      "--foreground": "0 0% 10%",
      "--muted": "240 5% 96%",
      "--muted-foreground": "240 4% 46%",
      "--card": "0 0% 100%",
      "--card-foreground": "0 0% 10%",
      "--border": "240 6% 90%",
      "--input": "240 6% 90%",
      "--ring": "358 100% 57%",
    },
  },
};

export default function ThemeSwitcher() {
  const [currentPalette, setCurrentPalette] = useState<string>(Object.keys(palettes)[0]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme-palette");
    if (saved && palettes[saved as keyof typeof palettes]) {
      setCurrentPalette(saved);
      applyPalette(saved);
    }
  }, []);

  const applyPalette = (paletteKey: string) => {
    const palette = palettes[paletteKey as keyof typeof palettes];
    if (!palette) return;

    const root = document.documentElement;
    root.setAttribute("data-palette", paletteKey);

    Object.entries(palette.colors).forEach(([property, value]) => {
      root.style.setProperty(property, value);
    });

    localStorage.setItem("theme-palette", paletteKey);
  };

  const handleSwitch = (paletteKey: string) => {
    setCurrentPalette(paletteKey);
    applyPalette(paletteKey);
    setIsOpen(false);
  };

  if (Object.keys(palettes).length <= 1) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 rounded-full bg-card shadow-lg border border-border flex items-center justify-center hover:scale-105 transition-transform"
        aria-label="Schimba tema de culori"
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
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a10 10 0 0 1 0 20" fill="currentColor" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute bottom-16 right-0 bg-card rounded-lg shadow-xl border border-border p-3 min-w-[220px]">
          <p className="text-xs text-muted-foreground mb-2 font-medium">Tema de culori</p>
          <div className="space-y-2">
            {Object.entries(palettes).map(([key, palette]) => (
              <button
                key={key}
                onClick={() => handleSwitch(key)}
                className={`w-full flex items-center gap-3 p-2 rounded-md transition-colors ${
                  currentPalette === key
                    ? "bg-primary/10 border border-primary"
                    : "hover:bg-muted border border-transparent"
                }`}
              >
                <div className="flex -space-x-1">
                  <div
                    className="w-5 h-5 rounded-full border-2 border-background shadow-sm"
                    style={{ backgroundColor: `hsl(${palette.colors["--primary"]})` }}
                  />
                  <div
                    className="w-5 h-5 rounded-full border-2 border-background shadow-sm"
                    style={{ backgroundColor: `hsl(${palette.colors["--secondary"]})` }}
                  />
                  <div
                    className="w-5 h-5 rounded-full border-2 border-background shadow-sm"
                    style={{ backgroundColor: `hsl(${palette.colors["--accent"]})` }}
                  />
                </div>
                <span className="text-sm font-medium">{palette.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
