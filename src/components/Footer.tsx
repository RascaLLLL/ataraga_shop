import Link from "next/link";
import { NewsletterForm } from "./NewsletterForm";

// Inline SVG social icons (lucide-react doesn't ship these)
function IconInstagram({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconX({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.258 5.63 5.906-5.63Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function IconYoutube({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
    </svg>
  );
}

const footerLinks = {
  Shop: [
    { label: "Women", href: "/category/women" },
    { label: "Men", href: "/category/men" },
    { label: "Accessories", href: "/category/accessories" },
    { label: "New Arrivals", href: "/category/new" },
    { label: "Sale", href: "/category/sale" },
  ],
  Help: [
    { label: "Sizing Guide", href: "#" },
    { label: "Shipping & Returns", href: "#" },
    { label: "Care Instructions", href: "#" },
    { label: "Contact Us", href: "#" },
    { label: "FAQ", href: "#" },
  ],
  About: [
    { label: "Our Story", href: "#" },
    { label: "Craftsmanship", href: "#" },
    { label: "Sustainability", href: "#" },
    { label: "Press", href: "#" },
    { label: "Stockists", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-50 pt-16 pb-8">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
        {/* Top: Logo + Newsletter */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-10 pb-16 border-b border-stone-700">
          <div className="max-w-xs">
            <h2
              className="text-3xl font-light tracking-[0.4em] uppercase mb-4"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              ATARAGA
            </h2>
            <p className="text-sm text-stone-400 leading-relaxed">
              Quiet luxury. Considered design. Pieces crafted to endure, worn to
              belong.
            </p>
          </div>

          <div className="max-w-sm w-full">
            <p className="text-xs tracking-[0.2em] uppercase text-stone-300 mb-4">
              Join the Inner Circle
            </p>
            <p className="text-sm text-stone-400 mb-4">
              Private access to new arrivals, editorial content, and members-only
              events.
            </p>
            <NewsletterForm />
          </div>
        </div>

        {/* Middle: Links */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-10 py-14 border-b border-stone-700">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-xs tracking-[0.2em] uppercase text-stone-400 mb-5">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-stone-400 hover:text-stone-100 transition-colors luxury-underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-xs text-stone-600">
            &copy; {new Date().getFullYear()} ATARAGA. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="#"
              aria-label="Instagram"
              className="text-stone-500 hover:text-stone-200 transition-colors"
            >
              <IconInstagram size={16} />
            </a>
            <a
              href="#"
              aria-label="X (Twitter)"
              className="text-stone-500 hover:text-stone-200 transition-colors"
            >
              <IconX size={16} />
            </a>
            <a
              href="#"
              aria-label="YouTube"
              className="text-stone-500 hover:text-stone-200 transition-colors"
            >
              <IconYoutube size={16} />
            </a>
          </div>

          <div className="flex items-center gap-4 text-xs text-stone-600">
            <Link href="#" className="hover:text-stone-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-stone-400 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
