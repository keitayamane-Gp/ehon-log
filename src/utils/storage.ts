import type { Book, ReadSession } from '../types';

const KEYS = {
  BOOKS: 'ehonlog:books',
  SESSIONS: 'ehonlog:sessions',
} as const;

function safeGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeSet(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or unavailable — fail silently
  }
}

export const storage = {
  getBooks: (): Book[] => safeGet<Book[]>(KEYS.BOOKS, []),
  setBooks: (books: Book[]) => safeSet(KEYS.BOOKS, books),

  getSessions: (): ReadSession[] => safeGet<ReadSession[]>(KEYS.SESSIONS, []),
  setSessions: (sessions: ReadSession[]) => safeSet(KEYS.SESSIONS, sessions),
};
