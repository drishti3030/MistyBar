"use client";

import { motion } from "framer-motion";
import {
  GiCoffeeBeans,
  GiTrophy,
  GiShop,
  GiStarsStack,
} from "react-icons/gi";
import { FaUsers, FaRecycle } from "react-icons/fa";
import { HiBadgeCheck } from "react-icons/hi";
import FadeIn from "@/components/FadeIn";

const milestones = [
  {
    year: "2018",
    title: "Founded in the Malabar Hills",
    description:
      "Arjun Menon discovered a forgotten coffee estate in the misty hills of Wayanad and dreamed of bringing its exceptional beans to the world.",
    icon: GiCoffeeBeans,
  },
  {
    year: "2019",
    title: "First Cafe in Fort Kochi",
    description:
      "Our flagship cafe opened its doors on Beach Road, Fort Kochi, blending heritage architecture with the aroma of freshly roasted coffee.",
    icon: GiShop,
  },
  {
    year: "2022",
    title: "Awarded Best Artisan Coffee",
    description:
      "Misty Malabar was recognized at the India Coffee Expo for excellence in bean sourcing, roasting technique, and brew quality.",
    icon: GiTrophy,
  },
  {
    year: "2024",
    title: "Expanded to Three Locations",
    description:
      "With cafes in Fort Kochi, Marine Drive, and Kalpetta, we continue to share the rich coffee culture of Kerala with every cup.",
    icon: GiStarsStack,
  },
];

const team = [
  {
    name: "Arjun Menon",
    role: "Founder & Head Roaster",
    bio: "A fifth-generation Keralite with a passion for single-origin coffee and sustainable farming.",
    color: "from-coffee to-malabar",
  },
  {
    name: "Priya Nair",
    role: "Master Barista",
    bio: "Trained in Milan, she brings world-class latte art and brewing techniques to every cup.",
    color: "from-malabar to-coffee",
  },
  {
    name: "Vikram Rajan",
    role: "Operations Manager",
    bio: "Ensures every location delivers the same warmth, quality, and Misty Malabar experience.",
    color: "from-coffee to-gold",
  },
];

const values = [
  {
    title: "Quality",
    description:
      "We source the finest single-origin beans from the Malabar region, roasting them to perfection for an unparalleled coffee experience.",
    icon: HiBadgeCheck,
  },
  {
    title: "Community",
    description:
      "Our cafes are gathering places where stories are shared over great coffee, fostering connections that last a lifetime.",
    icon: FaUsers,
  },
  {
    title: "Sustainability",
    description:
      "From compostable packaging to direct-trade partnerships with local farmers, we are committed to a greener future.",
    icon: FaRecycle,
  },
];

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

