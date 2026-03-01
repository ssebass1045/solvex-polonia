"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    const message = "¡Hola! Me interesa el paquete para Polonia. ¿Podrían darme más información?";
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/19783878325?text=${encodedMessage}`, '_blank');
  };

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ 
        scale: isVisible ? 1 : 0,
        opacity: isVisible ? 1 : 0
      }}
      whileHover={{ scale: 1.05 }}
      className="fixed bottom-6 right-6 z-50"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Tooltip que aparece al hacer hover */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ 
          opacity: isHovered ? 1 : 0,
          x: isHovered ? 0 : 20
        }}
        className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2"
      >
        <div className="bg-white text-solvex-dark px-4 py-3 rounded-xl shadow-xl whitespace-nowrap">
          <div className="font-bold text-sm mb-1">¿Tienes preguntas?</div>
          <div className="text-xs text-solvex-blue/70">Chatea con nosotros</div>
          <div className="absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2">
            <div className="w-2 h-2 bg-white rotate-45" />
          </div>
        </div>
      </motion.div>

      {/* Botón principal */}
      <motion.button
        onClick={handleClick}
        className="relative w-16 h-16 md:w-20 md:h-20 rounded-full shadow-2xl cursor-pointer overflow-hidden group"
        style={{
          background: 'linear-gradient(135deg, #25D366 0%, #128C7E 50%, #075E54 100%)',
        }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Efecto de brillo sutil */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-transparent" />

        {/* Anillo de pulso continuo */}
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-white/20"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: "loop",
          }}
        />

        {/* Icono de WhatsApp */}
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="relative w-full h-full">
            <img 
              src="/whatsapp/WhatsApp.svg.webp" 
              alt="WhatsApp"
              className="w-full h-full object-contain filter drop-shadow-lg"
            />
          </div>
        </div>

        {/* Efecto de hover - brillo aumentado */}
        <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-all duration-300" />

        {/* Indicador de notificación */}
        <div className="absolute -top-1 -right-1 w-7 h-7 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center"
          >
            <span className="text-white text-xs font-bold">!</span>
          </motion.div>
        </div>

        {/* Efecto de sombra dinámica */}
        <div className="absolute inset-0 rounded-full shadow-lg group-hover:shadow-2xl transition-shadow duration-300" />
      </motion.button>

      {/* Texto debajo del botón (solo en móvil) */}
      <div className="mt-2 text-center md:hidden">
        <p className="text-xs text-white bg-solvex-dark/80 px-2 py-1 rounded-full">
          WhatsApp
        </p>
      </div>
    </motion.div>
  );
}
