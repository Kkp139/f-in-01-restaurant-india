"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "12", label: "Years of Authentic Flavors", icon: "🏆" },
  { value: "50+", label: "Signature Dishes", icon: "🍛" },
  { value: "10,000+", label: "Happy Guests Served", icon: "😊" },
];

export default function Story() {
  return (
    <section id="story" className="bg-[#faf7f2] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
        >
          <span className="text-[#7c1d09] font-semibold text-sm uppercase tracking-widest">
            Who We Are
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1a0800] mt-2">
            Our Story — 12 Years of Authentic Flavors
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left: Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" as const }}
          >
            <div className="space-y-5 text-[#1a0800]/75 leading-relaxed">
              <p>
                Spice Garden was born in 2012 from a simple dream: to bring the
                soul of traditional Indian cooking to the heart of Ahmedabad.
                Our founder, Chef Ramesh Patel, learned his craft from his
                grandmother in a small kitchen in Rajkot — where every masala
                was hand-ground, every dal slow-cooked, and every meal made with
                love.
              </p>
              <p>
                What started as a modest 20-seater eatery has grown into
                Ahmedabad&apos;s most beloved dining destination — but our
                philosophy has never changed. We source our vegetables fresh
                from local farmers every morning. Our spices are roasted and
                ground in-house daily. Our breads are baked in a traditional
                tandoor that has been burning since day one.
              </p>
              <p>
                Our menu is a journey through India — from the rich, creamy
                Mughlai curries of the North to the tangy, coconut-kissed
                flavours of the South. Each dish is a tribute to the incredible
                diversity of Indian cuisine, crafted to perfection by our team
                of passionate chefs.
              </p>
              <p>
                Whether you&apos;re joining us for a quiet family dinner, a
                celebratory meal, or a corporate lunch, we promise you an
                experience that goes beyond food — it&apos;s a warm welcome home.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {["Fresh Daily Ingredients", "Family Recipes", "Traditional Tandoor", "Hand-ground Spices"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="bg-[#7c1d09]/10 text-[#7c1d09] text-sm font-medium px-3 py-1.5 rounded-full border border-[#7c1d09]/20"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Right: Stats */}
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" as const }}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="bg-white border border-[#d4a017]/30 rounded-2xl p-6 flex items-center gap-5 shadow-sm hover:shadow-md transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.12, ease: "easeOut" as const }}
              >
                <div className="text-4xl">{stat.icon}</div>
                <div>
                  <div className="text-4xl font-bold text-[#7c1d09]">{stat.value}</div>
                  <div className="text-[#1a0800]/60 text-sm mt-0.5">{stat.label}</div>
                </div>
              </motion.div>
            ))}

            {/* Chef highlight box */}
            <div className="bg-[#7c1d09] rounded-2xl p-6 text-white">
              <div className="text-2xl mb-2">👨‍🍳</div>
              <div className="font-bold text-lg">Chef Ramesh Patel</div>
              <div className="text-white/70 text-sm mt-1">
                25 years of culinary expertise · Trained in Rajkot, Mumbai &amp; Delhi ·
                Passionate about preserving authentic Indian flavours
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
