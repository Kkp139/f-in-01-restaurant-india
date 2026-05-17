import Link from "next/link";

const WHATSAPP_NUMBER = "919876511223";
const WHATSAPP_ORDER_MSG = encodeURIComponent(
  "Hi Spice Garden! I'd like to order food / reserve a table."
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_ORDER_MSG}`;

const menuCategories = [
  { label: "Starters", href: "#menu" },
  { label: "Main Course", href: "#menu" },
  { label: "Breads", href: "#menu" },
  { label: "Rice & Biryani", href: "#menu" },
  { label: "Desserts", href: "#menu" },
  { label: "Beverages", href: "#menu" },
];

const quickLinks = [
  { label: "Our Story", href: "#story" },
  { label: "Reserve a Table", href: "#reservation" },
  { label: "Private Events", href: "#events" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1a0800] text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🌶️</span>
              <span className="font-bold text-lg">Spice Garden</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Authentic Indian cuisine crafted with love in the heart of
              Ahmedabad since 2012. Fresh ingredients, family recipes, and
              warm hospitality.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#1da851] text-white font-semibold text-sm px-4 py-2 rounded-full inline-block transition-colors"
            >
              Order via WhatsApp
            </a>
          </div>

          {/* Menu categories */}
          <div>
            <h4 className="font-bold text-[#d4a017] text-sm uppercase tracking-wider mb-4">
              Our Menu
            </h4>
            <ul className="space-y-2">
              {menuCategories.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-white/60 hover:text-[#d4a017] text-sm transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-bold text-[#d4a017] text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-white/60 hover:text-[#d4a017] text-sm transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Hours */}
          <div>
            <h4 className="font-bold text-[#d4a017] text-sm uppercase tracking-wider mb-4">
              Contact &amp; Hours
            </h4>
            <div className="space-y-3 text-sm text-white/60">
              <div>
                <div className="text-white font-medium mb-0.5">Address</div>
                <div>Spice Garden Restaurant</div>
                <div>Ahmedabad, Gujarat, India</div>
                <a
                  href="https://maps.google.com/?q=Ahmedabad+Gujarat+India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#d4a017] hover:underline text-xs mt-1 inline-block"
                >
                  View on Google Maps →
                </a>
              </div>
              <div>
                <div className="text-white font-medium mb-0.5">Phone / WhatsApp</div>
                <a href="tel:+919876511223" className="hover:text-[#d4a017] transition-colors">
                  +91 98765 11223
                </a>
              </div>
              <div>
                <div className="text-white font-medium mb-1">Hours</div>
                <div className="space-y-0.5">
                  <div>🌞 Lunch: 12:00 PM – 3:00 PM</div>
                  <div>🌙 Dinner: 7:00 PM – 11:00 PM</div>
                  <div className="text-[#f97316]">🔴 Closed on Mondays</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SEO keywords strip */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-white/25 text-xs text-center leading-relaxed">
            Restaurant Ahmedabad · Indian cuisine Gujarat · Biryani Ahmedabad ·
            Family restaurant near me · Restaurant near me Ahmedabad · Dinner
            place Ahmedabad · Best Indian restaurant Ahmedabad · Dine-in
            takeaway Ahmedabad · Authentic Indian food Gujarat
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} Spice Garden Restaurant. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">
            Made with ❤️ in Ahmedabad, Gujarat
          </p>
        </div>
      </div>
    </footer>
  );
}
