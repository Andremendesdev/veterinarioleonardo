export type BentoSize = 'wide' | 'tall' | 'square';

export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  size: BentoSize;
  badge?: string;
  accentColor?: 'green-600' | 'orange-500';
}
