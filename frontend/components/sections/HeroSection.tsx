'use client';

import Link from 'next/link';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Sparkles, Star } from 'lucide-react';

export default function HeroSection() {
  useScrollAnimation();
  
  return (
    <>
      <section className="relative min-h-screen flex flex-col items-center justify-center bg-primary text-white px-4 sm:px-6 pt-40 sm:pt-32 md:pt-36 pb-12 md:pb-20 overflow-hidden">
        {/* Cloudinary Video Background - Full Screen */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source 
              src="https://res.cloudinary.com/dqofayssb/video/upload/q_auto,f_auto/test1_1_1_gobk0k.mp4" 
              type="video/mp4" 
            />
          </video>
          
          {/* Gradient Overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/70 via-secondary/50 to-primary/70"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40"></div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 opacity-20">
          <Sparkles className="w-16 h-16 text-gold animate-pulse" />
        </div>
        <div className="absolute bottom-20 right-10 opacity-20">
          <Star className="w-20 h-20 text-secondary animate-pulse" />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10 animate-on-scroll">
          {/* Premium Badge */}
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-6 py-3 mb-8">
            <span className="w-2 h-2 bg-gold rounded-full animate-pulse"></span>
            <span className="text-sm font-semibold tracking-wide">1993&apos;TEN BERİ HİZMETİNİZDEYİZ</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight drop-shadow-2xl">
            Güzelliğiniz,
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-secondary-light to-gold inline-block py-2">
              Bizim Tutkumuz
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white font-medium mb-6 max-w-3xl mx-auto leading-relaxed drop-shadow-2xl">
            Jean d'Arcel Clinique Medikal Estetik ve Güzellik Merkezi
          </p>
          
          <p className="text-lg md:text-xl text-white/95 mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow-2xl">
            Lazer epilasyon, HydraSense cilt yenileme, fraksiyonel CO2 lazer ve daha fazlası ile 
            <strong className="text-gold"> 30 yıllık </strong>
            deneyimimizle yanınızdayız.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/online-randevu"
              className="group relative inline-flex items-center justify-center gap-3 bg-gradient-to-r from-secondary via-secondary-light to-secondary text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-secondary/50 hover:scale-105 transition-all duration-300 overflow-hidden w-full sm:w-auto"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white to-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              <Sparkles className="w-5 h-5 relative z-10" />
              <span className="relative z-10">Online Randevu Al</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            
            <Link
              href="/hizmetler"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border-2 border-white/40 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/20 transition-all duration-300 shadow-xl w-full sm:w-auto justify-center"
            >
              Hizmetlerimizi Keşfedin
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
                30+
              </div>
              <div className="text-sm text-white/90">Yıllık Deneyim</div>
            </div>
            <div className="text-center border-x border-white/20">
              <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
                10K+
              </div>
              <div className="text-sm text-white/90">Mutlu Müşteri</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
                9+
              </div>
              <div className="text-sm text-white/90">Özel Hizmet</div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      </section>
    </>
  );
}
