"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";

const dishes = [
  {
    image: "/images/dish-6.jpg",
    name: "Vitello tonnato reimaginado",
    origin: "Italia / Argentina",
    description: "Crujiente de ternera con velo de salsa tonnata, alcaparras fritas y eneldo.",
  },
  {
    image: "/images/dish-10.jpg",
    name: "Berenjena za'atar",
    origin: "Medio Oriente",
    description: "Berenjena asada con labneh, miel de datil y batata especiada.",
  },
  {
    image: "/images/dish-2.jpg",
    name: "Torta de chocolate Runfla",
    origin: "Francia / Argentina",
    description: "Mousse densa de cacao amargo, honeycomb y helado de dulce de leche.",
  },
  {
    image: "/images/dish-3.jpg",
    name: "Churros trufados",
    origin: "Espana / Asia",
    description: "Bastones de masa parmesana con dips de trufa y sriracha aioli.",
  },
  {
    image: "/images/dish-4.jpg",
    name: "Tartare fusion",
    origin: "Japon / Peru",
    description: "Sashimi de pescado con leche de tigre, mango y brotes microgreen.",
  },
  {
    image: "/images/dish-5.jpg",
    name: "Profiteroles pistacho",
    origin: "Francia / Turquia",
    description: "Choux crujiente con crema de pistacho y coulis de chocolate caliente.",
  },
  {
    image: "/images/dish-8.jpg",
    name: "Pan de campo & mejillones",
    origin: "Argentina / Espana",
    description: "Mejillones a la provenzal con croquetas, pan de masa madre tostado.",
  },
  {
    image: "/images/dish-9.jpg",
    name: "Tacos de coleslaw ahumado",
    origin: "Mexico / Corea",
    description: "Tortilla de maiz crocante, kimchi coleslaw y salsa rosa picante.",
  },
];

export default function Dishes() {
  return (
    <section id="platos" className="py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        {/* Header */}
        <div className="mb-16 grid gap-6 md:mb-24 md:grid-cols-[2fr_1fr] md:items-end">
          <div>
            <p className="mb-3 font-[family-name:var(--font-body)] text-sm font-medium tracking-widest text-pink">
              CARTA
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-[0.95] tracking-tight text-cream md:text-6xl">
              Los platos que
              <br />
              definen Runfla.
            </h2>
          </div>
          <div className="md:text-right">
            <a
              href="#reservar"
              className="inline-flex items-center gap-2 font-[family-name:var(--font-body)] text-sm font-medium text-pink transition-colors hover:text-pink-pale"
            >
              Reservar para probarlos
              <ArrowRight size={14} weight="bold" />
            </a>
          </div>
        </div>

        {/* Asymmetric grid */}
        <div className="grid gap-4 md:grid-cols-[1.4fr_1fr] md:gap-6">
          {/* Left column - large + small */}
          <div className="flex flex-col gap-4 md:gap-6">
            {dishes.filter((_, i) => i % 2 === 0).map((dish, i) => (
              <motion.div
                key={dish.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group relative overflow-hidden rounded-2xl"
              >
                <div className={`relative ${i === 0 ? "aspect-[4/3]" : "aspect-[16/9]"}`}>
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-base/90 via-base/20 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <span className="mb-2 inline-block font-[family-name:var(--font-body)] text-[11px] font-medium tracking-widest text-pink">
                    {dish.origin.toUpperCase()}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-cream md:text-2xl">
                    {dish.name}
                  </h3>
                  <p className="mt-1 max-w-[40ch] font-[family-name:var(--font-body)] text-sm text-cream-dim/70">
                    {dish.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right column - offset */}
          <div className="flex flex-col gap-4 md:mt-16 md:gap-6">
            {dishes.filter((_, i) => i % 2 !== 0).map((dish, i) => (
              <motion.div
                key={dish.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 + 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group relative overflow-hidden rounded-2xl"
              >
                <div className={`relative ${i === 1 ? "aspect-[4/3]" : "aspect-[16/9]"}`}>
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-base/90 via-base/20 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <span className="mb-2 inline-block font-[family-name:var(--font-body)] text-[11px] font-medium tracking-widest text-pink">
                    {dish.origin.toUpperCase()}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-cream md:text-2xl">
                    {dish.name}
                  </h3>
                  <p className="mt-1 max-w-[40ch] font-[family-name:var(--font-body)] text-sm text-cream-dim/70">
                    {dish.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center md:mt-16"
        >
          <a
            href="#reservar"
            className="inline-flex items-center justify-center rounded-full border border-pink/30 bg-pink/[0.06] px-8 py-4 font-[family-name:var(--font-display)] text-sm font-semibold text-pink transition-all duration-200 hover:border-pink/50 hover:bg-pink/10 active:scale-[0.97]"
          >
            Reservar y vivir la experiencia
          </a>
        </motion.div>
      </div>
    </section>
  );
}
