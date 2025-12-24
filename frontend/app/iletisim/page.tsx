import type { Metadata} from 'next';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'İletişim',
  description: 'Jean Darcel Cyprus iletişim bilgileri ve adres.',
};

export default function IletisimPage() {
  return (
    <main className="pt-32 pb-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-light text-white py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">İletişim</h1>
          <p className="text-xl text-white/90">
            Bizimle iletişime geçin
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Cards */}
            <div className="space-y-6">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Phone className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Telefon</h3>
                    <a href="tel:05338292223" className="text-primary hover:text-secondary transition-colors text-lg">
                      0533 829 22 23
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center">
                    <Mail className="w-7 h-7 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">E-posta</h3>
                    <a href="mailto:info@jeandarcelcyprus.com" className="text-primary hover:text-secondary transition-colors text-lg">
                      info@jeandarcelcyprus.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-7 h-7 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Adres</h3>
                    <p className="text-muted-foreground text-lg">
                      Karaoğlanoğlu Cad. Ayhan Kış plaza No:246
                      <br />
                      Alsancak/Girne, Kuzey Kıbrıs
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary to-secondary p-8 rounded-2xl shadow-lg text-white">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3">Çalışma Saatleri</h3>
                    <div className="space-y-2 text-white/90">
                      <div className="flex justify-between">
                        <span>Pazartesi - Cuma</span>
                        <span className="font-semibold">09:00 - 18:00</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Cumartesi</span>
                        <span className="font-semibold">09:00 - 16:00</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Pazar</span>
                        <span className="font-semibold">Kapalı</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps */}
            <div className="rounded-2xl overflow-hidden shadow-lg h-[600px]">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3254.4846119824465!2d33.265329099999995!3d35.3436178!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14de1310b3f47717%3A0x6a2f594ab1a1a3f4!2sJeanDarcel%20Clinique!5e0!3m2!1str!2str!4v1766609611412!5m2!1str!2str" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Jean Darcel Cyprus Location"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

