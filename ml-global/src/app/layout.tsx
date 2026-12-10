import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { Assistant } from "@/components/Assistant";
import { BookingModal } from "@/components/BookingModal";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { QuickContact } from "@/components/QuickContact";
import { RevealObserver } from "@/components/RevealObserver";
import { CookieBanner } from "@/components/CookieBanner";
import { CursorEffect } from "@/components/CursorEffect";
import { ScrollProgress } from "@/components/ScrollProgress";
import { themeScript } from "@/components/ThemeToggle";
import { site } from "@/content/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: { default: `${site.name} — ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  metadataBase: new URL(site.url),
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "es_CO",
    type: "website",
    images: ["/img/ai/hero.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1b2e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${jakarta.variable} ${fraunces.variable} antialiased`}
    >
      <head>
        {/* Aplica el tema antes de pintar para evitar parpadeos. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans">
        <ScrollProgress />
        <Header />
        <main>{children}</main>
        <Footer />
        <QuickContact />
        <Assistant />
        <BookingModal />
        <RevealObserver />
        <CursorEffect />
        <CookieBanner />
      </body>
    </html>
  );
}
