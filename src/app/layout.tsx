import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Un Año Contigo | Te Amo Amor",
  description: "Un año de amor, risas y momentos increíbles juntos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className="antialiased min-h-screen">{children}</body>
    </html>
  );
}
