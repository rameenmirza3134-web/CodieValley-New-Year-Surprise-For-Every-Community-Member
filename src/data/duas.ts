export interface DuaItem {
  id: string;
  category: "career" | "learning";
  text: string;
}

export const CAREER_DUAS: readonly DuaItem[] = [
  {
    id: "career-1",
    category: "career",
    text: "May 2027 bring you new skills, bigger opportunities and a career you are proud of.",
  },
  {
    id: "career-2",
    category: "career",
    text: "May doors of meaningful work open for you effortlessly and lead you toward lasting success.",
  },
  {
    id: "career-3",
    category: "career",
    text: "May your efforts be recognized, your value honored, and your hard work rewarded with abundance.",
  },
  {
    id: "career-4",
    category: "career",
    text: "May you build great things, grow with confidence and inspire others in 2027.",
  },
  {
    id: "career-5",
    category: "career",
    text: "May every challenge in your career become a stepping stone to stronger leadership and clarity.",
  },
];

export const LEARNING_DUAS: readonly DuaItem[] = [
  {
    id: "learning-1",
    category: "learning",
    text: "May every lesson you learn this year take you closer to your dream career.",
  },
  {
    id: "learning-2",
    category: "learning",
    text: "May your hard work turn into success, and your learning never stop.",
  },
  {
    id: "learning-3",
    category: "learning",
    text: "May curiosity guide your mind, discipline steady your steps, and mastery crown your practice.",
  },
  {
    id: "learning-4",
    category: "learning",
    text: "May every bug you solve and concept you grasp sharpen your wisdom and fuel your creativity.",
  },
  {
    id: "learning-5",
    category: "learning",
    text: "May you always find joy in discovering something new and the courage to share what you learn.",
  },
];

export const ALL_DUAS: readonly DuaItem[] = [...CAREER_DUAS, ...LEARNING_DUAS];

export function pickRandomDuaItem(): DuaItem {
  const index = Math.floor(Math.random() * ALL_DUAS.length);
  return ALL_DUAS[index];
}
