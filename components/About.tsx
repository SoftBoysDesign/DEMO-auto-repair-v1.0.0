"use client";

import Image from "next/image";
import { useLayoutConfig } from "@/components/LayoutContext";
import { useScrollAnimation } from "@/components/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";
import { CheckCircle } from "lucide-react";

const features = [
  "Mecanici certificati cu experienta",
  "Echipamente de ultima generatie",
  "Preturi transparente, fara surprize",
  "Garantie pe toate lucrarile",
  "Service multimarca - toate marcile auto",
  "Autorizat de Registrul Auto Roman (RAR)",
];

export default function About() {
  const config = useLayoutConfig();
  const { ref: contentRef, isInView: contentInView } = useScrollAnimation();
  const { ref: imageRef, isInView: imageInView } = useScrollAnimation();

  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className={cn(
          "grid gap-12 items-center",
          config.heroVariant === "split" ? "lg:grid-cols-2" : "lg:grid-cols-2"
        )}>
          {/* Image */}
          <div
            ref={imageRef}
            className={cn(
              "relative aspect-[4/3] rounded-2xl overflow-hidden layout-entry img-zoom shadow-medium",
              imageInView && "in-view"
            )}
          >
            <Image
              src="https://images.pexels.com/photos/3807329/pexels-photo-3807329.jpeg?auto=compress&cs=tinysrgb&w=1280"
              alt="Mecanic profesionist verificand motorul unei masini"
              fill
              className="object-cover"
              unoptimized
            />
          </div>

          {/* Content */}
          <div
            ref={contentRef}
            className={cn(
              "layout-entry",
              contentInView && "in-view"
            )}
          >
            {config.showDecorativeLines && (
              <div className="decorative-line mb-4" />
            )}
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-6">
              Despre Noi
            </h2>
            <p className="text-muted-foreground text-lg mb-4">
              Speed Service Auto este service-ul auto de incredere din comunitatea dumneavoastra.
              Cu peste 15 ani de experienta si mecanici certificati, oferim servicii complete
              pentru toate marcile auto.
            </p>
            <p className="text-muted-foreground text-lg mb-8">
              Ne mandrim cu transparenta si onestitate. Fiecare reparatie este explicata
              in detaliu, iar preturile sunt comunicate inainte de inceperea lucrarii.
              Garantam calitatea tuturor serviciilor noastre.
            </p>

            {/* Features List */}
            <ul className="space-y-3">
              {features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 text-foreground"
                >
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
