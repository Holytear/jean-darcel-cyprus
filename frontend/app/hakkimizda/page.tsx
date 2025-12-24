import type { Metadata } from 'next';
import Link from 'next/link';
import { Award, Users, Heart, Star, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Hakkımızda',
  description: 'Jean Darcel Cyprus, 1993\'ten beri Kıbrıs\'ta medikal estetik ve güzellik hizmetleri sunmaktadır.',
};

export default function HakkimizdaPage() {
  return (
    <main className="pt-32 pb-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-light text-white py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Hakkımızda</h1>
          <p className="text-xl text-white/90">
            1993'ten beri güvenilir ve profesyonel hizmet
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Hikayemiz</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Güçlü bir zincirin halkası olarak <strong className="text-primary">1993 yılında Jean D'arcel Enstitü</strong> olarak 
                  kurulan kliniğimiz, 2022 yılında <strong className="text-primary">Jean D'arcel Cyprus</strong> olarak 
                  hizmet vermeye başlamıştır.
                </p>
                <p>
                  Sizlere daha iyi hizmet vermek amacıyla yeni yerimizde uzman ekibimizle hizmet vermekteyiz. 
                  Jean D'arcel Cyprus kuruluşundan beri Türkiye'nin ve dünyanın değişik yerlerinden 
                  <strong className="text-secondary"> binlerce hastaya </strong>
                  hizmet vererek tecrübesini ve hizmet kalitesini en üst seviyelere taşımıştır.
                </p>
              </div>
            </div>
            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl">
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: 'url("https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053")'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-12">Değerlerimiz</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Kalite</h3>
              <p className="text-muted-foreground">
                30 yıllık deneyimimizle en yüksek kalite standartlarını sunuyoruz
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Uzman Kadro</h3>
              <p className="text-muted-foreground">
                Alanında deneyimli ve sertifikalı uzman ekibimiz
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-gold" />
              </div>
              <h3 className="text-xl font-bold mb-3">Güven</h3>
              <p className="text-muted-foreground">
                Binlerce mutlu müşterimizin güveni ve memnuniyeti
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services We Provide */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold text-center mb-12">Uzmanlaştığımız Alanlar</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              'Lazer Epilasyon ve Cilt Tedavileri',
              'HydraSense Cilt Yenileme Sistemleri',
              'Ozon Tedavisi ve Kök Hücre Uygulamaları',
              'Fractional Lazer ile Cilt Gençleştirme',
              'Akne, Çatlak, Yara İzi Tedavileri',
              'Kalıcı Makyaj ve Dolgu Uygulamaları',
              'Bölgesel İncelme ve Selülit Tedavisi',
              'Lazerle Kılcal Damar ve Varis Tedavileri',
            ].map((service) => (
              <div key={service} className="flex items-start gap-3 bg-gray-50 p-4 rounded-lg">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <span className="text-lg">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">Siz de Bize Katılın</h2>
          <p className="text-xl mb-8 text-white/90">
            Binlerce mutlu müşterimiz arasına katılın ve farkı hissedin
          </p>
          <Link
            href="/online-randevu"
            className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-gold hover:text-white transition-all duration-300 shadow-xl"
          >
            Hemen Randevu Alın
          </Link>
        </div>
      </section>
    </main>
  );
}

