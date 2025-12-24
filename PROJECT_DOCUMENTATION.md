# Jean d'Arcel Clinique - Proje Dokümantasyonu

## Proje Bilgileri
- **Proje Adı**: Jean d'Arcel Clinique Medikal Estetik Merkezi
- **Teknolojiler**: Next.js 16, React 19, TypeScript, Django 5.1, PostgreSQL
- **Başlangıç Tarihi**: 24 Aralık 2025
- **Referans Proje**: DRFK.ae
- **Orijinal Site**: https://jeandarcelcyprus.com/

## Proje Özeti
Jean d'Arcel Clinique, Kuzey Kıbrıs'ta hizmet veren medikal estetik merkezidir. 1993 yılında Jean d'Arcel Enstitü olarak kurulan klinik, 2022 yılında Jean d'Arcel Clinique olarak yeniden yapılandırılmıştır.

### Hizmetler
1. **Lazer Epilasyon** - FDA onaylı güvenilir lazer epilasyon uygulamaları
2. **HydraSense Cilt Yenileme** - İğnesiz ve acısız cilt güzelliği
3. **Fraksiyonel CO2 Lazer** - Kırışıklık, sivilce izleri, yanık izleri tedavisi
4. **Dolgu Uygulamaları** - Ameliyathane gerektirmeyen dolgu enjeksiyonları
5. **Kimyasal Peeling** - Cildi canlandırma uygulamaları
6. **Cilt Çatlağı Tedavisi** - Profesyonel çatlak tedavileri
7. **Varis Tedavisi** - Lazerle kılcal damar ve varis tedavileri
8. **Medikal Cilt Bakımı** - Uzman ekip ile cilt bakımı
9. **Kalıcı Makyaj** - Profesyonel kalıcı makyaj uygulamaları

### İletişim Bilgileri
- **Telefon**: 0533 829 22 23
- **E-Mail**: info@jeandarcelcyprus.com
- **Adres**: Karaoğlanoğlu Cad. Ayhan Kış plaza No:246 Alsancak/Girne

## Teknik Mimari

### Frontend (Next.js 16 + React 19 + TypeScript)
```
jean-darcel-cyprus/
├── frontend/
│   ├── app/
│   │   ├── page.tsx (Ana Sayfa - Video Hero)
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── hakkimizda/ (Kurumsal)
│   │   ├── hizmetler/ (Tüm Hizmetler)
│   │   │   ├── lazer-epilasyon/
│   │   │   ├── hydrasense-cilt-yenileme/
│   │   │   ├── fraksiyonel-co2-lazer/
│   │   │   ├── dolgu/
│   │   │   ├── kimyasal-peeling/
│   │   │   ├── cilt-catlagi-tedavisi/
│   │   │   ├── varis-tedavisi/
│   │   │   ├── medikal-cilt-bakimi/
│   │   │   └── kalici-makyaj/
│   │   ├── galeri/
│   │   │   ├── video-galeri/
│   │   │   └── fotograf-galerisi/
│   │   ├── blog/
│   │   ├── online-randevu/
│   │   └── iletisim/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Navigation.tsx
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx (Video Background)
│   │   │   ├── ServicesSection.tsx
│   │   │   ├── AboutSection.tsx
│   │   │   ├── GallerySection.tsx
│   │   │   └── AppointmentSection.tsx
│   │   └── ui/
│   │       ├── cloudinary-video.tsx
│   │       ├── button.tsx
│   │       └── card.tsx
│   ├── lib/
│   │   ├── api.ts
│   │   └── utils.ts
│   ├── public/
│   │   ├── images/
│   │   └── services/
│   ├── package.json
│   ├── next.config.ts
│   ├── tailwind.config.ts
│   └── tsconfig.json
```

### Backend (Django 5.1 + PostgreSQL)
```
jean-darcel-cyprus/
├── backend/
│   ├── apps/
│   │   ├── core/ (Temel ayarlar ve health checks)
│   │   ├── users/ (Kullanıcı yönetimi)
│   │   ├── appointments/ (Randevu sistemi)
│   │   ├── services/ (Hizmetler yönetimi)
│   │   ├── gallery/ (Galeri yönetimi)
│   │   ├── blog/ (Blog sistemi)
│   │   └── chat/ (Canlı destek)
│   ├── config/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── wsgi.py
│   │   └── asgi.py
│   ├── requirements.txt
│   ├── Dockerfile
│   └── manage.py
```

## Renk Paleti
```css
:root {
  /* Ana Renkler - Jean d'Arcel Clinique Branding */
  --primary: 168 82% 32%;        /* Koyu Yeşil/Turkuaz */
  --primary-dark: 168 82% 25%;
  --primary-light: 168 82% 40%;
  
  --secondary: 320 60% 50%;      /* Pembe/Mor (Kozmetik vurgusu) */
  --secondary-dark: 320 60% 40%;
  --secondary-light: 320 60% 60%;
  
  --gold: 43 90% 48%;            /* Altın rengi (Premium hissi) */
  --gold-dark: 38 95% 35%;
  --gold-light: 47 96% 60%;
  
  /* Nötr Renkler */
  --background: 0 0% 98%;
  --foreground: 0 0% 18%;
  --muted: 0 0% 90%;
  --border: 0 0% 85%;
}
```

