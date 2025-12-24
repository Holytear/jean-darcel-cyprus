'use client';

import Link from 'next/link';
import { Zap, Droplets, Sparkles, Syringe, Waves, Wind, Activity, Heart, Palette } from 'lucide-react';

export default function ServicesSection() {
  const services = [
    {
      icon: Zap,
      title: 'Lazer Epilasyon',
      description: 'FDA onaylı güvenilir lazer epilasyon uygulamaları ile istenmeyen tüylerden kalıcı olarak kurtulun.',
      href: '/hizmetler/lazer-epilasyon',
      color: 'from-rose-500 to-pink-500',
      bgColor: 'bg-rose-50',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070',
    },
    {
      icon: Droplets,
      title: 'HydraSense Cilt Yenileme',
      description: 'İğnesiz ve acısız cilt güzelliği için HydraSense ile ışıltılı bir görünüm elde edin.',
      href: '/hizmetler/hydrasense-cilt-yenileme',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070',
    },
    {
      icon: Sparkles,
      title: 'Fraksiyonel CO2 Lazer',
      description: 'Kırışıklık, sivilce izleri, yanık izleri ve cilt gençleştirme tedavileri.',
      href: '/hizmetler/fraksiyonel-co2-lazer',
      color: 'from-purple-500 to-indigo-500',
      bgColor: 'bg-purple-50',
      image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=2070',
    },
    {
      icon: Syringe,
      title: 'Dolgu Uygulamaları',
      description: 'Ameliyathane ya da anestezi gerektirmeyen profesyonel dolgu enjeksiyonları.',
      href: '/hizmetler/dolgu',
      color: 'from-amber-500 to-orange-500',
      bgColor: 'bg-amber-50',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070',
    },
    {
      icon: Waves,
      title: 'Kimyasal Peeling',
      description: 'Cildi canlandırmak amacıyla profesyonel kimyasal peeling uygulamaları.',
      href: '/hizmetler/kimyasal-peeling',
      color: 'from-teal-500 to-emerald-500',
      bgColor: 'bg-teal-50',
      image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=2070',
    },
    {
      icon: Wind,
      title: 'Cilt Çatlağı Tedavisi',
      description: 'Etkili ve güvenli yöntemlerle cilt çatlağı tedavileri.',
      href: '/hizmetler/cilt-catlagi-tedavisi',
      color: 'from-green-500 to-lime-500',
      bgColor: 'bg-green-50',
      image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=2070',
    },
    {
      icon: Activity,
      title: 'Varis Tedavisi',
      description: 'Lazerle kılcal damar ve varis tedavileri ile sağlıklı bacaklar.',
      href: '/hizmetler/varis-tedavisi',
      color: 'from-red-500 to-rose-500',
      bgColor: 'bg-red-50',
      image: 'https://images.unsplash.com/photo-1544717301-9cdcb1f5940f?q=80&w=2069',
    },
    {
      icon: Heart,
      title: 'Medikal Cilt Bakımı',
      description: 'Uzman ekibimizle profesyonel medikal cilt bakım uygulamaları.',
      href: '/hizmetler/medikal-cilt-bakimi',
      color: 'from-pink-500 to-rose-500',
      bgColor: 'bg-pink-50',
      image: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?q=80&w=2070',
    },
    {
      icon: Palette,
      title: 'Kalıcı Makyaj',
      description: 'Profesyonel ve güvenli kalıcı makyaj uygulamaları.',
      href: '/hizmetler/kalici-makyaj',
      color: 'from-violet-500 to-purple-500',
      bgColor: 'bg-violet-50',
      image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=2071',
    },
  ];

  return (
    <section className="relative py-20 px-4 bg-gradient-to-b from-white via-gray-50 to-white">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16 animate-on-scroll">
          <span className="inline-block text-secondary font-semibold mb-2 tracking-wider">HİZMETLERİMİZ</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Sizin İçin Özel Çözümler
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            30 yıllık deneyimimiz ve uzman kadromuzla, güzelliğiniz için en son teknoloji çözümler sunuyoruz
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-secondary to-gold mx-auto mt-4"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.title}
                href={service.href}
                className="group animate-on-scroll block"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative rounded-2xl overflow-hidden h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                  {/* Background Image */}
                  <div className="absolute inset-0 h-[350px]">
                    <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                      style={{ backgroundImage: `url("${service.image}")` }}
                    />
                    <div className={`absolute inset-0 bg-gradient-to-b ${service.color} opacity-80`} />
                  </div>
                  
                  {/* Content */}
                  <div className="relative h-[350px] p-6 flex flex-col justify-end text-white">
                    <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">
                      {service.title}
                    </h3>
                    <p className="text-white/90 leading-relaxed mb-4 line-clamp-2">
                      {service.description}
                    </p>
                    <div className="flex items-center gap-2 text-white font-semibold group-hover:gap-4 transition-all">
                      Detaylı Bilgi
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center animate-on-scroll mt-12">
          <div className="bg-gradient-to-r from-primary via-primary-light to-secondary rounded-2xl p-8 md:p-12 text-white shadow-2xl">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Size Uygun Tedaviyi Birlikte Belirleyelim
            </h3>
            <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
              Uzman ekibimiz, ihtiyaçlarınıza özel en uygun tedavi planını oluşturmak için yanınızda
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/online-randevu"
                className="inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-gold hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl w-full sm:w-auto"
              >
                <Sparkles className="w-5 h-5" />
                Ücretsiz Konsültasyon
              </Link>
              <Link
                href="/online-randevu"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-primary transition-all duration-300 w-full sm:w-auto"
              >
                Randevu Al
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
