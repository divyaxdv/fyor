export type SeekerType = 'has_place' | 'looking';

export type ChoiceOption = {
  id: string;
  label: string;
};

export type Question =
  | {
      id: string;
      kind: 'text' | 'number';
      title: string;
      subtitle?: string;
      placeholder?: string;
    }
  | {
      id: string;
      kind: 'single' | 'multi';
      title: string;
      subtitle?: string;
      options: ChoiceOption[];
    };

export const personalityQuestions: Question[] = [
  {
    id: 'name',
    kind: 'text',
    title: 'What should people call you?',
    subtitle: 'First name is perfect.',
    placeholder: 'Your name',
  },
  {
    id: 'age',
    kind: 'number',
    title: 'How old are you?',
    placeholder: '24',
  },
  {
    id: 'work',
    kind: 'text',
    title: 'What do you do?',
    subtitle: 'Work, study, or the in-between.',
    placeholder: 'Designer at a startup',
  },
  {
    id: 'hobbies',
    kind: 'multi',
    title: 'What actually shows up in your week?',
    subtitle: 'Pick a few. Keep it real.',
    options: [
      { id: 'cooking', label: 'Cooking' },
      { id: 'gym', label: 'Gym' },
      { id: 'films', label: 'Films' },
      { id: 'gaming', label: 'Gaming' },
      { id: 'reading', label: 'Reading' },
      { id: 'outdoors', label: 'Outdoors' },
      { id: 'art', label: 'Art' },
      { id: 'nightlife', label: 'Nightlife' },
    ],
  },
  {
    id: 'music',
    kind: 'multi',
    title: 'What’s usually playing?',
    options: [
      { id: 'indie', label: 'Indie' },
      { id: 'hiphop', label: 'Hip-hop' },
      { id: 'pop', label: 'Pop' },
      { id: 'electronic', label: 'Electronic' },
      { id: 'classical', label: 'Classical' },
      { id: 'rock', label: 'Rock' },
      { id: 'lofi', label: 'Lo-fi' },
      { id: 'silence', label: 'Silence mostly' },
    ],
  },
  {
    id: 'pets',
    kind: 'single',
    title: 'Pets?',
    options: [
      { id: 'have', label: 'I have pets' },
      { id: 'want', label: 'I want pets' },
      { id: 'allergic', label: 'Allergic / no pets' },
      { id: 'neutral', label: 'Either way works' },
    ],
  },
  {
    id: 'energy',
    kind: 'single',
    title: 'Home energy?',
    options: [
      { id: 'quiet', label: 'Quiet nest' },
      { id: 'balanced', label: 'Balanced' },
      { id: 'social', label: 'Social hub' },
    ],
  },
  {
    id: 'clean',
    kind: 'single',
    title: 'Cleanliness vibe?',
    options: [
      { id: 'lived_in', label: 'Lived-in' },
      { id: 'tidy', label: 'Mostly tidy' },
      { id: 'spotless', label: 'Spotless' },
    ],
  },
  {
    id: 'sleep',
    kind: 'single',
    title: 'Sleep schedule?',
    options: [
      { id: 'early', label: 'Early bird' },
      { id: 'flex', label: 'Flexible' },
      { id: 'owl', label: 'Night owl' },
    ],
  },
  {
    id: 'guests',
    kind: 'single',
    title: 'Guests?',
    options: [
      { id: 'rare', label: 'Rarely' },
      { id: 'sometimes', label: 'Sometimes' },
      { id: 'open', label: 'My place is open' },
    ],
  },
  {
    id: 'sunday',
    kind: 'text',
    title: 'A perfect Sunday at home looks like…',
    subtitle: 'This becomes your card quote.',
    placeholder: 'Slow coffee, playlist, no plans',
  },
];

