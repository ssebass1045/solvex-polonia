import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Documentos Legales - Vamos a Polonia",
  description: "Documentación legal de Vamos a Polonia operado por Solvex Global",
};

import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function LegalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Botón para volver al inicio */}
          <div className="mb-8">
            <Link 
              href="/" 
              className="inline-flex items-center text-solvex-cyan hover:text-solvex-sky transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Volver al inicio
            </Link>
          </div>
          
          {children}
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
