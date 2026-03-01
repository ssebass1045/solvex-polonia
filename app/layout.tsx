import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vamos a Polonia | Permiso de Trabajo + Legalización Inicial",
  description: "Paquete completo para trabajar y legalizarte en Polonia. Gestión del Permiso de Trabajo, Carta Amarilla, asignación laboral garantizada y tiquetes aéreos incluidos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} antialiased scroll-smooth`}>
        {children}
      </body>
    </html>
  );
}
