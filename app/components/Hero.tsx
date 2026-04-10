'use client';

import { ChevronDown } from 'lucide-react';

interface HeroProps {
  onFindClick?: () => void;
}

export default function Hero({ onFindClick }: HeroProps) {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 flex items-center justify-center px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
          🐕 Выбери своего щенка
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-8">
          Найди идеального друга по его характеристикам
        </p>
        <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
          Помогаем тебе выбрать породу щенка, которая идеально подходит твоему образу жизни и семье
        </p>

        <button
          onClick={onFindClick}
          className="inline-flex items-center gap-3 bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl mb-12"
        >
          Начать подбор
          <ChevronDown size={20} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Энергия</h3>
            <p className="text-gray-600">Подбор по уровню активности</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="text-4xl mb-4">🎓</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Обучаемость</h3>
            <p className="text-gray-600">Легкость дрессировки и воспитания</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="text-4xl mb-4">❤️</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Дружелюбность</h3>
            <p className="text-gray-600">Подходит ли для вашей семьи</p>
          </div>
        </div>
      </div>
    </section>
  );
}
