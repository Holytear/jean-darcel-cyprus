from django.urls import path
from . import views

app_name = 'gallery'

urlpatterns = [
    path('photos/', views.photo_list, name='photo-list'),
    path('videos/', views.video_list, name='video-list'),
]

