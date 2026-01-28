"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutConfig } from "@/components/LayoutContext";
import { cn } from "@/lib/utils";
import { ShieldCheck, Star, Clock } from "lucide-react";

export default function Hero() {
  const config = useLayoutConfig();

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Atelier auto modern cu masina pe elevator hidraulic"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-foreground/70" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className={cn(
          "max-w-3xl",
          config.heroVariant === "centered" && "mx-auto text-center",
          config.heroVariant === "split" && "ml-0",
          config.heroVariant === "full-bleed" && "mx-auto text-center"
        )}>
          {/* Trust Badge */}
          <div className={cn(
            "inline-flex items-center gap-2 bg-accent/90 text-accent-foreground px-4 py-2 rounded-full mb-6",
            config.entryAnimation === "scale-in-bounce" ? "animate-scale-in-bounce" : "animate-fade-in"
          )}>
            <ShieldCheck size={18} />
            <span className="text-sm font-semibold">Autorizat RAR • 15+ Ani Experienta</span>
          </div>

          {/* Headline */}
          <h1 className={cn(
            "font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-background mb-6",
            config.entryAnimation === "slide-up" ? "animate-slide-up" : "animate-fade-in-up"
          )}>
            Service Auto Profesionist de Incredere
          </h1>

          {/* Subheadline */}
          <p className={cn(
            "text-lg md:text-xl text-background/90 mb-8 max-w-2xl",
            config.heroVariant === "centered" && "mx-auto",
            "animate-fade-in animation-delay-200"
          )}>
            Mecanici cu experienta, echipamente moderne si preturi corecte.
            Toate marcile auto, aceeasi calitate.
          </p>

          {/* CTAs */}
          <div className={cn(
            "flex flex-col sm:flex-row gap-4 mb-12",
            config.heroVariant === "centered" && "justify-center"
          )}>
            <Link
              href="#contact"
              className={cn(
                "bg-secondary text-secondary-foreground px-8 py-4 rounded-lg font-semibold text-lg shadow-lg",
                config.buttonInteraction,
                "animate-fade-in animation-delay-300"
              )}
            >
              Programeaza-te Acum
            </Link>
            <Link
              href="#services"
              className={cn(
                "bg-background/10 text-background border border-background/30 px-8 py-4 rounded-lg font-semibold text-lg backdrop-blur-sm",
                "hover:bg-background/20 transition-colors",
                "animate-fade-in animation-delay-400"
              )}
            >
              Solicita Oferta
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className={cn(
            "flex flex-wrap gap-6",
            config.heroVariant === "centered" && "justify-center",
            "animate-fade-in animation-delay-500"
          )}>
            <div className="flex items-center gap-2 text-background/90">
              <Star className="w-5 h-5 text-accent fill-accent" />
              <span className="text-sm font-medium">4.9 Rating Google</span>
            </div>
            <div className="flex items-center gap-2 text-background/90">
              <Clock className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium">L-V: 08:00 - 18:00</span>
            </div>
            <div className="flex items-center gap-2 text-background/90">
              <ShieldCheck className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium">Garantie pe Lucrari</span>
            </div>
          </div>
        </div>
      </div>

      {/* Angled Divider for Bold Layout */}
      {config.sectionTransition === "angled" && (
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-background" style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }} />
      )}
    </section>
  );
}
