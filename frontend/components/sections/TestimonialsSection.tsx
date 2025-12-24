'use client';

import { Star, Quote } from 'lucide-react';

export default function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      name: 'Ayşe K.',
      service: 'Lazer Epilasyon',
      rating: 5,
      comment: 'Lazer epilasyon tedavisinden çok memnun kaldım. Ağrısız ve etkili bir uygulama oldu. Ekip çok profesyonel ve ilgili, herkese tavsiye ederim.',
      date: '2 hafta önce',
      avatar: 'https://ui-avatars.com/api/?name=Ayse+K&background=009688&color=fff&size=128',
    },
    {
      id: 2,
      name: 'Mehmet Y.',
      service: 'HydraSense Cilt Yenileme',
      rating: 5,
      comment: 'HydraSense uygulaması gerçekten harika! Cildim daha pürüzsüz ve ışıltılı görünüyor. Jean d\'Arcel Clinique ekibine çok teşekkür ederim.',
      date: '1 ay önce',
      avatar: 'https://ui-avatars.com/api/?name=Mehmet+Y&background=E91E63&color=fff&size=128',
    },
    {
      id: 3,
      name: 'Zeynep A.',
      service: 'Dolgu Uygulaması',
      rating: 5,
      comment: 'Dolgu uygulaması için doğru adresi bulduğum için çok mutluyum. Sonuç çok doğal ve güzel oldu. Profesyonel yaklaşımları için teşekkürler.',
      date: '3 hafta önce',
      avatar: 'https://ui-avatars.com/api/?name=Zeynep+A&background=FFC107&color=000&size=128',
    },
    {
      id: 4,
      name: 'Can B.',
      service: 'Medikal Cilt Bakımı',
      rating: 5,
      comment: '30 yıllık tecrübeleri işlerinde belli oluyor. Cilt bakımı sonrası cildim gerçekten farklı görünüyor. Kesinlikle tekrar geleceğim.',
      date: '1 hafta önce',
      avatar: 'https://ui-avatars.com/api/?name=Can+B&background=9C27B0&color=fff&size=128',
    },
    {
      id: 5,
      name: 'Elif T.',
      service: 'Fraksiyonel CO2 Lazer',
      rating: 5,
      comment: 'Akne izlerim için fraksiyonel lazer yaptırdım ve sonuçlar inanılmaz! Cildim çok daha pürüzsüz. Ekibe sonsuz teşekkürler.',
      date: '2 ay önce',
      avatar: 'https://ui-avatars.com/api/?name=Elif+T&background=00BCD4&color=fff&size=128',
    },
    {
      id: 6,
      name: 'Ahmet D.',
      service: 'Varis Tedavisi',
      rating: 5,
      comment: 'Varis tedavisi için geldim ve sonuçlardan çok memnunum. Hiç ağrı duymadım ve bacaklarım artık çok daha iyi görünüyor.',
      date: '1 ay önce',
      avatar: 'https://ui-avatars.com/api/?name=Ahmet+D&background=4CAF50&color=fff&size=128',
    },
  ];

  return (
    <section className="relative py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16 animate-on-scroll">
          <span className="inline-block text-secondary font-semibold mb-2 tracking-wider">YORUMLAR</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Müşterilerimiz Ne Diyor?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Binlerce mutlu müşterimizin deneyimlerini okuyun
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-secondary to-gold mx-auto mt-4"></div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 animate-on-scroll">
          <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl font-bold text-primary mb-2">4.9</div>
            <div className="flex justify-center mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-gold text-gold" />
              ))}
            </div>
            <div className="text-sm text-muted-foreground">Ortalama Puan</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl font-bold text-secondary mb-2">10K+</div>
            <div className="text-sm text-muted-foreground">Mutlu Müşteri</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl font-bold text-gold mb-2">98%</div>
            <div className="text-sm text-muted-foreground">Memnuniyet</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl font-bold text-primary mb-2">30+</div>
            <div className="text-sm text-muted-foreground">Yıl Deneyim</div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="animate-on-scroll bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4 mb-4">
                <img 
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full flex-shrink-0"
                />
                <div className="flex-1">
                  <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.service}</p>
                </div>
                <Quote className="w-8 h-8 text-primary/20 flex-shrink-0" />
              </div>
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed mb-4">
                &ldquo;{testimonial.comment}&rdquo;
              </p>

              <div className="text-xs text-muted-foreground">
                {testimonial.date}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center animate-on-scroll">
          <div className="bg-white rounded-2xl p-8 max-w-3xl mx-auto shadow-xl border border-gray-100">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Siz de Deneyiminizi Paylaşın
            </h3>
            <p className="text-muted-foreground mb-6">
              Jean d&apos;Arcel Clinique&apos;te aldığınız hizmeti değerlendirin ve başkalarına yardımcı olun
            </p>
            <button className="inline-flex items-center gap-2 bg-gradient-to-r from-secondary to-secondary-light text-white px-8 py-3 rounded-full font-bold hover:shadow-xl hover:scale-105 transition-all duration-300">
              <Star className="w-5 h-5" />
              Yorum Yaz
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
