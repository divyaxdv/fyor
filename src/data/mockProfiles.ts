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
    budgetLabel: '₹18000 share',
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
    budgetLabel: 'Max ₹20000',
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
    budgetLabel: '₹25000 share',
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
    budgetLabel: 'Max ₹22000',
    sunday: 'Soft light, slow coffee, one good book',
    tags: ['Films', 'Early bird', 'Tidy'],
    photo:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80',
    email: 'kabir@example.com',
  },
  {
    id: '5',
    name: 'Isha',
    age: 25,
    work: 'UX researcher',
    type: 'looking',
    city: 'Bangalore',
    area: 'Indiranagar',
    budgetLabel: 'Max ₹19000',
    sunday: 'Brunch, thrift stores, early night',
    tags: ['Reading', 'Tidy', 'Flexible'],
    photo:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80',
    email: 'isha@example.com',
  },
  {
    id: '6',
    name: 'Arjun',
    age: 29,
    work: 'Founder',
    type: 'has_place',
    city: 'Bangalore',
    area: 'Koramangala',
    budgetLabel: '₹22000 share',
    sunday: 'Football, meal prep, laptop closed by 8',
    tags: ['Gym', 'Quiet nest', 'Early bird'],
    photo:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80',
    email: 'arjun@example.com',
  },
  {
    id: '7',
    name: 'Sara',
    age: 23,
    work: 'Design student',
    type: 'looking',
    city: 'Bangalore',
    area: 'HSR Layout',
    budgetLabel: 'Max ₹15000',
    sunday: 'Sketchbook, chai, friends over for one hour max',
    tags: ['Art', 'Lo-fi', 'Sometimes guests'],
    photo:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=1200&q=80',
    email: 'sara@example.com',
  },
  {
    id: '8',
    name: 'Neel',
    age: 30,
    work: 'Data scientist',
    type: 'has_place',
    city: 'Delhi',
    area: 'Saket',
    budgetLabel: '₹20000 share',
    sunday: 'Long walk, cooking something slow',
    tags: ['Cooking', 'Night owl', 'Mostly tidy'],
    photo:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=1200&q=80',
    email: 'neel@example.com',
  },
];
