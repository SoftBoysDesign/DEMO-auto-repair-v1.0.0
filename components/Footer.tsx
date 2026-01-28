"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram } from "lucide-react";

const quickLinks = [
  { label: "Servicii", href: "#services" },
  { label: "Despre Noi", href: "#about" },
  { label: "Testimoniale", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Revizie si Intretinere",
  "Diagnoza Computerizata",
  "Reparatii Motor",
  "Service Frane",
  "Geometrie Roti",
  "AC si Climatizare",
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-heading font-bold text-lg">SS</span>
              </div>
              <span className="font-heading font-bold text-xl">
                Speed Service Auto
              </span>
            </div>
            <p className="text-background/70 mb-6">
              Service auto de incredere pentru toate marcile.
              Mecanici profesionisti, preturi corecte.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 rounded-lg bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 rounded-lg bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">
              Link-uri Rapide
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-background/70 hover:text-background transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">
              Servicii
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-background/70">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 mt-0.5 text-primary" />
                <span className="text-background/70">+40 XXX XXX XXX</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 mt-0.5 text-primary" />
                <span className="text-background/70">contact@speedserviceauto.ro</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 text-primary" />
                <span className="text-background/70">
                  Str. Mecanicilor Nr. 15<br />
                  Sector 3, Bucuresti
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 mt-0.5 text-primary" />
                <span className="text-background/70">
                  L-V: 08:00 - 18:00<br />
                  S: 09:00 - 14:00
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/60 text-sm text-center md:text-left">
              &copy; {currentYear} Speed Service Auto. Toate drepturile rezervate.
            </p>
            <p className="text-background/40 text-xs">
              Photos by Pexels
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
