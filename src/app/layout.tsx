import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { AppProvider } from "@/components/AppProvider";
import { Shell } from "@/components/Shell";
import { profile } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";
import { getSynced } from "@/lib/synced";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", preload: false });

const title = `${profile.name}, ${profile.headline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.subheadline,
  authors: [{ name: profile.name, url: profile.links.github }],
  openGraph: { type: "website", siteName: profile.name, title, description: profile.subheadline, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#050507" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrains.variable}`}>
      <body>
        <AppProvider synced={await getSynced()}>
          <Shell>{children}</Shell>
        </AppProvider>
      </body>
    </html>
  );
}
