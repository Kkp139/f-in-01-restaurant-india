"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "Do I need a reservation to dine at Spice Garden?",
    a: "Walk-ins are always welcome, but we strongly recommend reserving a table — especially on weekends and holidays. Tables can fill up quickly. You can reserve directly via WhatsApp (+91 98765 11223) or fill out the reservation form on this page for instant confirmation.",
  },
  {
    q: "Is parking available at the restaurant?",
    a: "Yes! We have ample free parking space available for all our dine-in guests. Valet parking is also available on Friday and Saturday evenings. The restaurant is easily accessible from all major areas of Ahmedabad.",
  },
  {
    q: "Do you offer takeaway and home delivery?",
    a: "Absolutely! We offer both takeaway (pick up from restaurant) and home delivery. For the best experience and freshest food, we recommend ordering directly via WhatsApp. Delivery is typically faster and more fresh than ordering through third-party aggregators.",
  },
  {
    q: "Can I order directly instead of using Zomato or Swiggy?",
    a: "Yes, and we highly encourage it! Ordering directly via WhatsApp saves you approximately 20% compared to platform fees on Zomato and Swiggy. You get the same (or fresher) food, faster delivery, and direct communication with our team for any special requests.",
  },
  {
    q: "What is the maximum capacity for group bookings?",
    a: "We can accommodate groups of up to 100 guests for private events and up to 50 guests for corporate dining. For groups of 10 or more at our regular dining area, we recommend calling ahead. Contact us on WhatsApp for large group arrangements and custom menus.",
  },
  {
    q: "Do you have vegetarian options?",
    a: "Absolutely! We have an extensive vegetarian menu with over 30 vegetarian dishes — from our legendary Dal Makhani and Paneer Tikka Masala to seasonal vegetable curries, a full range of breads, and vegetarian biryanis. All vegetarian dishes are clearly marked on our menu.",
  },
  {
    q: "Is the food halal certified?",
    a: "Yes! All our chicken, lamb, and mutton preparations use halal-certified meat sourced from trusted local suppliers. Our kitchen follows strict food safety and hygiene standards. We are proud to serve guests from all communities and dietary backgrounds.",
  },
  {
    q: "What areas do you cover for home delivery?",
    a: "We currently deliver to most areas within Ahmedabad city, including Satellite, Bodakdev, Vastrapur, Prahlad Nagar, Navrangpura, Bopal, Thaltej, and surrounding neighbourhoods. For delivery availability in your area, please WhatsApp us at +91 98765 11223.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-[#faf7f2] py-20 lg:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
        >
          <span className="text-[#7c1d09] font-semibold text-sm uppercase tracking-widest">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1a0800] mt-2">
            Frequently Asked Questions
          </h2>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              className="bg-white border border-[#d4a017]/20 rounded-2xl overflow-hidden"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: "easeOut" as const }}
            >
              <button
                className="w-full flex items-center justify-between text-left px-6 py-4 gap-4"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
              >
                <span className="font-semibold text-[#1a0800] text-sm leading-snug">
                  {faq.q}
                </span>
                <span
                  className={`shrink-0 w-6 h-6 flex items-center justify-center rounded-full border transition-all ${
                    openIndex === i
                      ? "bg-[#7c1d09] border-[#7c1d09] text-white rotate-45"
                      : "border-[#7c1d09]/40 text-[#7c1d09]"
                  }`}
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" as const }}
                    className="overflow-hidden"
                  >
                    <p className="text-[#1a0800]/70 text-sm leading-relaxed px-6 pb-5">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
