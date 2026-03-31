"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { List, X } from "@phosphor-icons/react";

const links = [
  { label: "Platos", href: "#platos" },
  { label: "Nuestra cocina", href: "#cocina" },
  { label: "Reservar", href: "#reservar" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-base/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6 md:px-10">
        <a href="#" className="flex items-center">
          <img src="/images/logo.jpg" alt="Runfla" className="h-10 w-auto rounded-md" />
        </a>

        <div className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-[family-name:var(--font-body)] text-[13px] font-medium text-cream-dim transition-colors hover:text-cream"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#reservar"
            className="rounded-full bg-pink px-6 py-2.5 font-[family-name:var(--font-display)] text-[13px] font-semibold text-white transition-all duration-200 hover:bg-pink-dim active:scale-[0.97]"
          >
            Reservar mesa
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="text-cream md:hidden" aria-label="Menu">
          {open ? <X size={22} /> : <List size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-border bg-base/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-5">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-3 font-[family-name:var(--font-body)] text-lg text-cream"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#reservar"
                onClick={() => setOpen(false)}
                className="mt-3 rounded-full bg-pink py-3.5 text-center font-[family-name:var(--font-display)] text-sm font-semibold text-white"
              >
                Reservar mesa
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
