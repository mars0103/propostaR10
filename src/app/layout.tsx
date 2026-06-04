import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "R10 Legacy — Proposta Digital",
  description: "Proposta de experiência digital para a bola R10 Legacy de Ronaldinho Gaúcho.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="noise">
        {children}
      </body>
    </html>
  );
}
