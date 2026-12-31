import type { Metadata } from "next";
import { Bodoni_Moda, Montserrat } from "next/font/google";
import "./globals.css";
import Cabecalho from "@/components/Cabecalho";
import Rodape from "@/components/Rodape";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-bodoni",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MAYAZ UPCYCLING — Moda editorial em upcycling",
    template: "%s | MAYAZ UPCYCLING",
  },
  description:
    "Marca brasileira de roupas feitas por upcycling. Peças únicas em estética editorial preto e branco.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${bodoniModa.variable} ${montserrat.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white text-black antialiased">
        <Cabecalho />
        <main className="flex-1">{children}</main>
        <Rodape />
      </body>
    </html>
  );
}