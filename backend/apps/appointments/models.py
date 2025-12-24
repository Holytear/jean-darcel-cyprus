from django.db import models
from django.conf import settings
from phonenumber_field.modelfields import PhoneNumberField
from apps.core.models import TimeStampedModel


class Appointment(TimeStampedModel):
    """Appointment model"""
    STATUS_CHOICES = [
        ('pending', 'Beklemede'),
        ('confirmed', 'Onaylandı'),
        ('completed', 'Tamamlandı'),
        ('cancelled', 'İptal Edildi'),
    ]

    name = models.CharField(max_length=255, verbose_name='Ad Soyad')
    email = models.EmailField(verbose_name='E-posta')
    phone = PhoneNumberField(region='CY', verbose_name='Telefon')
    service = models.CharField(max_length=255, verbose_name='Hizmet')
    appointment_date = models.DateField(verbose_name='Randevu Tarihi')
    appointment_time = models.TimeField(blank=True, null=True, verbose_name='Randevu Saati')
    message = models.TextField(blank=True, verbose_name='Mesaj')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending', verbose_name='Durum')
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='appointments',
        verbose_name='Kullanıcı'
    )

    class Meta:
        verbose_name = 'Randevu'
        verbose_name_plural = 'Randevular'
        ordering = ['-appointment_date', '-appointment_time']

    def __str__(self):
        return f"{self.name} - {self.service} ({self.appointment_date})"

