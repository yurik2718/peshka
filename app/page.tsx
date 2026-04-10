'use client';

import { useRef, useCallback } from 'react';
import Hero from './components/Hero';
import DogCatalog from './components/DogCatalog';
import FAQ from './components/FAQ';

export default function Home() {
  const catalogRef = useRef<HTMLDivElement>(null);

  const handleHeroClick = useCallback(() => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <main className="flex flex-col flex-1 w-full bg-white">
      <Hero onFindClick={handleHeroClick} />

      <div ref={catalogRef} className="bg-gray-50 py-12">
        <DogCatalog />
      </div>

      <section className="bg-white py-12">
        <FAQ />
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="mb-2">🐕 Выбери своего щенка</p>
          <p className="text-gray-400 text-sm">
            © 2024 Помощь в выборе идеального четвероногого друга
          </p>
        </div>
      </footer>
    </main>
  );
}
