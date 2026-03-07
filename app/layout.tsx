import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vamos a Polonia | Permiso de Trabajo + Legalización Inicial",
  description:
    "Paquete completo para trabajar y legalizarte en Polonia. Gestión del Permiso de Trabajo, Carta Amarilla, asignación laboral garantizada y tiquetes aéreos incluidos.",
  icons: {
    icon: [{ url: "/logo/logo.jpg", type: "image/jpeg" }],
    apple: [{ url: "/logo/logo.jpg", type: "image/jpeg" }],
    shortcut: "/logo/logo.jpg",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Vamos a Polonia",
  },
  openGraph: {
    title: "Vamos a Polonia | Permiso de Trabajo + Legalización Inicial",
    description:
      "Paquete completo para trabajar y legalizarte en Polonia. Gestión del Permiso de Trabajo, Carta Amarilla, asignación laboral garantizada y tiquetes aéreos incluidos.",
    url: "https://www.vamosapolonia.com",
    siteName: "Vamos a Polonia",
    images: [
      {
        url: "/logo/logo.jpg",
        width: 512,
        height: 512,
        alt: "Vamos a Polonia - Solvex Global",
      },
    ],
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/logo/logo.jpg" type="image/jpeg" />
        <link rel="apple-touch-icon" href="/logo/logo.jpg" />
        <meta name="theme-color" content="#0a1628" />
        <meta name="application-name" content="Vamos a Polonia" />
        <meta name="apple-mobile-web-app-title" content="Vamos a Polonia" />
      </head>
      <body className={`${inter.className} antialiased scroll-smooth`}>
        {children}
      </body>
    </html>
  );
}
