import React, { useState, useEffect } from 'react';
import { ShoppingBag, Sparkles, Menu, X, BookOpen, Compass, Feather } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('HOME');
  const { cartCount, setIsCartOpen, isCartOpen } = useStore();

  const desktopNavLinks = [
    { name: 'HOME', href: '#hero' },
    { name: 'STORY', href: '#heritage' },
    { name: 'SHOWCASE', href: '#collection' },
    { name: 'NOTES', href: '#notes' },
    { name: 'CRAFTSMANSHIP', href: '#craftsmanship' },
    { name: 'REVIEWS', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
  ];

  const mobileDockItems = [
    { name: 'HOME', href: '#hero', icon: Sparkles },
    { name: 'STORY', href: '#heritage', icon: BookOpen },
    { name: 'SHOP', href: '#collection', icon: Compass },
    { name: 'NOTES', href: '#notes', icon: Feather },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // IntersectionObserver to auto-highlight active nav link on scroll
  useEffect(() => {
    const sections = desktopNavLinks.map(link => document.querySelector(link.href)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            const match = desktopNavLinks.find(l => l.href === `#${id}`);
            if (match) {
              setActiveLink(match.name);
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, href, linkName) => {
    e.preventDefault();
    if (linkName) setActiveLink(linkName);
    setIsMobileMenuOpen(false);

    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);

    if (element) {
      const yOffset = -70; // Header height clearance
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Floating Luxury Pill Header (Official Brand Logo & Expanded Width) */}
      <header className="fixed top-5 sm:top-7 md:top-8 left-0 right-0 z-50 px-3 sm:px-6 md:px-10 flex justify-center pointer-events-none select-none w-full max-w-full">
        <div
          className={`pointer-events-auto w-[95%] sm:w-full max-w-[1360px] transition-all duration-500 rounded-full flex items-center justify-between px-4 sm:px-8 py-2.5 sm:py-3.5 border ${
            isScrolled
              ? 'bg-[rgba(10,7,9,0.95)] backdrop-blur-2xl border-[#C5A059]/55 shadow-[0_16px_50px_rgba(0,0,0,0.95),0_0_25px_rgba(197,160,89,0.25)]'
              : 'bg-[rgba(12,8,10,0.85)] backdrop-blur-xl border-[#C5A059]/40 shadow-[0_10px_35px_rgba(0,0,0,0.8)] hover:border-[#C5A059]/65'
          }`}
        >
          {/* Left: Official Brand Logo Image & Typography */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero', 'HOME')}
            className="flex items-center gap-3 sm:gap-4 group cursor-pointer min-w-0"
          >
            <img
              src="/images/kashif_minhaj_logo.webp"
              alt="Kashif Minhaj Logo"
              className="h-8 sm:h-11 md:h-12 w-auto object-contain filter drop-shadow-[0_0_12px_rgba(201,162,39,0.6)] transition-transform duration-300 group-hover:scale-105 shrink-0"
            />

            <div className="flex flex-col min-w-0">
              <span className="font-serif-luxury text-sm sm:text-base md:text-lg font-semibold tracking-[0.2em] leading-none text-[#F3ECE1] group-hover:text-[#E6C687] transition-colors truncate">
                KASHIF MINHAJ
              </span>
              <span className="text-[7.5px] sm:text-[8.5px] font-sans tracking-[0.32em] font-medium text-[#C5A059] uppercase mt-0.5 sm:mt-1 truncate">
                PARFUMS PARIS
              </span>
            </div>
          </a>

          {/* Center: Desktop Navigation Links with Gold Underline Active State */}
          <nav className="hidden lg:flex items-center gap-3 xl:gap-6">
            {desktopNavLinks.map((link) => {
              const isActive = activeLink === link.name;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.name)}
                  className={`relative text-[10.5px] xl:text-[11.5px] font-semibold tracking-[0.22em] uppercase transition-all duration-300 py-1 px-1.5 ${
                    isActive
                      ? 'text-[#E6C687]'
                      : 'text-[#F3ECE1]/75 hover:text-[#E6C687]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3/4 h-[2px] bg-gradient-to-r from-[#C5A059] via-[#E6C687] to-[#C5A059] rounded-full shadow-[0_0_8px_#E6C687]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Signature Button & Cart Actions */}
          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
            {/* "THE SIGNATURE" Luxury Pill Button */}
            <a
              href="#collection"
              onClick={(e) => handleNavClick(e, '#collection', 'SHOWCASE')}
              className="hidden sm:inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-gradient-to-r from-[#3B0A12] via-[#250B10] to-[#1A0B0E] hover:from-[#5A1015] hover:to-[#3B0A12] border border-[#C5A059]/60 hover:border-[#E6C687] rounded-full text-[10px] sm:text-[10.5px] font-semibold tracking-[0.22em] text-[#E6C687] uppercase shadow-[0_0_15px_rgba(59,10,18,0.7)] transition-all hover:scale-105 cursor-pointer"
            >
              <Sparkles size={12} className="text-[#C5A059]" />
              <span>THE SIGNATURE</span>
            </a>

            {/* Cart Icon Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 sm:p-2.5 text-[#F3ECE1] hover:text-[#E6C687] transition-all flex items-center justify-center group cursor-pointer bg-white/5 hover:bg-[#3B0A12]/50 rounded-full border border-white/10 hover:border-[#C5A059]/50 shadow-md"
              title="Shopping Cart"
            >
              <ShoppingBag size={17} strokeWidth={1.75} className="group-hover:scale-110 transition-transform sm:w-[19px] sm:h-[19px]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 sm:w-5 h-4 sm:h-5 bg-[#C5A059] text-[#080507] text-[8.5px] sm:text-[9.5px] font-extrabold rounded-full flex items-center justify-center shadow-[0_0_8px_#C5A059]">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 sm:p-2.5 text-[#F3ECE1] hover:text-[#E6C687] transition-colors cursor-pointer bg-white/5 hover:bg-[#3B0A12]/50 rounded-full border border-white/10"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Top Overlay Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed left-4 right-4 top-16 sm:top-20 z-50 bg-[#0A0707]/95 backdrop-blur-2xl border border-[#C5A059]/40 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.95)] p-5 flex flex-col gap-2.5 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-1">
            <span className="text-xs font-bold tracking-[0.3em] text-[#E6C687] uppercase">NAVIGATION</span>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-gray-400 hover:text-white p-1"
            >
              <X size={18} />
            </button>
          </div>

          {desktopNavLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href, link.name)}
              className={`text-xs uppercase tracking-[0.25em] font-semibold py-2 px-3.5 rounded-xl transition-all ${
                activeLink === link.name
                  ? 'text-[#E6C687] bg-[#3B0A12]/60 border border-[#C5A059]/40 shadow-md'
                  : 'text-[#F3ECE1] hover:bg-white/5'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}

      {/* Floating Bottom Pill Navigation Bar for Mobile View (Hides when Cart Drawer is Open) */}
      {!isCartOpen && (
        <div className="lg:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-[60] flex justify-center pointer-events-none select-none w-[90%] max-w-[360px]">
          <nav className="pointer-events-auto bg-[#0A0707]/95 backdrop-blur-2xl border border-[#C5A059]/45 shadow-[0_12px_40px_rgba(0,0,0,0.95),0_0_20px_rgba(197,160,89,0.2)] rounded-full px-3 py-2 flex items-center justify-between w-full">
            {mobileDockItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeLink === item.name;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href, item.name)}
                  className={`flex-1 flex flex-col items-center justify-center py-0.5 rounded-full transition-all ${
                    isActive
                      ? 'text-[#E6C687] font-bold'
                      : 'text-gray-400 hover:text-[#F3ECE1]'
                  }`}
                >
                  <Icon size={17} strokeWidth={isActive ? 2.2 : 1.6} className={isActive ? 'drop-shadow-[0_0_8px_rgba(197,160,89,0.6)]' : ''} />
                  <span className="text-[8px] tracking-wider uppercase mt-1 leading-none font-semibold">
                    {item.name}
                  </span>
                </a>
              );
            })}

            {/* Cart Button in Bottom Dock */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex-1 flex flex-col items-center justify-center py-0.5 text-gray-400 hover:text-[#E6C687] transition-all cursor-pointer relative"
            >
              <div className="relative">
                <ShoppingBag size={17} strokeWidth={1.6} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-2 w-3.5 h-3.5 bg-[#C5A059] text-[#080507] text-[8px] font-extrabold rounded-full flex items-center justify-center shadow-[0_0_6px_#C5A059]">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="text-[8px] tracking-wider uppercase mt-1 leading-none font-semibold">
                CART
              </span>
            </button>
          </nav>
        </div>
      )}
    </>
  );
}
