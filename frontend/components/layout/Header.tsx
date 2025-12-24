'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, Mail } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHomePage, setIsHomePage] = useState(true);

  useEffect(() => {
    // Check if we're on home page
    setIsHomePage(window.location.pathname === '/');
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Anasayfa', href: '/' },
    { name: 'Hakkımızda', href: '/hakkimizda' },
    { name: 'Hizmetler', href: '/hizmetler' },
    { name: 'Galeri', href: '/galeri' },
    { name: 'Blog', href: '/blog' },
    { name: 'İletişim', href: '/iletisim' },
  ];

  return (
    <>
      {/* Top Bar - Contact Info */}
      <div className="bg-primary text-white py-2 px-4 text-sm">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex gap-6">
            <a href="tel:05338292223" className="flex items-center gap-2 hover:text-gold transition-colors">
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">0533 829 22 23</span>
            </a>
            <a href="mailto:info@jeandarcelcyprus.com" className="flex items-center gap-2 hover:text-gold transition-colors">
              <Mail className="w-4 h-4" />
              <span className="hidden sm:inline">info@jeandarcelcyprus.com</span>
            </a>
          </div>
          <div className="text-xs hidden md:block">
            Karaoğlanoğlu Cad. Ayhan Kış plaza No:246 Alsancak/Girne
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled || !isHomePage
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-2'
            : 'bg-transparent py-4'
        }`}
        style={{ top: isScrolled || !isHomePage ? 0 : '36px' }}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className={`relative w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden transition-all group-hover:scale-105 ${
                isScrolled || !isHomePage ? 'bg-white shadow-md' : 'bg-white/10 backdrop-blur-sm'
              }`}>
                <img 
                  src="/images/logo.png" 
                  alt="Jean d'Arcel Clinique" 
                  className="w-full h-full object-cover p-1"
                />
              </div>
              <div className={`flex flex-col items-center transition-all ${
                isScrolled || !isHomePage ? 'text-foreground' : 'text-white'
              }`}>
                <div className="text-xl font-bold leading-tight tracking-wide whitespace-nowrap">
                  Jean d'Arcel
                </div>
                <div className={`text-xs font-medium uppercase tracking-wider whitespace-nowrap ${
                  isScrolled || !isHomePage ? 'text-secondary' : 'text-gold'
                }`}>
                  CLINIQUE
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`font-medium transition-colors hover:text-secondary ${
                    isScrolled || !isHomePage ? 'text-foreground' : 'text-white'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <Link
                href="/online-randevu"
                className="bg-gradient-to-r from-secondary to-secondary-light text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                Online Randevu
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className={`lg:hidden p-2 ${
                isScrolled || !isHomePage ? 'text-primary' : 'text-white'
              }`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="fixed top-0 right-0 bottom-0 w-64 bg-white shadow-xl p-6">
            <nav className="flex flex-col gap-4 mt-16">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-foreground font-medium hover:text-secondary transition-colors py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/online-randevu"
                className="bg-gradient-to-r from-secondary to-secondary-light text-white px-6 py-3 rounded-full font-semibold text-center mt-4"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Online Randevu
              </Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}

