import type { Metadata } from 'next';
import Link from 'next/link';
import { Zap, Droplets, Sparkles, Syringe, Waves, Wind, Activity, Heart, Palette } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Hizmetler',
  description: 'Jean Darcel Cyprus hizmetleri: Lazer epilasyon, HydraSense cilt yenileme, fraksiyonel CO2 lazer ve daha fazlası.',
};

const services = [
  {
    icon: Zap,
    title: 'Lazer Epilasyon',
    description: 'FDA onaylı güvenilir lazer epilasyon uygulamaları ile istenmeyen tüylerden kalıcı olarak kurtulun.',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070',
    features: ['FDA Onaylı', 'Ağrısız', 'Kalıcı Çözüm', 'Tüm Cilt Tipleri'],
  },
  {
    icon: Droplets,
    title: 'HydraSense Cilt Yenileme',
    description: 'İğnesiz ve acısız cilt güzelliği için HydraSense ile ışıltılı bir görünüm elde edin.',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070',
    features: ['İğnesiz', 'Acısız', 'Hemen Etki', 'Doğal Görünüm'],
  },
  {
    icon: Sparkles,
    title: 'Fraksiyonel CO2 Lazer',
    description: 'Kırışıklık, sivilce izleri, yanık izleri ve cilt gençleştirme tedavileri.',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=2070',
    features: ['Cilt Yenileme', 'İz Tedavisi', 'Gençleştirme', 'Güvenli'],
  },
  {
    icon: Syringe,
    title: 'Dolgu Uygulamaları',
    description: 'Ameliyathane ya da anestezi gerektirmeyen profesyonel dolgu enjeksiyonları.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070',
    features: ['Doğal Sonuç', 'Hızlı İşlem', 'Uzun Ömür', 'Güvenli'],
  },
  {
    icon: Waves,
    title: 'Kimyasal Peeling',
    description: 'Cildi canlandırmak amacıyla profesyonel kimyasal peeling uygulamaları.',
    image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=2070',
    features: ['Cilt Yenileme', 'Leke Giderme', 'Pürüzsüz Cilt', 'Işıltı'],
  },
  {
    icon: Wind,
    title: 'Cilt Çatlağı Tedavisi',
    description: 'Etkili ve güvenli yöntemlerle cilt çatlağı tedavileri.',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=2070',
    features: ['Etkili Tedavi', 'Güvenli', 'Hızlı İyileşme', 'Profesyonel'],
  },
  {
    icon: Activity,
    title: 'Varis Tedavisi',
    description: 'Lazerle kılcal damar ve varis tedavileri ile sağlıklı bacaklar.',
    image: 'https://images.unsplash.com/photo-1544717301-9cdcb1f5940f?q=80&w=2069',
    features: ['Lazer Tedavi', 'Ağrısız', 'Hızlı İyileşme', 'Etkili'],
  },
  {
    icon: Heart,
    title: 'Medikal Cilt Bakımı',
    description: 'Uzman ekibimizle profesyonel medikal cilt bakım uygulamaları.',
    image: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?q=80&w=2070',
    features: ['Uzman Bakım', 'Kişisel Program', 'Premium Ürünler', 'Sonuç Odaklı'],
  },
  {
    icon: Palette,
    title: 'Kalıcı Makyaj',
    description: 'Profesyonel ve güvenli kalıcı makyaj uygulamaları.',
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=2070',
    features: ['Profesyonel', 'Doğal Görünüm', 'Uzun Ömürlü', 'Güvenli'],
  },
];

export default function HizmetlerPage() {
  return (
    <main className="pt-32 pb-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-primary-light to-secondary text-white py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Hizmetlerimiz</h1>
          <p className="text-xl text-white/90">
            30 yıllık deneyimimizle, güzelliğiniz için en son teknoloji çözümler
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid gap-12">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div
                  key={service.title}
                  className={`grid md:grid-cols-2 gap-8 items-center ${
                    isEven ? '' : 'md:grid-flow-col-dense'
                  }`}
                >
                  <div className={isEven ? '' : 'md:col-start-2'}>
                    <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl group">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        style={{ backgroundImage: `url("${service.image}")` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                  </div>
                  
                  <div className={isEven ? '' : 'md:col-start-1 md:row-start-1'}>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h2 className="text-3xl font-bold">{service.title}</h2>
                    </div>
                    
                    <p className="text-lg text-muted-foreground mb-6">
                      {service.description}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      {service.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-lg"
                        >
                          <div className="w-2 h-2 bg-primary rounded-full" />
                          <span className="text-sm font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <Link
                      href="/online-randevu"
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-secondary to-secondary-light text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all"
                    >
                      Randevu Al
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">Size Uygun Tedaviyi Birlikte Belirleyelim</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Uzman ekibimiz, ihtiyaçlarınıza özel en uygun tedavi planını oluşturmak için yanınızda
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/online-randevu"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-secondary to-secondary-light text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all"
            >
              <Sparkles className="w-5 h-5" />
              Ücretsiz Konsültasyon
            </Link>
            <Link
              href="/iletisim"
              className="inline-flex items-center justify-center gap-2 bg-white border-2 border-primary text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary hover:text-white transition-all"
            >
              Bize Ulaşın
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

