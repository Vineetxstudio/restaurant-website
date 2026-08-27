import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, CalendarCheck, Flame } from "lucide-react";
import { useReservation } from "../hooks/useReservation";
import { useLockBodyScroll } from "../hooks/useLockBodyScroll";
import { isValidEmail, isValidPhone, isTodayOrFuture, todayISO } from "../lib/validation";
import { Button } from "./Button";

const TIME_OPTIONS = [
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
  "9:30 PM",
];

const GUEST_OPTIONS = ["1", "2", "3", "4", "5", "6", "7+"];

interface FormState {
  date: string;
  time: string;
  guests: string;
  name: string;
  email: string;
  phone: string;
  request: string;
}

const EMPTY_FORM: FormState = {
  date: "",
  time: "",
  guests: "",
  name: "",
  email: "",
  phone: "",
  request: "",
};

type FormErrors = Partial<Record<keyof FormState, string>>;

export function ReservationModal() {
  const { isOpen, close } = useReservation();
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useLockBodyScroll(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => dialogRef.current?.querySelector("input")?.focus(), 100);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setForm(EMPTY_FORM);
        setErrors({});
        setSubmitted(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((err) => ({ ...err, [key]: undefined }));
  }

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!form.date) next.date = "Select a date.";
    else if (!isTodayOrFuture(form.date)) next.date = "Date can't be in the past.";
    if (!form.time) next.time = "Select a time.";
    if (!form.guests) next.guests = "Select party size.";
    if (!form.name.trim()) next.name = "Enter your name.";
    if (!form.email.trim()) next.email = "Enter your email.";
    else if (!isValidEmail(form.email)) next.email = "Enter a valid email address.";
    if (!form.phone.trim()) next.phone = "Enter your phone number.";
    else if (!isValidPhone(form.phone)) next.phone = "Enter a valid phone number.";
    return next;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSubmitted(true);
    }
  }

  const inputCls =
    "w-full border bg-charcoal-900/60 px-4 py-3 text-sm text-ivory placeholder:text-ivory-faint focus:outline-none transition-colors";

  function errBorder(key: keyof FormState) {
    return errors[key] ? "border-red-400/60 focus:border-red-400" : "border-ivory/20 focus:border-copper-400";
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal-950/85 p-4 backdrop-blur-sm sm:p-6"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="reservation-title"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative grain max-h-[92vh] w-full max-w-lg overflow-y-auto border border-ivory/15 bg-charcoal-900 shadow-2xl"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close reservation dialog"
              className="absolute right-4 top-4 z-10 p-2 text-ivory/70 transition-colors hover:text-copper-300"
            >
              <X className="h-5 w-5" />
            </button>

            {!submitted ? (
              <div className="p-7 sm:p-9">
                <div className="mb-7 flex flex-col gap-2">
                  <span className="eyebrow">EMBER</span>
                  <h3 id="reservation-title" className="font-display text-3xl text-ivory">
                    Reserve a Table
                  </h3>
                  <p className="text-sm text-ivory-dim">
                    Tell us when you'd like to join us — we'll hold your table.
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="res-date" className="text-xs uppercase tracking-[0.1em] text-ivory-faint">
                        Date
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        min={todayISO()}
                        value={form.date}
                        onChange={(e) => update("date", e.target.value)}
                        className={`${inputCls} ${errBorder("date")}`}
                        aria-invalid={!!errors.date}
                        aria-describedby={errors.date ? "err-date" : undefined}
                      />
                      {errors.date && (
                        <p id="err-date" className="text-xs text-red-400">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="res-time" className="text-xs uppercase tracking-[0.1em] text-ivory-faint">
                        Time
                      </label>
                      <select
                        id="res-time"
                        value={form.time}
                        onChange={(e) => update("time", e.target.value)}
                        className={`${inputCls} ${errBorder("time")}`}
                        aria-invalid={!!errors.time}
                        aria-describedby={errors.time ? "err-time" : undefined}
                      >
                        <option value="">Select</option>
                        {TIME_OPTIONS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                      {errors.time && (
                        <p id="err-time" className="text-xs text-red-400">
                          {errors.time}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="res-guests" className="text-xs uppercase tracking-[0.1em] text-ivory-faint">
                      Guests
                    </label>
                    <select
                      id="res-guests"
                      value={form.guests}
                      onChange={(e) => update("guests", e.target.value)}
                      className={`${inputCls} ${errBorder("guests")}`}
                      aria-invalid={!!errors.guests}
                      aria-describedby={errors.guests ? "err-guests" : undefined}
                    >
                      <option value="">Select party size</option>
                      {GUEST_OPTIONS.map((g) => (
                        <option key={g} value={g}>
                          {g} {g === "1" ? "guest" : "guests"}
                        </option>
                      ))}
                    </select>
                    {errors.guests && (
                      <p id="err-guests" className="text-xs text-red-400">
                        {errors.guests}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="res-name" className="text-xs uppercase tracking-[0.1em] text-ivory-faint">
                      Name
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Full name"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      className={`${inputCls} ${errBorder("name")}`}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "err-name" : undefined}
                    />
                    {errors.name && (
                      <p id="err-name" className="text-xs text-red-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="res-email" className="text-xs uppercase tracking-[0.1em] text-ivory-faint">
                        Email
                      </label>
                      <input
                        id="res-email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="you@email.com"
                        value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                        className={`${inputCls} ${errBorder("email")}`}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "err-email" : undefined}
                      />
                      {errors.email && (
                        <p id="err-email" className="text-xs text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="res-phone" className="text-xs uppercase tracking-[0.1em] text-ivory-faint">
                        Phone
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        className={`${inputCls} ${errBorder("phone")}`}
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? "err-phone" : undefined}
                      />
                      {errors.phone && (
                        <p id="err-phone" className="text-xs text-red-400">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="res-request" className="text-xs uppercase tracking-[0.1em] text-ivory-faint">
                      Special request <span className="text-ivory-faint/70">(optional)</span>
                    </label>
                    <textarea
                      id="res-request"
                      rows={3}
                      placeholder="Anniversary, allergies, seating preference…"
                      value={form.request}
                      onChange={(e) => update("request", e.target.value)}
                      className={`${inputCls} resize-none border-ivory/20 focus:border-copper-400`}
                    />
                  </div>

                  <Button type="submit" variant="primary" className="mt-2 w-full">
                    Confirm Reservation
                  </Button>
                </form>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center gap-6 p-9 text-center sm:p-12"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-copper-500/40 bg-copper-500/10">
                  <CalendarCheck className="h-7 w-7 text-copper-300" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-3xl text-ivory">Your table is reserved.</h3>
                  <p className="text-sm text-ivory-dim">Confirmation sent to your email.</p>
                </div>

                <div className="flex w-full flex-col gap-3 border border-ivory/15 bg-charcoal-950/60 p-6 text-left">
                  <div className="flex items-center gap-2 border-b border-ivory/10 pb-3 font-display text-lg text-copper-300">
                    <Flame className="h-4 w-4" /> EMBER
                  </div>
                  <dl className="grid grid-cols-2 gap-y-3 text-sm">
                    <dt className="text-ivory-faint">Date</dt>
                    <dd className="text-right text-ivory">
                      {new Date(`${form.date}T00:00:00`).toLocaleDateString(undefined, {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                      })}
                    </dd>
                    <dt className="text-ivory-faint">Time</dt>
                    <dd className="text-right text-ivory">{form.time}</dd>
                    <dt className="text-ivory-faint">Guests</dt>
                    <dd className="text-right text-ivory">{form.guests}</dd>
                    <dt className="text-ivory-faint">Guest Name</dt>
                    <dd className="text-right text-ivory">{form.name}</dd>
                  </dl>
                </div>

                <Button variant="secondary" onClick={close} className="w-full">
                  Back to Restaurant
                </Button>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
