"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";

const WORK_SLIDES = [
  { id: "abogado", title: "Abogado", image: "/images/abogado.webp.webp" },
  { id: "veterinaria", title: "Veterinaria", image: "/images/veterinaria.webp.webp" },
  { id: "dj", title: "Dj", image: "/images/dj.webp.webp" },
];

export default function SectionWork() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "center",
    loop: true,
  });

  const [isPaused, setIsPaused] = useState(false);
  const [tweenValues, setTweenValues] = useState<number[]>([]);

  useEffect(() => {
    if (!emblaApi) return;
    if (isPaused) return;

    const id = window.setInterval(() => {
      emblaApi.scrollNext();
    }, 3200);

    return () => window.clearInterval(id);
  }, [emblaApi, isPaused]);

  const clamp = (n: number, min: number, max: number) =>
    Math.max(min, Math.min(n, max));

  const onScroll = () => {
    if (!emblaApi) return;

    const engine = emblaApi.internalEngine();
    const scrollProgress = emblaApi.scrollProgress();

    const styles = emblaApi.scrollSnapList().map((snap, index) => {
      let diffToTarget = snap - scrollProgress;

      if (engine.options.loop) {
        engine.slideLooper.loopPoints.forEach((loopItem) => {
          const target = loopItem.target();
          if (index === loopItem.index && target !== 0) {
            const sign = Math.sign(target);
            if (sign === -1) diffToTarget = snap - (1 + scrollProgress);
            if (sign === 1) diffToTarget = snap + (1 - scrollProgress);
          }
        });
      }

      const tween = 1 - Math.abs(diffToTarget * 2.2);
      return clamp(tween, 0, 1);
    });

    setTweenValues(styles);
  };

  useEffect(() => {
    if (!emblaApi) return;

    onScroll();

    emblaApi.on("reInit", onScroll);
    emblaApi.on("scroll", onScroll);

    return () => {
      emblaApi.off("reInit", onScroll);
      emblaApi.off("scroll", onScroll);
    };
  }, [emblaApi]);

  return (
    <section
      id="trabajo"
      className="scroll-mt-24 relative min-h-screen flex items-start overflow-hidden bg-[radial-gradient(circle_at_50%_50%,_#24FF01_0%,_#000000_18%)]"
    >
{/* FADE SUPERIOR */}
  <div className="pointer-events-none absolute inset-x-0 top-0 h-32 md:h-48 z-[2] bg-gradient-to-b from-black to-transparent" />

      {/* CAPA 2: ESFERA DE FONDO */}
      <div
        className="
          pointer-events-none select-none absolute z-0
          left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2
          w-[420px]

          sm:w-[520px] sm:top-[60%]

          md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2
          md:w-[900px]

          lg:w-[1400px]
        "
      >
        <img
          src="/images/esfera.webp"
          alt=""
          className="
            block w-full
            opacity-30
            sm:opacity-12
            md:opacity-37
            filter grayscale contrast-125 brightness-110

            md:[mask-image:linear-gradient(to_bottom,transparent_0%,black_22%,black_100%)]
            md:[-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_22%,black_100%)]
          "
        />
      </div>

      {/* CONTENEDOR PRINCIPAL */}
      <div className="relative z-10 w-full mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-20 sm:pt-16 lg:pt-32">
        {/* TÍTULOS */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-20">
          <h2 className="text-white font-semibold tracking-[0.06em] text-3xl sm:text-4xl lg:text-6xl leading-[1.08] opacity-100">
            NUESTRO TRABAJO
          </h2>

          <p className="mt-4 text-[0.82rem] sm:text-sm lg:text-lg ">
            <span className="text-white/75 sm:text-white lg:bg-gradient-to-r lg:from-yellow-200 lg:via-pink-300 lg:to-purple-300 lg:bg-clip-text lg:text-transparent tracking-[0.12em] sm:tracking-[0.16em] lg:tracking-[0.28em] font-semibold leading-[1.7]">
              Diseñamos una identidad visual alineada con tu negocio y tu
              personalidad
            </span>
          </p>
        </div>

        {/* EMBLA + COVERFLOW */}
        <div className="relative">
          <div
            ref={emblaRef}
            className="overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="flex gap-4 sm:gap-5 lg:gap-6 items-center">
              {WORK_SLIDES.map((slide, index) => (
                <div
                  key={slide.id}
                  className="flex-[0_0_88%] sm:flex-[0_0_72%] lg:flex-[0_0_58%]"
                >
                  <article
                    style={{
                      transform: `scale(${0.92 + (tweenValues[index] ?? 0) * 0.08})`,
                      opacity: 0.55 + (tweenValues[index] ?? 0) * 0.45,
                    }}
                    className="relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 bg-white/5 transition-transform duration-300 will-change-transform"
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="absolute inset-0 h-full w-full object-cover"
                      draggable={false}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

                    <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">
                      <p className="text-white/95 text-base sm:text-base lg:text-base font-semibold">
                        {slide.title}
                      </p>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FADE INFERIOR */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-black" />
    </section>
  );
}