"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { HiX, HiChevronLeft, HiChevronRight, HiSearch } from "react-icons/hi";
import { HiPhoto } from "react-icons/hi2";
import FadeIn from "@/components/FadeIn";

// Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// ─── Categories ───────────────────────────────────────────
const categories = [
  { key: "All", label: "All" },
  { key: "Coffee", label: "Coffee" },
  { key: "Food", label: "Food" },
  { key: "Ambience", label: "Ambience" },
  { key: "Events", label: "Events" },
];

// ─── Hero Carousel Images ─────────────────────────────────
const heroBanners = [
  {
    src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1920&q=80",
    alt: "Cozy coffee shop interior",
  },
  {
    src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1920&q=80",
    alt: "Coffee brewing station",
  },
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1920&q=80",
    alt: "Warm cafe ambience",
  },
  {
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1920&q=80",
    alt: "Coffee and workspace",
  },
];

// ─── Gallery Images ───────────────────────────────────────
interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
}

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
    alt: "Pour-over coffee brewing",
    category: "Coffee",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1559526324-593bc073d938?w=600&q=80",
    alt: "Croissant and coffee on table",
    category: "Food",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&q=80",
    alt: "Cozy cafe interior with warm lighting",
    category: "Ambience",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600&q=80",
    alt: "Espresso shot pouring",
    category: "Coffee",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1604909052743-94e838986d24?w=600&q=80",
    alt: "Plated snack presentation",
    category: "Food",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80",
    alt: "Cafe seating area",
    category: "Ambience",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80",
    alt: "Latte art cappuccino",
    category: "Coffee",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&q=80",
    alt: "Fish curry meal",
    category: "Food",
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80",
    alt: "Coffee roasting setup",
    category: "Ambience",
  },
  {
    id: 10,
    src: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80",
    alt: "Iced coffee with ice cubes",
    category: "Coffee",
  },
  {
    id: 11,
    src: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=600&q=80",
    alt: "Live music event at cafe",
    category: "Events",
  },
  {
    id: 12,
    src: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80",
    alt: "Malabar parotta and curry",
    category: "Food",
  },
  {
    id: 13,
    src: "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?w=600&q=80",
    alt: "Mango smoothie drink",
    category: "Coffee",
  },
  {
    id: 14,
    src: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80",
    alt: "Lemon mint cooler",
    category: "Food",
  },
  {
    id: 15,
    src: "https://images.unsplash.com/photo-1624377846202-0f5d02916b28?w=600&q=80",
    alt: "Banana fritters snack",
    category: "Food",
  },
  {
    id: 16,
    src: "https://images.unsplash.com/photo-1559526324-593bc073d938?w=600&q=80",
    alt: "Outdoor cafe seating event",
    category: "Events",
  },
];

// ═══════════════════════════════════════════════════════════
//  GALLERY CONTENT
// ═══════════════════════════════════════════════════════════

export default function GalleryContent() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goToPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) =>
      prev === 0 ? filteredImages.length - 1 : prev! - 1
    );
  }, [lightboxIndex, filteredImages.length]);

  const goToNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) =>
      prev === filteredImages.length - 1 ? 0 : prev! + 1
    );
  }, [lightboxIndex, filteredImages.length]);

  // Keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goToPrev();
      if (e.key === "ArrowRight") goToNext();
    };

    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, goToPrev, goToNext]);

  return (
    <>
      {/* ═══ 1. Swiper Hero Carousel ═══ */}
      <section className="relative h-[50vh] md:h-[65vh] overflow-hidden">
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop
          className="w-full h-full"
        >
          {heroBanners.map((banner, i) => (
            <SwiperSlide key={i}>
              <div className="relative w-full h-full">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url('${banner.src}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee/60 via-coffee/20 to-transparent" />
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center px-4">
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-cream mb-3"
                  >
                    Our Gallery
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                    className="text-cream/70 text-base md:text-lg max-w-lg mx-auto font-body"
                  >
                    A visual journey through the Misty Malabar experience
                  </motion.p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* ═══ 2. Filter Tabs ═══ */}
      <section className="sticky top-16 z-30 bg-white/90 backdrop-blur-md border-b border-coffee/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-1.5 py-3 overflow-x-auto">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-4 py-3 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                    isActive
                      ? "bg-coffee text-cream shadow-md"
                      : "bg-cream/50 text-coffee/70 hover:bg-cream hover:text-coffee"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ 3. Gallery Grid ═══ */}
      <section className="py-12 md:py-16 px-4 bg-cream/20 min-h-[50vh]">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            >
              {filteredImages.map((image, index) => (
                <FadeIn key={image.id} direction="scaleIn" delay={index * 0.03} duration={0.3} className="relative group cursor-pointer rounded-xl overflow-hidden aspect-square"
                  onClick={() => openLightbox(index)}
                >
                  <div
                    className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                    style={{ backgroundImage: `url('${image.src}')` }}
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-coffee/0 group-hover:bg-coffee/50 transition-all duration-300 flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="opacity-0 group-hover:opacity-100 transition-all duration-300"
                    >
                      <div className="w-12 h-12 rounded-full bg-cream/90 flex items-center justify-center">
                        <HiSearch className="text-coffee text-xl" />
                      </div>
                    </motion.div>
                  </div>
                  {/* Category label */}
                  <span className="absolute bottom-3 left-3 bg-coffee/80 text-cream/90 text-xs font-medium px-2.5 py-1 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {image.category}
                  </span>
                </FadeIn>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredImages.length === 0 && (
            <div className="text-center py-20">
              <HiPhoto className="text-coffee/20 text-6xl mx-auto mb-4" />
              <p className="text-coffee/40 text-lg">No images found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* ═══ 4. Lightbox ═══ */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors duration-200"
              aria-label="Close lightbox"
            >
              <HiX size={24} />
            </button>

            {/* Counter */}
            <div className="absolute top-4 left-4 text-white/60 text-sm font-medium">
              {lightboxIndex + 1} / {filteredImages.length}
            </div>

            {/* Prev button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                goToPrev();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors duration-200"
              aria-label="Previous image"
            >
              <HiChevronLeft size={28} />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="max-w-[90vw] max-h-[85vh] rounded-xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="w-[80vw] md:w-[70vw] lg:w-[60vw] h-[60vh] md:h-[70vh] bg-cover bg-center"
                style={{
                  backgroundImage: `url('${filteredImages[lightboxIndex].src.replace("w=600", "w=1200")}')`,
                }}
              />
              <div className="bg-coffee px-5 py-3 flex items-center justify-between">
                <span className="text-cream/80 text-sm font-body">
                  {filteredImages[lightboxIndex].alt}
                </span>
                <span className="text-gold text-xs font-medium px-2.5 py-1 rounded-full bg-gold/20">
                  {filteredImages[lightboxIndex].category}
                </span>
              </div>
            </motion.div>

            {/* Next button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                goToNext();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors duration-200"
              aria-label="Next image"
            >
              <HiChevronRight size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
