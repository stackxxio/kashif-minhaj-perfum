import React from 'react';
import { MapPin, Phone, Mail, ArrowUp, ShoppingBag } from 'lucide-react';

const InstagramIcon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const FacebookIcon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="bg-[#090909] text-[#F4F1EB] pt-16 pb-10 relative overflow-hidden select-none border-t border-[#C5A059]/20">
      {/* Background Lighting Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-radial from-[#C5A059]/08 via-transparent to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-[1480px] mx-auto px-6 lg:px-12 relative z-10 space-y-12">
        
        {/* Top Centered Brand Logo & Gold Ornament Line */}
        <div className="text-center space-y-6">
          {/* Centered Arabic Calligraphy Logo Emblem */}
          <div className="flex justify-center">
            <img
              src="/images/kashif_minhaj_logo.webp"
              alt="Kashif Minhaj Arabic Calligraphy Emblem"
              className="w-14 sm:w-16 h-auto object-contain filter drop-shadow-[0_0_15px_rgba(201,162,39,0.3)] hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Full Width Thin Gold Divider Line with Centered Diamond Accent */}
          <div className="relative flex items-center justify-center">
            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/40 to-transparent" />
            <div className="absolute bg-[#090909] px-4 flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rotate-45 bg-[#C5A059]" />
              <div className="w-2 h-2 rotate-45 border border-[#C5A059]" />
              <div className="w-1.5 h-1.5 rotate-45 bg-[#C5A059]" />
            </div>
          </div>
        </div>

        {/* 4 Equally Spaced Footer Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 lg:gap-12 pt-4">
          
          {/* COLUMN 1: Brand Info & Socials */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <img
                src="/images/kashif_minhaj_logo.webp"
                alt="Kashif Minhaj Logo"
                className="w-9 h-auto object-contain filter drop-shadow-[0_0_8px_rgba(201,162,39,0.4)]"
              />
              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold tracking-[0.25em] text-[#FAFAFA]">
                  KASHIF MINHAJ
                </span>
                <span className="text-[9px] tracking-[0.35em] text-[#C5A059] uppercase">
                  P E R F U M E S
                </span>
              </div>
            </div>

            <p className="font-sans text-xs text-[#9C9C9C] font-light leading-relaxed max-w-xs">
              A journey rooted in Arabian heritage, crafted with passion, perfected for a timeless experience.
            </p>

            {/* Social Links (Outlined Square Buttons) */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-sm border border-[#C5A059]/40 bg-[#090909] flex items-center justify-center text-[#C5A059] hover:bg-[#C5A059] hover:text-[#090909] transition-all duration-300 shadow-sm"
                aria-label="Instagram"
              >
                <InstagramIcon size={17} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-sm border border-[#C5A059]/40 bg-[#090909] flex items-center justify-center text-[#C5A059] hover:bg-[#C5A059] hover:text-[#090909] transition-all duration-300 shadow-sm"
                aria-label="Facebook"
              >
                <FacebookIcon size={17} />
              </a>
              <a
                href="https://wa.me/971524038043"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-sm border border-[#C5A059]/40 bg-[#090909] flex items-center justify-center text-[#C5A059] hover:bg-[#C5A059] hover:text-[#090909] transition-all duration-300 shadow-sm"
                aria-label="Boutique Shopping"
              >
                <ShoppingBag size={17} />
              </a>
            </div>
          </div>

          {/* COLUMN 2: NAVIGATION */}
          <div className="space-y-4">
            <div>
              <h4 className="font-sans text-xs font-bold tracking-[0.3em] text-[#C5A059] uppercase">
                NAVIGATION
              </h4>
              <div className="w-8 h-[1px] bg-[#C5A059] mt-2" />
            </div>

            <ul className="space-y-2.5 text-xs text-[#9C9C9C] font-light">
              <li><a href="#hero" className="hover:text-[#C5A059] transition-colors">Home</a></li>
              <li><a href="#heritage" className="hover:text-[#C5A059] transition-colors">Our Heritage</a></li>
              <li><a href="#collection" className="hover:text-[#C5A059] transition-colors">Collection</a></li>
              <li><a href="#notes" className="hover:text-[#C5A059] transition-colors">Ingredients</a></li>
              <li><a href="#craftsmanship" className="hover:text-[#C5A059] transition-colors">Craftsmanship</a></li>
              <li><a href="#footer" className="hover:text-[#C5A059] transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* COLUMN 3: CUSTOMER SERVICE */}
          <div className="space-y-4">
            <div>
              <h4 className="font-sans text-xs font-bold tracking-[0.3em] text-[#C5A059] uppercase">
                CUSTOMER SERVICE
              </h4>
              <div className="w-8 h-[1px] bg-[#C5A059] mt-2" />
            </div>

            <ul className="space-y-2.5 text-xs text-[#9C9C9C] font-light">
              <li><a href="#product-details" className="hover:text-[#C5A059] transition-colors">Frequently Asked Questions</a></li>
              <li><a href="#product-details" className="hover:text-[#C5A059] transition-colors">Shipping & Delivery</a></li>
              <li><a href="#product-details" className="hover:text-[#C5A059] transition-colors">Returns & Exchanges</a></li>
              <li><a href="#footer" className="hover:text-[#C5A059] transition-colors">Terms & Conditions</a></li>
              <li><a href="#footer" className="hover:text-[#C5A059] transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* COLUMN 4: BOUTIQUE SALONS */}
          <div className="space-y-4">
            <div>
              <h4 className="font-sans text-xs font-bold tracking-[0.3em] text-[#C5A059] uppercase">
                BOUTIQUE SALONS
              </h4>
              <div className="w-8 h-[1px] bg-[#C5A059] mt-2" />
            </div>

            <div className="space-y-3.5 text-xs text-[#9C9C9C] font-light">
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-[#C5A059] shrink-0" />
                <span className="text-[#F4F1EB] font-medium">UAE | UK | USA</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-[#C5A059] shrink-0" />
                <span className="text-[#F4F1EB] font-medium">+971 52 403 8043</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-[#C5A059] shrink-0" />
                <span className="text-[#F4F1EB] font-medium">info@kashifminhaj.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Area: Thin Divider + Arabic Quote + Copyright + Back To Top */}
        <div className="pt-8 border-t border-[#C5A059]/18 flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] text-[#9C9C9C]">
          
          {/* Left Copyright */}
          <p className="tracking-wider uppercase">
            © {new Date().getFullYear()} KASHIF MINHAJ PERFUMES. ALL RIGHTS RESERVED.
          </p>

          {/* Center Arabic Calligraphy Luxury Quote */}
          <div className="flex items-center gap-2 text-xs font-serif text-[#C5A059] tracking-wider">
            <span>⚜</span>
            <span className="text-sm font-serif">عطرٌ يحكي تراثاً... ويبقى في الذاكرة.</span>
            <span>⚜</span>
          </div>

          {/* Right Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="px-4 py-2 border border-[#C5A059]/50 bg-[#090909] text-[#C5A059] hover:bg-[#C5A059] hover:text-[#090909] text-[10px] font-bold tracking-[0.2em] uppercase rounded-sm transition-all duration-300 flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            BACK TO TOP <ArrowUp size={13} />
          </button>

        </div>

      </div>
    </footer>
  );
}
