"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="cocina" className="border-t border-border py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-12 md:grid-cols-[1fr_1.3fr] md:items-center md:gap-16">
          {/* Left - Two stacked images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 gap-3"
          >
            <div className="aspect-[3/4] overflow-hidden rounded-2xl">
              <img
                src="/images/dish-3.jpg"
                alt="Churros trufados con cocktail"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-8 aspect-[3/4] overflow-hidden rounded-2xl">
              <img
                src="/images/dish-4.jpg"
                alt="Tartare fusion"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right - Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mb-4 font-[family-name:var(--font-body)] text-sm font-medium tracking-widest text-pink">
              NUESTRA COCINA
            </p>

            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-tight text-cream md:text-5xl">
              Donde las tradiciones
              <br />
              se encuentran y
              <br />
              se reinventan.
            </h2>

            <p className="mt-6 max-w-[48ch] font-[family-name:var(--font-body)] text-base leading-relaxed text-cream-dim">
              En Runfla creemos que los sabores no tienen pasaporte. Nuestra
              carta nace de la curiosidad: tomamos tecnicas de Asia, especias de
              Medio Oriente, productos argentinos y presentaciones europeas para
              crear platos que no encontras en ningun otro lugar.
            </p>

            <p className="mt-4 max-w-[48ch] font-[family-name:var(--font-body)] text-base leading-relaxed text-cream-dim">
              Cada ingrediente se elige con intencion. Cada combinacion se
              prueba hasta que sorprende. La fusion no es mezclar por mezclar:
              es encontrar el punto donde dos culturas se potencian.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
              {[
                { value: "8+", label: "Cocinas del mundo" },
                { value: "Mar-Sab", label: "20:00 - 00:30" },
                { value: "Palermo", label: "Buenos Aires" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="font-[family-name:var(--font-display)] text-xl font-bold text-pink">
                    {item.value}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-body)] text-xs text-muted">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="#reservar"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-pink px-7 py-3.5 font-[family-name:var(--font-display)] text-sm font-bold text-white transition-all duration-200 hover:bg-pink-dim active:scale-[0.97]"
            >
              Reservar mesa
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
