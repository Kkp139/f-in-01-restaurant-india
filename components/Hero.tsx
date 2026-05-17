"use client";

import { motion } from "framer-motion";

const WHATSAPP_NUMBER = "919876511223";
const WHATSAPP_ORDER_MSG = encodeURIComponent(
  "Hi Spice Garden! I'd like to order food / reserve a table."
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_ORDER_MSG}`;

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#1a0800] flex flex-col justify-center overflow-hidden pt-24">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4a017' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#7c1d09]/30 via-transparent to-[#1a0800]/60" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Headline + CTAs */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" as const }}
            >
              <span className="inline-block bg-[#d4a017]/20 text-[#d4a017] border border-[#d4a017]/40 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                🌶️ Ahmedabad&apos;s Most Loved Indian Restaurant
              </span>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" as const }}
            >
              Authentic Indian Flavors,{" "}
              <span className="text-[#d4a017]">Crafted with Love</span>
            </motion.h1>

            <motion.p
              className="text-[#faf7f2]/70 text-lg leading-relaxed mb-8 max-w-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" as const }}
            >
              From hand-ground spices to slow-cooked curries — every dish tells
              a story. Fresh ingredients sourced daily, authentic family recipes
              passed down generations, and a warm ambiance that feels like home.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: "easeOut" as const }}
            >
              <a
                href="#reservation"
                className="bg-[#d4a017] hover:bg-[#b8880f] text-[#1a0800] font-bold text-base px-7 py-3.5 rounded-full transition-colors shadow-lg"
              >
                Reserve a Table
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#1da851] text-white font-bold text-base px-7 py-3.5 rounded-full transition-colors shadow-lg flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Order via WhatsApp
              </a>
            </motion.div>
          </div>

          {/* Right: Atmospheric info card */}
          <motion.div
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" as const }}
          >
            <div className="bg-[#faf7f2]/5 backdrop-blur-sm border border-[#d4a017]/30 rounded-2xl p-8 w-full max-w-sm">
              {/* Status indicator */}
              <div className="flex items-center gap-2 mb-6">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
                </span>
                <span className="text-green-400 text-sm font-medium">Tables available tonight</span>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-[#7c1d09]/40 rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-[#d4a017]">12</div>
                  <div className="text-[#faf7f2]/60 text-xs mt-1">Years of Excellence</div>
                </div>
                <div className="bg-[#7c1d09]/40 rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-[#d4a017]">50+</div>
                  <div className="text-[#faf7f2]/60 text-xs mt-1">Authentic Dishes</div>
                </div>
                <div className="bg-[#7c1d09]/40 rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-[#d4a017]">4.8★</div>
                  <div className="text-[#faf7f2]/60 text-xs mt-1">Google Rating</div>
                </div>
                <div className="bg-[#7c1d09]/40 rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-[#d4a017]">10K+</div>
                  <div className="text-[#faf7f2]/60 text-xs mt-1">Happy Guests</div>
                </div>
              </div>

              {/* Today's specials */}
              <div className="bg-[#d4a017]/10 border border-[#d4a017]/30 rounded-xl p-4">
                <div className="text-[#d4a017] text-xs font-semibold uppercase tracking-wider mb-2">
                  Today&apos;s Specials
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white text-sm">3 Chef&apos;s Specials Available</span>
                  <span className="text-2xl">🍛</span>
                </div>
                <div className="text-[#faf7f2]/50 text-xs mt-1">Est. 2012 · Ahmedabad</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 80L60 69.3C120 58.7 240 37.3 360 32C480 26.7 600 37.3 720 42.7C840 48 960 48 1080 42.7C1200 37.3 1320 26.7 1380 21.3L1440 16V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z"
            fill="#faf7f2"
          />
        </svg>
      </div>
    </section>
  );
}
