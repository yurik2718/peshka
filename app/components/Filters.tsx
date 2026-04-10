'use client';

import { useCallback } from 'react';
import { DogSize, FilterState } from '@/app/types/dog';
import { SIZE_LABELS_WITH_EMOJI } from '@/app/constants/sizes';
import { X } from 'lucide-react';

interface FiltersProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onReset: () => void;
}

const SIZES: DogSize[] = ['Small', 'Medium', 'Large'];

export default function Filters({ filters, onFilterChange, onReset }: FiltersProps) {
  const handleSizeChange = useCallback(
    (size: DogSize | null) => {
      onFilterChange({
        ...filters,
        size: filters.size === size ? null : size,
      });
    },
    [filters, onFilterChange]
  );

  const handleEnergyChange = useCallback(
    (value: number) => {
      onFilterChange({
        ...filters,
        energy: [value, filters.energy[1]],
      });
    },
    [filters, onFilterChange]
  );

  const handleEnergyMaxChange = useCallback(
    (value: number) => {
      onFilterChange({
        ...filters,
        energy: [filters.energy[0], value],
      });
    },
    [filters, onFilterChange]
  );

  const handleTrainabilityChange = useCallback(
    (value: number) => {
      onFilterChange({
        ...filters,
        trainability: [value, filters.trainability[1]],
      });
    },
    [filters, onFilterChange]
  );

  const handleTrainabilityMaxChange = useCallback(
    (value: number) => {
      onFilterChange({
        ...filters,
        trainability: [filters.trainability[0], value],
      });
    },
    [filters, onFilterChange]
  );

  const handleChildFriendlyChange = useCallback(() => {
    onFilterChange({
      ...filters,
      childFriendly: filters.childFriendly === true ? null : true,
    });
  }, [filters, onFilterChange]);

  return (
    <section className="bg-white shadow-md rounded-lg p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">🔍 Фильтры</h2>
        <button
          onClick={onReset}
          className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors"
        >
          <X size={20} />
          Очистить
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            📏 Размер
          </label>
          <div className="space-y-2">
            {SIZES.map((size) => (
              <label key={size} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="size"
                  checked={filters.size === size}
                  onChange={() => handleSizeChange(size)}
                  className="w-4 h-4 cursor-pointer"
                />
                <span className="text-gray-700">{SIZE_LABELS_WITH_EMOJI[size]}</span>
              </label>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            ⚡ Энергия
          </label>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>От</span>
                <span className="font-bold">{filters.energy[0]}</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={filters.energy[0]}
                onChange={(e) => handleEnergyChange(Number(e.target.value))}
                className="w-full"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>До</span>
                <span className="font-bold">{filters.energy[1]}</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={filters.energy[1]}
                onChange={(e) => handleEnergyMaxChange(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            🎓 Обучаемость
          </label>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>От</span>
                <span className="font-bold">{filters.trainability[0]}</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={filters.trainability[0]}
                onChange={(e) => handleTrainabilityChange(Number(e.target.value))}
                className="w-full"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>До</span>
                <span className="font-bold">{filters.trainability[1]}</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={filters.trainability[1]}
                onChange={(e) => handleTrainabilityMaxChange(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            👶 Дружелюбны к детям
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.childFriendly === true}
              onChange={handleChildFriendlyChange}
              className="w-4 h-4 cursor-pointer"
            />
            <span className="text-gray-700">Да, дружелюбны</span>
          </label>
        </div>
      </div>
    </section>
  );
}
