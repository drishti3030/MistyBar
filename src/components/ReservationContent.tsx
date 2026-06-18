"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiCalendar, HiClock, HiUserGroup, HiCheckCircle, HiSparkles } from "react-icons/hi";
import { FaCoffee } from "react-icons/fa";
import FadeIn from "@/components/FadeIn";

interface FormData {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  partySize: number;
  requests: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  date?: string;
  time?: string;
  partySize?: string;
}

interface ConfirmationData {
  reference: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  partySize: number;
  requests: string;
}

const FULLY_BOOKED_TIMES = new Set(["10:00", "12:30", "14:00", "19:30"]);

function generateTimeSlots() {
  const slots: { value: string; label: string }[] = [];
  for (let h = 7; h <= 21; h++) {
    for (let m = 0; m < 60; m += 30) {
      if (h === 21 && m > 0) break;
      const hour = h > 12 ? h - 12 : h;
      const ampm = h >= 12 ? "PM" : "AM";
      const mm = m === 0 ? "00" : "30";
      const value = `${String(h).padStart(2, "0")}:${mm}`;
      const label = `${hour}:${mm} ${ampm}`;
      slots.push({ value, label });
    }
  }
  return slots;
}

const TIME_SLOTS = generateTimeSlots();
const PARTY_SIZES = Array.from({ length: 10 }, (_, i) => i + 1);

const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

function generateReference(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const [year, month, day] = dateStr.split("-");
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  return date.toLocaleDateString("en-IN", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });
}

function formatTime(value: string): string {
  const slot = TIME_SLOTS.find((s) => s.value === value);
  return slot ? slot.label : value;
}

