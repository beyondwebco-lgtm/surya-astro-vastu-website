import React from "react";
import { LanguageProvider } from "@/components/LanguageContext";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ServicesMarquee } from "@/components/ServicesMarquee";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ProductsSection } from "@/components/ProductsSection";
import {
  HowToConnectSection,
  WhyChooseSection,
} from "@/components/WhyChooseAndConnect";
import { ServicePickerSection } from "@/components/ServicePickerSection";
import { GallerySection } from "@/components/GallerySection";
import { CertificatesSection } from "@/components/CertificatesSection";
import { FaqSection } from "@/components/FaqSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { VastuWheel16 } from "@/components/VastuWheel16";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { WelcomeEnquiryPopup } from "@/components/WelcomeEnquiryPopup";

export default function HomePage() {
  return (
    <LanguageProvider>
      <div className="flex min-h-screen flex-col pb-18 md:pb-0">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-maroon focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-cream"
        >
          Skip to main content
        </a>

        <Header />

        <main id="main-content" className="flex-1">
          {/* 1. Maroon Hero */}
          <HeroSection />
          {/* 2. Orange Services Marquee */}
          <ServicesMarquee />
          {/* 3. Cream About Section */}
          <AboutSection />
          {/* Certificates & Training (placed right after About) */}
          <CertificatesSection />
          {/* 4. Cream Services Section */}
          <ServicesSection />
          {/* Vastu Items & Gemstones */}
          <ProductsSection />
          {/* Optional 16-Zone Vastu Wheel (hidden until client approves zone content) */}
          <VastuWheel16 />
          {/* 5. Maroon Why-Choose-Us Section */}
          <WhyChooseSection />
          {/* 6. Consultation Steps + Interactive Service Picker */}
          <HowToConnectSection />
          <ServicePickerSection />
          {/* 7. Cream Gallery */}
          <GallerySection />
          {/* Optional Testimonials (hidden until real approved reviews exist) */}
          <TestimonialsSection />
          {/* 8. FAQ */}
          <FaqSection />
          {/* 9. Maroon Contact Section & Footer */}
          <ContactSection />
        </main>

        <Footer />
        <FloatingContact />
        <WelcomeEnquiryPopup />
      </div>
    </LanguageProvider>
  );
}
