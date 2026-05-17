"use client";

import { motion } from "framer-motion";

const WHATSAPP_NUMBER = "919876511223";
const WHATSAPP_ORDER_MSG = encodeURIComponent(
  "Hi Spice Garden! I'd like to order food directly."
);

const reviews = [
  {
    name: "Priya Mehta",
    location: "Satellite, Ahmedabad",
    rating: 5,
    text: "The Dal Makhani here is absolutely divine — rich, creamy, and so comforting. Been coming for 3 years and it never disappoints. The rooftop seating makes every dinner feel special!",
    date: "2 weeks ago",
    platform: "Google",
  },
  {
    name: "Arjun Desai",
    location: "Navrangpura, Ahmedabad",
    rating: 5,
    text: "Best biryani in Ahmedabad, hands down. The chicken dum biryani is perfectly spiced and the portion size is generous. Service is always warm and attentive. Highly recommend!",
    date: "1 month ago",
    platform: "Google",
  },
  {
    name: "Kavita Shah",
    location: "Bopal, Ahmedabad",
    rating: 5,
    text: "Celebrated our anniversary here and it was magical. The team decorated our table beautifully without us even asking! The paneer tikka masala was outstanding. Value for money is unbeatable.",
    date: "3 weeks ago",
    platform: "Zomato",
  },
  {
    name: "Rohan Joshi",
    location: "Vastrapur, Ahmedabad",
    rating: 5,
    text: "Started ordering directly on WhatsApp and the experience is so seamless. Food arrives hot and fresh. I've saved money compared to Zomato and the quality is even better at the restaurant!",
    date: "1 week ago",
    platform: "Google",
  },
  {
    name: "Sunita Patel",
    location: "Prahlad Nagar, Ahmedabad",
    rating: 5,
    text: "The family ambiance here is warm and inviting. Kids loved the butter chicken and we couldn't stop eating the garlic naan. The staff is so friendly and helpful. Our family's go-to restaurant!",
    date: "2 months ago",
    platform: "Swiggy",
  },
  {
    name: "Vivek Agarwal",
    location: "Bodakdev, Ahmedabad",
    rating: 4,
    text: "Brilliant food and atmosphere. The seekh kebabs are to die for. Hosted a corporate dinner here and everyone was impressed. Chef Ramesh came to our table personally to check — a lovely touch!",
    date: "3 weeks ago",
    platform: "Google",
  },
];

const platformBadges = [
  { label: "Google", rating: "4.9", color: "bg-blue-100 text-blue-800" },
  { label: "Zomato", rating: "4.7", color: "bg-red-100 text-red-700" },
  { label: "Swiggy", rating: "4.6", color: "bg-orange-100 text-orange-700" },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <span key={i} className={i < count ? "text-[#d4a017]" : "text-gray-300"}>
          ★
        </span>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
        >
          <span className="text-[#7c1d09] font-semibold text-sm uppercase tracking-widest">
            What Our Guests Say
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1a0800] mt-2">
            Loved by Ahmedabad
          </h2>
        </motion.div>

        {/* Overall rating + platform badges */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
        >
          <div className="flex items-center gap-2">
            <span className="text-4xl font-bold text-[#7c1d09]">4.8</span>
            <div>
              <StarRating count={5} />
              <div className="text-[#1a0800]/50 text-xs">Overall Rating</div>
            </div>
          </div>
          <div className="text-[#1a0800]/20 text-2xl font-light hidden sm:block">|</div>
          {platformBadges.map((p) => (
            <span
              key={p.label}
              className={`${p.color} text-sm font-bold px-3 py-1.5 rounded-full`}
            >
              {p.label} {p.rating} ★
            </span>
          ))}
        </motion.div>

        {/* Review cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              className="bg-[#faf7f2] border border-[#d4a017]/20 rounded-2xl p-5 flex flex-col"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: "easeOut" as const }}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="font-bold text-[#1a0800] text-sm">{review.name}</div>
                  <div className="text-[#1a0800]/50 text-xs">{review.location}</div>
                </div>
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    review.platform === "Google"
                      ? "bg-blue-100 text-blue-700"
                      : review.platform === "Zomato"
                      ? "bg-red-100 text-red-700"
                      : "bg-orange-100 text-orange-700"
                  }`}
                >
                  {review.platform}
                </span>
              </div>
              <StarRating count={review.rating} />
              <p className="text-[#1a0800]/70 text-sm leading-relaxed mt-3 flex-1">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="text-[#1a0800]/40 text-xs mt-3">{review.date}</div>
            </motion.div>
          ))}
        </div>

        {/* Order direct nudge */}
        <motion.div
          className="mt-12 bg-[#7c1d09] rounded-2xl p-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
        >
          <div className="text-white text-xl font-bold mb-2">
            🎉 Join 10,000+ happy guests — Order Direct &amp; Save 20%
          </div>
          <div className="text-white/70 mb-6 max-w-lg mx-auto">
            Skip Zomato and Swiggy. Order directly via WhatsApp and save the delivery platform
            commission — fresher food, faster service, better prices.
          </div>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_ORDER_MSG}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] hover:bg-[#1da851] text-white font-bold px-8 py-3.5 rounded-full transition-colors inline-block"
          >
            Order via WhatsApp — Save 20%
          </a>
        </motion.div>
      </div>
    </section>
  );
}
