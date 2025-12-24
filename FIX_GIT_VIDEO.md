# Video Dosyası Sorunu Çözümü

Video dosyası 187MB olduğu için GitHub'ın 100MB limitini aşıyor.

## 🔧 Çözüm Adımları:

PowerShell'de şu komutları sırayla çalıştırın:

```powershell
# 1. Video dosyasını Git cache'den kaldırın
git rm --cached frontend/public/images/videos/test1.mp4

# 2. .gitignore değişikliğini ve silme işlemini commit edin
git add .gitignore
git commit -m "Remove large video file from git, add to gitignore"

# 3. Git history'den tamamen temizleyin (opsiyonel ama önerilen)
git filter-branch --force --index-filter "git rm --cached --ignore-unmatch frontend/public/images/videos/test1.mp4" --prune-empty --tag-name-filter cat -- --all

# 4. Tekrar push edin
git push origin main --force
```

## 📝 Alternatif: Daha Basit Yöntem

```powershell
# 1. Video dosyasını cache'den kaldır
git rm --cached frontend/public/images/videos/test1.mp4

# 2. Değişiklikleri commit et
git add .
git commit -m "Remove large video file, add to gitignore"

# 3. Önceki commit'i değiştir (video olmadan)
git commit --amend --no-edit

# 4. Force push
git push origin main --force
```

## ✅ Video Dosyası Hakkında:

- ✅ Video dosyası lokal'de kalacak (`frontend/public/images/videos/test1.mp4`)
- ✅ Geliştirme yaparken video çalışmaya devam edecek
- ✅ Sadece Git repository'sine dahil edilmeyecek
- ⚠️ Sunum yapacak kişi video dosyasını manuel olarak eklemeli

## 📦 Sunum Yapacak Kişi İçin:

1. Repo'yu clone edin
2. `frontend/public/images/videos/` klasörüne video dosyasını manuel ekleyin
3. Veya videoyu Cloudinary/CDN'e yükleyip link ile kullanın

## 🎥 Cloudinary Alternatifi (Önerilen):

Video dosyasını Cloudinary'ye yükleyip şu şekilde kullanabilirsiniz:

```tsx
<video autoPlay loop muted playsInline>
  <source src="https://res.cloudinary.com/YOUR_CLOUD_NAME/video/upload/YOUR_VIDEO_ID.mp4" />
</video>
```

