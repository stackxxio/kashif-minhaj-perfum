import React from 'react';
import { StoreProvider } from './context/StoreContext';
import CustomCursor from './components/CustomCursor';
import BackgroundParticles from './components/BackgroundParticles';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import HeritageSection from './components/HeritageSection';
import CraftsmanshipSection from './components/CraftsmanshipSection';
import SignatureCollection from './components/SignatureCollection';
import FeaturedProduct from './components/FeaturedProduct';
import FragranceNotes from './components/FragranceNotes';
import LuxuryFeatures from './components/LuxuryFeatures';
import BrandExperience from './components/BrandExperience';
import Testimonials from './components/Testimonials';
import FAQSection from './components/FAQSection';
import InstagramGallery from './components/InstagramGallery';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import SearchOverlay from './components/SearchOverlay';
import QuickViewModal from './components/QuickViewModal';
import ToastNotification from './components/ToastNotification';

export default function App() {
  const scrollToSection = (id) => {
    const targetMap = { story: 'heritage', showcase: 'collection', notes: 'notes' };
    const targetId = targetMap[id] || id;
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <StoreProvider>
      <div className="relative min-h-screen w-full max-w-full overflow-x-hidden bg-[#090909] text-[#FAFAFA] selection:bg-[#5A1015] selection:text-[#C5A059]">
        {/* Custom Luxury Cursor */}
        <CustomCursor />

        {/* Floating Gold Dust Particles */}
        <BackgroundParticles />

        {/* Navigation Header */}
        <Header />

        {/* Main Landing Sections */}
        <main className="w-full max-w-full overflow-x-hidden">
          {/* Section 1: Hero Viewport */}
          <HeroSection scrollToSection={scrollToSection} />

          {/* Section 2: Heritage & Trade Route (Crafted Beyond Time) */}
          <HeritageSection />

          {/* Section 3: Our Craftsmanship (The Essence Within & Bottle Callouts) */}
          <CraftsmanshipSection />

          {/* Section 4: Signature Collection (Dark) */}
          <SignatureCollection />

          {/* Section 5: Featured Product (Split Layout) */}
          <FeaturedProduct />

          {/* Section 6: Fragrance Notes */}
          <FragranceNotes />

          {/* Section 7: Luxury Features */}
          <LuxuryFeatures />

          {/* Section 8: Brand Experience (Cinematic Grid) */}
          <BrandExperience />

          {/* Section 9: Testimonials */}
          <Testimonials />

          {/* Section 10: FAQ Section */}
          <FAQSection />

          {/* Section 11: Instagram Gallery */}
          <InstagramGallery />
        </main>

        {/* Footer */}
        <Footer />

        {/* Interactive Modals & Drawers */}
        <CartDrawer />
        <SearchOverlay />
        <QuickViewModal />
        <ToastNotification />
      </div>
    </StoreProvider>
  );
}
