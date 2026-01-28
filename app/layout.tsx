import type { Metadata } from "next";
import { Montserrat, Hind } from "next/font/google";
import "./globals.css";
import { LayoutProvider } from "@/components/LayoutContext";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import LayoutSwitcher from "@/components/LayoutSwitcher";
import { SkipLink } from "@/components/accessibility/SkipLink";
import { JsonLd, generateOrganizationSchema, generateWebSiteSchema, generateLocalBusinessSchema } from "@/app/seo/JsonLd";

const fontHeading = Montserrat({
  subsets: ["latin", "latin-ext"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700", "800"],
});

const fontSans = Hind({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Speed Service Auto - Service Auto Profesionist Bucuresti",
  description: "Service auto autorizat RAR cu 15+ ani experienta. Diagnoza computerizata, reparatii motor, frane, geometrie roti. Preturi corecte si garantie pe toate lucrarile.",
  keywords: ["service auto", "reparatii auto", "diagnoza computerizata", "geometrie roti", "service frane", "schimb ulei", "Bucuresti"],
  authors: [{ name: "Speed Service Auto" }],
  openGraph: {
    title: "Speed Service Auto - Service Auto Profesionist",
    description: "Service auto autorizat RAR cu 15+ ani experienta. Mecanici profesionisti, preturi corecte.",
    type: "website",
    locale: "ro_RO",
    siteName: "Speed Service Auto",
  },
  twitter: {
    card: "summary_large_image",
    title: "Speed Service Auto - Service Auto Profesionist",
    description: "Service auto autorizat RAR cu 15+ ani experienta.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = [
  generateOrganizationSchema({
    name: "Speed Service Auto",
    url: "https://speedserviceauto.ro",
  }),
  generateWebSiteSchema({
    name: "Speed Service Auto",
    url: "https://speedserviceauto.ro",
  }),
  generateLocalBusinessSchema({
    name: "Speed Service Auto",
    type: "AutoRepair",
    url: "https://speedserviceauto.ro",
    address: {
      streetAddress: "Str. Mecanicilor Nr. 15",
      addressLocality: "Bucuresti",
      addressRegion: "Sector 3",
      postalCode: "030000",
      addressCountry: "RO",
    },
    telephone: "+40 XXX XXX XXX",
    openingHours: ["Mo-Fr 08:00-18:00", "Sa 09:00-14:00"],
  }),
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" suppressHydrationWarning>
      <head>
        <JsonLd data={structuredData} />
      </head>
      <body
        className={`${fontSans.variable} ${fontHeading.variable} font-sans antialiased`}
      >
        <SkipLink />
        <LayoutProvider>
          {children}
          <ThemeSwitcher />
          <LayoutSwitcher />
        </LayoutProvider>
      </body>
    </html>
  );
}
