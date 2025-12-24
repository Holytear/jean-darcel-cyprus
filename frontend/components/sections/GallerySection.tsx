'use client';

import { useState } from 'react';
import { Play, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState<'photos' | 'videos'>('photos');

  const photos = [
    { id: 1, title: 'Lazer Epilasyon', category: 'Tedavi', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800' },
    { id: 2, title: 'HydraSense Uygulama', category: 'Cilt Bakımı', image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=800' },
    { id: 3, title: 'Dolgu Uygulaması', category: 'Estetik', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=800' },
    { id: 4, title: 'Medikal Cilt Bakımı', category: 'Cilt Bakımı', image: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?q=80&w=800' },
    { id: 5, title: 'Klinik Ortamı', category: 'Genel', image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800' },
    { id: 6, title: 'Tedavi Sonuçları', category: 'Tedavi', image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=800' },
  ];

  const videos = [
    { id: 1, title: 'Lazer Epilasyon Nedir?', duration: '2:45', thumbnail: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800' },
    { id: 2, title: 'HydraSense Cilt Yenileme', duration: '3:20', thumbnail: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=800' },
    { id: 3, title: 'Fraksiyonel CO2 Lazer', duration: '4:10', thumbnail: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=800' },
    { id: 4, title: 'Müşteri Deneyimleri', duration: '5:30', thumbnail: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?q=80&w=800' },
  ];

  return (
    <section className="relative py-20 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12 animate-on-scroll">
          <span className="inline-block text-secondary font-semibold mb-2 tracking-wider uppercase">GALERİ</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Çalışmalarımız
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Uygulama süreçlerimizi ve sonuçlarımızı inceleyebilirsiniz
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-secondary to-gold mx-auto mt-4"></div>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12 animate-on-scroll">
          <div className="inline-flex bg-gray-100 rounded-full p-1 shadow-md">
            <button
              onClick={() => setActiveTab('photos')}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all ${
                activeTab === 'photos'
                  ? 'bg-gradient-to-r from-primary to-primary-light text-white shadow-lg'
                  : 'text-muted-foreground hover:text-primary'
              }`}
            >
              <ImageIcon className="w-5 h-5" />
              Fotoğraflar
            </button>
            <button
              onClick={() => setActiveTab('videos')}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all ${
                activeTab === 'videos'
                  ? 'bg-gradient-to-r from-primary to-primary-light text-white shadow-lg'
                  : 'text-muted-foreground hover:text-primary'
              }`}
            >
              <Play className="w-5 h-5" />
              Videolar
            </button>
          </div>
        </div>

        {/* Content Grid - Always render with conditional styling */}
        <div className="min-h-[500px]">
          {/* Photos Grid */}
          <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 transition-opacity duration-300 ${activeTab === 'photos' ? 'opacity-100' : 'hidden'}`}>
            {photos.map((photo, index) => (
              <div
                key={`photo-${photo.id}`}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-300 bg-gray-200"
              >
                <img 
                  src={photo.image}
                  alt={photo.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform">
                  <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold mb-2">
                    {photo.category}
                  </span>
                  <h3 className="text-xl font-bold drop-shadow-lg">{photo.title}</h3>
                </div>
              </div>
            ))}
          </div>

          {/* Videos Grid */}
          <div className={`grid md:grid-cols-2 gap-6 mb-8 transition-opacity duration-300 ${activeTab === 'videos' ? 'opacity-100' : 'hidden'}`}>
            {videos.map((video, index) => (
              <div
                key={`video-${video.id}`}
                className="group relative aspect-video rounded-2xl overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-300 bg-gray-200"
              >
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
                    <Play className="w-10 h-10 text-primary ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="flex justify-between items-end">
                    <h3 className="text-xl font-bold drop-shadow-lg">{video.title}</h3>
                    <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                      {video.duration}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View All Button */}
        <div className="text-center mt-12 animate-on-scroll">
          <Link
            href="/galeri"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary-light text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            {activeTab === 'photos' ? 'Tüm Fotoğrafları Gör' : 'Tüm Videoları İzle'}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
