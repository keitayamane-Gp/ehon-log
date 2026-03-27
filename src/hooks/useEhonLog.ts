import { useState, useCallback } from 'react';
import { storage } from '../utils/storage';
import type { Book, ReadSession } from '../types';

function uuid(): string {
  return crypto.randomUUID();
}

export function useEhonLog() {
  const [books, setBooks] = useState<Book[]>(() => storage.getBooks());
  const [sessions, setSessions] = useState<ReadSession[]>(() => storage.getSessions());

  const addBook = useCallback((data: Omit<Book, 'id' | 'addedAt'>) => {
    const book: Book = { ...data, id: uuid(), addedAt: new Date().toISOString() };
    setBooks((prev) => {
      const next = [...prev, book];
      storage.setBooks(next);
      return next;
    });
    return book;
  }, []);

  const deleteBook = useCallback((id: string) => {
    setBooks((prev) => {
      const next = prev.filter((b) => b.id !== id);
      storage.setBooks(next);
      return next;
    });
    setSessions((prev) => {
      const next = prev.filter((s) => s.bookId !== id);
      storage.setSessions(next);
      return next;
    });
  }, []);

  const addSession = useCallback((data: Omit<ReadSession, 'id' | 'createdAt'>) => {
    const session: ReadSession = { ...data, id: uuid(), createdAt: new Date().toISOString() };
    setSessions((prev) => {
      const next = [...prev, session];
      storage.setSessions(next);
      return next;
    });
  }, []);

  const deleteSession = useCallback((id: string) => {
    setSessions((prev) => {
      const next = prev.filter((s) => s.id !== id);
      storage.setSessions(next);
      return next;
    });
  }, []);

  return { books, sessions, addBook, deleteBook, addSession, deleteSession };
}
