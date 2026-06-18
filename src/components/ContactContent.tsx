"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiLocationMarker,
  HiPhone,
  HiMail,
  HiClock,
  HiPaperAirplane,
  HiCheckCircle,
  HiExclamationCircle,
} from "react-icons/hi";
import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";
import FadeIn from "@/components/FadeIn";

// ─── EmailJS Config ────────────────────────────────────
// Get these values from your EmailJS dashboard:
//   1. Service ID:   Dashboard → Services → Your Service → Service ID
//   2. Template ID:  Dashboard → Email Templates → Your Template → Template ID
//   3. Public Key:   Dashboard → Account → API Keys → Public Key
const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

// ─── Form Data Type ─────────────────────────────────────
interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

type ToastType = "success" | "error" | null;

// ─── Contact Info Data ──────────────────────────────────
const contactInfo = [
  {
    icon: HiLocationMarker,
    label: "Address",
    value: "123 Beach Road, Fort Kochi, Kerala 682001",
    href: null,
  },
  {
    icon: HiPhone,
    label: "Phone",
    value: "+91 123 456 7890",
    href: "tel:+911234567890",
  },
  {
    icon: HiMail,
    label: "Email",
    value: "hello@mistymalabar.com",
    href: "mailto:hello@mistymalabar.com",
  },
  {
    icon: HiClock,
    label: "Hours",
    value: "Mon - Sun: 7:00 AM - 10:00 PM",
    href: null,
  },
];

const socialLinks = [
  { icon: FaInstagram, href: "https://instagram.com", label: "Instagram" },
  { icon: FaFacebook, href: "https://facebook.com", label: "Facebook" },
  { icon: FaTwitter, href: "https://twitter.com", label: "Twitter" },
];

const subjectOptions = ["General", "Table Booking", "Feedback", "Catering"];

// ─── Email Validation ───────────────────────────────────
const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// ═════════════════════════════════════════════════════════
//  CONTACT PAGE
// ═════════════════════════════════════════════════════════

