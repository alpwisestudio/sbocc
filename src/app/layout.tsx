import type { Metadata, Viewport } from "next";
import { Archivo, Inter_Tight } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth"],
});

const interTight = Inter_Tight({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sbocc-alpwise.vercel.app"),
  title: "SBOCC Scuola di Circo | L’arte che sboccia — Cardano al Campo",
  description:
    "La prima scuola di circo contemporaneo della provincia di Varese: corsi per bambini, ragazzi e adulti, workshop, eventi e una sala con tribuna da 120 posti a Cardano al Campo.",
  openGraph: {
    title: "SBOCC Scuola di Circo",
    description: "Corsi di circo contemporaneo per bambini, ragazzi e adulti a Cardano al Campo (VA).",
    images: ["/img/hero-aerea.jpg"],
    locale: "it_IT",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#E9E8E3",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" className={`${archivo.variable} ${interTight.variable}`}>
      <body>{children}</body>
    </html>
  );
}
