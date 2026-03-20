"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const NAV_ITEMS = [
  { id: "inicio", label: "Inicio" },
  { id: "kioto", label: "Kioto" },
  { id: "trabajo", label: "Nuestro trabajo" },
  { id: "plan", label: "Plan de trabajo" },
  { id: "contacto", label: "Contáctame" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const [scrolled, setScrolled] = useState(false);

  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0.2, 0.35, 0.5, 0.65],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;

      const clickedInsideMenu =
        mobileMenuRef.current && mobileMenuRef.current.contains(target);

      const clickedButton =
        menuButtonRef.current && menuButtonRef.current.contains(target);

      if (!clickedInsideMenu && !clickedButton) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleMobileLinkClick = () => {
    setMenuOpen(false);
  };

  const linkBaseClass =
    "transition duration-300 [font-family:var(--font-montserrat)]";

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.4,
        ease: "easeOut",
      }}
      className={[
        "fixed top-0 left-0 right-0 z-50",
        "border-b transition-colors duration-300",
        scrolled
          ? "bg-black/72 backdrop-blur-xl border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.25)]"
          : "bg-black/45 backdrop-blur-md border-white/10",
      ].join(" ")}
    >
      <div className="mx-auto w-full px-4 py-3 md:py-4 md:px-[4%] flex items-center justify-between">
        <motion.a
          href="#inicio"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-1.5 md:gap-2"
        >
          <img
            src="/images/logo_kioto_panda.webp"
            alt="Kioto logo"
            className="w-7 h-7 md:w-10 md:h-10 object-contain"
          />

          <span className="text-white text-base md:text-2xl tracking-wide leading-none [font-family:var(--font-montserrat)]">
            KIOTO
          </span>
        </motion.a>

        <div className="hidden md:flex items-center gap-8 text-sm">
          {NAV_ITEMS.map((item, index) => {
            const isActive = activeSection === item.id;

            return (
              <motion.a
                key={item.id}
                href={`#${item.id}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * index, duration: 0.35 }}
                whileHover={{ y: -2 }}
                className={[
                  "relative pb-1",
                  linkBaseClass,
                  isActive ? "text-white" : "text-white/80 hover:text-white",
                ].join(" ")}
              >
                {item.label}

                <span
                  className={[
                    "absolute left-0 -bottom-1 h-[2px] rounded-full",
                    "bg-white transition-all duration-300",
                    isActive ? "w-full opacity-100" : "w-0 opacity-0",
                  ].join(" ")}
                />
              </motion.a>
            );
          })}
        </div>

        <motion.button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          whileTap={{ scale: 0.96 }}
          className="md:hidden text-white/90 text-sm [font-family:var(--font-montserrat)]"
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span className="inline-flex items-center gap-2">
            <span>{menuOpen ? "Cerrar" : "Menú"}</span>
            <motion.span
              animate={{ rotate: menuOpen ? 180 : 0 }}
              transition={{ duration: 0.25 }}
              className="inline-block"
            >
              +
            </motion.span>
          </span>
        </motion.button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="md:hidden overflow-hidden border-t border-white/10"
          >
            <motion.div
              id="mobile-menu"
              ref={mobileMenuRef}
              initial={{ y: -12, scale: 0.98, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: -8, scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.24 }}
              className="bg-black/90 backdrop-blur-xl px-4 py-4"
            >
              <div className="flex flex-col gap-4 text-sm">
                {NAV_ITEMS.map((item, index) => {
                  const isActive = activeSection === item.id;

                  return (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={handleMobileLinkClick}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ delay: index * 0.04, duration: 0.2 }}
                      whileTap={{ scale: 0.98 }}
                      className={[
                        "transition duration-300",
                        "[font-family:var(--font-montserrat)]",
                        isActive ? "text-white" : "text-white/85 hover:text-white",
                      ].join(" ")}
                    >
                      {item.label}
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}