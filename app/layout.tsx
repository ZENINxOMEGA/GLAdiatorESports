import { Analytics } from "@vercel/analytics/react";
import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";

const display = localFont({
  src: "./fonts/anton.woff2",
  variable: "--font-anton",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "GLAdiator Esports | GLA University's Official Esports Club",
    template: "%s | GLAdiator Esports",
  },
  description:
    "Official Esports Club of GLA University. Compete at the highest level. Represent your university. Join the squad.",
  keywords: ["esports", "GLA University", "gaming", "valorant", "BGMI", "university esports"],
  authors: [{ name: "GLAdiator Esports" }],
  openGraph: {
    title: "GLAdiator Esports — GLA University",
    description: "Official Esports Club of GLA University. Compete. Connect. Conquer.",
    url: "https://gladiatoresports.gla.ac.in",
    siteName: "GLAdiator Esports",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GLAdiator Esports — GLA University",
    description: "Official Esports Club of GLA University.",
  },
  metadataBase: new URL("https://gladiatoresports.gla.ac.in"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${display.variable}`} suppressHydrationWarning>
      <head>
        {/* Restore the public site's palette before the first paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("gla-theme")==="dark")document.documentElement.dataset.theme="dark"}catch{}`,
          }}
        />
      </head>
      <body className="bg-[#171614] text-white">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
