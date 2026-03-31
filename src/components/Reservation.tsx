"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CaretLeft, CaretRight, CalendarBlank, Clock, Users } from "@phosphor-icons/react";

const DAYS = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sa", "Do"];
const TIMES = ["20:00", "20:30", "21:00", "21:30", "22:00", "22:30", "23:00"];
const GUESTS = [1, 2, 3, 4, 5, 6, 7, 8];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  const day = new Date(year, month, 1).getDay();
  return day === 0 ? 6 : day - 1; // Monday = 0
}

const MONTH_NAMES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

export default function Reservation() {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedGuests, setSelectedGuests] = useState<number>(2);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
    setSelectedDay(null);
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
    setSelectedDay(null);
  };

  const isPast = (day: number) => {
    const d = new Date(currentYear, currentMonth, day);
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    return d < t;
  };

  const isSunday = (day: number) => {
    return new Date(currentYear, currentMonth, day).getDay() === 0;
  };

  return (
    <section id="reservar" className="border-t border-border py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-16 grid gap-6 md:grid-cols-[2fr_1fr] md:items-end">
            <div>
              <p className="mb-3 font-[family-name:var(--font-body)] text-sm font-medium tracking-widest text-pink">
                RESERVAS
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-[0.95] tracking-tight text-cream md:text-6xl">
                Tu mesa te
                <br />
                esta esperando.
              </h2>
            </div>
            <p className="font-[family-name:var(--font-body)] text-base leading-relaxed text-cream-dim md:text-right">
              Martes a Sabado, 20:00 a 00:30.
              <br />
              Palermo, Buenos Aires.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-[1fr_1px_1fr] md:gap-12">
            {/* Calendar */}
            <div>
              {/* Month nav */}
              <div className="mb-6 flex items-center justify-between">
                <button
                  onClick={prevMonth}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-cream-dim transition-colors hover:border-border-light hover:text-cream"
                >
                  <CaretLeft size={16} />
                </button>
                <p className="font-[family-name:var(--font-display)] text-base font-semibold text-cream">
                  {MONTH_NAMES[currentMonth]} {currentYear}
                </p>
                <button
                  onClick={nextMonth}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-cream-dim transition-colors hover:border-border-light hover:text-cream"
                >
                  <CaretRight size={16} />
                </button>
              </div>

              {/* Day headers */}
              <div className="mb-2 grid grid-cols-7 gap-1">
                {DAYS.map((d) => (
                  <div
                    key={d}
                    className="py-2 text-center font-[family-name:var(--font-body)] text-[11px] font-medium text-muted"
                  >
                    {d}
                  </div>
                ))}
              </div>

              {/* Days grid */}
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const past = isPast(day);
                  const sunday = isSunday(day);
                  const disabled = past || sunday;
                  const selected = selectedDay === day;

                  return (
                    <button
                      key={day}
                      disabled={disabled}
                      onClick={() => setSelectedDay(day)}
                      className={`flex h-10 items-center justify-center rounded-lg font-[family-name:var(--font-body)] text-sm transition-all duration-200 ${
                        selected
                          ? "bg-pink font-semibold text-white"
                          : disabled
                          ? "cursor-not-allowed text-muted/40"
                          : "text-cream-dim hover:bg-surface-raised hover:text-cream"
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>

              {/* Time selection */}
              <div className="mt-8">
                <div className="mb-3 flex items-center gap-2">
                  <Clock size={14} className="text-muted" />
                  <p className="font-[family-name:var(--font-body)] text-xs font-medium text-muted">
                    HORARIO
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {TIMES.map((t) => (
                    <button
                      key={t}
                      onClick={() => setSelectedTime(t)}
                      className={`rounded-lg border px-4 py-2 font-[family-name:var(--font-body)] text-sm transition-all duration-200 ${
                        selectedTime === t
                          ? "border-pink bg-pink/10 font-medium text-pink"
                          : "border-border text-cream-dim hover:border-border-light hover:text-cream"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Guests */}
              <div className="mt-8">
                <div className="mb-3 flex items-center gap-2">
                  <Users size={14} className="text-muted" />
                  <p className="font-[family-name:var(--font-body)] text-xs font-medium text-muted">
                    COMENSALES
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {GUESTS.map((g) => (
                    <button
                      key={g}
                      onClick={() => setSelectedGuests(g)}
                      className={`flex h-10 w-10 items-center justify-center rounded-lg border font-[family-name:var(--font-body)] text-sm transition-all duration-200 ${
                        selectedGuests === g
                          ? "border-pink bg-pink/10 font-medium text-pink"
                          : "border-border text-cream-dim hover:border-border-light hover:text-cream"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden bg-border md:block" />

            {/* Form + Summary */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="mb-8 rounded-xl border border-border bg-surface p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <CalendarBlank size={16} className="text-pink" />
                    <p className="font-[family-name:var(--font-display)] text-sm font-semibold text-cream">
                      Resumen de reserva
                    </p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="font-[family-name:var(--font-body)] text-sm text-muted">Fecha</span>
                      <span className="font-[family-name:var(--font-body)] text-sm text-cream">
                        {selectedDay
                          ? `${selectedDay} ${MONTH_NAMES[currentMonth]}`
                          : "Selecciona un dia"}
                      </span>
                    </div>
                    <div className="h-px bg-border" />
                    <div className="flex justify-between">
                      <span className="font-[family-name:var(--font-body)] text-sm text-muted">Horario</span>
                      <span className="font-[family-name:var(--font-body)] text-sm text-cream">
                        {selectedTime || "Selecciona horario"}
                      </span>
                    </div>
                    <div className="h-px bg-border" />
                    <div className="flex justify-between">
                      <span className="font-[family-name:var(--font-body)] text-sm text-muted">Comensales</span>
                      <span className="font-[family-name:var(--font-body)] text-sm text-cream">
                        {selectedGuests} {selectedGuests === 1 ? "persona" : "personas"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Contact fields */}
                <div className="space-y-4">
                  <div className="flex flex-col gap-2">
                    <label className="font-[family-name:var(--font-body)] text-xs font-medium text-muted">
                      NOMBRE
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Tu nombre"
                      className="rounded-lg border border-border bg-surface px-4 py-3 font-[family-name:var(--font-body)] text-sm text-cream placeholder:text-muted/50 outline-none transition-colors focus:border-pink/40"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-[family-name:var(--font-body)] text-xs font-medium text-muted">
                      TELEFONO
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+54 11 ..."
                      className="rounded-lg border border-border bg-surface px-4 py-3 font-[family-name:var(--font-body)] text-sm text-cream placeholder:text-muted/50 outline-none transition-colors focus:border-pink/40"
                    />
                  </div>
                </div>
              </div>

              {/* Submit */}
              <button
                className="mt-8 w-full rounded-full bg-pink py-4 font-[family-name:var(--font-display)] text-base font-bold text-white transition-all duration-200 hover:bg-pink-dim active:scale-[0.98] active:-translate-y-[1px] disabled:opacity-40 disabled:cursor-not-allowed"
                disabled={!selectedDay || !selectedTime || !name}
              >
                Confirmar reserva
              </button>
              <p className="mt-3 text-center font-[family-name:var(--font-body)] text-xs text-muted">
                Recibiras una confirmacion por WhatsApp
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
