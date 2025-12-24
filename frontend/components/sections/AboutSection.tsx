'use client';

import { Award, Users, Heart, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function AboutSection() {
  return (
    <section className="relative py-20 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 animate-on-scroll">
          <span className="inline-block text-secondary font-semibold mb-2 tracking-wider">HAKKIMIZDA</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Jean d'Arcel Clinique
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-secondary to-gold mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="animate-on-scroll">
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: 'url("https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=2070")'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <Sparkles className="w-12 h-12 text-gold mb-4" />
                <h3 className="text-3xl font-bold mb-3">
                  1993'ten Beri Güvenilir Hizmet
                </h3>
                <p className="text-white/90 leading-relaxed">
                  30 yıllık deneyimimizle güzelliğinizin uzmanıyız
                </p>
              </div>
            </div>
          </div>

          <div className="animate-on-scroll space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Sizlere daha iyi hizmet vermek amacıyla yeni yerimizde uzman ekibimizle hizmet vermekteyiz. 
              Jean D'arcel Cyprus kuruluşundan beri Türkiye'nin ve dünyanın değişik yerlerinden 
              <strong className="text-primary"> binlerce hastaya </strong>
              hizmet vererek tecrübesini ve hizmet kalitesini en üst seviyelere taşımıştır.
            </p>
            
            <div className="bg-gradient-to-r from-primary to-primary-light p-6 rounded-xl text-white">
              <h4 className="font-bold text-xl mb-3">Uzmanlaştığımız Alanlar</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gold rounded-full"></span>
                  Lazer Epilasyon ve Cilt Tedavileri
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gold rounded-full"></span>
                  Ozon Tedavisi ve Kök Hücre Uygulamaları
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gold rounded-full"></span>
                  Fractional Lazer ile Cilt Gençleştirme
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gold rounded-full"></span>
                  Akne, Çatlak, Yara İzi Tedavileri
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gold rounded-full"></span>
                  Kalıcı Makyaj ve Dolgu Uygulamaları
                </li>
              </ul>
            </div>

            <Link
              href="/hakkimizda"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:text-secondary transition-colors"
            >
              Daha Fazla Bilgi
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 animate-on-scroll">
          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">30 Yıllık Deneyim</h3>
            <p className="text-muted-foreground">
              1993'ten beri sektörde lider konumdayız
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow text-center">
            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">Uzman Ekip</h3>
            <p className="text-muted-foreground">
              Alanında deneyimli uzman kadromuz
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow text-center">
            <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-gold" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">Müşteri Memnuniyeti</h3>
            <p className="text-muted-foreground">
              Binlerce mutlu müşterimiz ve %98 memnuniyet
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

