"""
URL configuration for Jean Darcel Cyprus project.
"""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('apps.core.urls')),
    path('api/users/', include('apps.users.urls')),
    path('api/appointments/', include('apps.appointments.urls')),
    path('api/services/', include('apps.services.urls')),
    path('api/gallery/', include('apps.gallery.urls')),
    path('api/blog/', include('apps.blog.urls')),
    path('api/chat/', include('apps.chat.urls')),
]

# Serve media files in development
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)

# Admin site customization
admin.site.site_header = "Jean Darcel Cyprus Admin"
admin.site.site_title = "Jean Darcel Cyprus"
admin.site.index_title = "Yönetim Paneli"

