import type { Metadata, Viewport } from "next";
import { Cairo, IBM_Plex_Mono } from "next/font/google";
import { Suspense } from "react";
import { AppProvider } from "@/context/AppContext";
import { AppShell } from "@/components/AppShell";
import { OfflineBanner } from "@/components/OfflineBanner";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { COMPANY } from "@/lib/constants";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  adjustFontFallback: true,
});

const plex = IBM_Plex_Mono({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  applicationName: COMPANY.acronym,
  title: `${COMPANY.name} — إدارة الورشة`,
  description: `${COMPANY.tagline}. متابعة الزبائن وتقدّم الأشغال والفواتير.`,
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: COMPANY.acronym,
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#13233a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${plex.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <ServiceWorkerRegister />
        <OfflineBanner />
        <AppProvider>
          <Suspense fallback={<p className="muted" style={{ padding: "2rem" }}>جاري التحميل…</p>}>
            <AppShell>{children}</AppShell>
          </Suspense>
        </AppProvider>
      </body>
    </html>
  );
}
