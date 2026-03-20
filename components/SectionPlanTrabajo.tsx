"use client";

import { motion } from "motion/react";
import { fadeInUp, fadeInUpScroll, staggerContainer } from "@/utils/animations";

export default function SectionPlanTrabajo() {
  return (
    <section
      id="plan"
      className="scroll-mt-24 relative min-h-[82vh] sm:min-h-[88vh] lg:min-h-screen overflow-hidden bg-black"
    >
      {/* CAPA 2: ESFERA DE FONDO */}
      <motion.img
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 0.9, scale: 1 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 1, ease: "easeOut" }}
        src="/images/esfera.webp"
        alt=""
        className="
          pointer-events-none select-none absolute z-0
          left-1/2 top-[92%] -translate-x-1/2 -translate-y-1/2
          w-[120vw] opacity-28
          rotate-[90deg] blur-[0.5px]

          sm:w-[900px] sm:top-[94%] sm:opacity-40

          lg:left-auto lg:translate-x-0 lg:translate-y-0
          lg:right-[-500px] lg:top-[-50px]
          lg:w-[1400px]
          lg:opacity-100
        "
        style={{
          filter: `
            grayscale(100%)
            sepia(100%)
            hue-rotate(265deg)
            saturate(600%)
            contrast(155%)
            brightness(108%)
            drop-shadow(0 0 10px #c301e0)
            drop-shadow(0 0 18px #7d00f3)
          `,
        }}
      />

      {/* CONTENEDOR PRINCIPAL */}
      <motion.div
        className="relative z-10 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-0 sm:pt-4 lg:pt-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        {/* IGUANA — SOLO DESKTOP */}
        <motion.div
          variants={fadeInUpScroll}
          className="pointer-events-none absolute inset-0 z-[6] hidden lg:block"
        >
          <img
            src="/images/iguana_2.webp"
            alt=""
            className="
              absolute
              right-[-90px] xl:right-[-370px]
              top-[150px]
              w-[980px] xl:w-[700px]
              h-auto
              select-none
            "
            style={{ transform: "scaleX(-1)" }}
          />
        </motion.div>

        {/* TÍTULO */}
        <div className="mb-4 sm:mb-7 lg:mb-12">
          <motion.h2
            variants={fadeInUp}
            className="
              text-white font-semibold tracking-[0.05em]
              text-3xl sm:text-4xl lg:text-5xl
              text-center lg:text-left
            "
          >
            PLAN DE TRABAJO
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="
              mt-3 sm:mt-4
              text-[0.78rem] sm:text-xs lg:text-sm
              tracking-[0.12em] sm:tracking-[0.18em] lg:tracking-[0.28em]
              text-center lg:text-left
              font-medium
              leading-[1.65]
              text-white/75
              lg:bg-gradient-to-r
              lg:from-yellow-200 lg:via-pink-400 lg:to-purple-400
              lg:bg-clip-text lg:text-transparent
            "
          >
            Te acompañamos desde el primer contacto hasta la puesta en marcha de tu página web
          </motion.p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-14 items-start mt-0">
          {/* CARDS */}
          <motion.div
            variants={staggerContainer}
            className="
  flex flex-col gap-2.5 sm:gap-3
  max-w-[300px] sm:max-w-[330px] mx-auto
  scale-[0.86] sm:scale-[0.92]
  origin-top
  lg:max-w-[680px] lg:mx-0 lg:scale-[0.92] lg:origin-top-left
