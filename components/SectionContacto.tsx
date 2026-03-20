"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Navbar from "./Navbar";
import {
  fadeInUp,
  fadeInUpScroll,
  staggerContainer,
} from "@/utils/animations";

const sanitizeName = (value: string) => {
  return value
    .replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]/g, "")
    .replace(/\s+/g, " ")
    .trimStart();
};

const sanitizePhone = (value: string) => {
  return value.replace(/\D/g, "").slice(0, 10);
};

const sanitizeEmail = (value: string) => {
  return value.trimStart().replace(/\s+/g, "").toLowerCase();
};

const validateName = (name: string) => {
  const cleaned = name.trim();
  const regex =
    /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+(?:[ '-][A-Za-zÁÉÍÓÚáéíóúÑñÜü]+)+$/;

  if (!cleaned) return "El nombre es obligatorio.";
  if (cleaned.split(" ").length < 2) return "Ingresa nombre y apellido.";
  if (!regex.test(cleaned)) {
    return "El nombre no puede contener números ni símbolos extraños.";
  }
  return "";
};

const validatePhone = (phone: string) => {
  if (!phone) return "El teléfono es obligatorio.";
  if (!/^\d{10}$/.test(phone)) {
    return "El teléfono debe tener exactamente 10 dígitos.";
  }
  return "";
};

const validateEmail = (email: string) => {
  const cleaned = email.trim().toLowerCase();
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (!cleaned) return "El correo es obligatorio.";
  if (!regex.test(cleaned)) return "Ingresa un correo válido.";

  if (
    cleaned.includes("<") ||
    cleaned.includes(">") ||
    cleaned.includes("'") ||
    cleaned.includes('"') ||
    cleaned.includes(";")
  ) {
    return "El correo contiene caracteres no permitidos.";
  }

  return "";
};

export default function SectionContacto() {
  const WHATSAPP_NUMBER = "573008408474";
  const CONTACT_EMAIL = "kiotowebpages@gmail.com";

  const COUNTRY_CODES = [
    { code: "+57", label: "CO +57" },
    { code: "+1", label: "US +1" },
    { code: "+52", label: "MX +52" },
    { code: "+34", label: "ES +34" },
    { code: "+54", label: "AR +54" },
    { code: "+56", label: "CL +56" },
    { code: "+51", label: "PE +51" },
  ];

  const [formData, setFormData] = useState({
    name: "",
    countryCode: "+57",
    phone: "",
    email: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    email: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors = {
      name: validateName(formData.name),
      phone: validatePhone(formData.phone),
      email: validateEmail(formData.email),
    };

    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some((error) => error !== "");
    if (hasErrors) return;

    setIsSubmitting(true);

    const whatsappMessage = `Hola Mateo, mucho gusto.

Soy ${formData.name} y estoy interesado en construir una página web para mi negocio.

Te dejo mis datos:

📞 ${formData.countryCode} ${formData.phone}
📧 ${formData.email}

Me gustaría recibir más información sobre tus servicios.

Gracias.`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, "_blank");
    setIsSubmitting(false);
  };

  return (
    <section
      id="contacto"
      className="scroll-mt-24 relative min-h-screen overflow-hidden bg-black"
    >
      {/* CAPA 1: FONDO VISUAL */}
      <img
        src="/images/ultimo_fondo.webp"
        alt=""
        className="
          pointer-events-none select-none absolute z-0
          left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
          w-[2400px] md:w-[2200px] lg:w-[2600px]
          opacity-40
          blur-[0.3px]
        "
        style={{
          filter: `
            grayscale(0%)
            sepia(40%)
            hue-rotate(265deg)
            saturate(220%)
            contrast(135%)
            brightness(85%)
            drop-shadow(0 0 12px #5f00ff)
            drop-shadow(0 0 24px #a000ff)
          `,
        }}
      />

      {/* NAVBAR */}
      <div className="relative z-20">
        <Navbar />
      </div>

      {/* CONTENIDO PRINCIPAL */}
      <motion.div
  className="relative z-10 mx-auto w-full max-w-[1600px] px-4 mt-6 mb-20 md:mt-10 md:mb-0 md:px-8 xl:px-12"
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: "-100px" }}
  variants={staggerContainer}
>
  <div className="w-full">
          <div
            className="
  grid grid-cols-1
  gap-8
  md:gap-10
  lg:grid-cols-[minmax(0,1.15fr)_minmax(560px,680px)]
  lg:items-start
"
          >
            {/* BLOQUE IZQUIERDO */}
            <motion.div
              variants={fadeInUpScroll}
              className="border border-transparent lg:pt-22 lg:pl-0"
            >
              <div className="border border-transparent">
                <motion.h2
                  variants={fadeInUp}
                  className="
                    text-white font-semibold
                    leading-[1.05]
                    tracking-tight
                    text-center
                    md:text-left
                    text-[clamp(2.3rem,7vw,5.5rem)]
                    [font-family:var(--font-montserrat)]
                  "
                >
                  ¿Listo para una
                  <br />
                  página que te
                  <br />
                  traiga clientes?
                </motion.h2>
              </div>
            </motion.div>

            {/* BLOQUE DERECHO */}
            <motion.div
  variants={staggerContainer}
  className="flex flex-col gap-5 lg:translate-y-12 lg:translate-x-30 lg:w-full lg:max-w-[680px] lg:justify-self-end lg:scale-[0.85] xl:scale-[0.85]"
>
              {/* CARD FORMULARIO */}
              <motion.div
                variants={fadeInUpScroll}
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ duration: 0.25 }}
                className="form-gradient-border relative w-full rounded-[24px] px-5 py-6 sm:px-7 sm:py-7 lg:px-5 lg:py-6"
              >
                <motion.h3
                  variants={fadeInUp}
                  className="
                    text-white font-semibold
                    text-center
                    text-[1.9rem] sm:text-[2.1rem] lg:text-[2.5rem]
                    leading-tight
                    [font-family:var(--font-montserrat)]
                  "
                >
                  ¿Me comunico contigo?
                </motion.h3>

                <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
                  {/* NOMBRE */}
                  <motion.div
                    variants={fadeInUp}
                    className="grid grid-cols-1 lg:grid-cols-[110px_1fr] lg:items-start gap-2 lg:gap-3"
                  >
                    <label
                      className="
                        text-white font-semibold
                        text-[1.35rem] lg:text-[1.1rem]
                        [font-family:var(--font-montserrat)]
                      "
                    >
                      Nombre
                    </label>

                    <div>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData((prev) => ({
                            ...prev,
                            name: sanitizeName(e.target.value),
                          }));
                          setErrors((prev) => ({
                            ...prev,
                            name: "",
                          }));
                        }}
                        className="
                          h-[52px] w-full
                          rounded-md
                          border border-[#b24dff]
                          bg-black/70
                          px-4
                          text-white
                          outline-none
                          transition duration-300
                          focus:scale-[1.01] focus:border-[#d28dff]
                          [font-family:var(--font-montserrat)]
                        "
                        placeholder="Nombre y apellido"
                        autoComplete="name"
                        maxLength={80}
                      />
                      {errors.name && (
                        <p className="mt-1 text-sm text-red-400">{errors.name}</p>
                      )}
                    </div>
                  </motion.div>

                  {/* TELÉFONO */}
                  <motion.div
                    variants={fadeInUp}
                    className="grid grid-cols-1 lg:grid-cols-[110px_1fr] lg:items-start gap-2 lg:gap-3"
                  >
                    <label
                      className="
                        text-white font-semibold
                        text-[1.35rem] lg:text-[1.1rem]
                        [font-family:var(--font-montserrat)]
                      "
                    >
                      Telefono
                    </label>

                    <div>
                      <div className="grid grid-cols-[90px_1fr] gap-2">
                        <select
                          value={formData.countryCode}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              countryCode: e.target.value,
                            }))
                          }
                          className="
                            h-[52px] w-full
                            rounded-md
                            border border-[#b24dff]
                            bg-black/70
                            px-2
                            text-white
                            outline-none
                            transition duration-300
                            focus:border-[#d28dff]
                            [font-family:var(--font-montserrat)]
                          "
                        >
                          {COUNTRY_CODES.map((item) => (
                            <option key={item.code} value={item.code}>
                              {item.label}
                            </option>
                          ))}
                        </select>

                        <input
                          type="text"
                          value={formData.phone}
                          onChange={(e) => {
                            setFormData((prev) => ({
                              ...prev,
                              phone: sanitizePhone(e.target.value),
                            }));
                            setErrors((prev) => ({
                              ...prev,
                              phone: "",
                            }));
                          }}
                          className="
                            h-[52px] w-full
                            rounded-md
                            border border-[#b24dff]
                            bg-black/70
                            px-4
                            text-white
                            outline-none
                            transition duration-300
                            focus:scale-[1.01] focus:border-[#d28dff]
                            [font-family:var(--font-montserrat)]
                          "
                          placeholder="3001234567"
                          inputMode="numeric"
                          maxLength={10}
                        />
                      </div>

                      {errors.phone && (
                        <p className="mt-1 text-sm text-red-400">{errors.phone}</p>
                      )}
                    </div>
                  </motion.div>

                  {/* EMAIL */}
                  <motion.div
                    variants={fadeInUp}
                    className="grid grid-cols-1 lg:grid-cols-[110px_1fr] lg:items-start gap-2 lg:gap-3"
                  >
                    <label
                      className="
                        text-white font-semibold
                        text-[1.35rem] lg:text-[1.1rem]
                        [font-family:var(--font-montserrat)]
                      "
                    >
                      E-mail
                    </label>

                    <div>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData((prev) => ({
                            ...prev,
                            email: sanitizeEmail(e.target.value),
                          }));
                          setErrors((prev) => ({
                            ...prev,
                            email: "",
                          }));
                        }}
                        className="
                          h-[52px] w-full
                          rounded-md
                          border border-[#b24dff]
                          bg-black/70
                          px-4
                          text-white
                          outline-none
                          transition duration-300
                          focus:scale-[1.01] focus:border-[#d28dff]
                          [font-family:var(--font-montserrat)]
                        "
                        placeholder="correo@ejemplo.com"
                        autoComplete="email"
                        maxLength={120}
                      />
                      {errors.email && (
                        <p className="mt-1 text-sm text-red-400">{errors.email}</p>
                      )}
                    </div>
                  </motion.div>

                  {/* BOTÓN */}
                  <motion.button
                    variants={fadeInUp}
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="
                      mt-3
                      h-[58px] w-full
                      rounded-md
                      bg-gradient-to-r from-[#4a45d8] via-[#8a59f7] to-[#c46af5]
                      text-white font-bold
                      text-[1.1rem] sm:text-[1.2rem]
                      tracking-[0.12em] uppercase
                      transition duration-300
                      disabled:opacity-70
                      [font-family:var(--font-montserrat)]
                    "
                  >
                    {isSubmitting ? "Enviando..." : "Contactame"}
                  </motion.button>

                  {/* FALLBACK */}
                  <motion.p
                    variants={fadeInUp}
                    className="mt-2 text-center text-sm leading-relaxed text-white/65 [font-family:var(--font-montserrat)]"
                  >
                    ¿No puedes abrir WhatsApp? Escríbenos a{" "}
                    <span className="font-semibold text-white">
                      {CONTACT_EMAIL}
                    </span>
                    . Respondemos igual de rápido.
                  </motion.p>
                </form>
              </motion.div>

              {/* CAJA CONTACTO */}
              <motion.div
                variants={fadeInUpScroll}
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ duration: 0.25 }}
                className="form-gradient-border relative w-full rounded-[24px] p-6 lg:p-6"
              >
                <motion.h3
                  variants={fadeInUp}
                  className="
                    text-white font-semibold
                    text-center
                    text-[1.9rem] sm:text-[2.1rem] lg:text-[2.5rem]
                    leading-tight
                    [font-family:var(--font-montserrat)]
                  "
                >
                  Comunicate conmigo
                </motion.h3>

                {/* REDES */}
                <motion.div
                  variants={fadeInUp}
                  className="mt-6 flex justify-center gap-6 mb-8"
                >
                  <motion.img
                    whileHover={{ scale: 1.12, y: -2 }}
                    transition={{ duration: 0.2 }}
                    src="/images/facebook_icon.webp"
                    alt="facebook"
                    className="w-6 h-6 opacity-100 hover:opacity-100 transition filter brightness-0 invert"
                  />

                  <motion.img
                    whileHover={{ scale: 1.12, y: -2 }}
                    transition={{ duration: 0.2 }}
                    src="/images/insta_icon.webp"
                    alt="instagram"
                    className="w-6 h-6 opacity-100 hover:opacity-100 transition filter brightness-0 invert"
                  />

                  <motion.a
  href="https://www.linkedin.com/in/mateo-alejandro-bernal-cardona-707862173"
  target="_blank"
  rel="noopener noreferrer"
  whileHover={{ scale: 1.12, y: -2 }}
  transition={{ duration: 0.2 }}
>
  <img
    src="/images/linkedin_icon.webp"
    alt="linkedin"
    className="w-6 h-6 cursor-pointer transition filter brightness-0 invert"
  />
</motion.a>
                </motion.div>

                {/* DATOS DE CONTACTO */}
                <motion.div variants={staggerContainer} className="flex flex-col gap-4">
                  <motion.div variants={fadeInUp} className="flex items-start gap-3">
                    <img
                      src="/images/correo_icon.webp"
                      alt="correo"
                      className="w-5 h-5 shrink-0 filter brightness-0 invert"
                    />

                    <span
  className="
    text-white font-semibold
    text-[0.81rem] sm:text-[1.02rem] lg:text-[1.1rem]
    leading-snug
    break-all
    [font-family:var(--font-montserrat)]
  "
>
  {CONTACT_EMAIL}
</span>
                  </motion.div>

                  <motion.div variants={fadeInUp} className="flex items-center gap-3">
                    <img
                      src="/images/whatsapp_icon.webp"
                      alt="whatsapp"
                      className="w-5 h-5 shrink-0 filter brightness-0 invert"
                    />

                    <span
  className="
    text-white font-semibold
    text-[0.81rem] sm:text-[1.02rem] lg:text-[1.1rem]
    leading-snug
    [font-family:var(--font-montserrat)]
  "
>
  +57 300 840 84 74
</span>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}