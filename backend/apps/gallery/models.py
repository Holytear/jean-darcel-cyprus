from django.db import models
from apps.core.models import TimeStampedModel


class GalleryItem(TimeStampedModel):
    """Gallery item model"""
    TYPE_CHOICES = [
        ('photo', 'Fotoğraf'),
        ('video', 'Video'),
    ]

    title = models.CharField(max_length=255, verbose_name='Başlık')
    type = models.CharField(max_length=10, choices=TYPE_CHOICES, verbose_name='Tip')
    image = models.ImageField(upload_to='gallery/', blank=True, null=True, verbose_name='Görsel')
    video_url = models.URLField(blank=True, verbose_name='Video URL')
    category = models.CharField(max_length=100, blank=True, verbose_name='Kategori')
    is_active = models.BooleanField(default=True, verbose_name='Aktif')
    order = models.IntegerField(default=0, verbose_name='Sıra')

    class Meta:
        verbose_name = 'Galeri Öğesi'
        verbose_name_plural = 'Galeri Öğeleri'
        ordering = ['order', '-created_at']

    def __str__(self):
        return f"{self.title} ({self.get_type_display()})"

