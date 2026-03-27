export interface Book {
  id: string;
  title: string;
  author: string;
  coverEmoji: string;
  addedAt: string; // ISO date string
}

export interface ReadSession {
  id: string;
  bookId: string;
  date: string; // YYYY-MM-DD
  childReaction: 'great' | 'good' | 'meh';
  memo: string;
  createdAt: string;
}

export type Tab = 'home' | 'record' | 'library' | 'stats';
