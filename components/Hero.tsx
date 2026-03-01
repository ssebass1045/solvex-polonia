"use client";

import { Check, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface TypingTextProps {
  text: string;
  delay: number;
  speed?: number;
  loop?: boolean;
}

function TypingText({ text, delay, speed = 50, loop = false }: TypingTextProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      setHasStarted(true);
    }, delay);

    return () => clearTimeout(startTimeout);
  }, [delay]);

  useEffect(() => {
    if (!hasStarted) return;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        // Escribiendo
        if (currentIndex < text.length) {
          setDisplayedText((prev) => prev + text[currentIndex]);
          setCurrentIndex((prev) => prev + 1);
        } else if (loop) {
          // Esperar antes de borrar
          setTimeout(() => setIsDeleting(true), 1000);
        }
      } else {
        // Borrando
        if (displayedText.length > 0) {
          setDisplayedText((prev) => prev.slice(0, -1));
        } else {
          // Reiniciar
          setIsDeleting(false);
          setCurrentIndex(0);
        }
      }
    }, isDeleting ? speed / 2 : speed);

    return () => clearTimeout(timeout);
  }, [currentIndex, displayedText, hasStarted, isDeleting, text, speed, loop]);

  return (
    <span className="inline-block">
      {displayedText}
      <span className="ml-0.5 inline-block h-5 w-1 bg-solvex-green animate-pulse" />
    </span>
  );
}

