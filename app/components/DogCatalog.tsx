'use client';

import { useState, useMemo, useCallback } from 'react';
import { Dog, FilterState } from '@/app/types/dog';
import { dogsData } from '@/app/data/dogs';
import Filters from './Filters';
import DogCard from './DogCard';
import ComparisonModal from './ComparisonModal';

const INITIAL_FILTERS: FilterState = {
  size: null,
  energy: [1, 5],
  trainability: [1, 5],
  childFriendly: null,
};

export default function DogCatalog() {
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [selectedDogs, setSelectedDogs] = useState<Dog[]>([]);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);

  const filteredDogs = useMemo(() => {
    return dogsData.filter((dog) => {
      if (filters.size && dog.size !== filters.size) return false;
      if (dog.energy < filters.energy[0] || dog.energy > filters.energy[1]) return false;
      if (
        dog.trainability < filters.trainability[0] ||
        dog.trainability > filters.trainability[1]
      ) {
        return false;
      }
      if (filters.childFriendly === true && !dog.childFriendly) return false;
      return true;
    });
  }, [filters]);

  const selectedDogIds = useMemo(() => new Set(selectedDogs.map((d) => d.id)), [selectedDogs]);

  const handleDogSelect = useCallback((dog: Dog) => {
    setSelectedDogs((prev) => {
      const isSelected = prev.some((d) => d.id === dog.id);

      if (isSelected) {
        return prev.filter((d) => d.id !== dog.id);
      } else {
        return prev.length < 2 ? [...prev, dog] : [prev[1], dog];
      }
    });
  }, []);

  const handleReset = () => {
    setFilters(INITIAL_FILTERS);
    setSelectedDogs([]);
  };

  const handleCompare = () => {
    if (selectedDogs.length === 2) {
      setIsComparisonOpen(true);
    }
  };

  const handleCloseComparison = () => {
    setIsComparisonOpen(false);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <Filters
        filters={filters}
        onFilterChange={setFilters}
        onReset={handleReset}
      />

      {/* Results count */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-lg text-gray-600">
          Найдено пород:{' '}
          <span className="font-bold text-amber-600">{filteredDogs.length}</span>
        </p>

        {selectedDogs.length === 2 && (
          <button
            onClick={handleCompare}
            className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-2 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            ⚖️ Сравнить {selectedDogs.length} щенков
          </button>
        )}
      </div>

      {filteredDogs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDogs.map((dog) => (
            <DogCard
              key={dog.id}
              dog={dog}
              isSelected={selectedDogIds.has(dog.id)}
              onSelect={handleDogSelect}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-2xl text-gray-600 mb-4">😢 Щенков не найдено</p>
          <p className="text-gray-500 mb-6">
            Попробуйте изменить критерии поиска
          </p>
          <button
            onClick={handleReset}
            className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-2 px-6 rounded-lg transition-all"
          >
            🔄 Сбросить фильтры
          </button>
        </div>
      )}

      {selectedDogs.length === 2 && (
        <ComparisonModal
          dogs={[selectedDogs[0], selectedDogs[1]]}
          isOpen={isComparisonOpen}
          onClose={handleCloseComparison}
        />
      )}
    </section>
  );
}
