# Jean d'Arcel Clinique - Medikal Estetik ve Güzellik Merkezi

Modern ve kullanıcı dostu medikal estetik klinik web sitesi.

## 🚀 Teknolojiler

### Frontend
- **Next.js 16.0.1** (Turbopack)
- **React 19**
- **TypeScript**
- **Tailwind CSS**
- **Lucide Icons**

### Backend
- **Django 5.1**
- **Django REST Framework**
- **PostgreSQL**
- **Django Channels** (WebSocket)

## 📋 Kurulum

### Gereksinimler
- Node.js 18+ 
- Python 3.11+
- PostgreSQL 15+

### Frontend Kurulumu

```bash
# Proje klasörüne gidin
cd jean-darcel-cyprus/frontend

# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm run dev
```

Frontend şimdi **http://localhost:3000** adresinde çalışacak.

### Backend Kurulumu (Opsiyonel - Sunum için gerekli değil)

```bash
# Backend klasörüne gidin
cd jean-darcel-cyprus/backend

# Virtual environment oluşturun
python -m venv venv

# Virtual environment'ı aktif edin
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Bağımlılıkları yükleyin
pip install -r requirements.txt

# Veritabanı migration'larını çalıştırın
python manage.py migrate

# Sunucuyu başlatın
python manage.py runserver
```

Backend şimdi **http://localhost:8000** adresinde çalışacak.

## 🎯 Özellikler

### Mevcut Özellikler
- ✅ Modern ve responsive tasarım
- ✅ Hero section video/görsel background
- ✅ Hizmetler showcase
- ✅ Galeri (Foto/Video)
- ✅ Müşteri yorumları
- ✅ Online randevu formu
- ✅ Google Maps entegrasyonu
- ✅ İletişim sayfası
- ✅ Mobil uyumlu header

### Geliştirme Aşamasında
- 🔄 Backend API entegrasyonu
- 🔄 Online randevu sistemi
- 🔄 Blog sistemi
- 🔄 Admin paneli

## 📁 Proje Yapısı

```
jean-darcel-cyprus/
├── frontend/                 # Next.js uygulaması
│   ├── app/                 # Next.js App Router
│   │   ├── page.tsx         # Ana sayfa
│   │   ├── hakkimizda/      # Hakkımızda sayfası
│   │   ├── hizmetler/       # Hizmetler sayfası
│   │   ├── galeri/          # Galeri sayfası
│   │   ├── blog/            # Blog sayfası
│   │   ├── iletisim/        # İletişim sayfası
│   │   └── online-randevu/  # Online randevu sayfası
│   ├── components/          # React bileşenleri
│   │   ├── layout/          # Header, Footer
│   │   ├── sections/        # Ana sayfa section'ları
│   │   └── ui/              # UI bileşenleri
│   ├── public/              # Statik dosyalar
│   │   └── images/          # Görseller ve videolar
│   └── styles/              # Global CSS
├── backend/                 # Django uygulaması
│   ├── apps/                # Django apps
│   │   ├── core/            # Temel app
│   │   ├── users/           # Kullanıcı yönetimi
│   │   ├── appointments/    # Randevu sistemi
│   │   ├── services/        # Hizmetler
│   │   ├── gallery/         # Galeri
│   │   ├── blog/            # Blog
│   │   └── chat/            # Live chat
│   └── config/              # Django ayarları
└── README.md                # Bu dosya
```

## 🎨 Renk Paleti

- **Primary (Teal)**: `#009688` - Medikal/Spa hissi
- **Secondary (Rose/Pink)**: `#D946A6` - Güzellik/Kozmetik vurgusu
- **Gold**: `#EAB308` - Premium his
- **Background**: Beyaz ve açık gri tonları

## 📱 Responsive Tasarım

Site mobil, tablet ve masaüstü cihazlarda mükemmel çalışır:
- Mobil: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔧 Geliştirme Komutları

### Frontend
```bash
npm run dev          # Geliştirme sunucusu
npm run build        # Production build
npm run start        # Production sunucusu
npm run lint         # Lint kontrolü
```

### Backend
```bash
python manage.py runserver        # Geliştirme sunucusu
python manage.py makemigrations   # Migration oluştur
python manage.py migrate          # Migration uygula
python manage.py createsuperuser  # Admin kullanıcı oluştur
python manage.py test             # Testleri çalıştır
```

## 📞 İletişim

**Jean d'Arcel Clinique**
- Telefon: 0533 829 22 23
- E-posta: info@jeandarcelcyprus.com
- Adres: Karaoğlanoğlu Cad. Ayhan Kış plaza No:246 Alsancak/Girne, Kuzey Kıbrıs

## 📄 Lisans

© 2025 Jean d'Arcel Clinique. Tüm hakları saklıdır.

---

**Not**: Bu proje 1993'ten beri hizmet veren Jean d'Arcel Clinique Medikal Estetik ve Güzellik Merkezi için geliştirilmiştir.
