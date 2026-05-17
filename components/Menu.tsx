"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WHATSAPP_NUMBER = "919876511223";
const WHATSAPP_ORDER_MSG = encodeURIComponent(
  "Hi Spice Garden! I'd like to order food / reserve a table."
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_ORDER_MSG}`;

type Category = "All" | "Starters" | "Main Course" | "Breads" | "Rice & Biryani" | "Desserts" | "Beverages";

const categories: Category[] = ["All", "Starters", "Main Course", "Breads", "Rice & Biryani", "Desserts", "Beverages"];

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: Exclude<Category, "All">;
  icon: string;
  veg: boolean;
  popular?: boolean;
}

const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Paneer Tikka",
    description: "Cottage cheese marinated in spiced yogurt, grilled in tandoor until smoky perfection.",
    price: 280,
    category: "Starters",
    icon: "🧀",
    veg: true,
    popular: true,
  },
  {
    id: 2,
    name: "Chicken Seekh Kebab",
    description: "Minced chicken with herbs and spices, skewered and grilled over charcoal.",
    price: 320,
    category: "Starters",
    icon: "🍗",
    veg: false,
    popular: true,
  },
  {
    id: 3,
    name: "Samosa (2 pcs)",
    description: "Crispy pastry filled with spiced potatoes and peas. Served with mint chutney.",
    price: 80,
    category: "Starters",
    icon: "🔺",
    veg: true,
  },
  {
    id: 4,
    name: "Dal Makhani",
    description: "Slow-cooked black lentils in a rich tomato-cream sauce, simmered overnight.",
    price: 260,
    category: "Main Course",
    icon: "🫕",
    veg: true,
    popular: true,
  },
  {
    id: 5,
    name: "Paneer Tikka Masala",
    description: "Grilled paneer in a vibrant, tangy tomato-cashew gravy with fresh cream.",
    price: 300,
    category: "Main Course",
    icon: "🍲",
    veg: true,
    popular: true,
  },
  {
    id: 6,
    name: "Butter Chicken",
    description: "Tender chicken in a velvety tomato-butter sauce. A timeless North Indian classic.",
    price: 340,
    category: "Main Course",
    icon: "🍛",
    veg: false,
    popular: true,
  },
  {
    id: 7,
    name: "Garlic Naan",
    description: "Soft, pillowy naan brushed with garlic butter, baked in our wood-fired tandoor.",
    price: 60,
    category: "Breads",
    icon: "🫓",
    veg: true,
  },
  {
    id: 8,
    name: "Laccha Paratha",
    description: "Flaky whole wheat flatbread with multiple layers, served with a side of pickle.",
    price: 55,
    category: "Breads",
    icon: "🫓",
    veg: true,
  },
  {
    id: 9,
    name: "Chicken Biryani",
    description: "Fragrant basmati rice layered with slow-cooked chicken, saffron, and fried onions.",
    price: 380,
    category: "Rice & Biryani",
    icon: "🍚",
    veg: false,
    popular: true,
  },
  {
    id: 10,
    name: "Veg Biryani",
    description: "Aromatic basmati rice with seasonal vegetables, whole spices, and rose water.",
    price: 280,
    category: "Rice & Biryani",
    icon: "🍚",
    veg: true,
  },
  {
    id: 11,
    name: "Gulab Jamun",
    description: "Soft milk-solid dumplings soaked in rose-cardamom sugar syrup. Served warm.",
    price: 100,
    category: "Desserts",
    icon: "🍮",
    veg: true,
  },
  {
    id: 12,
    name: "Mango Lassi",
    description: "Chilled yogurt blended with ripe Alphonso mangoes — refreshingly sweet.",
    price: 120,
    category: "Beverages",
    icon: "🥭",
    veg: true,
  },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
        >
          <span className="text-[#7c1d09] font-semibold text-sm uppercase tracking-widest">
            Explore
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1a0800] mt-2">
            Our Menu — Filter by Category
          </h2>
          <p className="text-[#1a0800]/60 mt-3 max-w-xl mx-auto">
            Handcrafted dishes made fresh daily. Every item is prepared with
            love and the finest ingredients.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? "bg-[#7c1d09] text-white shadow-md"
                  : "bg-[#faf7f2] text-[#1a0800]/70 hover:bg-[#7c1d09]/10 border border-[#7c1d09]/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: "easeOut" as const }}
          >
            {filtered.map((item) => (
              <div
                key={item.id}
                className="bg-[#faf7f2] border border-[#d4a017]/20 rounded-2xl p-5 hover:shadow-md transition-shadow relative"
              >
                {item.popular && (
                  <span className="absolute top-3 right-3 bg-[#f97316] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    Popular
                  </span>
                )}
                <div className="text-4xl mb-3">{item.icon}</div>
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="font-bold text-[#1a0800] text-base">{item.name}</h3>
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-full shrink-0 ${
                      item.veg
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {item.veg ? "🟢 Veg" : "🔴 Non-veg"}
                  </span>
                </div>
                <p className="text-[#1a0800]/60 text-sm leading-relaxed mb-4">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-[#7c1d09] font-bold text-lg">₹{item.price}</span>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi Spice Garden! I'd like to order ${item.name} (₹${item.price}).`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] hover:bg-[#1da851] text-white text-xs font-semibold px-3 py-1.5 rounded-full transition-colors"
                  >
                    Order Now
                  </a>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTAs */}
        <div className="text-center mt-12 flex flex-wrap justify-center gap-4">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] hover:bg-[#1da851] text-white font-bold px-8 py-3.5 rounded-full transition-colors"
          >
            View Full Menu on WhatsApp
          </a>
          <a
            href="#reservation"
            className="bg-[#7c1d09] hover:bg-[#6a1808] text-white font-bold px-8 py-3.5 rounded-full transition-colors"
          >
            Reserve a Table
          </a>
        </div>
      </div>
    </section>
  );
}
