"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiX } from "react-icons/hi";
import ReservationContent from "@/components/ReservationContent";

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto py-8 px-4"
          >
            <div
              className="relative w-full max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute -top-2 -right-2 z-10 w-10 h-10 rounded-full bg-coffee text-cream hover:bg-coffee/80 flex items-center justify-center transition-colors duration-200 shadow-lg"
                aria-label="Close reservation modal"
              >
                <HiX size={20} />
              </button>

              {/* Content with variant="modal" to hide hero banner */}
              <div className="bg-white rounded-2xl shadow-xl">
                <ReservationContent variant="modal" />
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Standalone Modal Trigger Button ───────────────────
export function ReserveButton({
  variant = "gold",
  className = "",
}: {
  variant?: "gold" | "outline";
  className?: string;
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className={
          variant === "gold"
            ? `bg-gold hover:bg-gold/90 text-coffee font-semibold px-6 py-2.5 rounded-full transition-all duration-300 shadow-md shadow-gold/25 hover:shadow-gold/40 text-sm ${className}`
            : `border-2 border-cream/30 hover:border-cream/60 text-cream hover:text-cream px-6 py-2.5 rounded-full transition-all duration-300 text-sm ${className}`
        }
      >
        Reserve a Table
      </button>

      <ReservationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
