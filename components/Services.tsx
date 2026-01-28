"use client";

import { useLayoutConfig } from "@/components/LayoutContext";
import { useScrollAnimation, useStaggeredAnimation } from "@/components/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";
import { Wrench, Laptop, Cog, Shield, Target, Snowflake } from "lucide-react";

const services = [
  {
    title: "Revizie si Intretinere",
    description: "Schimb ulei, filtre, lichide si verificari complete pentru functionarea optima a masinii.",
    icon: Wrench,
  },
  {
    title: "Diagnoza Computerizata",
    description: "Citire si stergere coduri de eroare cu echipamente profesionale de ultima generatie.",
    icon: Laptop,
  },
  {
    title: "Reparatii Motor",
    description: "Revizii complete, schimb distributie, reparatii turbo si garnituri de chiulasa.",
    icon: Cog,
  },
  {
    title: "Service Frane",
    description: "Inlocuire placute si discuri, verificare sistem ABS, schimb lichid de frana.",
    icon: Shield,
  },
  {
    title: "Geometrie Roti",
    description: "Aliniere 4 roti, echilibrare anvelope si verificare suspensie completa.",
    icon: Target,
  },
  {
    title: "AC si Climatizare",
    description: "Reincarcare freon, detectie scurgeri, reparatii compresor si climatronic.",
    icon: Snowflake,
  },
];

export default function Services() {
  const config = useLayoutConfig();
  const { ref: headerRef, isInView: headerInView } = useScrollAnimation();
  const { containerRef, getItemProps } = useStaggeredAnimation(services.length);

  return (
    <section id="services" className="py-20 md:py-28 bg-muted">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={cn(
            "text-center mb-16 layout-entry",
            headerInView && "in-view"
          )}
        >
          {config.showDecorativeLines && (
            <div className="decorative-line mx-auto mb-4" />
          )}
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
            Serviciile Noastre
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Oferim o gama completa de servicii auto pentru toate marcile si modelele.
          </p>
        </div>

        {/* Services Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {services.map((service, index) => {
            const { isInView, style } = getItemProps(index);
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                style={style}
                className={cn(
                  "bg-card rounded-xl p-6 md:p-8 card-layout-interactive shadow-soft layout-entry",
                  isInView && "in-view"
                )}
              >
                <div className={cn(
                  "w-14 h-14 rounded-xl flex items-center justify-center mb-5",
                  "bg-primary/10 text-primary"
                )}>
                  <Icon size={28} />
                </div>
                <h3 className="font-heading font-semibold text-xl text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
