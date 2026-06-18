"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiSparkles } from "react-icons/hi";
import { FaCoffee } from "react-icons/fa";
import { GiWaterDrop } from "react-icons/gi";
import { FaCookieBite } from "react-icons/fa";
import { RiFireLine } from "react-icons/ri";
import MenuCard from "@/components/MenuCard";
import FadeIn from "@/components/FadeIn";

const categories = [
  { key: "Hot Drinks", label: "Hot Drinks", icon: FaCoffee },
  { key: "Cold Drinks", label: "Cold Drinks", icon: GiWaterDrop },
  { key: "Snacks", label: "Snacks", icon: FaCookieBite },
  { key: "Specials", label: "Specials", icon: RiFireLine },
];

const menuItems = [
  {
    name: "Filter Coffee",
    price: "₹80",
    description: "Traditional South Indian filter coffee with frothy milk — strong, aromatic, and soul-warming.",
    category: "Hot Drinks",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80",
  },
  {
    name: "Masala Chai",
    price: "₹60",
    description: "Spiced tea brewed with ginger, cardamom, cinnamon, and cloves — a classic Malabar staple.",
    category: "Hot Drinks",
    image: "https://images.unsplash.com/photo-1563822249366-3efb23b8e0c9?w=400&q=80",
  },
  {
    name: "Cappuccino",
    price: "₹180",
    description: "Rich espresso topped with velvety steamed milk foam and a dusting of cocoa.",
    category: "Hot Drinks",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80",
  },
  {
    name: "Espresso",
    price: "₹120",
    description: "Bold and intense single-origin espresso shot, expertly extracted for a perfect crema.",
    category: "Hot Drinks",
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&q=80",
  },
  {
    name: "Cold Coffee",
    price: "₹220",
    description: "Chilled coffee perfection — creamy, refreshing, and blended with a hint of vanilla.",
    category: "Cold Drinks",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80",
  },
  {
    name: "Iced Latte",
    price: "₹200",
    description: "Smooth espresso poured over chilled milk and ice — a refreshing pick-me-up.",
    category: "Cold Drinks",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80",
  },
  {
    name: "Mango Smoothie",
    price: "₹180",
    description: "Fresh Alphonso mango blended with yogurt and a touch of honey — pure summer in a glass.",
    category: "Cold Drinks",
    image: "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?w=400&q=80",
  },
  {
    name: "Lemon Mint Cooler",
    price: "₹150",
    description: "Zesty lemon and fresh mint muddled together with sparkling water — ultra-refreshing.",
    category: "Cold Drinks",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80",
  },
  {
    name: "Chicken Cutlet",
    price: "₹120",
    description: "Crispy crumb-fried chicken patty seasoned with Malabar spices — a perfect tea-time snack.",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1604909052743-94e838986d24?w=400&q=80",
  },
  {
    name: "Veg Puff",
    price: "₹60",
    description: "Flaky, golden pastry stuffed with spiced potatoes and peas — a beloved local classic.",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1585232004423-2cee7ef2bf38?w=400&q=80",
  },
  {
    name: "Banana Fritters",
    price: "₹80",
    description: "Ripe Nendran bananas dipped in spiced batter and deep-fried to golden perfection.",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1624377846202-0f5d02916b28?w=400&q=80",
  },
  {
    name: "Egg Roll",
    price: "₹100",
    description: "Parotta wrapped around a spiced egg filling with onions, chillies, and a dash of lime.",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1604909052743-94e838986d24?w=400&q=80",
  },
  {
    name: "Malabar Parotta & Chicken Curry",
    price: "₹250",
    description: "Layered flaky parotta served with a rich, aromatic chicken curry — a Malabar signature.",
    category: "Specials",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80",
  },
  {
    name: "Special Fish Curry Meal",
    price: "₹320",
    description: "Fresh catch simmered in coconut and tamarind gravy, served with rice, pickles, and pappadam.",
    category: "Specials",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80",
  },
  {
    name: "Appam with Stew",
    price: "₹280",
    description: "Lace-edged fermented rice pancakes paired with a fragrant vegetable or chicken stew.",
    category: "Specials",
    image: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=400&q=80",
  },
  {
    name: "Kerala Prawn Roast",
    price: "₹350",
    description: "Succulent prawns roasted with coconut slices, curry leaves, and a fiery spice blend.",
    category: "Specials",
    image: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=400&q=80",
  },
];

const allCategories = [
  { key: "All", label: "All", icon: HiSparkles },
  ...categories,
];

export default function MenuContent() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* Seasonal Special Banner */}
      <section className="relative py-16 md:py-20 overflow-hidden bg-gradient-to-r from-gold via-amber-400 to-gold">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-coffee/10 rounded-full blur-2xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-2 bg-coffee/20 text-coffee text-sm font-medium px-4 py-1.5 rounded-full mb-4"
          >
            <HiSparkles className="text-lg" />
            <span>Seasonal Special</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-coffee mb-3"
          >
            Our Menu
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-coffee/70 text-base md:text-lg max-w-xl mx-auto font-body"
          >
            Freshly brewed, crafted with love, served with a smile
          </motion.p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="sticky top-16 z-40 bg-white/90 backdrop-blur-md border-b border-coffee/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-1.5 py-3 overflow-x-auto">
            {allCategories.map((cat) => {
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`flex items-center gap-1.5 px-4 py-3 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                    isActive
                      ? "bg-coffee text-cream shadow-md"
                      : "bg-cream/50 text-coffee/70 hover:bg-cream hover:text-coffee"
                  }`}
                >
                  <cat.icon className={`text-base ${isActive ? "text-gold" : ""}`} />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-12 md:py-16 px-4 bg-cream/20 min-h-[50vh]">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredItems.map((item, index) => (
                <FadeIn key={item.name} direction="scaleIn" delay={index * 0.05} duration={0.3}>
                  <MenuCard
                    name={item.name}
                    price={item.price}
                    description={item.description}
                    category={item.category}
                    image={item.image}
                  />
                </FadeIn>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredItems.length === 0 && (
            <div className="text-center py-20">
              <p className="text-coffee/40 text-lg">No items found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
