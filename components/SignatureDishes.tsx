"use client";

import { motion } from "framer-motion";

const WHATSAPP_NUMBER = "919876511223";

const dishes = [
  {
    icon: "🫕",
    name: "Dal Makhani",
    tagline: "Our Most Beloved Classic",
    description:
      "Black lentils slow-cooked overnight with butter, cream, and a secret blend of whole spices. Rich, velvety, and deeply satisfying — this is Indian comfort food at its finest.",
    price: 260,
    highlight: "Overnight slow-cooked",
    badge: "House Favourite",
    badgeColor: "bg-[#d4a017]",
  },
  {
    icon: "🍲",
    name: "Paneer Tikka Masala",
    tagline: "The Vegetarian Crown Jewel",
    description:
      "Fresh paneer grilled in our tandoor, then simmered in a vibrant tomato-cashew gravy with garam masala and a swirl of fresh cream. A dish that converts even the most devoted carnivores.",
    price: 300,
    highlight: "Tandoor-grilled paneer",
    badge: "Chef's Signature",
    badgeColor: "bg-[#7c1d09]",
  },
  {
    icon: "🍚",
    name: "Chicken Dum Biryani",
    tagline: "The King of Our Menu",
    description:
      "Long-grain basmati rice layered with marinated chicken, caramelised onions, saffron-infused milk, and hand-selected whole spices — sealed and slow-cooked on dum for a regal experience.",
    price: 380,
    highlight: "Dum-cooked method",
    badge: "#1 Bestseller",
    badgeColor: "bg-[#f97316]",
  },
];

export default function SignatureDishes() {
  return (
    <section className="bg-[#1a0800] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
        >
          <span className="text-[#d4a017] font-semibold text-sm uppercase tracking-widest">
            Must Try
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            Chef&apos;s Signature Dishes
          </h2>
          <p className="text-white/60 mt-3 max-w-xl mx-auto">
            Three dishes that define Spice Garden — perfected over 12 years and
            beloved by thousands of guests.
          </p>
        </motion.div>

        {/* Dish cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {dishes.map((dish, i) => (
            <motion.div
              key={dish.name}
              className="bg-[#faf7f2]/5 border border-[#d4a017]/20 rounded-2xl p-7 flex flex-col hover:border-[#d4a017]/60 transition-colors"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: "easeOut" as const }}
            >
              {/* Badge */}
              <div className="flex items-start justify-between mb-4">
                <span className="text-6xl">{dish.icon}</span>
                <span className={`${dish.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                  {dish.badge}
                </span>
              </div>

              <div className="text-[#d4a017] text-xs font-semibold uppercase tracking-wider mb-1">
                {dish.tagline}
              </div>
              <h3 className="text-white text-xl font-bold mb-3">{dish.name}</h3>
              <p className="text-white/60 text-sm leading-relaxed flex-1 mb-5">
                {dish.description}
              </p>

              {/* Highlight pill */}
              <div className="flex items-center gap-1.5 mb-5">
                <span className="text-[#d4a017]">✦</span>
                <span className="text-[#d4a017]/80 text-xs font-medium">{dish.highlight}</span>
              </div>

              <div className="flex items-center justify-between mt-auto">
                <span className="text-[#d4a017] text-2xl font-bold">₹{dish.price}</span>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi Spice Garden! I'd like to try ${dish.name} tonight.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#d4a017] hover:bg-[#b8880f] text-[#1a0800] font-bold text-sm px-5 py-2.5 rounded-full transition-colors"
                >
                  Try This Tonight
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
