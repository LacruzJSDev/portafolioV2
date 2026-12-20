import type { Metadata, Viewport } from "next";
// Fuentes empaquetadas con el sitio (@fontsource): el build no descarga nada y nada se pide a otro dominio.
import "@fontsource-variable/inter";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { site, personId } from "@/lib/site";
import { profile, deploys, dependencies } from "@/data/profile";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s · ${site.shortName}`,
  },
  description: site.description,
  keywords: [...site.keywords],
  authors: [{ name: site.author, url: site.url }],
  creator: site.author,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: site.locale,
    url: site.url,
    siteName: site.shortName,
    title: site.name,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f1e8" },
    { media: "(prefers-color-scheme: dark)", color: "#14120f" },
  ],
};

const current = deploys.find((d) => d.kind === "work");

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": personId,
  name: profile.name,
  alternateName: site.shortName,
  jobTitle: profile.role,
  description: profile.summary,
  email: `mailto:${site.email}`,
  url: site.url,
  image: `${site.url}/img/juan-carlos.webp`,
  sameAs: [site.github, site.linkedin, site.studio],
  address: { "@type": "PostalAddress", addressLocality: "Valencia", addressCountry: "ES" },
  worksFor: current?.org ? { "@type": "Organization", name: current.org } : undefined,
  alumniOf: deploys
    .filter((d) => d.kind === "education" && d.org && d.org !== "A distancia")
    .map((d) => ({ "@type": "EducationalOrganization", name: d.org })),
  knowsAbout: dependencies.filter((d) => d.group !== "ia" || d.name === "claude-code").map((d) => d.name),
  knowsLanguage: ["es", "ca", "de", "en"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-ink"
        >
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido" className="w-full flex-1">
          {children}
        </main>
        <Footer />
        <CommandPalette />
      </body>
    </html>
  );
}
