from django.db import models
from django.conf import settings
from apps.core.models import TimeStampedModel


class BlogPost(TimeStampedModel):
    """Blog post model"""
    title = models.CharField(max_length=255, verbose_name='Başlık')
    slug = models.SlugField(unique=True, verbose_name='URL')
    content = models.TextField(verbose_name='İçerik')
    excerpt = models.TextField(blank=True, verbose_name='Özet')
    image = models.ImageField(upload_to='blog/', blank=True, null=True, verbose_name='Görsel')
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='blog_posts',
        verbose_name='Yazar'
    )
    is_published = models.BooleanField(default=False, verbose_name='Yayınlandı')
    published_at = models.DateTimeField(blank=True, null=True, verbose_name='Yayın Tarihi')

    class Meta:
        verbose_name = 'Blog Yazısı'
        verbose_name_plural = 'Blog Yazıları'
        ordering = ['-published_at', '-created_at']

    def __str__(self):
        return self.title

