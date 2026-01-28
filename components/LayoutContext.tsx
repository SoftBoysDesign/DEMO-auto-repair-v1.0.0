"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

// Layout profile types
export type LayoutProfile = "classic" | "modern" | "bold";

// Layout configuration for each profile
export interface LayoutConfig {
  name: string;
  description: string;
  // Animation settings
  animationDuration: string;
  animationEasing: string;
  staggerDelay: string;
  entryAnimation: "fade-in" | "slide-up" | "scale-in-bounce";
  // Component variants
  headerVariant: "default" | "glass" | "transparent";
  heroVariant: "centered" | "split" | "full-bleed";
  cardInteraction: string;
  buttonInteraction: string;
  linkInteraction: string;
  imageInteraction: string;
  cardStyle: "default" | "glass" | "bordered";
  formStyle: "default" | "card" | "glass";
  footerVariant: "default" | "dark" | "branded";
  // Section settings
  sectionTransition: "none" | "fade" | "wave" | "angled";
  // Feature flags
  showDecorativeOrbs: boolean;
  showScrollIndicator: boolean;
  showGradientText: boolean;
  showQuoteIcons: boolean;
  showContactIcons: boolean;
  showAnimatedStats: boolean;
  showDecorativeLines: boolean;
}

// Layout configurations
export const layoutConfigs: Record<LayoutProfile, LayoutConfig> = {
  classic: {
    name: "Classic",
    description: "Timeless, centered design with subtle animations",
    // Animation
    animationDuration: "600ms",
    animationEasing: "ease-out",
    staggerDelay: "100ms",
    entryAnimation: "fade-in",
    // Variants
    headerVariant: "default",
    heroVariant: "centered",
    cardInteraction: "card-lift-subtle",
    buttonInteraction: "transition-colors",
    linkInteraction: "link-underline-center",
    imageInteraction: "img-zoom-subtle",
    cardStyle: "default",
    formStyle: "default",
    footerVariant: "default",
    // Section
    sectionTransition: "none",
    // Features
    showDecorativeOrbs: false,
    showScrollIndicator: false,
    showGradientText: false,
    showQuoteIcons: false,
    showContactIcons: false,
    showAnimatedStats: false,
    showDecorativeLines: false,
  },
  modern: {
    name: "Modern",
    description: "Clean, asymmetric design with smooth animations",
    // Animation
    animationDuration: "500ms",
    animationEasing: "cubic-bezier(0.16, 1, 0.3, 1)",
    staggerDelay: "75ms",
    entryAnimation: "slide-up",
    // Variants
    headerVariant: "glass",
    heroVariant: "split",
    cardInteraction: "card-lift",
    buttonInteraction: "btn-scale",
    linkInteraction: "link-underline",
    imageInteraction: "img-zoom",
    cardStyle: "glass",
    formStyle: "card",
    footerVariant: "default",
    // Section
    sectionTransition: "wave",
    // Features
    showDecorativeOrbs: false,
    showScrollIndicator: false,
    showGradientText: true,
    showQuoteIcons: true,
    showContactIcons: true,
    showAnimatedStats: false,
    showDecorativeLines: true,
  },
  bold: {
    name: "Bold",
    description: "High-impact design with dynamic animations",
    // Animation
    animationDuration: "400ms",
    animationEasing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    staggerDelay: "50ms",
    entryAnimation: "scale-in-bounce",
    // Variants
    headerVariant: "transparent",
    heroVariant: "full-bleed",
    cardInteraction: "card-lift card-glow",
    buttonInteraction: "btn-scale btn-shine",
    linkInteraction: "link-underline",
    imageInteraction: "img-zoom",
    cardStyle: "bordered",
    formStyle: "glass",
    footerVariant: "dark",
    // Section
    sectionTransition: "angled",
    // Features
    showDecorativeOrbs: true,
    showScrollIndicator: true,
    showGradientText: true,
    showQuoteIcons: true,
    showContactIcons: true,
    showAnimatedStats: true,
    showDecorativeLines: true,
  },
};

// Context type
interface LayoutContextType {
  layout: LayoutProfile;
  config: LayoutConfig;
  setLayout: (layout: LayoutProfile) => void;
}

// Create context
const LayoutContext = createContext<LayoutContextType | undefined>(undefined);

// Provider component
export function LayoutProvider({ children }: { children: ReactNode }) {
  const [layout, setLayoutState] = useState<LayoutProfile>("classic");

  // Load saved layout on mount
  useEffect(() => {
    const saved = localStorage.getItem("layout-profile") as LayoutProfile;
    if (saved && layoutConfigs[saved]) {
      setLayoutState(saved);
      applyLayoutCSS(saved);
    } else {
      applyLayoutCSS("classic");
    }
  }, []);

  // Apply CSS variables for layout
  const applyLayoutCSS = (layoutKey: LayoutProfile) => {
    const config = layoutConfigs[layoutKey];
    const root = document.documentElement;

    // Set layout-specific CSS variables
    root.style.setProperty("--layout-animation-duration", config.animationDuration);
    root.style.setProperty("--layout-animation-easing", config.animationEasing);
    root.style.setProperty("--layout-stagger-delay", config.staggerDelay);

    // Set layout class on body for CSS-based styling
    root.setAttribute("data-layout", layoutKey);
  };

  // Set layout and persist
  const setLayout = (newLayout: LayoutProfile) => {
    setLayoutState(newLayout);
    applyLayoutCSS(newLayout);
    localStorage.setItem("layout-profile", newLayout);
  };

  return (
    <LayoutContext.Provider
      value={{
        layout,
        config: layoutConfigs[layout],
        setLayout,
      }}
    >
      {children}
    </LayoutContext.Provider>
  );
}

// Hook to use layout context
export function useLayout() {
  const context = useContext(LayoutContext);
  if (context === undefined) {
    throw new Error("useLayout must be used within a LayoutProvider");
  }
  return context;
}

// Hook that returns layout config with fallback (for SSR safety)
export function useLayoutConfig(): LayoutConfig {
  const context = useContext(LayoutContext);
  // Return classic as default for SSR or when outside provider
  return context?.config ?? layoutConfigs.classic;
}

// Hook that returns just the profile name
export function useLayoutProfile(): LayoutProfile {
  const context = useContext(LayoutContext);
  return context?.layout ?? "classic";
}

export default LayoutContext;
