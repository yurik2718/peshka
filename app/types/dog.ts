export type DogSize = 'Small' | 'Medium' | 'Large';

export interface Dog {
  id: string;
  name: string;
  size: DogSize;
  energy: number;           // 1-5
  trainability: number;     // 1-5
  childFriendly: boolean;
  image: string;
  description?: string;
}

export interface FilterState {
  size: DogSize | null;
  energy: [number, number];
  trainability: [number, number];
  childFriendly: boolean | null;
}
