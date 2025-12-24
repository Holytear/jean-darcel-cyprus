from django.db import models
from apps.core.models import TimeStampedModel


class Service(TimeStampedModel):
    """Service model"""
    title = models.CharField(max_length=255, verbose_name='Başlık')
    slug = models.SlugField(unique=True, verbose_name='URL')
    description = models.TextField(verbose_name='Açıklama')
    icon = models.CharField(max_length=50, blank=True, verbose_name='İkon')
    image = models.ImageField(upload_to='services/', blank=True, null=True, verbose_name='Görsel')
    is_active = models.BooleanField(default=True, verbose_name='Aktif')
    order = models.IntegerField(default=0, verbose_name='Sıra')

    class Meta:
        verbose_name = 'Hizmet'
        verbose_name_plural = 'Hizmetler'
        ordering = ['order', 'title']

    def __str__(self):
        return self.title