"
          >
            {/* CARD 1 */}
            <motion.div
              variants={fadeInUpScroll}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ duration: 0.22 }}
              className="p-[1px] rounded-[22px] bg-gradient-to-r from-yellow-200 via-pink-400 to-purple-500"
            >
              <div className="rounded-[22px] bg-black border border-white/10 px-3 py-3 sm:px-4 sm:py-4">
                <div className="flex gap-3 items-start">
                  <motion.div
                    whileHover={{ scale: 1.08, rotate: -3 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0 mt-1"
                  >
                    <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M6.5 10.5C7.9 12.9 9.9 14.9 12.3 16.3L14.2 14.4C14.5 14.1 15 14 15.4 14.1C16.4 14.4 17.5 14.6 18.6 14.6C19.1 14.6 19.5 15 19.5 15.5V18.6C19.5 19.1 19.1 19.5 18.6 19.5C10.8 19.5 4.5 13.2 4.5 5.4C4.5 4.9 4.9 4.5 5.4 4.5H8.5C9 4.5 9.4 4.9 9.4 5.4C9.4 6.5 9.6 7.6 9.9 8.6C10 9 9.9 9.5 9.6 9.8L7.7 11.7"
                        stroke="#c301e0"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>

                  <div>
                    <p className="text-white font-semibold text-[0.95rem] sm:text-[1rem] leading-tight">
                      Contacto
                    </p>
                    <p className="text-white/75 mt-1 leading-snug text-[0.82rem] sm:text-[0.9rem]">
                      Escríbenos y cuéntanos qué necesitas.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* CARD 2 */}
            <motion.div
              variants={fadeInUpScroll}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ duration: 0.22 }}
              className="p-[1px] rounded-[22px] bg-gradient-to-r from-yellow-200 via-pink-400 to-purple-500"
            >
              <div className="rounded-[22px] bg-black border border-white/10 px-3 py-3 sm:px-4 sm:py-4">
                <div className="flex gap-3 items-start">
                  <motion.div
                    whileHover={{ scale: 1.08, rotate: -3 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0 mt-1"
                  >
                    <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 24 24" fill="none">
                      <path d="M16 11c0 2.2-1.8 4-4 4s-4-1.8-4-4 1.8-4 4-4 4 1.8 4 4Z" stroke="#c301e0" strokeWidth="1.8" />
                      <path d="M20 20c-1.2-2.6-4.1-4.5-8-4.5S5.2 17.4 4 20" stroke="#c301e0" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </motion.div>

                  <div>
                    <p className="text-white font-semibold text-[0.95rem] sm:text-[1rem] leading-tight">
                      Reunión
                    </p>
                    <p className="text-white/75 mt-1 leading-snug text-[0.82rem] sm:text-[0.9rem]">
                      Hablamos contigo para entender tu idea, tus objetivos y definir el enfoque del proyecto.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* CARD 3 */}
            <motion.div
              variants={fadeInUpScroll}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ duration: 0.22 }}
              className="p-[1px] rounded-[22px] bg-gradient-to-r from-yellow-200 via-pink-400 to-purple-500"
            >
              <div className="rounded-[22px] bg-black border border-white/10 px-3 py-3 sm:px-4 sm:py-4">
                <div className="flex gap-3 items-start">
                  <motion.div
                    whileHover={{ scale: 1.08, rotate: -3 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0 mt-1"
                  >
                    <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 24 24" fill="none">
                      <path d="M4 6.5C4 5.7 4.7 5 5.5 5h13C19.3 5 20 5.7 20 6.5v11c0 .8-.7 1.5-1.5 1.5h-13C4.7 19 4 18.3 4 17.5v-11Z" stroke="#c301e0" strokeWidth="1.8" />
                      <path d="M7 9h10M7 12h7M7 15h6" stroke="#c301e0" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </motion.div>

                  <div>
                    <p className="text-white font-semibold text-[0.95rem] sm:text-[1rem] leading-tight">
                      Diseño
                    </p>
                    <p className="text-white/75 mt-1 leading-snug text-[0.82rem] sm:text-[0.9rem]">
                      Te mostramos una propuesta visual y ajustamos cada detalle contigo.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* CARD 4 */}
            <motion.div
              variants={fadeInUpScroll}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ duration: 0.22 }}
              className="p-[1px] rounded-[22px] bg-gradient-to-r from-yellow-200 via-pink-400 to-purple-500"
            >
              <div className="rounded-[22px] bg-black border border-white/10 px-3 py-3 sm:px-4 sm:py-4">
                <div className="flex gap-3 items-start">
                  <motion.div
                    whileHover={{ scale: 1.08, rotate: -3 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0 mt-1"
                  >
                    <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 24 24" fill="none">
                      <path d="M21 8.5 12 3 3 8.5v7L12 21l9-5.5v-7Z" stroke="#c301e0" strokeWidth="1.8" strokeLinejoin="round" />
                      <path d="M3 8.5 12 14l9-5.5" stroke="#c301e0" strokeWidth="1.8" strokeLinejoin="round" />
                    </svg>
                  </motion.div>

                  <div>
                    <p className="text-white font-semibold text-[0.95rem] sm:text-[1rem] leading-tight">
                      Puesta en marcha
                    </p>
                    <p className="text-white/75 mt-1 leading-snug text-[0.82rem] sm:text-[0.9rem]">
                      Dejamos tu página lista para funcionar y acompañamos su salida al aire.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* ESPACIO DERECHO DESKTOP */}
          <div className="relative hidden lg:block" />
        </div>
      </motion.div>

      {/* FADE INFERIOR */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-black z-20" />
    </section>
  );
}