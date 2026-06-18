"use client";

import { motion } from "framer-motion";
import { GiCoffeeBeans } from "react-icons/gi";
import { FaUserTie, FaCouch } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Hero from "@/components/Hero";
import ReviewCard from "@/components/ReviewCard";
import FadeIn from "@/components/FadeIn";

import "swiper/css";
import "swiper/css/pagination";

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" },
} as const;

const features = [
  {
    title: "Single-Origin Beans",
    description:
      "We source our beans directly from the finest estates in Kerala, ensuring every cup tells a story of its origin.",
    icon: GiCoffeeBeans,
  },
  {
    title: "Expert Baristas",
    description:
      "Our skilled baristas bring years of experience and a deep passion for the perfect brew to every cup.",
    icon: FaUserTie,
  },
  {
    title: "Cozy Ambience",
    description:
      "Warm lighting, comfortable seating, and soft music create the perfect atmosphere to relax or work.",
    icon: FaCouch,
  },
];

const featuredCoffees = [
  {
    name: "Espresso",
    price: "₹120",
    description: "Rich and bold single shot, expertly extracted",
    image:
      "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&q=80",
  },
  {
    name: "Cappuccino",
    price: "₹180",
    description: "Smooth espresso with steamed milk and foam",
    image:
      "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80",
  },
  {
    name: "Cold Coffee",
    price: "₹220",
    description: "Chilled perfection with a creamy finish",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80",
  },
];

const reviews = [
  {
    name: "Ananya Sharma",
    rating: 5,
    review:
      "The filter coffee here is the best I have had outside of Kerala. The aroma, the froth, the taste — absolute perfection. This place is a gem!",
    date: "March 2024",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  },
  {
    name: "Rahul Menon",
    rating: 5,
    review:
      "As a Keralite living away from home, Misty Malabar feels like a warm hug. The Malabar Parotta with chicken curry transported me straight back to Kochi.",
    date: "February 2024",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
  },
  {
    name: "Priya Iyer",
    rating: 4,
    review:
      "Loved the cozy ambience and the friendly staff. The cappuccino was expertly crafted and the banana fritters were a delightful surprise. Will visit again!",
    date: "January 2024",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
  },
  {
    name: "Arun Nair",
    rating: 5,
    review:
      "Finally, a place that understands single-origin coffee. The tasting notes on their pour-over were incredible. The barista really knows their craft.",
    date: "December 2023",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
  },
  {
    name: "Meera Krishnan",
    rating: 5,
    review:
      "Perfect spot for working remotely. Great coffee, reliable WiFi, and the music is just the right volume. The iced latte is my go-to order now.",
    date: "November 2023",
    avatar:
      "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&q=80",
  },
  {
    name: "Vikram Raj",
    rating: 4,
    review:
      "The weekend brunch here is fantastic! The appam with stew paired with a strong filter coffee hit all the right notes. Highly recommend the experience.",
    date: "October 2023",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
  },
];

function SectionWrapper({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.section
      {...fadeUp}
      className={`py-20 md:py-28 px-4 ${className}`}
    >
      {children}
    </motion.section>
  );
}

function SectionTitle({
  subtitle,
  title,
  light,
}: {
  subtitle: string;
  title: string;
  light?: boolean;
}) {
  return (
    <div className="text-center mb-16">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={`inline-block text-sm uppercase tracking-[0.25em] font-medium mb-3 ${
          light ? "text-cream/60" : "text-coffee/60"
        }`}
      >
        {subtitle}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className={`text-4xl md:text-5xl font-heading font-bold ${
          light ? "text-cream" : "text-coffee"
        }`}
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
        className="w-16 h-0.5 bg-gold mx-auto mt-6"
      />
    </div>
  );
}

export default function HomeContent() {
  return (
    <>
      <Hero />

      <SectionWrapper className="bg-cream/30">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            subtitle="Why Choose Us"
            title="The Misty Malabar Difference"
          />
          <FadeIn direction="fadeUp" className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <FadeIn key={feature.title} direction="fadeUp" delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 group text-center"
              >
                <div className="w-16 h-16 bg-coffee/5 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-coffee transition-colors duration-300">
                  <feature.icon className="text-2xl text-coffee group-hover:text-cream transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-heading font-bold text-coffee mb-3">
                  {feature.title}
                </h3>
                <p className="text-coffee/60 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </FadeIn>
            ))}
          </FadeIn>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            subtitle="Our Specialties"
            title="Featured Coffees"
          />
          <FadeIn direction="fadeUp" className="grid md:grid-cols-3 gap-8">
            {featuredCoffees.map((coffee, i) => (
              <FadeIn key={coffee.name} direction="scaleIn" delay={i * 0.1}>
                <div className="bg-cream/30 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group"
              >
                <div className="relative h-56 overflow-hidden">
                  <div
                    className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                    style={{ backgroundImage: `url('${coffee.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-coffee/40 to-transparent" />
                  <span className="absolute top-4 right-4 bg-gold text-coffee text-sm font-bold px-3 py-1 rounded-full">
                    {coffee.price}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-heading font-bold text-coffee mb-2">
                    {coffee.name}
                  </h3>
                  <p className="text-coffee/60 text-sm leading-relaxed">
                    {coffee.description}
                  </p>
                </div>
              </div>
            </FadeIn>
            ))}
          </FadeIn>
        </div>
      </SectionWrapper>

      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gold via-amber-400 to-gold" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-coffee/10 rounded-full blur-xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.div
              initial={{ rotate: -10, scale: 0 }}
              whileInView={{ rotate: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5, ease: "easeOut", type: "spring" }}
              className="inline-flex items-center justify-center w-16 h-16 bg-coffee rounded-2xl mb-6"
            >
              <HiSparkles className="text-3xl text-gold" />
            </motion.div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-coffee mb-4">
              20% Off
            </h2>
            <p className="text-xl md:text-2xl text-coffee/80 font-body mb-3">
              on weekday mornings
            </p>
            <p className="text-coffee/60 text-sm md:text-base max-w-lg mx-auto mb-8 font-body">
              Start your day right. Enjoy any coffee on us — 20% off every
              Monday through Friday, 7 AM to 11 AM.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/menu"
                className="inline-block bg-coffee hover:bg-coffee/90 text-cream font-semibold px-10 py-4 rounded-full transition-all duration-300 shadow-lg shadow-coffee/25 text-base"
              >
                Order Now
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <SectionWrapper className="bg-cream/30">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            subtitle="Testimonials"
            title="What Our Guests Say"
          />
          <FadeIn direction="fadeUp">
            <Swiper
              modules={[Autoplay, Pagination]}
              spaceBetween={24}
              slidesPerView={1}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              breakpoints={{
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              className="pb-14 [&_.swiper-pagination-bullet]:bg-coffee/20 [&_.swiper-pagination-bullet-active]:bg-gold [&_.swiper-pagination-bullet]:w-2.5 [&_.swiper-pagination-bullet]:h-2.5"
            >
              {reviews.map((review) => (
                <SwiperSlide key={review.name} className="h-auto">
                  <ReviewCard
                    name={review.name}
                    rating={review.rating}
                    review={review.review}
                    date={review.date}
                    avatar={review.avatar}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </FadeIn>
        </div>
      </SectionWrapper>
    </>
  );
}
