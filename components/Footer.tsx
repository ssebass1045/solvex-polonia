"use client";

import { Facebook, Instagram, Mail, Phone, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-solvex-dark text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Logo y descripción */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="h-12 w-12 rounded-full bg-solvex-cyan flex items-center justify-center overflow-hidden">
                <img
                  src="/logo/logo.jpg"
                  alt="Solvex Global Logo"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold">Vamos a Polonia</h3>
                <p className="text-sm text-solvex-sky">Solvex Global</p>
              </div>
            </div>
            <p className="text-slate-300 mb-6">
              Especialistas en procesos migratorios legales y seguros hacia
              Polonia. Tu futuro en Europa comienza aquí.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-slate-800 hover:bg-solvex-cyan flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-slate-800 hover:bg-solvex-cyan flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-slate-800 hover:bg-solvex-cyan flex items-center justify-center transition-colors"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </motion.div>

          {/* Enlaces rápidos */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-bold mb-6 text-solvex-cyan">
              Enlaces Rápidos
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#benefits"
                  className="text-slate-300 hover:text-solvex-cyan transition-colors"
                >
                  Beneficios del Paquete
                </a>
              </li>
              <li>
                <a
                  href="#trust"
                  className="text-slate-300 hover:text-solvex-cyan transition-colors"
                >
                  Confianza y Garantía
                </a>
              </li>
              <li>
                <a
                  href="#hero-form"
                  className="text-slate-300 hover:text-solvex-cyan transition-colors"
                >
                  Solicitar Evaluación
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-300 hover:text-solvex-cyan transition-colors"
                >
                  Preguntas Frecuentes
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-300 hover:text-solvex-cyan transition-colors"
                >
                  Testimonios
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Contacto */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-bold mb-6 text-solvex-cyan">
              Contacto
            </h4>
            <ul className="space-y-4">
              {/* Teléfonos con banderas */}
              <li className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-solvex-cyan mt-1 shrink-0" />
                <div className="space-y-2">
                  <div className="font-medium">WhatsApp / Teléfono</div>
                  <a
                    href="https://wa.me/48795645408"
                    className="flex items-center space-x-2 text-slate-300 hover:text-solvex-cyan transition-colors"
                  >
                    <span className="text-lg">🇵🇱</span>
                    <span>+48 795 645 408</span>
                  </a>
                  <a
                    href="https://wa.me/19783878325"
                    className="flex items-center space-x-2 text-slate-300 hover:text-solvex-cyan transition-colors"
                  >
                    <span className="text-lg">🇺🇸</span>
                    <span>+1 (978) 387-8325</span>
                  </a>
                  <a
                    href="https://wa.me/573125679286"
                    className="flex items-center space-x-2 text-slate-300 hover:text-solvex-cyan transition-colors"
                  >
                    <span className="text-lg">🇨🇴</span>
                    <span>+57 312 5679286</span>
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-solvex-cyan mt-1 shrink-0" />
                <div>
                  <div className="font-medium">Email</div>
                  <a
                    href="mailto:info@solvexamerica.com"
                    className="text-slate-300 hover:text-solvex-cyan transition-colors"
                  >
                    info@solvexamerica.com
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-solvex-cyan mt-1 shrink-0" />
                <div>
                  <div className="font-medium">Oficina Principal</div>
                  <div className="text-slate-300">Medellín, Colombia</div>
                  <div className="text-xs text-slate-400 mt-1">
                    Carrera 51 #51-17
                    <br />
                    EDIFICIO HENRY, OFICINA 303
                    <br />
                    TERCER PISO
                  </div>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-bold mb-6 text-solvex-cyan">Legal</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="/legal/terminos-condiciones"
                  className="text-slate-300 hover:text-solvex-cyan transition-colors"
                >
                  Términos y Condiciones
                </a>
              </li>
              <li>
                <a
                  href="/legal/privacidad"
                  className="text-slate-300 hover:text-solvex-cyan transition-colors"
                >
                  Política de Privacidad
                </a>
              </li>
              <li>
                <a
                  href="/legal/cookies"
                  className="text-slate-300 hover:text-solvex-cyan transition-colors"
                >
                  Política de Cookies
                </a>
              </li>
              <li>
                <a
                  href="/legal/aviso-legal"
                  className="text-slate-300 hover:text-solvex-cyan transition-colors"
                >
                  Aviso Legal
                </a>
              </li>
              <li>
                <a
                  href="/legal/proteccion-datos"
                  className="text-slate-300 hover:text-solvex-cyan transition-colors"
                >
                  Protección de Datos
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center md:text-left mb-4 md:mb-0"
          >
            <p className="text-slate-400">
              © {currentYear} Vamos a Polonia. Todos los derechos reservados.
            </p>
            <p className="text-sm text-slate-500">
              Operado por Solvex Global •{" "}
              <a
                href="https://www.solvexg.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-solvex-cyan transition-colors"
              >
                www.solvexg.com
              </a>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex items-center space-x-6"
          >
            <div className="text-sm text-slate-400">
              <span className="inline-flex items-center">
                <span className="h-2 w-2 rounded-full bg-solvex-green mr-2" />
                Sitio seguro
              </span>
            </div>
            <div className="text-sm text-slate-400">
              <span className="inline-flex items-center">
                <span className="h-2 w-2 rounded-full bg-solvex-cyan mr-2" />
                SSL Certificado
              </span>
            </div>
            <a
              href="#hero-form"
              className="text-solvex-cyan hover:text-solvex-sky font-medium transition-colors"
            >
              Volver arriba ↑
            </a>
          </motion.div>
        </div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-8 pt-6 border-t border-slate-800"
        >
          <p className="text-xs text-slate-500 text-center">
            *Los precios están sujetos a cambio sin previo aviso. El proceso de
            aprobación depende de los requisitos migratorios de Polonia y la
            evaluación de cada caso individual. Solvex Global actúa como
            intermediario en los procesos migratorios y no garantiza la
            aprobación definitiva de las autoridades polacas.
          </p>

          {/* Crédito GESH TECH */}
          <div className="mt-4 text-center">
            <p className="text-[10px] text-slate-600">
              desarrollado por <span className="text-slate-400">GESH TECH</span>
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
