// MODIFICATION SUMMARY
// - Ensure Google fonts use swap display to reduce blocking and preload warnings (lines 8-14).

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";
import { DEFAULT_THEME_ID, THEME_STORAGE_KEY, THEMES } from "@/lib/themes";

const THEME_BOOT_SCRIPT = `try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});if(${JSON.stringify(THEMES.map((t) => t.id))}.indexOf(t)>=0)document.documentElement.dataset.theme=t}catch(e){}`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: 'swap', // FIX: add font-display swap
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: 'swap', // FIX: add font-display swap
});

export const metadata: Metadata = {
  title: "CakeJDR",
  description: "Table de jeu de rôle en ligne, gratuite : plateau partagé, dés 3D, fiches, musique et MJ automatique.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" data-theme={DEFAULT_THEME_ID} className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Applique le thème choisi avant le premier affichage, sans clignotement. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
      </head>
      <body className="antialiased relative min-h-screen">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