export default function AboutContent() {
  return (
    <>
      {/* 1. Hero Banner */}
      <section className="relative h-[50vh] md:h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1595434091143-b375ced5fe5c?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-coffee/80 via-coffee/60 to-coffee/80" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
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
            About Us
          </motion.span>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-heading font-bold text-cream">
            Our Story
          </h1>
        </motion.div>
      </section>

      {/* 2. Story Section */}
      <section className="py-20 md:py-28 px-4 bg-cream/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="relative"
            >
              <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-xl">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1559526324-593bc073d938?w=800&q=80')",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee/30 to-transparent" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gold/20 rounded-2xl -z-10 hidden md:block" />
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-coffee/10 rounded-2xl -z-10 hidden md:block" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            >
              <span className="text-gold text-sm uppercase tracking-[0.25em] font-medium mb-3 block">
                Our Journey
              </span>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-coffee mb-6">
                Born in the
                <br />
                <span className="text-gold">Misty Malabar Hills</span>
              </h2>
              <div className="space-y-4 text-coffee/70 leading-relaxed">
                <p>
                  High in the mist-laden hills of Wayanad, where the Western
                  Ghats meet the clouds, a quiet coffee revolution began. In
                  2018, Arjun Menon stumbled upon an abandoned coffee estate
                  tucked away in a valley carpeted with wild pepper vines and
                  jackfruit trees. The soil was rich, the air cool, and the
                  coffee cherries glistened like rubies in the morning mist.
                </p>
                <p>
                  With a weathered journal of family recipes and a single
                  refurbished roaster, Arjun set out to share the magic of
                  Malabar coffee with the world. Misty Malabar was born from
                  a deep reverence for the land. Every bean is hand-picked,
                  slow-roasted, and brewed with the same love that has defined
                  Kerala&apos;s coffee culture for centuries. Today, our cafes
                  are a tribute to that journey — where every cup tells the
                  story of mist-kissed hills, patient hands, and an unwavering
                  commitment to craft.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Timeline */}
      <section className="py-20 md:py-28 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <SectionTitle subtitle="Our Journey" title="Key Milestones" />
          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gold/20 -translate-x-1/2 hidden md:block" />
            <div className="space-y-12 md:space-y-16">
              {milestones.map((milestone, i) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.1,
                    ease: "easeOut",
                  }}
                  className={`relative flex flex-col md:flex-row items-start gap-6 ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-coffee border-4 border-gold/30 z-10 items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-gold" />
                  </div>
                  <div className="md:hidden flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-coffee flex items-center justify-center shrink-0">
                      <milestone.icon className="text-gold text-lg" />
                    </div>
                    <span className="text-gold font-heading font-bold text-2xl">
                      {milestone.year}
                    </span>
                  </div>
                  <div
                    className={`flex-1 md:w-1/2 ${
                      i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"
                    }`}
                  >
                    <div
                      className={`hidden md:flex items-center gap-3 mb-3 ${
                        i % 2 === 0 ? "justify-end" : ""
                      }`}
                    >
                      <span className="text-gold font-heading font-bold text-3xl">
                        {milestone.year}
                      </span>
                      <milestone.icon className="text-coffee text-xl shrink-0" />
                    </div>
                    <div
                      className={`bg-cream/30 rounded-2xl p-6 shadow-md ${
                        i % 2 === 0 ? "md:text-right" : ""
                      }`}
                    >
                      <span className="md:hidden text-gold font-heading font-bold text-lg block mb-1">
                        {milestone.year}
                      </span>
                      <h3 className="text-lg font-heading font-bold text-coffee mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-coffee/60 text-sm leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Team Section */}
      <section className="py-20 md:py-28 px-4 bg-coffee">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            subtitle="Meet the Team"
            title="The People Behind the Brew"
            light
          />
          <FadeIn direction="fadeUp" className="grid md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <FadeIn key={member.name} direction="fadeUp" delay={i * 0.1}>
                <div className="bg-cream/10 backdrop-blur-sm rounded-2xl p-8 text-center border border-cream/10 hover:border-gold/30 transition-all duration-300 group"
              >
                <div
                  className={`w-24 h-24 rounded-full bg-gradient-to-br ${member.color} mx-auto mb-6 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300`}
                >
                  <span className="text-cream text-3xl font-heading font-bold">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h3 className="text-xl font-heading font-bold text-cream mb-1">
                  {member.name}
                </h3>
                <p className="text-gold text-sm font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-cream/60 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </FadeIn>
            ))}
          </FadeIn>
        </div>
      </section>

      {/* 5. Values Section */}
      <section className="py-20 md:py-28 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            subtitle="What We Stand For"
            title="Our Core Values"
          />
          <FadeIn direction="fadeUp" className="grid md:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <FadeIn key={value.title} direction="fadeUp" delay={i * 0.1}>
                <div className="text-center p-8 rounded-2xl bg-cream/30 hover:bg-cream/50 transition-colors duration-300"
              >
                <div className="w-16 h-16 bg-coffee rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <value.icon className="text-gold text-2xl" />
                </div>
                <h3 className="text-xl font-heading font-bold text-coffee mb-3">
                  {value.title}
                </h3>
                <p className="text-coffee/60 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            </FadeIn>
            ))}
          </FadeIn>
        </div>
      </section>
    </>
  );
}
