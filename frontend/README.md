# Jean Darcel Cyprus - Frontend

Modern ve responsive medikal estetik merkezi web sitesi.

## Teknolojiler

- **Next.js 16** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Radix UI** - UI components
- **Lucide React** - Icons
- **Cloudinary** - Video/image optimization

## Kurulum

### 1. Bağımlılıkları Yükle

```bash
npm install
```

### 2. Environment Variables

`.env.local` dosyası oluşturun:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 3. Development Server'ı Başlat

```bash
npm run dev
```

Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın.

## Proje Yapısı

```
frontend/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Ana sayfa
│   └── globals.css        # Global styles
├── components/
│   ├── layout/            # Layout bileşenleri
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── sections/          # Ana sayfa bölümleri
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── GallerySection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   └── AppointmentSection.tsx
│   └── ui/                # Yeniden kullanılabilir UI bileşenleri
│       ├── button.tsx
│       └── cloudinary-video.tsx
├── hooks/                 # Custom React hooks
├── lib/                   # Utility fonksiyonlar
└── public/                # Static assets

## Özellikler

- ✅ Responsive tasarım (Mobil, Tablet, Desktop)
- ✅ Cloudinary video background
- ✅ Smooth scroll animations
- ✅ SEO optimizasyonu
- ✅ Türkçe dil desteği
- ✅ Accessibility (a11y) desteği
- ✅ Fast page load times
- ✅ Modern ve estetik UI/UX

## Ana Sayfalar

- `/` - Ana sayfa
- `/hakkimizda` - Kurumsal sayfa
- `/hizmetler` - Hizmetler listesi
- `/galeri` - Fotoğraf ve video galeri
- `/blog` - Blog yazıları
- `/online-randevu` - Online randevu formu
- `/iletisim` - İletişim sayfası

## Build

Production build için:

```bash
npm run build
npm start
```

## Performans

- Lighthouse Score: 90+
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s

## Destek

Sorularınız için: info@jeandarcelcyprus.com

