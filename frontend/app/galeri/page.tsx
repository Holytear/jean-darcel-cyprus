import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Galeri',
  description: 'Jean Darcel Cyprus fotoğraf ve video galerisi.',
};

export default function GaleriPage() {
  return (
    <main className="pt-32 pb-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Galeri</h1>
          <p className="text-xl text-white/90">
            Uygulama süreçlerimiz ve sonuçlarımız
          </p>
        </div>
      </section>

      {/* Coming Soon */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-4">Çok Yakında</h2>
          <p className="text-lg text-muted-foreground">
            Galeri bölümümüz çok yakında sizlerle olacak.
          </p>
        </div>
      </section>
    </main>
  );
}

