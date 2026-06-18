import Link from "next/link";
import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";
import { HiLocationMarker, HiPhone, HiMail } from "react-icons/hi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-coffee text-cream/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* 3-Column Grid */}
        <div className="grid md:grid-cols-3 gap-12 md:gap-8">
          {/* Column 1: About + Social */}
          <div>
            <h3 className="text-gold text-xl font-heading font-bold mb-4">
              Misty Malabar
            </h3>
            <p className="text-cream/70 text-sm leading-relaxed mb-6">
              Experience the finest coastal cuisine from the heart of Kerala.
              Fresh seafood, traditional recipes, and a warm ambiance that
              makes every visit unforgettable.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-11 h-11 rounded-full bg-cream/10 text-cream/70 hover:bg-gold hover:text-coffee transition-all duration-300"
                aria-label="Instagram"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-11 h-11 rounded-full bg-cream/10 text-cream/70 hover:bg-gold hover:text-coffee transition-all duration-300"
                aria-label="Facebook"
              >
                <FaFacebook size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-11 h-11 rounded-full bg-cream/10 text-cream/70 hover:bg-gold hover:text-coffee transition-all duration-300"
                aria-label="Twitter"
              >
                <FaTwitter size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-gold text-xl font-heading font-bold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/menu", label: "Menu" },
                { href: "/gallery", label: "Gallery" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/70 hover:text-gold text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-gold/60 rounded-full group-hover:bg-gold transition-colors duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="text-gold text-xl font-heading font-bold mb-4">
              Contact Info
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <HiLocationMarker className="text-gold mt-0.5 shrink-0" size={18} />
                <span className="text-cream/70 text-sm leading-relaxed">
                  123 Beach Road, Fort Kochi,
                  <br />
                  Kerala, India 682001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <HiPhone className="text-gold shrink-0" size={18} />
                <a
                  href="tel:+911234567890"
                  className="text-cream/70 hover:text-gold text-sm transition-colors duration-200"
                >
                  +91 123 456 7890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <HiMail className="text-gold shrink-0" size={18} />
                <a
                  href="mailto:hello@mistymalabar.com"
                  className="text-cream/70 hover:text-gold text-sm transition-colors duration-200"
                >
                  hello@mistymalabar.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Google Maps Embed */}
        <div className="mt-12 rounded-xl overflow-hidden border border-cream/10 shadow-lg">
          <iframe
            title="Misty Malabar Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d251484.30131832805!2d76.16729414999999!3d9.935426849999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b087f2d0a1b1b0b%3A0x8b5f5b5c5b5b5b5b!2sFort%20Kochi%2C%20Kerala%2C%20India!5e0!3m2!1sen!2sus!4v1"
            width="100%"
            height="240"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
          />
        </div>

        {/* Copyright */}
        <div className="mt-10 pt-6 border-t border-cream/10 text-center">
          <p className="text-cream/50 text-xs">
            &copy; {currentYear} Misty Malabar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
