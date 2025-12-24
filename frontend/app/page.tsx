'use client';

import HeroSection from '@/components/sections/HeroSection';
import ServicesSection from '@/components/sections/ServicesSection';
import AboutSection from '@/components/sections/AboutSection';
import AppointmentSection from '@/components/sections/AppointmentSection';
import GallerySection from '@/components/sections/GallerySection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';

export default function Home() {
  return (
    <main className="relative">
      <HeroSection />
      
      {/* Main content with background */}
      <div className="relative bg-gradient-to-b from-gray-50 via-white to-gray-50">
        {/* Background pattern overlay */}
        <div className="absolute inset-0 pointer-events-none z-[1] opacity-50" style={{
          backgroundImage: `
            repeating-linear-gradient(
              45deg,
              transparent,
              transparent 35px,
              rgba(0, 150, 136, 0.02) 35px,
              rgba(0, 150, 136, 0.02) 37px
            ),
            repeating-linear-gradient(
              -45deg,
              transparent,
              transparent 35px,
              rgba(0, 150, 136, 0.02) 35px,
              rgba(0, 150, 136, 0.02) 37px
            )
          `
        }} />
        
        <div className="relative z-10">
          {/* About Section */}
          <AboutSection />
          
          {/* Services Section */}
          <ServicesSection />
          
          {/* Gallery Section */}
          <GallerySection />
          
          {/* Testimonials Section */}
          <TestimonialsSection />
          
          {/* Appointment Section */}
          <AppointmentSection />
        </div>
      </div>
    </main>
  );
}

