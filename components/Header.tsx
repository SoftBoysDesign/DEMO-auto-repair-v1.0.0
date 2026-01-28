"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Menu, X, Phone } from "lucide-react";

const navItems = [
  { label: "Servicii", href: "#services" },
  { label: "Despre Noi", href: "#about" },
  { label: "Testimoniale", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-heading font-bold text-lg">SS</span>
            </div>
            <span className="font-heading font-bold text-lg md:text-xl text-foreground">
              Speed Service Auto
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-foreground/80 hover:text-foreground link-layout-interactive font-medium transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="#contact"
              className="bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-semibold btn-layout-interactive shadow-sm hover:shadow-md"
            >
              Programeaza-te
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Inchide meniul" : "Deschide meniul"}
          >
            {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={cn(
          "md:hidden bg-background border-t border-border overflow-hidden transition-all duration-300",
          isOpen ? "max-h-80" : "max-h-0"
        )}
      >
        <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-foreground/80 hover:text-foreground font-medium py-2"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="bg-primary text-primary-foreground px-5 py-3 rounded-lg font-semibold text-center"
          >
            Programeaza-te
          </Link>
          <a
            href="tel:+40XXXXXXXXX"
            className="flex items-center justify-center gap-2 text-primary font-semibold py-2"
          >
            <Phone size={18} />
            Suna Acum
          </a>
        </nav>
      </div>
    </header>
  );
}
