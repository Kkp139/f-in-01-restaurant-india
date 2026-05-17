"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";

const WHATSAPP_NUMBER = "919876511223";

const timeSlots = [
  "Lunch — 12:00 PM",
  "Lunch — 12:30 PM",
  "Lunch — 1:00 PM",
  "Lunch — 1:30 PM",
  "Lunch — 2:00 PM",
  "Lunch — 2:30 PM",
  "Dinner — 7:00 PM",
  "Dinner — 7:30 PM",
  "Dinner — 8:00 PM",
  "Dinner — 8:30 PM",
  "Dinner — 9:00 PM",
  "Dinner — 9:30 PM",
  "Dinner — 10:00 PM",
];

const occasions = [
  "No special occasion",
  "Birthday",
  "Anniversary",
  "Business Dinner",
  "Family Gathering",
  "Date Night",
  "Other",
];

const perks = [
  { icon: "🌿", title: "Farm-Fresh Ingredients", desc: "Sourced fresh every morning from local farmers" },
  { icon: "🏡", title: "Rooftop Seating", desc: "Beautiful open-air rooftop with city views" },
  { icon: "🎵", title: "Live Music Weekends", desc: "Live classical Indian music every Friday & Saturday" },
  { icon: "👨‍👩‍👧‍👦", title: "Family Friendly", desc: "Dedicated kids' menu and high chairs available" },
];

interface FormState {
  name: string;
  phone: string;
  date: string;
  time: string;
  partySize: string;
  occasion: string;
  message: string;
}

export default function Reservation() {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    date: "",
    time: "",
    partySize: "2",
    occasion: "No special occasion",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hi Spice Garden! I'd like to reserve a table.\n\nName: ${form.name}\nPhone: ${form.phone}\nDate: ${form.date}\nTime: ${form.time}\nParty Size: ${form.partySize}\nOccasion: ${form.occasion}\nMessage: ${form.message || "None"}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
    setSubmitted(true);
  };

  return (
    <section id="reservation" className="bg-[#1a0800] py-20 lg:py-28">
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
            Book a Seat
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            Reserve Your Table
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Why dine with us */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" as const }}
          >
            <h3 className="text-white text-xl font-bold mb-6">Why Dine With Us?</h3>
            <div className="space-y-5">
              {perks.map((perk) => (
                <div key={perk.title} className="flex gap-4">
                  <div className="text-3xl shrink-0">{perk.icon}</div>
                  <div>
                    <div className="text-white font-semibold">{perk.title}</div>
                    <div className="text-white/60 text-sm mt-0.5">{perk.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 bg-[#d4a017]/10 border border-[#d4a017]/30 rounded-2xl p-6">
              <div className="text-[#d4a017] font-bold mb-1">Need instant confirmation?</div>
              <div className="text-white/70 text-sm mb-4">
                WhatsApp us for the fastest table booking — usually confirmed within minutes.
              </div>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Spice Garden! I'd like to reserve a table.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#1da851] text-white font-semibold text-sm px-5 py-2.5 rounded-full inline-flex items-center gap-2 transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Us Now
              </a>
            </div>
          </motion.div>

          {/* Right: Reservation form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" as const }}
          >
            {submitted ? (
              <div className="bg-green-900/30 border border-green-500/40 rounded-2xl p-10 text-center">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="text-white text-xl font-bold mb-2">Request Sent!</h3>
                <p className="text-white/70">
                  Your WhatsApp has opened with your reservation details. Our team will confirm
                  your table shortly!
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-[#d4a017] underline text-sm"
                >
                  Make another reservation
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-[#faf7f2]/5 border border-[#d4a017]/20 rounded-2xl p-7 space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/70 text-xs font-semibold mb-1.5 uppercase tracking-wide">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Rahul Sharma"
                      className="w-full bg-[#1a0800] border border-[#d4a017]/30 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#d4a017] transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-xs font-semibold mb-1.5 uppercase tracking-wide">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 00000"
                      className="w-full bg-[#1a0800] border border-[#d4a017]/30 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#d4a017] transition-colors text-sm"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/70 text-xs font-semibold mb-1.5 uppercase tracking-wide">
                      Date *
                    </label>
                    <input
                      type="date"
                      name="date"
                      required
                      value={form.date}
                      onChange={handleChange}
                      className="w-full bg-[#1a0800] border border-[#d4a017]/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#d4a017] transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-xs font-semibold mb-1.5 uppercase tracking-wide">
                      Time *
                    </label>
                    <select
                      name="time"
                      required
                      value={form.time}
                      onChange={handleChange}
                      className="w-full bg-[#1a0800] border border-[#d4a017]/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#d4a017] transition-colors text-sm"
                    >
                      <option value="">Select time</option>
                      <optgroup label="Lunch (12–3 PM)">
                        {timeSlots.filter((t) => t.startsWith("Lunch")).map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </optgroup>
                      <optgroup label="Dinner (7–11 PM)">
                        {timeSlots.filter((t) => t.startsWith("Dinner")).map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </optgroup>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/70 text-xs font-semibold mb-1.5 uppercase tracking-wide">
                      Party Size *
                    </label>
                    <select
                      name="partySize"
                      value={form.partySize}
                      onChange={handleChange}
                      className="w-full bg-[#1a0800] border border-[#d4a017]/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#d4a017] transition-colors text-sm"
                    >
                      {[...Array(20)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>{i + 1} {i === 0 ? "person" : "people"}</option>
                      ))}
                      <option value="20+">20+ people</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-white/70 text-xs font-semibold mb-1.5 uppercase tracking-wide">
                      Special Occasion
                    </label>
                    <select
                      name="occasion"
                      value={form.occasion}
                      onChange={handleChange}
                      className="w-full bg-[#1a0800] border border-[#d4a017]/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#d4a017] transition-colors text-sm"
                    >
                      {occasions.map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-white/70 text-xs font-semibold mb-1.5 uppercase tracking-wide">
                    Special Requests
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Dietary requirements, seating preferences, or anything else..."
                    className="w-full bg-[#1a0800] border border-[#d4a017]/30 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#d4a017] transition-colors text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#d4a017] hover:bg-[#b8880f] text-[#1a0800] font-bold py-3.5 rounded-xl transition-colors text-sm"
                >
                  Confirm Reservation via WhatsApp
                </button>
                <p className="text-center text-white/40 text-xs">
                  Submitting will open WhatsApp with your reservation details pre-filled.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
