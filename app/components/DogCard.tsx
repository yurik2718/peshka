'use client';

import React from 'react';
import Image from 'next/image';
import { Dog } from '@/app/types/dog';
import { SIZE_EMOJI, SIZE_LABELS } from '@/app/constants/sizes';
import ProgressBar from './ProgressBar';
import { Zap, BookOpen, Check } from 'lucide-react';

interface DogCardProps {
  dog: Dog;
  isSelected?: boolean;
  onSelect?: (dog: Dog) => void;
}

function DogCardComponent({
  dog,
  isSelected = false,
  onSelect,
}: DogCardProps) {

  return (
    <div
      className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform hover:scale-105 hover:shadow-xl border-2 ${
        isSelected ? 'border-amber-500 ring-2 ring-amber-300' : 'border-transparent'
      }`}
    >
      <div className="relative h-64 bg-gray-200">
        <Image
          src={dog.image}
          alt={dog.name}
          fill
          className="object-cover w-full h-full"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {isSelected && (
          <div className="absolute top-3 right-3 bg-amber-500 rounded-full p-2">
            <Check size={24} className="text-white" />
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-2xl font-bold text-gray-900 mb-3">{dog.name}</h3>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {dog.description}
        </p>

        <div className="space-y-3 mb-5">
          <div className="flex items-center gap-3">
            <Zap size={18} className="text-orange-500" />
            <div className="flex-1">
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>Энергия</span>
                <span className="font-bold">{dog.energy}/5</span>
              </div>
              <ProgressBar value={dog.energy} />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <BookOpen size={18} className="text-blue-500" />
            <div className="flex-1">
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>Обучаемость</span>
                <span className="font-bold">{dog.trainability}/5</span>
              </div>
              <ProgressBar value={dog.trainability} />
            </div>
          </div>

          <div className="flex items-center gap-2 text-gray-700">
            <span className="text-xl">{SIZE_EMOJI[dog.size]}</span>
            <span className="text-sm font-medium">
              {SIZE_LABELS[dog.size].split(' ')[0]}
            </span>
          </div>
        </div>

        {dog.childFriendly && (
          <div className="mb-4 inline-block bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
            👶 Дружелюбна к детям
          </div>
        )}

        <button
          onClick={() => onSelect?.(dog)}
          className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
            isSelected
              ? 'bg-amber-500 hover:bg-amber-600 text-white'
              : 'bg-gray-100 hover:bg-amber-500 text-gray-900 hover:text-white'
          }`}
        >
          {isSelected ? '✓ Выбрано для сравнения' : 'Выбрать'}
        </button>
      </div>
    </div>
  );
}

const DogCard = React.memo(DogCardComponent, (prev, next) => {
  return (
    prev.dog.id === next.dog.id &&
    prev.isSelected === next.isSelected
  );
});

export default DogCard;
