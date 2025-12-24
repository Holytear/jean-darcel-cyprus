from django.contrib import admin
from .models import GalleryItem


@admin.register(GalleryItem)
class GalleryItemAdmin(admin.ModelAdmin):
    list_display = ['title', 'type', 'category', 'is_active', 'order', 'created_at']
    list_filter = ['type', 'category', 'is_active']
    search_fields = ['title', 'category']