interface CounterProps {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

function Counter({ end, prefix = "", suffix = "", duration = 2 }: CounterProps) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHasStarted(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const increment = end / (duration * 60);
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
  }, [hasStarted, end, duration]);

  return (
    <span>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Hero() {
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    profession: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Crear mensaje para WhatsApp
    const message = `¡Hola! Me interesa el paquete para Polonia.\n\n*Nombre:* ${formData.name}\n*WhatsApp:* ${formData.whatsapp}\n*Profesión:* ${formData.profession}\n\nPor favor contáctenme para más información.`;
    
    // Codificar el mensaje para URL
    const encodedMessage = encodeURIComponent(message);
    
    // Redirigir a WhatsApp
    window.open(`https://wa.me/19783878325?text=${encodedMessage}`, '_blank');
    
    // Resetear formulario
    setFormData({
      name: "",
      whatsapp: "",
      profession: "",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const benefits = [
    "Gestión del Permiso de Trabajo",
    "Gestión de Carta Amarilla",
    "Asignación laboral garantizada",
    "Tiquetes aéreos a Varsovia",
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Fondo con video de YouTube */}
      <div className="absolute inset-0 bg-solvex-dark">
        {/* Video de YouTube como fondo */}
        <div className="absolute inset-0 overflow-hidden">
          <iframe
            src="https://www.youtube.com/embed/jJoEJo1R3uk?autoplay=1&mute=1&loop=1&playlist=jJoEJo1R3uk&controls=0&showinfo=0&rel=0&modestbranding=1"
            title="Video de Polonia"
            className="absolute top-1/2 left-1/2 w-[200%] h-[200%] -translate-x-1/2 -translate-y-1/2 min-w-[100vw] min-h-[100vh] object-cover"
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
        </div>
        
        {/* Overlay más claro para que el video se vea mejor */}
        <div className="absolute inset-0 bg-gradient-to-r from-solvex-dark/70 via-solvex-dark/60 to-solvex-blue/70" />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Columna izquierda - Texto */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 mb-6"
            >
              <span className="px-4 py-1 bg-solvex-cyan/20 text-solvex-cyan rounded-full text-sm font-medium">
                Oferta Limitada
              </span>
              <span className="px-4 py-1 bg-solvex-green/20 text-solvex-green rounded-full text-sm font-medium">
                Cupos Disponibles
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
            >
              <span className="text-white">
                Paquete Permiso de Trabajo + Legalización Inicial en{" "}
                <span className="bg-gradient-to-r from-red-500 to-white bg-clip-text text-transparent">
                  Polonia
                </span>
              </span>{" "}
              <span className="inline-flex items-center">
                <span className="text-white mr-2">🇵🇱</span>
                <span className="h-2 w-2 rounded-full bg-red-500 mr-1"></span>
                <span className="h-2 w-2 rounded-full bg-white"></span>
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-8"
            >
              <div className="relative inline-flex items-center bg-gradient-to-r from-solvex-green/20 via-white/10 to-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-solvex-green/30">
                {/* Timer de oferta */}
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="flex items-center space-x-1 bg-solvex-green text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                    <span>⏰</span>
                    <span>OFERTA POR TIEMPO LIMITADO</span>
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold">
                    <span className="text-white line-through opacity-50 mr-2">$12.000.000 COP</span>
                    <span className="bg-gradient-to-r from-solvex-green to-solvex-cyan bg-clip-text text-transparent">
                      $<Counter end={8000000} prefix="" suffix=" COP" duration={3} />
                    </span>
                  </div>
                  <div className="text-lg mt-2">
                    <span className="text-white line-through opacity-50 mr-2">€ 2.500 EUR</span>
                    <span className="text-solvex-cyan">
                      € <Counter end={1900} prefix="" suffix=" EUR" duration={3} />
                    </span>
                  </div>
                  <div className="text-sm text-solvex-green mt-2 font-medium">
                    ⚡ Ahorras $4.000.000 COP (€ 600 EUR)
                  </div>
                </div>
                <div className="ml-6 pl-6 border-l border-white/20">
                  <div className="text-sm opacity-80">Incluye:</div>
                  <div className="text-lg font-semibold text-white">Todo incluido</div>
                  <div className="text-xs opacity-60 mt-1">+ Seguro médico UE</div>
                  <div className="text-xs opacity-60">+ Asistencia 24/7</div>
                </div>
              </div>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-4 mb-8"
            >
              {benefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex items-center space-x-3"
                >
                  <div className="h-8 w-8 rounded-full bg-solvex-green/20 flex items-center justify-center">
                    <Check className="h-5 w-5 text-solvex-green" />
                  </div>
                  <span className="text-lg">
                    <TypingText 
                      text={benefit} 
                      delay={600 + index * 100} 
                      speed={30}
                      loop={true}
                    />
                  </span>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex items-center space-x-4"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-10 w-10 rounded-full border-2 border-solvex-dark bg-slate-300"
                  />
                ))}
              </div>
              <div className="text-sm opacity-80">
                <span className="font-semibold text-solvex-green">+250</span> personas ya iniciaron su proceso
              </div>
            </motion.div>
          </motion.div>

          {/* Columna derecha - Formulario */}
          <motion.div
            id="hero-form"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-solvex-cyan/10 mb-4">
                  <ArrowRight className="h-8 w-8 text-solvex-cyan" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-solvex-dark mb-2">
                  Evalúa tu perfil gratis
                </h2>
                <p className="text-solvex-blue/70">
                  Completa el formulario y un asesor te contactará en menos de 24 horas
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-solvex-dark font-medium">
                    Nombre completo *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Ej: Juan Pérez"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="h-12 border-slate-300 focus:border-solvex-cyan focus:ring-solvex-cyan"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="whatsapp" className="text-solvex-dark font-medium">
                    Número de WhatsApp *
                  </Label>
                  <Input
                    id="whatsapp"
                    name="whatsapp"
                    type="tel"
                    placeholder="Ej: +57 300 123 4567"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    required
                    className="h-12 border-slate-300 focus:border-solvex-cyan focus:ring-solvex-cyan"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="profession" className="text-solvex-dark font-medium">
                    Profesión u Oficio *
                  </Label>
                  <Input
                    id="profession"
                    name="profession"
                    placeholder="Ej: Ingeniero, Chef, Constructor, etc."
                    value={formData.profession}
                    onChange={handleChange}
                    required
                    className="h-12 border-slate-300 focus:border-solvex-cyan focus:ring-solvex-cyan"
                  />
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    type="submit"
                    className="w-full h-14 bg-solvex-cyan hover:bg-solvex-sky text-solvex-dark font-bold text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
                  >
                    <span className="relative z-10">Solicitar Evaluación Gratis</span>
                    <motion.div
                      className="absolute inset-0 bg-white/20"
                      animate={{
                        x: ["0%", "100%"],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatType: "loop",
                      }}
                    />
                  </Button>
                </motion.div>

                <p className="text-center text-sm text-solvex-blue/60">
                  Al enviar aceptas nuestra{" "}
                  <a href="#" className="text-solvex-cyan hover:underline">
                    Política de Privacidad
                  </a>
                </p>
              </form>
            </div>

            {/* Elementos decorativos */}
            <div className="absolute -top-4 -right-4 h-20 w-20 rounded-full bg-solvex-green/10 blur-xl" />
            <div className="absolute -bottom-4 -left-4 h-16 w-16 rounded-full bg-solvex-cyan/10 blur-xl" />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="flex flex-col items-center">
          <span className="text-white/60 text-sm mb-2">Desplázate para ver más</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="h-8 w-1 bg-solvex-cyan rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}