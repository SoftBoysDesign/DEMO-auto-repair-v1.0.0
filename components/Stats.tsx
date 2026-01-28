"use client";

import { useLayoutConfig } from "@/components/LayoutContext";
import { useStaggeredAnimation } from "@/components/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

const stats = [
  { value: "15+", label: "Ani Experienta" },
  { value: "5000+", label: "Clienti Multumiti" },
  { value: "50+", label: "Marci Auto" },
  { value: "4.9", label: "Rating Google" },
];

export default function Stats() {
  const config = useLayoutConfig();
  const { containerRef, getItemProps } = useStaggeredAnimation(stats.length);

  return (
    <section className={cn(
      "py-16 md:py-20",
      "bg-primary text-primary-foreground"
    )}>
      <div className="container mx-auto px-4">
        <div
          ref={containerRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
        >
          {stats.map((stat, index) => {
            const { isInView, style } = getItemProps(index);

            return (
              <div
                key={stat.label}
                style={style}
                className={cn(
                  "text-center layout-entry",
                  isInView && "in-view"
                )}
              >
                <div className={cn(
                  "font-heading font-bold text-4xl md:text-5xl mb-2",
                  config.showGradientText && "gradient-text-animated"
                )}>
                  {stat.value}
                </div>
                <div className="text-primary-foreground/80 font-medium">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
