"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToForm = () => {
    const formSection = document.getElementById("hero-form");
    formSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center space-x-2 hover:opacity-90 transition-opacity">
            <div className="h-10 w-10 rounded-full bg-solvex-cyan flex items-center justify-center overflow-hidden">
              <img 
                src="/logo/logo.jpg" 
                alt="Solvex Global Logo" 
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h1 className="text-xl font-bold text-solvex-dark">
                Vamos a Polonia
              </h1>
              <p className="text-xs text-solvex-blue/70">
                Operado por Solvex Global
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#benefits"
              className="text-solvex-dark hover:text-solvex-cyan transition-colors font-medium"
            >
              Beneficios
            </a>
            <a
              href="#trust"
              className="text-solvex-dark hover:text-solvex-cyan transition-colors font-medium"
            >
              Garantía
            </a>
            <button
              onClick={scrollToForm}
              className="bg-solvex-cyan text-solvex-dark font-bold px-6 py-3 rounded-full hover:bg-solvex-sky transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Solicitar Evaluación
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-solvex-dark"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-4 pb-4"
          >
            <div className="flex flex-col space-y-4">
              <a
                href="#benefits"
                className="text-solvex-dark hover:text-solvex-cyan transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Beneficios
              </a>
              <a
                href="#trust"
                className="text-solvex-dark hover:text-solvex-cyan transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Garantía
              </a>
              <button
                onClick={() => {
                  scrollToForm();
                  setIsMenuOpen(false);
                }}
                className="bg-solvex-cyan text-solvex-dark font-bold px-6 py-3 rounded-full hover:bg-solvex-sky transition-all duration-300"
              >
                Solicitar Evaluación
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}