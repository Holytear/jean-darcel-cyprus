'use client';

import { useState } from 'react';
import { Calendar, Clock, User, Phone, Mail, MessageSquare } from 'lucide-react';

export default function AppointmentSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form gönderme işlemi burada yapılacak
    console.log('Form submitted:', formData);
    alert('Randevu talebiniz alındı! En kısa sürede size dönüş yapacağız.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const services = [
    'Lazer Epilasyon',
    'HydraSense Cilt Yenileme',
    'Fraksiyonel CO2 Lazer',
    'Dolgu Uygulamaları',
    'Kimyasal Peeling',
    'Cilt Çatlağı Tedavisi',
    'Varis Tedavisi',
    'Medikal Cilt Bakımı',
    'Kalıcı Makyaj',
  ];

  return (
    <section className="relative py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 animate-on-scroll">
          <span className="inline-block text-secondary font-semibold mb-2 tracking-wider">RANDEVU</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Online Randevu Oluşturun
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Size en uygun tarih ve saatte randevunuzu hemen oluşturun
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-secondary to-gold mx-auto mt-4"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <div className="animate-on-scroll">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl">
              <div className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                    <User className="w-4 h-4 text-primary" />
                    Ad Soyad *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder="Adınız ve soyadınız"
                  />
                </div>

                {/* Phone & Email */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                      <Phone className="w-4 h-4 text-primary" />
                      Telefon *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      placeholder="0533 xxx xx xx"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                      <Mail className="w-4 h-4 text-primary" />
                      E-posta
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      placeholder="ornek@email.com"
                    />
                  </div>
                </div>

                {/* Service */}
                <div>
                  <label htmlFor="service" className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    Hizmet Seçimi *
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  >
                    <option value="">Hizmet seçiniz</option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date & Time */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="date" className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      Tarih *
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="time" className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                      <Clock className="w-4 h-4 text-primary" />
                      Saat
                    </label>
                    <input
                      type="time"
                      id="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                    <MessageSquare className="w-4 h-4 text-primary" />
                    Mesajınız
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                    placeholder="Eklemek istediğiniz bir not var mı?"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-secondary to-secondary-light text-white py-4 rounded-lg font-bold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  Randevu Talebi Gönder
                </button>

                <p className="text-sm text-muted-foreground text-center">
                  * işaretli alanlar zorunludur
                </p>
              </div>
            </form>
          </div>

          {/* Info Cards */}
          <div className="space-y-6 animate-on-scroll">
            <div className="bg-gradient-to-br from-primary to-primary-light p-8 rounded-2xl text-white">
              <h3 className="text-2xl font-bold mb-4">Hemen Arayın</h3>
              <p className="text-white/90 mb-6">
                Acil randevu talepleriniz için doğrudan bizi arayabilirsiniz
              </p>
              <a
                href="tel:05338292223"
                className="inline-flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-full font-bold hover:bg-gold hover:text-white transition-all"
              >
                <Phone className="w-5 h-5" />
                0533 829 22 23
              </a>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-foreground mb-4">Çalışma Saatleri</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Pazartesi - Cuma</span>
                  <span className="font-semibold text-foreground">09:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cumartesi</span>
                  <span className="font-semibold text-foreground">09:00 - 16:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Pazar</span>
                  <span className="font-semibold text-destructive">Kapalı</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-secondary to-gold p-8 rounded-2xl text-white">
              <h3 className="text-2xl font-bold mb-4">Adres</h3>
              <p className="text-white/90 mb-4">
                Karaoğlanoğlu Cad. Ayhan Kış plaza No:246
                <br />
                Alsancak/Girne, Kuzey Kıbrıs
              </p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-full font-semibold hover:bg-primary hover:text-white transition-all"
              >
                Haritada Göster
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