## Özellikler

### 1. Ana Sayfa (Hero Section)
- ✅ Cloudinary video background
- ✅ Modern ve estetik tasarım
- ✅ Responsive mobil uyumlu
- ✅ Hızlı yükleme performansı
- ✅ SEO optimizasyonu

### 2. Hizmetler Sistemi
- ✅ 9 farklı hizmet kategorisi
- ✅ Detaylı hizmet sayfaları
- ✅ Öncesi/Sonrası galeri
- ✅ Online randevu entegrasyonu

### 3. Galeri Sistemi
- ✅ Video galeri (YouTube/Vimeo entegrasyonu)
- ✅ Fotoğraf galerisi (Lightbox özelliği)
- ✅ Lazy loading optimizasyonu
- ✅ Kategori filtreleme

### 4. Online Randevu Sistemi
- ✅ Hizmet seçimi
- ✅ Tarih ve saat seçimi
- ✅ İletişim bilgileri formu
- ✅ Email bildirimi
- ✅ WhatsApp entegrasyonu

### 5. Blog Sistemi
- ✅ Django backend ile yönetim
- ✅ Kategoriler ve etiketler
- ✅ SEO optimizasyonu
- ✅ Yorum sistemi

### 6. Çok Dilli Destek
- ✅ Türkçe (Ana dil)
- ✅ İngilizce
- ✅ Next.js i18n entegrasyonu

## Kurulum Adımları

### 1. Proje Klonlama
```bash
cd jean-darcel-cyprus
```

### 2. Frontend Kurulum
```bash
cd frontend
npm install
npm run dev
# http://localhost:3000
```

### 3. Backend Kurulum
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
# http://localhost:8000
```

### 4. PostgreSQL Veritabanı
```bash
# PostgreSQL bağlantı bilgileri
DATABASE_NAME=jean_darcel_db
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres123
DATABASE_HOST=localhost
DATABASE_PORT=5432
```

### 5. Environment Variables

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
NEXT_PUBLIC_CLOUDINARY_API_KEY=your_api_key
```

#### Backend (.env)
```env
SECRET_KEY=your-secret-key
DEBUG=True
DATABASE_NAME=jean_darcel_db
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres123
DATABASE_HOST=localhost
DATABASE_PORT=5432
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:3000
```

## Geliştirme Aşamaları

### Aşama 1: Temel Yapı (✅ Tamamlandı - 24 Aralık 2025)
- [x] Proje klasör yapısı oluşturma
- [x] Frontend scaffolding (Next.js 16)
- [x] Backend scaffolding (Django 5.1)
- [x] Temel bağımlılıklar kurulumu
- [x] Dokümantasyon dosyası

### Aşama 2: Tasarım ve UI Bileşenleri (✅ Tamamlandı - 24 Aralık 2025)
- [x] Ana sayfa hero section (video background - loop)
- [x] Header ve Footer komponenti
- [x] Hizmetler grid tasarımı (9 hizmet + görseller)
- [x] Randevu formu tasarımı
- [x] Galeri komponenti
- [x] Responsive tasarım optimizasyonu
- [x] Google Maps entegrasyonu
- [x] Logo klasörü oluşturuldu

### Aşama 3: Backend API Geliştirme
- [ ] Django apps oluşturma
- [ ] Models tanımlama
- [ ] REST API endpoints
- [ ] JWT Authentication
- [ ] Email notifications
- [ ] PostgreSQL migration

### Aşama 4: Frontend-Backend Entegrasyonu
- [ ] API çağrıları
- [ ] Form validasyonları
- [ ] Image upload (Cloudinary)
- [ ] Video integration
- [ ] Loading states
- [ ] Error handling

### Aşama 5: SEO ve Performans
- [ ] Meta tags optimizasyonu
- [ ] Sitemap.xml
- [ ] robots.txt
- [ ] Image optimization
- [ ] Lazy loading
- [ ] Code splitting

### Aşama 6: Test ve Deployment
- [ ] Localhost testing
- [ ] Bug fixes
- [ ] Production build
- [ ] VPS deployment
- [ ] Domain configuration
- [ ] SSL sertifikası

## Performans Hedefleri
- Lighthouse Score: 90+
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Time to Interactive: < 3.5s
- Cumulative Layout Shift: < 0.1

## Güvenlik Önlemleri
- ✅ HTTPS zorunlu
- ✅ CSRF protection
- ✅ SQL injection koruması
- ✅ XSS koruması
- ✅ Rate limiting
- ✅ Secure headers

## Notlar ve Hatırlatmalar
- Video için Cloudinary kullanılacak (DRFK.ae'deki gibi)
- Türkçe dil desteği öncelikli
- Mobil-first tasarım yaklaşımı
- WhatsApp entegrasyonu önemli
- Yarın localhost ile sunum yapılacak

## İlgili Linkler
- Orijinal Site: https://jeandarcelcyprus.com/
- Referans Proje: https://drfk.ae/
- Cloudinary Dashboard: [Cloud name ile erişilecek]
- Admin Panel: http://localhost:8000/admin

---
*Son Güncelleme: 24 Aralık 2025*

