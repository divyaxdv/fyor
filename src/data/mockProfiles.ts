import type { SeekerType } from '@/constants/questions';

export type MockProfile = {
  id: string;
  name: string;
  age: number;
  work: string;
  type: SeekerType;
  city: string;
  area: string;
  budgetLabel: string;
  sunday: string;
  tags: string[];
  photo: string;
  email: string;
};

export const mockProfiles: MockProfile[] = [
  {
    id: '1',
    name: 'Aanya',
    age: 26,
    work: 'Product designer',
    type: 'has_place',
    city: 'Bangalore',
    area: 'Indiranagar',
    budgetLabel: '₹18k share',
    sunday: 'Farmers market, then a film on the couch',
    tags: ['Indie', 'Cooking', 'Quiet nest'],
    photo:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80',
    email: 'aanya@example.com',
  },
  {
    id: '2',
    name: 'Rohan',
    age: 24,
    work: 'Backend engineer',
    type: 'looking',
    city: 'Bangalore',
    area: 'Koramangala',
    budgetLabel: 'Max ₹20k',
    sunday: 'Long run, cold brew, zero plans',
    tags: ['Gym', 'Lo-fi', 'Night owl'],
    photo:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=80',
    email: 'rohan@example.com',
  },
  {
    id: '3',
    name: 'Meera',
    age: 28,
    work: 'Brand strategist',
    type: 'has_place',
    city: 'Mumbai',
    area: 'Bandra West',
    budgetLabel: '₹25k share',
    sunday: 'Balcony plants and a chaotic playlist',
    tags: ['Art', 'Social hub', 'Pets ok'],
    photo:
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=1200&q=80',
    email: 'meera@example.com',
  },
  {
    id: '4',
    name: 'Kabir',
    age: 27,
    work: 'Photographer',
    type: 'looking',
    city: 'Delhi',
    area: 'Hauz Khas',
    budgetLabel: 'Max ₹22k',
    sunday: 'Soft light, slow coffee, one good book',
    tags: ['Films', 'Early bird', 'Tidy'],
    photo:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80',
    email: 'kabir@example.com',
  },
];
