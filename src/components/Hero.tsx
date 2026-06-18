"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1920&q=80')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-coffee/80 via-coffee/70 to-coffee/90" />

      {/* Decorative Accents */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-coffee/50 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="inline-block mb-6"
          >
            <span className="text-gold/80 text-sm md:text-base uppercase tracking-[0.3em] font-body font-medium">
              Established 2024
            </span>
          </motion.div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-bold text-cream mb-6 leading-tight">
            Welcome to{" "}
            <span className="text-gold">Misty Malabar</span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="text-cream/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-body"
          >
            Authentic Coffee • Fresh Brews • Cozy Vibes
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/menu"
              className="bg-gold hover:bg-gold/90 text-coffee font-semibold px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg shadow-gold/25 hover:shadow-gold/40 text-base"
            >
              Explore Menu
            </Link>
            <Link
              href="/reservation"
              className="border-2 border-cream/30 hover:border-cream/60 text-cream hover:text-cream px-8 py-3.5 rounded-full transition-all duration-300 text-base"
            >
              Reserve a Table
            </Link>
            <Link
              href="/contact"
              className="border-2 border-cream/30 hover:border-cream/60 text-cream hover:text-cream px-8 py-3.5 rounded-full transition-all duration-300 text-base"
            >
              Visit Us
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-cream/30 flex items-start justify-center pt-2"
        >
          <motion.div className="w-1.5 h-1.5 rounded-full bg-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
