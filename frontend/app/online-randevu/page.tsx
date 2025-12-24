'use client';

import { useState } from 'react';
import { Calendar, Clock, User, Phone, Mail, MessageSquare, CheckCircle } from 'lucide-react';

export default function OnlineRandevuPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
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
    <main className="pt-32 pb-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary via-secondary-light to-gold text-white py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Online Randevu</h1>
          <p className="text-xl text-white/90">
            Size en uygun tarih ve saatte randevunuzu hemen oluşturun
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          {submitted && (
            <div className="mb-8 bg-green-50 border border-green-200 rounded-xl p-6 flex items-center gap-4">
              <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-green-900 text-lg">Randevu Talebiniz Alındı!</h3>
                <p className="text-green-700">En kısa sürede size dönüş yapacağız.</p>
              </div>
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl">
                <h2 className="text-3xl font-bold mb-6">Randevu Formu</h2>
                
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
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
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
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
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
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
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
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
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
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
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
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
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
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                      placeholder="Eklemek istediğiniz bir not var mı?"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-secondary to-secondary-light text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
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
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-primary to-primary-light p-6 rounded-2xl text-white shadow-lg">
                <h3 className="text-2xl font-bold mb-4">Hemen Arayın</h3>
                <p className="text-white/90 mb-6 text-sm">
                  Acil randevu talepleriniz için doğrudan bizi arayabilirsiniz
                </p>
                <a
                  href="tel:05338292223"
                  className="inline-flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-full font-bold hover:bg-gold hover:text-white transition-all w-full justify-center"
                >
                  <Phone className="w-5 h-5" />
                  0533 829 22 23
                </a>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100">
                <h3 className="text-xl font-bold mb-4">Neden Jean Darcel Cyprus?</h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>30 yıllık deneyim</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Uzman kadro</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Son teknoloji ekipman</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>%98 müşteri memnuniyeti</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