export default function ContactContent() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [toast, setToast] = useState<ToastType>(null);
  const [toastMessage, setToastMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ── Handle Input Change ──────────────────────────────
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  // ── Validate ──────────────────────────────────────────
  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!isValidEmail(form.email))
      newErrors.email = "Please enter a valid email";
    if (!form.phone.trim()) newErrors.phone = "Phone is required";
    if (!form.subject) newErrors.subject = "Please select a subject";
    if (!form.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── Submit ────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      // Dynamically import EmailJS only when submitting
      const { default: emailjs } = await import("@emailjs/browser");

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          from_phone: form.phone,
          subject: form.subject,
          message: form.message,
        },
        EMAILJS_PUBLIC_KEY
      );

      setToastMessage("Message sent successfully! We'll get back to you soon.");
      setToast("success");

      // Reset form
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch {
      setToastMessage(
        "Something went wrong. Please try again later."
      );
      setToast("error");
    } finally {
      setIsSubmitting(false);
    }

    // Auto-dismiss toast after 5s
    setTimeout(() => {
      setToast(null);
      setToastMessage("");
    }, 5000);
  };

  return (
    <>
      {/* ═══ Toast Notification ═══ */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          className={`fixed top-24 right-4 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-xl text-sm font-medium ${
            toast === "success"
              ? "bg-malabar text-cream"
              : "bg-red-500 text-white"
          }`}
        >
          {toast === "success" ? (
            <HiCheckCircle size={20} />
          ) : (
            <HiExclamationCircle size={20} />
          )}
          {toastMessage}
            </motion.div>
          )}
      </AnimatePresence>

      {/* ═══ Hero Banner ═══ */}
      <section className="relative h-[40vh] md:h-[45vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-coffee/80 via-coffee/60 to-coffee/80" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 text-center px-4"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-gold/70 text-sm uppercase tracking-[0.3em] font-medium block mb-4"
          >
            Get in Touch
          </motion.span>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-heading font-bold text-cream">
            Contact Us
          </h1>
        </motion.div>
      </section>

      {/* ═══ Main Content: Form + Info + Map ═══ */}
      <section className="py-16 md:py-20 px-4 bg-cream/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16">
            {/* ── Left Column: Form ── */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-coffee mb-2">
                Send Us a Message
              </h2>
              <p className="text-coffee/60 text-sm mb-8 font-body">
                We&apos;d love to hear from you. Drop us a message and
                we&apos;ll get back as soon as possible.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <FadeIn direction="fadeUp" delay={0} duration={0.4}>
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-coffee mb-1.5"
                  >
                    Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`w-full px-4 py-3 rounded-xl border bg-white text-coffee text-sm placeholder:text-coffee/30 focus:outline-none focus:ring-2 transition-all duration-200 ${
                      errors.name
                        ? "border-red-300 focus:ring-red-300"
                        : "border-coffee/10 focus:ring-gold/50 focus:border-gold"
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-coffee mb-1.5"
                  >
                    Email <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className={`w-full px-4 py-3 rounded-xl border bg-white text-coffee text-sm placeholder:text-coffee/30 focus:outline-none focus:ring-2 transition-all duration-200 ${
                      errors.email
                        ? "border-red-300 focus:ring-red-300"
                        : "border-coffee/10 focus:ring-gold/50 focus:border-gold"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-coffee mb-1.5"
                  >
                    Phone <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 123 456 7890"
                    className={`w-full px-4 py-3 rounded-xl border bg-white text-coffee text-sm placeholder:text-coffee/30 focus:outline-none focus:ring-2 transition-all duration-200 ${
                      errors.phone
                        ? "border-red-300 focus:ring-red-300"
                        : "border-coffee/10 focus:ring-gold/50 focus:border-gold"
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
                  )}
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-coffee mb-1.5"
                  >
                    Subject <span className="text-red-400">*</span>
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-white text-sm focus:outline-none focus:ring-2 transition-all duration-200 ${
                      errors.subject
                        ? "border-red-300 focus:ring-red-300 text-coffee/50"
                        : form.subject
                          ? "border-coffee/10 focus:ring-gold/50 focus:border-gold text-coffee"
                          : "border-coffee/10 focus:ring-gold/50 focus:border-gold text-coffee/50"
                    }`}
                  >
                    <option value="" disabled>
                      Select a subject
                    </option>
                    {subjectOptions.map((opt) => (
                      <option key={opt} value={opt} className="text-coffee">
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.subject && (
                    <p className="text-red-400 text-xs mt-1">
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-coffee mb-1.5"
                  >
                    Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us what's on your mind..."
                    className={`w-full px-4 py-3 rounded-xl border bg-white text-coffee text-sm placeholder:text-coffee/30 focus:outline-none focus:ring-2 transition-all duration-200 resize-none ${
                      errors.message
                        ? "border-red-300 focus:ring-red-300"
                        : "border-coffee/10 focus:ring-gold/50 focus:border-gold"
                    }`}
                  />
                  {errors.message && (
                    <p className="text-red-400 text-xs mt-1">
                      {errors.message}
                    </p>
                  )}
                </div>
                </FadeIn>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-medium transition-all duration-300 ${
                    isSubmitting
                      ? "bg-coffee/60 text-cream/60 cursor-not-allowed"
                      : "bg-coffee text-cream hover:bg-coffee/90 shadow-md shadow-coffee/20"
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <svg
                        className="animate-spin h-5 w-5 text-cream/60"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                        />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <HiPaperAirplane className="text-lg -rotate-45" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>

            {/* ── Right Column: Info Cards + Map ── */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="space-y-6"
            >
              {/* Contact Info Cards */}
              <div className="grid sm:grid-cols-2 gap-4">
                {contactInfo.map((info) => {
                  const Icon = info.icon;
                  const Content = (
                    <div className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300 border border-coffee/5">
                      <div className="w-10 h-10 bg-coffee/5 rounded-lg flex items-center justify-center mb-3">
                        <Icon className="text-gold text-xl" />
                      </div>
                      <h3 className="text-sm font-heading font-bold text-coffee mb-1">
                        {info.label}
                      </h3>
                      <p className="text-coffee/60 text-sm leading-relaxed">
                        {info.value}
                      </p>
                    </div>
                  );

                  if (info.href) {
                    return (
                      <a key={info.label} href={info.href}>
                        {Content}
                      </a>
                    );
                  }
                  return <div key={info.label}>{Content}</div>;
                })}
              </div>

              {/* Social Links */}
              <div className="bg-white rounded-xl p-5 shadow-sm border border-coffee/5">
                <h3 className="text-sm font-heading font-bold text-coffee mb-3">
                  Follow Us
                </h3>
                <div className="flex items-center gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-11 h-11 rounded-full bg-cream/50 text-coffee/60 hover:bg-gold hover:text-coffee flex items-center justify-center transition-all duration-300"
                      aria-label={social.label}
                    >
                      <social.icon size={16} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Google Maps */}
              <div className="rounded-xl overflow-hidden shadow-md border border-coffee/5">
                <iframe
                  title="Misty Malabar Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d251484.30131832805!2d76.16729414999999!3d9.935426849999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b087f2d0a1b1b0b%3A0x8b5f5b5c5b5b5b5b!2sFort%20Kochi%2C%20Kerala%2C%20India!5e0!3m2!1sen!2sus!4v1"
                  width="100%"
                  height="600"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
