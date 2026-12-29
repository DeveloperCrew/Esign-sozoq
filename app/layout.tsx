import type { Metadata, Viewport } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { OfflineDialog } from "@/features/offline/OfflineDialog";
import "@/styles/design.css";
import "@/styles/interactions.css";
import "@/features/offline/offline.css";

export const metadata: Metadata = {
  title: "Sign PDF Online - Secure Electronic Signatures | Zendocs",
  description:
    "Add electronic signatures to PDF documents online. Our secure signing solution helps you sign documents professionally in seconds.",
  robots: { index: false, follow: false },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      translate="no"
      className="antialiased"
      data-scroll-behavior="smooth"
    >
      <head>
        <link
          rel="preload"
          href="/fonts/inter.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <div className="bg-background flex min-h-[100dvh] flex-col">
          <Header />
          {children}
          <Footer />
        </div>
        <OfflineDialog />
      </body>
    </html>
  );
}
