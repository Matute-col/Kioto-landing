"use client";

import { motion } from "motion/react";
import { fadeInUp, fadeInUpScroll, staggerContainer } from "@/utils/animations";

export default function SectionKioto() {
  return (
    <section
      id="kioto"
className="relative min-h-[68vh] sm:min-h-[74vh] md:min-h-screen flex items-start pt-6 sm:pt-10 md:items-center md:pt-0 overflow-hidden bg-black"    >
      {/* CAPA: ESFERA (solo desktop) */}
      <motion.img
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 0.4, scale: 1 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 1, ease: "easeOut" }}
        src="/images/esfera.webp"
        alt=""
        className="
          hidden md:block
          pointer-events-none select-none absolute z-0
          left-[-20%] bottom-[-35%]
          w-[1000px] lg:w-[1300px]
          opacity-40
          rotate-[-87deg]
        "
      />

      {/* CAPA: CAMALEÓN */}
      <motion.img
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        src="/images/gecko_morado.png"
        alt=""
        className="
          pointer-events-none select-none absolute z-[2]
          object-contain

          left-[10%] top-[66%] -translate-x-1/2 -translate-y-1/2
w-[125vw] opacity-26

          sm:left-[12%] sm:top-[72%] sm:w-[95vw] sm:opacity-30

          md:left-[-25%] md:top-[95%] md:translate-x-0 md:-translate-y-1/2
          md:w-[1050px] lg:w-[1250px]
          md:opacity-100
        "
      />

      {/* OVERLAY OSCURO PARA MOBILE/TABLET */}
      <div className="absolute inset-0 z-[3] bg-black/42 sm:bg-black/34 md:bg-transparent" />

      {/* CONTENIDO */}
      <motion.div
        className="relative z-20 mx-auto w-full max-w-7xl px-5 sm:px-6 md:px-10 py-2 sm:py-6 md:py-0"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 md:gap-14">
          {/* izquierda vacía */}
          <div className="hidden md:block" />

          {/* TEXTO */}
          <motion.div
            variants={staggerContainer}
            className="
              [font-family:var(--font-montserrat)]
              text-white/90

              max-w-[290px] ml-auto pr-1 text-right
              leading-[1.6]

              sm:max-w-[360px] sm:pr-2 sm:leading-[1.65]

              md:max-w-xl md:ml-auto md:pr-0 md:text-left md:leading-[1.7]
            "
          >
            <motion.h3
              variants={fadeInUp}
              className="
                mb-7
                text-white
                font-semibold
                uppercase
                tracking-[0.16em]
                text-[1.8rem]
                text-right
                leading-[1.05]

                sm:mb-8 sm:text-[2.15rem] sm:tracking-[0.18em]

                md:text-left md:text-[clamp(1.8rem,4vw,4.5rem)] md:tracking-[0.2em]
                [font-family:var(--font-montserrat)]
              "
            >
              SOBRE NOSOTROS
            </motion.h3>

            <motion.p
              variants={fadeInUpScroll}
              className="
                text-[1rem]
                leading-[1.55]
                drop-shadow-[0_0_8px_rgba(0,0,0,0.55)]

                sm:text-[1.08rem] sm:leading-[1.6]

                md:text-[clamp(1.05rem,2vw,1.35rem)] md:leading-[1.7]
              "
            >
              En <span className="font-semibold text-white">Kioto</span> desarrollamos{" "}
              <span className="font-semibold text-white">páginas web</span> profesionales{" "}
              <span className="font-semibold text-white">para empresas</span>, negocios locales y{" "}
              <span className="font-semibold text-white">marcas personales</span> que quieren{" "}
              <span className="font-semibold text-white">destacar</span> en internet.
            </motion.p>

            <motion.p
              variants={fadeInUp}
              className="
                mt-5
                text-white/88
                text-[0.98rem]
                leading-[1.58]
                drop-shadow-[0_0_8px_rgba(0,0,0,0.5)]

                sm:mt-6 sm:text-[1.03rem] sm:leading-[1.62]

                md:mt-6 md:text-white/80 md:text-[clamp(1rem,1.6vw,1.15rem)] md:leading-[1.7]
              "
            >
              Creamos <span className="font-semibold text-white">diseños personalizados</span>,{" "}
              <span className="font-semibold text-white">modernos</span> y{" "}
              <span className="font-semibold text-white">estratégicos</span>, enfocados en comunicar tu valor y
              convertir visitas en clientes.
            </motion.p>

            <motion.p
              variants={fadeInUp}
              className="
                mt-5
                text-white/88
                text-[0.98rem]
                leading-[1.58]
                drop-shadow-[0_0_8px_rgba(0,0,0,0.5)]

                sm:mt-6 sm:text-[1.03rem] sm:leading-[1.62]

                md:mt-6 md:text-white/80 md:text-[clamp(1rem,1.6vw,1.15rem)] md:leading-[1.7]
              "
            >
              <span className="font-semibold text-white">No hacemos páginas genéricas</span>: construimos una
              presencia digital alineada con tus objetivos.
            </motion.p>

            {/* LOGO solo móvil */}
            <motion.div
              variants={fadeInUp}
              className="mt-8 flex justify-end md:hidden"
            >
              <img
                src="/images/logo_kioto_panda.webp"
                alt="Kioto"
                className="h-9 w-auto opacity-85"
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* FADE inferior */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 z-[15] bg-gradient-to-b from-transparent to-black" />
    </section>
  );
}