"use client";

import { useState } from "react";
import { useLayoutConfig } from "@/components/LayoutContext";
import { useScrollAnimation } from "@/components/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

export default function Contact() {
  const config = useLayoutConfig();
  const { ref: formRef, isInView: formInView } = useScrollAnimation();
  const { ref: infoRef, isInView: infoInView } = useScrollAnimation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div
            ref={infoRef}
            className={cn(
              "layout-entry",
              infoInView && "in-view"
            )}
          >
            {config.showDecorativeLines && (
              <div className="decorative-line mb-4" />
            )}
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-6">
              Contacteaza-ne
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Programeaza o vizita sau solicita o oferta gratuita pentru
              serviciile de care ai nevoie.
            </p>

            <div className="space-y-6">
              {/* Phone */}
              <a
                href="tel:+40XXXXXXXXX"
                className="flex items-start gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">Telefon</div>
                  <div className="text-muted-foreground">+40 XXX XXX XXX</div>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:contact@speedserviceauto.ro"
                className="flex items-start gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">Email</div>
                  <div className="text-muted-foreground">contact@speedserviceauto.ro</div>
                </div>
              </a>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">Adresa</div>
                  <div className="text-muted-foreground">
                    Str. Mecanicilor Nr. 15<br />
                    Sector 3, Bucuresti
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">Program</div>
                  <div className="text-muted-foreground">
                    Luni - Vineri: 08:00 - 18:00<br />
                    Sambata: 09:00 - 14:00<br />
                    Duminica: Inchis
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            ref={formRef}
            className={cn(
              "layout-entry",
              formInView && "in-view"
            )}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-card rounded-2xl p-6 md:p-8 shadow-medium"
            >
              <h3 className="font-heading font-semibold text-xl text-foreground mb-6">
                Solicita o Programare
              </h3>

              <div className="space-y-4">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">
                    Nume si Prenume *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    aria-required="true"
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary input-glow"
                    placeholder="Ion Popescu"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1.5">
                    Telefon *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    aria-required="true"
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary input-glow"
                    placeholder="07XX XXX XXX"
                  />
                </div>

                {/* Car */}
                <div>
                  <label htmlFor="car" className="block text-sm font-medium text-foreground mb-1.5">
                    Marca si Model Auto
                  </label>
                  <input
                    type="text"
                    id="car"
                    name="car"
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary input-glow"
                    placeholder="ex: BMW Seria 3, 2020"
                  />
                </div>

                {/* Service */}
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-foreground mb-1.5">
                    Serviciu Dorit
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Selecteaza un serviciu</option>
                    <option value="revizie">Revizie si Intretinere</option>
                    <option value="diagnoza">Diagnoza Computerizata</option>
                    <option value="motor">Reparatii Motor</option>
                    <option value="frane">Service Frane</option>
                    <option value="geometrie">Geometrie Roti</option>
                    <option value="ac">AC si Climatizare</option>
                    <option value="altul">Altul</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">
                    Mesaj
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary input-glow resize-none"
                    placeholder="Descrieti problema sau serviciul dorit..."
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={cn(
                    "w-full bg-primary text-primary-foreground px-6 py-4 rounded-lg font-semibold",
                    "flex items-center justify-center gap-2",
                    config.buttonInteraction,
                    "disabled:opacity-50 disabled:cursor-not-allowed"
                  )}
                >
                  {isSubmitting ? (
                    "Se trimite..."
                  ) : isSuccess ? (
                    "Mesaj trimis!"
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Trimite Mesajul
                    </>
                  )}
                </button>

                {isSuccess && (
                  <div role="alert" className="text-sm text-primary text-center">
                    Va multumim! Va vom contacta in cel mai scurt timp.
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