export default function ReservationContent({ variant = "page" }: { variant?: "page" | "modal" }) {
  const [step, setStep] = useState<"form" | "confirm">("form");
  const [form, setForm] = useState<FormData>({
    name: "", phone: "", email: "", date: "", time: "", partySize: 2, requests: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmation, setConfirmation] = useState<ConfirmationData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const todayStr = useMemo(() => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === "partySize" ? Number(value) : value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.phone.trim()) newErrors.phone = "Phone is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!isValidEmail(form.email)) newErrors.email = "Please enter a valid email";
    if (!form.date) newErrors.date = "Please select a date";
    if (!form.time) newErrors.time = "Please select a time";
    if (!form.partySize || form.partySize < 1) newErrors.partySize = "Select party size";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    const reference = generateReference();
    setConfirmation({
      reference, name: form.name, phone: form.phone, email: form.email,
      date: form.date, time: form.time, partySize: form.partySize, requests: form.requests,
    });
    setStep("confirm");
    setIsSubmitting(false);
  };

  const handleNewBooking = () => {
    setForm({ name: "", phone: "", email: "", date: "", time: "", partySize: 2, requests: "" });
    setErrors({});
    setConfirmation(null);
    setStep("form");
  };

  const isTimeBooked = (value: string) => FULLY_BOOKED_TIMES.has(value);

  return (
    <>
      {variant === "page" && (
        <section className="relative h-[40vh] md:h-[45vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-coffee/80 via-coffee/60 to-coffee/80" />
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 text-center px-4"
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-gold/70 text-sm uppercase tracking-[0.3em] font-medium block mb-4"
            >
              Book Your Experience
            </motion.span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-heading font-bold text-cream">Reserve a Table</h1>
          </motion.div>
        </section>
      )}

      <section className="py-16 md:py-20 px-4 bg-cream/20 min-h-[60vh]">
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            {step === "form" && (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <div className="bg-white rounded-2xl shadow-md border border-coffee/5 p-6 md:p-10">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-12 h-12 bg-coffee rounded-xl flex items-center justify-center">
                      <FaCoffee className="text-gold text-xl" />
                    </div>
                    <div>
                      <h2 className="text-2xl md:text-3xl font-heading font-bold text-coffee">Book Your Table</h2>
                      <p className="text-coffee/60 text-sm font-body">Fill in your details and we&apos;ll save you a seat</p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <FadeIn direction="fadeUp" duration={0.4}>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-coffee mb-1.5">
                            Name <span className="text-red-400">*</span>
                          </label>
                          <input id="name" name="name" type="text" value={form.name} onChange={handleChange}
                            placeholder="Your full name"
                            className={`w-full px-4 py-3 rounded-xl border bg-white text-coffee text-sm placeholder:text-coffee/30 focus:outline-none focus:ring-2 transition-all duration-200 ${
                              errors.name ? "border-red-300 focus:ring-red-300" : "border-coffee/10 focus:ring-gold/50 focus:border-gold"
                            }`}
                          />
                          {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                        </div>
                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium text-coffee mb-1.5">
                            Phone <span className="text-red-400">*</span>
                          </label>
                          <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange}
                            placeholder="+91 123 456 7890"
                            className={`w-full px-4 py-3 rounded-xl border bg-white text-coffee text-sm placeholder:text-coffee/30 focus:outline-none focus:ring-2 transition-all duration-200 ${
                              errors.phone ? "border-red-300 focus:ring-red-300" : "border-coffee/10 focus:ring-gold/50 focus:border-gold"
                            }`}
                          />
                          {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-coffee mb-1.5">
                          Email <span className="text-red-400">*</span>
                        </label>
                        <input id="email" name="email" type="email" value={form.email} onChange={handleChange}
                          placeholder="your@email.com"
                          className={`w-full px-4 py-3 rounded-xl border bg-white text-coffee text-sm placeholder:text-coffee/30 focus:outline-none focus:ring-2 transition-all duration-200 ${
                            errors.email ? "border-red-300 focus:ring-red-300" : "border-coffee/10 focus:ring-gold/50 focus:border-gold"
                          }`}
                        />
                        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                      </div>

                      <div className="grid sm:grid-cols-3 gap-4">
                        <div>
                          <label htmlFor="date" className="block text-sm font-medium text-coffee mb-1.5">
                            <HiCalendar className="inline mr-1 -mt-0.5" size={14} /> Date <span className="text-red-400">*</span>
                          </label>
                          <input id="date" name="date" type="date" value={form.date} onChange={handleChange}
                            min={todayStr}
                            className={`w-full px-4 py-3 rounded-xl border bg-white text-coffee text-sm focus:outline-none focus:ring-2 transition-all duration-200 ${
                              errors.date ? "border-red-300 focus:ring-red-300" : "border-coffee/10 focus:ring-gold/50 focus:border-gold"
                            }`}
                          />
                          {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date}</p>}
                        </div>
                        <div>
                          <label htmlFor="time" className="block text-sm font-medium text-coffee mb-1.5">
                            <HiClock className="inline mr-1 -mt-0.5" size={14} /> Time <span className="text-red-400">*</span>
                          </label>
                          <select id="time" name="time" value={form.time} onChange={handleChange}
                            className={`w-full px-4 py-3 rounded-xl border bg-white text-sm focus:outline-none focus:ring-2 transition-all duration-200 ${
                              errors.time
                                ? "border-red-300 focus:ring-red-300"
                                : form.time
                                  ? "border-coffee/10 focus:ring-gold/50 focus:border-gold text-coffee"
                                  : "border-coffee/10 focus:ring-gold/50 focus:border-gold text-coffee/50"
                            }`}
                          >
                            <option value="" disabled>Select time</option>
                            {TIME_SLOTS.map((slot) => (
                              <option key={slot.value} value={slot.value} disabled={isTimeBooked(slot.value)} className="text-coffee">
                                {slot.label}{isTimeBooked(slot.value) ? " (Fully booked)" : ""}
                              </option>
                            ))}
                          </select>
                          {errors.time && <p className="text-red-400 text-xs mt-1">{errors.time}</p>}
                        </div>
                        <div>
                          <label htmlFor="partySize" className="block text-sm font-medium text-coffee mb-1.5">
                            <HiUserGroup className="inline mr-1 -mt-0.5" size={14} /> Party Size <span className="text-red-400">*</span>
                          </label>
                          <select id="partySize" name="partySize" value={form.partySize} onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-coffee/10 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold text-coffee transition-all duration-200"
                          >
                            {PARTY_SIZES.map((size) => (
                              <option key={size} value={size} className="text-coffee">
                                {size} {size === 1 ? "Guest" : "Guests"}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="requests" className="block text-sm font-medium text-coffee mb-1.5">Special Requests</label>
                        <textarea id="requests" name="requests" rows={3} value={form.requests} onChange={handleChange}
                          placeholder="Any dietary requirements, seating preferences, or special occasions..."
                          className="w-full px-4 py-3 rounded-xl border border-coffee/10 bg-white text-coffee text-sm placeholder:text-coffee/30 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all duration-200 resize-none"
                        />
                      </div>
                    </FadeIn>

                    <motion.button
                      type="submit" disabled={isSubmitting}
                      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      className={`w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-medium transition-all duration-300 ${
                        isSubmitting
                          ? "bg-coffee/60 text-cream/60 cursor-not-allowed"
                          : "bg-coffee text-cream hover:bg-coffee/90 shadow-md shadow-coffee/20"
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-cream/60" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                          </svg>
                          Confirming...
                        </>
                      ) : (
                        <><HiSparkles className="text-lg" /> Confirm Reservation</>
                      )}
                    </motion.button>
                  </form>
                </div>
              </motion.div>
            )}

            {step === "confirm" && confirmation && (
              <motion.div
                key="confirm"
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <div className="bg-white rounded-2xl shadow-md border border-coffee/5 p-6 md:p-10 text-center">
                  <motion.div
                    initial={{ scale: 0 }} animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
                    className="w-20 h-20 rounded-full bg-malabar/10 flex items-center justify-center mx-auto mb-6"
                  >
                    <HiCheckCircle className="text-malabar text-5xl" />
                  </motion.div>

                  <h2 className="text-3xl font-heading font-bold text-coffee mb-2">Booking Confirmed!</h2>
                  <p className="text-coffee/60 text-sm mb-8 font-body">
                    Your table has been reserved. We look forward to serving you!
                  </p>

                  <div className="bg-cream/30 rounded-xl p-5 mb-8 inline-block">
                    <p className="text-coffee/50 text-xs uppercase tracking-[0.15em] font-medium mb-1">Booking Reference</p>
                    <p className="text-3xl font-heading font-bold text-coffee tracking-wider">#{confirmation.reference}</p>
                  </div>

                  <div className="text-left bg-cream/10 rounded-xl p-6 space-y-4 mb-8">
                    <h3 className="text-sm font-heading font-bold text-coffee uppercase tracking-[0.1em]">Booking Details</h3>
                    <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                      <div><p className="text-coffee/50 text-xs uppercase tracking-[0.1em] font-medium">Name</p><p className="text-coffee text-sm font-medium">{confirmation.name}</p></div>
                      <div><p className="text-coffee/50 text-xs uppercase tracking-[0.1em] font-medium">Phone</p><p className="text-coffee text-sm font-medium">{confirmation.phone}</p></div>
                      <div><p className="text-coffee/50 text-xs uppercase tracking-[0.1em] font-medium">Email</p><p className="text-coffee text-sm font-medium">{confirmation.email}</p></div>
                      <div><p className="text-coffee/50 text-xs uppercase tracking-[0.1em] font-medium">Party Size</p><p className="text-coffee text-sm font-medium">{confirmation.partySize} {confirmation.partySize === 1 ? "Guest" : "Guests"}</p></div>
                      <div><p className="text-coffee/50 text-xs uppercase tracking-[0.1em] font-medium">Date</p><p className="text-coffee text-sm font-medium">{formatDate(confirmation.date)}</p></div>
                      <div><p className="text-coffee/50 text-xs uppercase tracking-[0.1em] font-medium">Time</p><p className="text-coffee text-sm font-medium">{formatTime(confirmation.time)}</p></div>
                    </div>
                    {confirmation.requests && (
                      <div className="pt-3 border-t border-coffee/5">
                        <p className="text-coffee/50 text-xs uppercase tracking-[0.1em] font-medium mb-1">Special Requests</p>
                        <p className="text-coffee/70 text-sm">{confirmation.requests}</p>
                      </div>
                    )}
                  </div>

                  <motion.button
                    onClick={handleNewBooking} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 bg-gold hover:bg-gold/90 text-coffee font-semibold px-8 py-3.5 rounded-full transition-all duration-300 shadow-md shadow-gold/25"
                  >
                    <FaCoffee className="text-lg" /> Make Another Reservation
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
