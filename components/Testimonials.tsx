"use client";

import { useLayoutConfig } from "@/components/LayoutContext";
import { useScrollAnimation, useStaggeredAnimation } from "@/components/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Lucrare impecabila, recomand cu incredere! Echipa profesionista si preturi corecte. Am gasit in sfarsit un service de incredere.",
    name: "Alexandru Popescu",
    role: "Client fidel din 2019",
  },
  {
    quote: "Am fost foarte multumit de serviciu. Masina a fost gata la timp si totul a fost explicat clar. Mecanici cu adevarat priceputi.",
    name: "Maria Ionescu",
    role: "BMW Seria 3",
  },
  {
    quote: "Service serios cu mecanici profesionisti. Vin aici de cativa ani si niciodata nu am fost dezamagit. Preturi oneste si lucrari de calitate.",
    name: "Andrei Dumitrescu",
    role: "Proprietar flota auto",
  },
];

export default function Testimonials() {
  const config = useLayoutConfig();
  const { ref: headerRef, isInView: headerInView } = useScrollAnimation();
  const { containerRef, getItemProps } = useStaggeredAnimation(testimonials.length);

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-muted">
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
            Ce Spun Clientii Nostri
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Parerea clientilor nostri este cea mai buna recomandare.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {testimonials.map((testimonial, index) => {
            const { isInView, style } = getItemProps(index);

            return (
              <div
                key={testimonial.name}
                style={style}
                className={cn(
                  "bg-card rounded-xl p-6 md:p-8 card-layout-interactive relative shadow-soft layout-entry",
                  isInView && "in-view"
                )}
              >
                {/* Quote Icon */}
                <Quote className="w-10 h-10 text-primary/20 absolute top-6 right-6" />

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-accent fill-accent" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-foreground mb-6 relative z-10">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-heading font-bold text-primary">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
