export const Colors = {
  // Background
  bgVoid: '#040C14',
  bgBase: '#071420',
  bgSurface: '#0C1E30',
  bgRaised: '#112540',

  // Primary / Orb
  orb: '#4EEBC8',
  orbMid: '#20C997',
  orbDeep: '#0D9468',

  // Gold accent
  gold: '#F7C44A',
  goldDim: '#8A6010',

  // Text
  fg1: '#EEF3FF',
  fg2: '#8BA5C8',
  fg3: '#4D6A8A',

  // Status
  gain: '#34D399',
  loss: '#F87171',
  warning: '#FBBF24',

  // Borders
  borderSubtle: 'rgba(255,255,255,0.06)',
  borderDefault: 'rgba(255,255,255,0.10)',

  // Category colors
  catImposter: '#F87171',
  catDrawing: '#F7C44A',
  catQuiz: '#4EEBC8',
  catHeadsup: '#F7C44A',
  catNumber: '#34D399',
  catParty: '#20C997',

  // Utility
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
} as const;

export type ColorKey = keyof typeof Colors;

export const CategoryColors: Record<string, string> = {
  imposter: Colors.catImposter,
  drawing: Colors.catDrawing,
  quiz: Colors.catQuiz,
  headsup: Colors.catHeadsup,
  number: Colors.catNumber,
  party: Colors.catParty,
};
