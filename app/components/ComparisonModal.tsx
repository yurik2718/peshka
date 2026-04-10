'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Dog } from '@/app/types/dog';
import { SIZE_LABELS } from '@/app/constants/sizes';
import ProgressBar from './ProgressBar';
import { X } from 'lucide-react';

interface ComparisonModalProps {
  dogs: [Dog, Dog];
  isOpen: boolean;
  onClose: () => void;
}

export default function ComparisonModal({
  dogs,
  isOpen,
  onClose,
}: ComparisonModalProps) {

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-gradient-to-r from-amber-500 to-orange-500 text-white p-6 flex items-center justify-between">
                <h2 className="text-3xl font-bold">⚖️ Сравнение пород</h2>
                <button
                  onClick={onClose}
                  className="p-1 hover:bg-white hover:bg-opacity-20 rounded-lg transition-all"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
                {dogs.map((dog) => (
                  <div key={dog.id} className="space-y-6">
                    <div className="relative h-72 bg-gray-200 rounded-lg overflow-hidden">
                      <Image
                        src={dog.image}
                        alt={dog.name}
                        fill
                        className="object-cover w-full h-full"
                      />
                    </div>

                    <div>
                      <h3 className="text-3xl font-bold text-gray-900 mb-2">
                        {dog.name}
                      </h3>
                      <p className="text-gray-600">{dog.description}</p>
                    </div>

                    <div className="space-y-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="text-sm font-semibold text-gray-600 mb-2">
                          📏 Размер
                        </div>
                        <div className="text-lg font-bold text-gray-900">
                          {SIZE_LABELS[dog.size]}
                        </div>
                      </div>

                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <label className="text-sm font-semibold text-gray-600">
                            ⚡ Энергия
                          </label>
                          <span className="text-lg font-bold text-orange-600">
                            {dog.energy}/5
                          </span>
                        </div>
                        <ProgressBar value={dog.energy} />
                      </div>

                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <label className="text-sm font-semibold text-gray-600">
                            🎓 Обучаемость
                          </label>
                          <span className="text-lg font-bold text-blue-600">
                            {dog.trainability}/5
                          </span>
                        </div>
                        <ProgressBar value={dog.trainability} />
                      </div>

                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="text-sm font-semibold text-gray-600 mb-2">
                          👶 Дружелюбна к детям
                        </div>
                        <div className={`text-lg font-bold ${
                          dog.childFriendly
                            ? 'text-green-600'
                            : 'text-red-600'
                        }`}>
                          {dog.childFriendly ? '✓ Да' : '✗ Нет'}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-gray-50 px-8 py-4 flex gap-4 justify-end border-t">
                <button
                  onClick={onClose}
                  className="px-6 py-2 bg-gray-200 text-gray-900 font-semibold rounded-lg hover:bg-gray-300 transition-all"
                >
                  Закрыть
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
