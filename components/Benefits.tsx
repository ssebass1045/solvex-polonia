"use client";

import { Shield, Plane, Building, CreditCard, Users, Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const benefits = [
  {
    icon: Shield,
    title: "Seguro de viaje internacional válido en la UE",
    description: "Cobertura médica completa durante tu estancia en la Unión Europea.",
    color: "bg-solvex-blue/10 text-solvex-blue",
  },
  {
    icon: Plane,
    title: "Asistencia personalizada durante el trayecto",
    description: "Acompañamiento desde tu país de origen hasta tu llegada a Polonia.",
    color: "bg-solvex-cyan/10 text-solvex-cyan",
  },
  {
    icon: Building,
    title: "Recibimiento y acompañamiento en Polonia",
    description: "Te recibimos en el aeropuerto y te ayudamos con tu instalación inicial.",
    color: "bg-solvex-green/10 text-solvex-green",
  },
  {
    icon: CreditCard,
    title: "Acompañamiento para apertura de cuenta bancaria",
    description: "Te guiamos en todo el proceso para abrir tu cuenta bancaria en Polonia.",
    color: "bg-solvex-teal/10 text-solvex-teal",
  },
  {
    icon: Users,
    title: "Red de apoyo de colombianos en Polonia",
    description: "Acceso a nuestra comunidad de compatriotas que ya están establecidos.",
    color: "bg-solvex-sky/10 text-solvex-sky",
  },
  {
    icon: Briefcase,
    title: "Orientación laboral y actualización de CV",
    description: "Preparación de tu perfil profesional para el mercado laboral polaco.",
    color: "bg-solvex-mint/10 text-solvex-mint",
  },
];

export default function Benefits() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="benefits" ref={ref} className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 bg-solvex-cyan/10 text-solvex-cyan rounded-full text-sm font-medium mb-4">
            Todo Incluido
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-solvex-dark mb-6">
            ¿Qué incluye el paquete completo?
          </h2>
          <p className="text-lg text-solvex-blue/70 max-w-3xl mx-auto">
            No solo te llevamos a Polonia, te acompañamos en todo el proceso para que tu experiencia sea exitosa y sin complicaciones.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full border border-slate-200 group-hover:border-solvex-cyan/30">
                <div className={`inline-flex items-center justify-center h-16 w-16 rounded-2xl ${benefit.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <benefit.icon className="h-8 w-8" />
                </div>
                
                <h3 className="text-xl font-bold text-solvex-dark mb-4 group-hover:text-solvex-blue transition-colors">
                  {benefit.title}
                </h3>
                
                <p className="text-solvex-blue/70 mb-6">
                  {benefit.description}
                </p>
                
                <div className="flex items-center text-solvex-cyan font-medium">
                  <span className="mr-2">Más información</span>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="inline-block"
                  >
                    →
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA adicional */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 bg-gradient-to-r from-solvex-blue to-solvex-cyan rounded-2xl p-8 md:p-12 text-center text-white"
        >
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              ¿Tienes dudas sobre algún beneficio?
            </h3>
            <p className="text-lg mb-8 opacity-90">
              Nuestros asesores están disponibles para resolver todas tus preguntas sobre el proceso.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const formSection = document.getElementById("hero-form");
                formSection?.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-white text-solvex-dark font-bold px-8 py-4 rounded-full hover:bg-slate-100 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Hablar con un asesor
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}