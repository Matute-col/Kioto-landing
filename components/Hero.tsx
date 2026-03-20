"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { WHATSAPP_NUMBER } from "@/utils/contactConfig";
import { fadeInUp, staggerContainer } from "@/utils/animations";

const FRASES = [
  "Tu negocio merece una web que venda por ti 24/7.",
  "Convierte visitas en clientes reales todos los días.",
  "Haz que tu marca inspire confianza desde el primer vistazo.",
  "Destaca frente a tu competencia con una web profesional.",
];

export default function Hero() {
  const [fraseIndex, setFraseIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  const heroWhatsappMessage = `Hola Mateo, mucho gusto.

Estoy interesado en construir una página web para mi negocio.

¿Podrías darme más información?

Gracias.`;

  const heroWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    heroWhatsappMessage
  )}`;

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);

      setTimeout(() => {
        setFraseIndex((prev) => (prev + 1) % FRASES.length);
        setVisible(true);
      }, 300);
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="inicio"
      className="scroll-mt-24 relative min-h-screen flex items-center overflow-hidden bg-[radial-gradient(circle_at_0%_0%,_#24FF01_0%,_#000000_30%)]"
    >
      {/* CAPA 2: ESFERA DE FONDO */}
      <img
        src="/images/esfera.webp"
        alt=""
        className="
          hidden md:block
          pointer-events-none select-none absolute z-0
          left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
          w-[1000px] opacity-20
          filter grayscale contrast-125 brightness-110
          md:left-auto md:top-auto md:bottom-[-35%] md:right-[-20%]
          md:translate-x-0 md:translate-y-0
          md:w-[1000px] lg:w-[1200px]
        "
      />

      {/* CAPA 3: IGUANA */}
      <img
        src="/images/iguana.webp"
        alt=""
        className="
  pointer-events-none select-none absolute z-[2] md:z-[1]
  right-[-28%] bottom-[-2%]
  w-[105vw] opacity-55
  sm:right-[-18%] sm:bottom-[-4%] sm:w-[88vw]
  md:left-auto md:bottom-[-12%] md:right-[-3%] md:translate-x-[-20]
  md:w-[480px] lg:w-[560px] md:opacity-100
"
      />

      {/* OVERLAY OSCURO SOLO PARA MEJORAR LEGIBILIDAD EN MOBILE/TABLET */}
      <div className="absolute inset-0 z-[3] bg-black/38 sm:bg-black/30 md:bg-transparent" />

      {/* CONTENIDO */}
      <motion.div
        className="
          relative z-10 w-full
          px-5 pt-20 pb-16
          sm:px-6 sm:pt-24 sm:pb-20
          md:mt-16 md:mb-0 md:px-0 md:pl-[4%]
          text-center flex flex-col items-center
          md:text-left md:items-start
        "
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          variants={fadeInUp}
          className="
            text-white font-semibold uppercase tracking-tight
            leading-[1.02]
            max-w-[330px]
            text-[clamp(1.9rem,9vw,3.2rem)]
            sm:max-w-[560px] sm:text-[clamp(2.6rem,8vw,4.3rem)]
            md:max-w-[900px] md:text-[clamp(2rem,5vw,3.6rem)]
            [font-family:var(--font-montserrat)]
          "
        >
          CREAMOS <span className="font-bold">PÁGINAS WEB</span>
          <br />
          QUE CONVIERTEN VISITAS
          <br />
          EN CLIENTES
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="
            mt-6
            text-white/80
            text-[0.95rem]
            tracking-[0.12em]
            max-w-[270px]
            sm:text-[1rem] sm:max-w-[360px]
            md:max-w-none md:text-[clamp(1rem,2vw,1.4rem)] md:tracking-[0.18em]
            [font-family:var(--font-montserrat)]
          "
        >
          ¿Tu negocio pasa desapercibido?
        </motion.p>

        <motion.p
          variants={fadeInUp}
          className={`
            mt-3
            text-white/90
            max-w-[280px]
            text-[0.78rem]
            leading-[1.65]
            sm:max-w-[360px] sm:text-[1rem]
            md:max-w-sm md:leading-[1.8] md:text-[1rem]
            [font-family:var(--font-montserrat)]
            transition-all duration-300
            ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}
          `}
        >
          {FRASES[fraseIndex]}
        </motion.p>

       <motion.a
  variants={fadeInUp}
  whileHover={{ scale: 1.04, y: -2 }}
  whileTap={{ scale: 0.98 }}
  transition={{ duration: 0.22, ease: "easeOut" }}
  href={heroWhatsappUrl}
  target="_blank"
  rel="noopener noreferrer"
  className="
    mt-10
    inline-flex items-center justify-center
    min-w-[250px]
    rounded-2xl
    bg-[#49b930]
    px-8 py-4
    text-white font-bold text-[1.05rem]
    shadow-[0_0_18px_rgba(73,185,48,0.28)]
    hover:shadow-[0_0_30px_rgba(73,185,48,0.45)]
    transition
    sm:mt-12 sm:min-w-[280px] sm:px-10 sm:py-4
    md:mt-16 md:min-w-0 md:px-12 md:py-4 md:text-[1.1rem]
    [font-family:var(--font-montserrat)]
  "
>
  Hablemos hoy
</motion.a>
      </motion.div>

      {/* FADE inferior */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 md:h-56 z-[1] bg-gradient-to-b from-transparent via-black/30 to-black" />
    </section>
  );
}