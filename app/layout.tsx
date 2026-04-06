import type { Metadata } from "next";
import { DM_Serif_Display, Outfit } from "next/font/google";
import "./globals.css";
import "./sections.css";
import { Header } from "@/components/Header";
import { Background } from "@/components/Background";

const serif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Remodelaciones en Santiago de Chile | Empresa de Remodelaciones",
  description:
    "Empresa de remodelaciones en Santiago. Remodelación de baños, cocinas, casas, departamentos y ampliaciones. Cotización gratuita. Más de 12 años de experiencia en remodelaciones integrales.",
  openGraph: {
    title: "Remodelaciones en Santiago de Chile",
    description:
      "Empresa de remodelaciones en Santiago. Baños, cocinas, casas, departamentos y ampliaciones. Cotiza gratis.",
    locale: "es_CL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CL" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <Background />
        <Header />
        {children}
      </body>
    </html>
  );
}
