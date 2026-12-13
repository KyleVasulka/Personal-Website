import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/site-header";
import { BackgroundMotion } from "@/components/history-particle-field";
import "./globals.css";

const display = localFont({
  src: "../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  variable: "--display",
  weight: "300 700",
});
const sans = localFont({
  src: "../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  variable: "--sans",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kylevasulka.com"),
  title: "Kyle Vasulka | AI Product Builder & Creative Technologist",
  description:
    "Cofounder of TimeSurgeLabs. Explore Kyle Vasulka’s work in AI, creative tools, robotics, games, and augmented reality.",
  openGraph: { images: ["/art/sunset.webp"] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#110f20",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable}`}
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try { if(localStorage.getItem("theme") === "light") document.documentElement.dataset.theme="light" } catch {}`,
          }}
        />
      </head>
      <body id="top">
        <BackgroundMotion>
          <SiteHeader />
          {children}
        </BackgroundMotion>
      </body>
    </html>
  );
}
