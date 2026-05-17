"use client";

import { motion } from "framer-motion";

const WHATSAPP_NUMBER = "919876511223";

const events = [
  {
    icon: "💼",
    title: "Corporate Lunch / Dinner",
    description:
      "Impress clients and reward your team. We offer exclusive dining experiences with customisable multi-course menus, AV support, and dedicated service.",
    capacity: "Up to 50 guests",
    highlight: "Customisable menu & invoicing available",
  },
  {
    icon: "🎂",
    title: "Birthday Celebrations",
    description:
      "Make your birthday truly special. Decorated table setups, personalised cake arrangements, and a special birthday thali for the guest of honour.",
    capacity: "Up to 40 guests",
    highlight: "Complimentary decoration setup",
  },
  {
    icon: "💑",
    title: "Anniversary Dinners",
    description:
      "Celebrate your love story with a romantic private dining experience. Candle-lit rooftop setup, curated 5-course menu, and floral arrangements.",
    capacity: "Up to 20 guests",
    highlight: "Rooftop candlelit setup available",
  },
  {
    icon: "👑",
    title: "Kitty Parties",
    description:
      "A perfect afternoon with friends. Choose from our Kitty Party packages — includes welcome drinks, snacks, main course, and dessert buffet.",
    capacity: "Up to 30 guests",
    highlight: "Fixed packages starting ₹599/person",
  },
  {
    icon: "💍",
    title: "Wedding Receptions (Small)",
    description:
      "Intimate wedding receptions in our elegantly decorated banquet space. We handle catering, decoration, and event coordination seamlessly.",
    capacity: "Up to 100 guests",
    highlight: "Full-service event coordination",
  },
];

export default function PrivateEvents() {
  return (
    <section id="events" className="bg-[#faf7f2] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
        >
          <span className="text-[#7c1d09] font-semibold text-sm uppercase tracking-widest">
            Celebrate With Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1a0800] mt-2">
            Corporate &amp; Private Events
          </h2>
          <p className="text-[#1a0800]/60 mt-3 max-w-xl mx-auto">
            From intimate anniversary dinners to large corporate gatherings —
            we create unforgettable experiences tailored to your occasion.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, i) => (
            <motion.div
              key={event.title}
              className="bg-white border border-[#d4a017]/25 rounded-2xl p-6 hover:shadow-lg transition-shadow flex flex-col"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" as const }}
            >
              <div className="text-4xl mb-4">{event.icon}</div>
              <h3 className="text-[#1a0800] font-bold text-lg mb-2">{event.title}</h3>
              <p className="text-[#1a0800]/65 text-sm leading-relaxed flex-1 mb-4">
                {event.description}
              </p>

              <div className="space-y-2 mb-5">
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-[#7c1d09]">👥</span>
                  <span className="text-[#1a0800]/70 font-medium">{event.capacity}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-[#d4a017]">✦</span>
                  <span className="text-[#1a0800]/70">{event.highlight}</span>
                </div>
              </div>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi Spice Garden! I'm interested in booking a ${event.title} event.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#7c1d09] hover:bg-[#6a1808] text-white font-semibold text-sm py-2.5 rounded-xl text-center transition-colors block"
              >
                Enquire Now
              </a>
            </motion.div>
          ))}

          {/* CTA card */}
          <motion.div
            className="bg-[#7c1d09] rounded-2xl p-6 flex flex-col justify-between"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" as const }}
          >
            <div>
              <div className="text-4xl mb-4">🎊</div>
              <h3 className="text-white font-bold text-lg mb-2">Custom Event?</h3>
              <p className="text-white/70 text-sm leading-relaxed mb-4">
                Don&apos;t see what you&apos;re looking for? We love bringing unique visions to life.
                Contact us to discuss a completely custom event package.
              </p>
            </div>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Spice Garden! I'd like to discuss a custom private event.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#d4a017] hover:bg-[#b8880f] text-[#1a0800] font-bold text-sm py-2.5 rounded-xl text-center transition-colors block"
            >
              Talk to Us
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
