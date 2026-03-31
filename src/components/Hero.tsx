"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "@phosphor-icons/react";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] overflow-hidden">
      {/* Background image - hero dish */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/dish-1.jpg"
          alt="Plato signature de Runfla"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-base/70 via-base/40 to-base" />
        <div className="absolute inset-0 bg-gradient-to-r from-base/60 to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-[100dvh] max-w-[1400px] flex-col justify-end px-6 pb-16 md:px-10 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="mb-4 font-[family-name:var(--font-body)] text-sm font-medium tracking-widest text-pink">
            BUENOS AIRES
          </p>

          <h1 className="font-[family-name:var(--font-display)] text-5xl font-bold leading-[0.95] tracking-tight text-cream md:text-7xl lg:text-8xl">
            Cocina de
            <br />
            <span className="italic text-pink">fusion</span>
            <br />
            sin fronteras.
          </h1>

          <p className="mt-6 max-w-[40ch] font-[family-name:var(--font-body)] text-base leading-relaxed text-cream-dim md:text-lg">
            Sabores de Asia, Medio Oriente, Latinoamerica y Europa convergen en
            cada plato. Una experiencia gastronomica unica en el corazon de Buenos Aires.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#reservar"
              className="inline-flex items-center justify-center rounded-full bg-pink px-8 py-4 font-[family-name:var(--font-display)] text-sm font-bold text-white transition-all duration-200 hover:bg-pink-dim active:scale-[0.97] active:-translate-y-[1px]"
            >
              Reservar mesa
            </a>
            <a
              href="#platos"
              className="inline-flex items-center justify-center gap-2 px-4 py-4 font-[family-name:var(--font-body)] text-sm font-medium text-cream-dim transition-colors hover:text-cream"
            >
              Explorar platos
              <ArrowDown size={14} weight="bold" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
