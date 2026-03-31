"use client";

import { InstagramLogo, WhatsappLogo, MapPin } from "@phosphor-icons/react";

export default function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-10 md:grid-cols-[1fr_auto_auto] md:items-center">
          <div>
            <img src="/images/logo.jpg" alt="Runfla" className="h-12 w-auto rounded-md" />
            <p className="mt-3 font-[family-name:var(--font-body)] text-sm text-muted">
              Cocina de fusion. Buenos Aires, Argentina.
            </p>
          </div>

          <div className="flex flex-col gap-2 font-[family-name:var(--font-body)] text-sm text-cream-dim">
            <div className="flex items-center gap-2">
              <MapPin size={14} className="text-pink" />
              <span>Palermo, Buenos Aires</span>
            </div>
            <span className="pl-[22px]">Martes a Sabado, 20:00 - 00:30</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-cream-dim transition-colors hover:border-pink/30 hover:text-pink"
              aria-label="Instagram"
            >
              <InstagramLogo size={18} />
            </a>
            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-cream-dim transition-colors hover:border-pink/30 hover:text-pink"
              aria-label="WhatsApp"
            >
              <WhatsappLogo size={18} />
            </a>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center gap-4 border-t border-border pt-10 md:flex-row md:justify-between">
          <p className="font-[family-name:var(--font-display)] text-xl font-bold text-cream md:text-2xl">
            Cada noche es unica. <span className="text-pink">Reserva la tuya.</span>
          </p>
          <a
            href="#reservar"
            className="rounded-full bg-pink px-8 py-3.5 font-[family-name:var(--font-display)] text-sm font-bold text-white transition-all duration-200 hover:bg-pink-dim active:scale-[0.97]"
          >
            Reservar mesa
          </a>
        </div>
      </div>
    </footer>
  );
}