export const hasPlaceLogistics: Question[] = [
  {
    id: 'city',
    kind: 'text',
    title: 'Which city is the flat in?',
    placeholder: 'Bangalore',
  },
  {
    id: 'area',
    kind: 'text',
    title: 'Neighborhood / area?',
    placeholder: 'Indiranagar',
  },
  {
    id: 'rent',
    kind: 'number',
    title: 'What should the roommate pay?',
    subtitle: 'Monthly rent share in your currency.',
    placeholder: '18000',
  },
  {
    id: 'flat_type',
    kind: 'single',
    title: 'What kind of flat is it?',
    options: [
      { id: 'studio', label: 'Studio' },
      { id: '1bhk', label: '1 BHK' },
      { id: '2bhk', label: '2 BHK' },
      { id: '3bhk', label: '3 BHK+' },
    ],
  },
  {
    id: 'room',
    kind: 'single',
    title: 'Room on offer?',
    options: [
      { id: 'private', label: 'Private room' },
      { id: 'shared', label: 'Shared room' },
    ],
  },
  {
    id: 'people_max',
    kind: 'single',
    title: 'How many people total are you okay with?',
    options: [
      { id: '2', label: '2' },
      { id: '3', label: '3' },
      { id: '4', label: '4' },
      { id: '5plus', label: '5+' },
    ],
  },
  {
    id: 'move_in',
    kind: 'single',
    title: 'When can someone move in?',
    options: [
      { id: 'asap', label: 'ASAP' },
      { id: '2weeks', label: 'In 2 weeks' },
      { id: 'month', label: 'This month' },
      { id: 'flex', label: 'Flexible' },
    ],
  },
  {
    id: 'dealbreakers',
    kind: 'multi',
    title: 'Deal-breakers?',
    options: [
      { id: 'smoking', label: 'No smoking' },
      { id: 'pets', label: 'No pets' },
      { id: 'overnight', label: 'No overnight guests' },
      { id: 'parties', label: 'No parties' },
    ],
  },
];

export const lookingLogistics: Question[] = [
  {
    id: 'city',
    kind: 'text',
    title: 'Which city are you targeting?',
    placeholder: 'Bangalore',
  },
  {
    id: 'areas',
    kind: 'text',
    title: 'Areas you’d consider?',
    subtitle: 'Comma-separated is fine for now.',
    placeholder: 'Indiranagar, Koramangala',
  },
  {
    id: 'budget',
    kind: 'number',
    title: 'What’s your max budget?',
    subtitle: 'Monthly rent you can pay.',
    placeholder: '20000',
  },
  {
    id: 'flat_type',
    kind: 'multi',
    title: 'Flat types you’d take?',
    options: [
      { id: 'studio', label: 'Studio' },
      { id: '1bhk', label: '1 BHK' },
      { id: '2bhk', label: '2 BHK' },
      { id: '3bhk', label: '3 BHK+' },
    ],
  },
  {
    id: 'room',
    kind: 'single',
    title: 'Room preference?',
    options: [
      { id: 'private', label: 'Private room' },
      { id: 'shared', label: 'Shared room' },
      { id: 'either', label: 'Either works' },
    ],
  },
  {
    id: 'people_max',
    kind: 'single',
    title: 'Okay living with how many people?',
    options: [
      { id: '2', label: '2' },
      { id: '3', label: '3' },
      { id: '4', label: '4' },
      { id: '5plus', label: '5+' },
    ],
  },
  {
    id: 'move_in',
    kind: 'single',
    title: 'When do you want to move?',
    options: [
      { id: 'asap', label: 'ASAP' },
      { id: '2weeks', label: 'In 2 weeks' },
      { id: 'month', label: 'This month' },
      { id: 'flex', label: 'Flexible' },
    ],
  },
  {
    id: 'dealbreakers',
    kind: 'multi',
    title: 'Must-haves / deal-breakers?',
    options: [
      { id: 'smoking', label: 'No smoking' },
      { id: 'pets_ok', label: 'Pet-friendly' },
      { id: 'private', label: 'Private room only' },
      { id: 'furnished', label: 'Furnished' },
    ],
  },
];
