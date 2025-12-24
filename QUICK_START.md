# Jean Darcel Cyprus - Hızlı Başlangıç Kılavuzu

Bu kılavuz, projeyi yarın localhost'da sunmak için hızlı kurulum adımlarını içerir.

## ⚡ Hızlı Kurulum (Windows)

### 1. Gerekli Programlar

✅ Node.js 18+ - [İndir](https://nodejs.org/)  
✅ Python 3.11+ - [İndir](https://www.python.org/)  
✅ PostgreSQL 14+ - [İndir](https://www.postgresql.org/)

### 2. Frontend Kurulumu (5 dakika)

```powershell
# Terminal 1
cd jean-darcel-cyprus/frontend
npm install
```

`.env.local` dosyası oluşturun:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=demo
```

```powershell
npm run dev
```

✅ Frontend hazır: http://localhost:3000

### 3. Backend Kurulumu (10 dakika)

```powershell
# Terminal 2
cd jean-darcel-cyprus/backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

`.env` dosyası oluşturun:
```env
SECRET_KEY=your-secret-key-123
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
DATABASE_NAME=jean_darcel_db
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_HOST=localhost
DATABASE_PORT=5432
CORS_ALLOWED_ORIGINS=http://localhost:3000
```

### 4. PostgreSQL Veritabanı

**pgAdmin veya psql ile:**

```sql
CREATE DATABASE jean_darcel_db;
```

### 5. Django Migration ve Superuser

```powershell
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
```

Bilgileri girin:
- Email: admin@jeandarcel.com
- Username: admin
- Password: admin123 (güvenli bir şifre kullanın)

### 6. Backend'i Başlatın

```powershell
python manage.py runserver
```

✅ Backend hazır: http://localhost:8000/api/  
✅ Admin panel: http://localhost:8000/admin/

## 🎯 Sunum Kontrol Listesi

### Frontend (http://localhost:3000)
- [ ] Ana sayfa açılıyor
- [ ] Video background çalışıyor
- [ ] Header ve Footer görünüyor
- [ ] Hizmetler bölümü gösteriliyor
- [ ] Randevu formu çalışıyor
- [ ] Responsive tasarım (mobil görünüm)

### Backend (http://localhost:8000)
- [ ] Admin panel açılıyor
- [ ] Giriş yapılabiliyor
- [ ] API health check çalışıyor (http://localhost:8000/api/health/)

## 🔧 Sorun Giderme

### Frontend Hataları

**"Module not found" hatası:**
```powershell
cd frontend
rm -rf node_modules package-lock.json
npm install
```

**Port 3000 kullanımda:**
```powershell
npm run dev -- -p 3001
```

### Backend Hataları

**"No module named..." hatası:**
```powershell
pip install -r requirements.txt --force-reinstall
```

**Database connection hatası:**
- PostgreSQL servisinin çalıştığından emin olun
- .env dosyasındaki database bilgilerini kontrol edin

**Port 8000 kullanımda:**
```powershell
python manage.py runserver 8001
```

## 📊 Demo Verileri Ekleme (Opsiyonel)

Admin panelde (http://localhost:8000/admin/) giriş yapın ve ekleyin:

### Hizmetler
1. Lazer Epilasyon
2. HydraSense Cilt Yenileme
3. Fraksiyonel CO2 Lazer
4. Dolgu Uygulamaları

### Galeri
- Birkaç örnek fotoğraf ekleyin
- Video URL'leri ekleyin (YouTube)

### Blog Yazıları
- 2-3 örnek blog yazısı oluşturun

## 🎬 Sunum İpuçları

1. **Ana Sayfa**
   - Video background etkisini gösterin
   - Scroll animasyonlarını gösterin
   - Responsive tasarımı gösterin (F12 > Device Toolbar)

2. **Hizmetler**
   - Hover efektlerini gösterin
   - Her hizmetin detaylarını açıklayın

3. **Randevu Formu**
   - Form doldurma sürecini gösterin
   - Validation'ları gösterin

4. **Admin Panel**
   - Backend yönetim panelini gösterin
   - CRUD işlemlerini gösterin

5. **Performans**
   - Lighthouse score'u gösterin (F12 > Lighthouse)
   - Hızlı yükleme süresini vurgulayın

## 🚀 Son Kontroller

```powershell
# Frontend check
cd frontend
npm run dev

# Backend check (yeni terminal)
cd backend
venv\Scripts\activate
python manage.py runserver

# Database check
# pgAdmin ile jean_darcel_db veritabanını kontrol edin
```

## 📞 Acil Durum

Bir şeyler ters giderse:

1. Her iki terminal'i kapatın (Ctrl+C)
2. Servisleri yeniden başlatın
3. Browser cache'i temizleyin (Ctrl+Shift+Del)
4. Sayfayı yenileyin (Ctrl+F5)

---

**Başarılar! 🎉**

Yarınki sunum için hazırsınız. Sorularınız için dokümantasyonu kontrol edin.

