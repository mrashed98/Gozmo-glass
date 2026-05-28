export type GameMode = 'online' | 'local' | 'both';
export type GameCategory = 'imposter' | 'drawing' | 'quiz' | 'headsup' | 'number' | 'party';

export interface Game {
  id: string;
  name: string;
  tag: string;
  players: string;
  minutes: string;
  cat: GameCategory;
  mode: GameMode;
  hot?: boolean;
  new?: boolean;
  description?: string;
  howItWorks?: string[];
}

export const GAMES: Game[] = [
  {
    id: 'imposter',
    name: 'Imposter',
    tag: 'Social deduction',
    players: '4–12',
    minutes: '8–15',
    cat: 'imposter',
    mode: 'online',
    hot: true,
    description: 'One player gets a different word than everyone else. Can they blend in? Can you find them?',
    howItWorks: [
      'Everyone gets a secret word — except the Imposter',
      'Players take turns giving one-word clues about their word',
      'Discuss and vote on who you think is the Imposter',
      'The Imposter wins by staying hidden or guessing the word',
    ],
  },
  {
    id: 'mafia',
    name: 'Mafia',
    tag: 'Night/day deduction',
    players: '6–15',
    minutes: '15–30',
    cat: 'imposter',
    mode: 'online',
    description: 'Classic hidden role game. Mafia eliminates by night, town deduces by day.',
    howItWorks: [
      'Players are secretly assigned roles: Mafia, Town, or Special',
      'At night, the Mafia choose a victim to eliminate',
      'During the day, everyone discusses and votes to eliminate a suspect',
      'The game ends when Mafia equals Town, or all Mafia are eliminated',
    ],
  },
  {
    id: 'drawing',
    name: 'Guess the Drawing',
    tag: 'Drawing',
    players: '3–10',
    minutes: '5–10',
    cat: 'drawing',
    mode: 'both',
    hot: true,
    description: 'Draw it, guess it, laugh at it. The faster you guess, the more points you score.',
    howItWorks: [
      'One player gets a secret word and draws it',
      'Others race to type the correct answer in chat',
      'Faster guesses earn more points',
      'Rotate artists each round for maximum chaos',
    ],
  },
  {
    id: 'headsup',
    name: 'Heads Up',
    tag: 'Pass & play',
    players: '2–8',
    minutes: '3–8',
    cat: 'headsup',
    mode: 'local',
    description: 'Hold your phone to your forehead. Your friends give clues. Guess before time runs out!',
    howItWorks: [
      'Pick a category and hold your phone to your forehead',
      'Your friends give clues — no saying the word!',
      'Tilt down to pass, tilt up to mark as correct',
      'Score points for each correct guess before time is up',
    ],
  },
  {
    id: 'number',
    name: 'Guess the Number',
    tag: 'Strategy',
    players: '2–6',
    minutes: '3–5',
    cat: 'number',
    mode: 'online',
    description: 'Think of a number. Give clues. Narrow it down. Outsmart everyone.',
    howItWorks: [
      'One player secretly picks a number in a range',
      'Others take turns guessing',
      'Each guess gets a Higher / Lower hint',
      'Fewest guesses wins the round',
    ],
  },
  {
    id: 'trivia',
    name: 'Trivia Royale',
    tag: 'Quiz',
    players: '2–20',
    minutes: '10–20',
    cat: 'quiz',
    mode: 'online',
    new: true,
    description: 'Battle your friends across categories. Speed and accuracy earn you the crown.',
    howItWorks: [
      'Choose a category or go random',
      'Answer multiple-choice questions as fast as you can',
      'Speed bonus rewards quick correct answers',
      'Highest score after all rounds wins the crown',
    ],
  },
  {
    id: 'wordchain',
    name: 'Word Chain',
    tag: 'Vocabulary',
    players: '2–8',
    minutes: '5–10',
    cat: 'party',
    mode: 'both',
    description: 'Each word must start with the last letter of the previous. Think fast!',
    howItWorks: [
      'First player says any word',
      'Next player must say a word starting with the last letter',
      'Hesitate or repeat a word and you are out',
      'Last player standing wins',
    ],
  },
  {
    id: 'truthlie',
    name: 'Two Truths',
    tag: 'Get to know',
    players: '3–12',
    minutes: '5–15',
    cat: 'party',
    mode: 'both',
    description: 'Two truths, one lie. Can your friends spot the fake?',
    howItWorks: [
      'Each player writes two truths and one lie about themselves',
      'Read all three statements aloud to the group',
      'Everyone votes on which statement is the lie',
      'Score points for fooling others, lose points for being caught',
    ],
  },
];

export const getGameById = (id: string): Game | undefined =>
  GAMES.find(g => g.id === id);
