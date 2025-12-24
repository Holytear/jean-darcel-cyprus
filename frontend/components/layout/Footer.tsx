'use client';

import Link from 'next/link';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const services = [
    { name: 'Lazer Epilasyon', href: '/hizmetler/lazer-epilasyon' },
    { name: 'HydraSense Cilt Yenileme', href: '/hizmetler/hydrasense-cilt-yenileme' },
    { name: 'Fraksiyonel CO2 Lazer', href: '/hizmetler/fraksiyonel-co2-lazer' },
    { name: 'Dolgu Uygulamaları', href: '/hizmetler/dolgu' },
    { name: 'Kimyasal Peeling', href: '/hizmetler/kimyasal-peeling' },
    { name: 'Varis Tedavisi', href: '/hizmetler/varis-tedavisi' },
  ];

  const quickLinks = [
    { name: 'Hakkımızda', href: '/hakkimizda' },
    { name: 'Hizmetler', href: '/hizmetler' },
    { name: 'Galeri', href: '/galeri' },
    { name: 'Blog', href: '/blog' },
    { name: 'Online Randevu', href: '/online-randevu' },
    { name: 'İletişim', href: '/iletisim' },
  ];

  return (
    <footer className="bg-primary text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              Jean d'Arcel
              <span className="block text-gold text-sm">Clinique</span>
            </h3>
            <p className="text-white/80 mb-4 leading-relaxed">
              1993'ten beri Kıbrıs'ta medikal estetik ve güzellik hizmetleri sunuyoruz. 
              Uzman ekibimiz ve son teknoloji ekipmanlarımızla sizlere en iyi hizmeti sunuyoruz.
            </p>
            {/* Social Media */}
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-secondary rounded-full flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-secondary rounded-full flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-secondary rounded-full flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-gold">Hizmetlerimiz</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-white/80 hover:text-gold transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-gold">Hızlı Bağlantılar</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-gold">İletişim</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-gold" />
                <span className="text-white/80">
                  Karaoğlanoğlu Cad. Ayhan Kış plaza No:246 Alsancak/Girne
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0 text-gold" />
                <a href="tel:05338292223" className="text-white/80 hover:text-gold transition-colors">
                  0533 829 22 23
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0 text-gold" />
                <a href="mailto:info@jeandarcelcyprus.com" className="text-white/80 hover:text-gold transition-colors">
                  info@jeandarcelcyprus.com
                </a>
              </li>
            </ul>

            {/* Working Hours */}
            <div className="mt-6">
              <h5 className="font-semibold mb-2 text-gold">Çalışma Saatleri</h5>
              <p className="text-white/80 text-sm">
                Pazartesi - Cumartesi: 09:00 - 18:00
                <br />
                Pazar: Kapalı
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <p>
              © {currentYear} Jean d'Arcel Clinique. Tüm hakları saklıdır.
            </p>
            <div className="flex gap-6">
              <Link href="/gizlilik-politikasi" className="hover:text-gold transition-colors">
                Gizlilik Politikası
              </Link>
              <Link href="/kullanim-kosullari" className="hover:text-gold transition-colors">
                Kullanım Koşulları
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

