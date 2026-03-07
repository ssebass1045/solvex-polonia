"use client";

import {
  CheckCircle,
  Shield,
  Users,
  FileCheck,
  Globe,
  Award,
} from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const trustPoints = [
  {
    icon: CheckCircle,
    title: "Evaluación de perfil gratuita",
    description: "Analizamos tu caso sin costo y te decimos si calificas.",
    color: "text-solvex-green",
  },
  {
    icon: Shield,
    title: "Proceso 100% legal",
    description:
      "Cumplimos con todas las regulaciones migratorias de Polonia y la UE.",
    color: "text-solvex-blue",
  },
  {
    icon: Users,
    title: "Acompañamiento real",
    description: "No te dejamos solo. Te asignamos un asesor personal.",
    color: "text-solvex-cyan",
  },
  {
    icon: FileCheck,
    title: "Documentación completa",
    description: "Te ayudamos con todos los trámites y papelería necesaria.",
    color: "text-solvex-teal",
  },
  {
    icon: Globe,
    title: "Presencia internacional",
    description: "Operamos en múltiples países con experiencia comprobada.",
    color: "text-solvex-sky",
  },
  {
    icon: Award,
    title: "Garantía de satisfacción",
    description: "Proceso transparente con seguimiento constante.",
    color: "text-solvex-mint",
  },
];

const stats = [
  { value: 98, label: "Tasa de aprobación", suffix: "%" },
  { value: 500, label: "Personas colocadas", suffix: "+" },
  { value: 24, label: "Soporte disponible", suffix: "/7" },
  { value: 5, label: "Experiencia", suffix: " años" },
];

interface CounterProps {
  end: number;
  suffix: string;
  duration?: number;
}

function Counter({ end, suffix, duration = 2 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const increment = end / (duration * 60); // 60 fps
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 1000 / 60);

      return () => clearInterval(timer);
    }
  }, [isInView, end, duration]);

  return (
    <div
      ref={ref}
      className="text-3xl md:text-4xl font-bold text-solvex-cyan mb-2"
    >
      {count}
      {suffix}
    </div>
  );
}

export default function Trust() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="trust" ref={ref} className="py-20 bg-solvex-blue text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-4">
            Confianza y Garantía
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Operado por <span className="text-solvex-cyan">Solvex Global</span>
          </h2>
          <p className="text-lg opacity-90 max-w-3xl mx-auto">
            Somos una empresa con experiencia internacional en procesos
            migratorios legales y seguros. Tu tranquilidad es nuestra prioridad.
          </p>
        </motion.div>

        {/* Stats con contador animado */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={
                isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
              }
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center"
            >
              <Counter end={stat.value} suffix={stat.suffix} />
              <div className="text-sm opacity-90">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Points Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {trustPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-solvex-cyan/30 transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div
                  className={`h-12 w-12 rounded-xl bg-white/10 flex items-center justify-center ${point.color}`}
                >
                  <point.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{point.title}</h3>
                  <p className="opacity-80">{point.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Solvex Global Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-gradient-to-r from-solvex-dark to-solvex-blue/80 rounded-2xl p-8 md:p-12"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="lg:w-2/3">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                ¿Por qué elegir Solvex Global?
              </h3>
              <p className="opacity-90 mb-6">
                Con sedes en múltiples países y años de experiencia en procesos
                migratorios, garantizamos un servicio profesional, transparente
                y efectivo. Nuestro equipo multicultural entiende tus
                necesidades y te acompaña en cada paso.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-solvex-green" />
                  <span>Procesos verificados</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-solvex-green" />
                  <span>Asesores certificados</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-solvex-green" />
                  <span>Soporte post-llegada</span>
                </div>
              </div>
            </div>
            <div className="lg:w-1/3 text-center">
              <div className="inline-flex flex-col items-center">
                <div className="h-24 w-24 rounded-full bg-white/10 flex items-center justify-center mb-4">
                  <Globe className="h-12 w-12 text-solvex-cyan" />
                </div>
                <a
                  href="https://www.solvexg.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-solvex-cyan hover:text-solvex-sky font-bold text-lg transition-colors"
                >
                  www.solvexg.com
                </a>
                <p className="text-sm opacity-80 mt-2">
                  Visita nuestro sitio oficial
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-6">
            ¿Listo para comenzar tu nueva vida en Polonia?
          </h3>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Da el primer paso hacia tu futuro. Nuestros asesores están listos
            para guiarte.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const formSection = document.getElementById("hero-form");
              formSection?.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-solvex-cyan text-solvex-dark font-bold px-8 py-4 rounded-full hover:bg-solvex-sky transition-all duration-300 shadow-lg hover:shadow-xl text-lg"
          >
            Iniciar mi proceso ahora
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
