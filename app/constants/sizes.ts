import { DogSize } from '@/app/types/dog';

export const SIZE_LABELS: Record<DogSize, string> = {
  Small: 'Маленький (до 10 кг)',
  Medium: 'Средний (10-25 кг)',
  Large: 'Большой (25+ кг)',
};

export const SIZE_LABELS_WITH_EMOJI: Record<DogSize, string> = {
  Small: '🐕 Маленький (до 10 кг)',
  Medium: '🐩 Средний (10-25 кг)',
  Large: '🦮 Большой (25+ кг)',
};

export const SIZE_EMOJI: Record<DogSize, string> = {
  Small: '🐕',
  Medium: '🐩',
  Large: '🦮',
};
