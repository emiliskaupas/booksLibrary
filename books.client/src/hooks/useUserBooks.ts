import { useState, useCallback, useEffect } from 'react';
import { UserBook, Book, BookStatusInfo } from '../types';
import { UserBooksService } from '../services/UserBooksService';

export const useUserBooks = () => {
  const [userBooks, setUserBooks] = useState<UserBook[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load user books on mount
  useEffect(() => {
    loadUserBooks();
  }, []);

  const loadUserBooks = async () => {
    try {
      setLoading(true);
      setError(null);
      const entities = await UserBooksService.getAllUserBooks();
      const convertedBooks = entities.map(entity => UserBooksService.convertToUserBook(entity));
      setUserBooks(convertedBooks);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load user books');
    } finally {
      setLoading(false);
    }
  };

  const addToRead = useCallback(async (book: Book) => {
    try {
      setError(null);
      await UserBooksService.addBook(book, 'to-read');
      await loadUserBooks(); // Refresh the list
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add book to reading list');
    }
  }, []);

  const addCompleted = useCallback(async (book: Book) => {
    try {
      setError(null);
      await UserBooksService.addBook(book, 'completed');
      await loadUserBooks(); // Refresh the list
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add book to completed list');
    }
  }, []);

  const removeBook = useCallback(async (bookId: string) => {
    try {
      setError(null);
      await UserBooksService.removeBook(bookId);
      await loadUserBooks(); // Refresh the list
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove book');
    }
  }, []);

  const updateBookStatus = useCallback(async (bookId: string, status: 'to-read' | 'completed') => {
    try {
      setError(null);
      await UserBooksService.updateBookStatus(bookId, status);
      await loadUserBooks(); // Refresh the list
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update book status');
    }
  }, []);

  const getBookStatus = useCallback((book: Book): BookStatusInfo => {
    const bookId = `${book.title}-${book.author}`;
    const userBook = userBooks.find(ub => ub.id === bookId);
    return {
      isInToRead: userBook?.status === 'to-read',
      isCompleted: userBook?.status === 'completed'
    };
  }, [userBooks]);

  const updateBookRating = useCallback(async (bookId: string, rating: number) => {
    try {
      setError(null);
      await UserBooksService.updateBookRating(bookId, rating);
      await loadUserBooks(); // Refresh the list
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update book rating');
    }
  }, []);

  const updateBookNotes = useCallback(async (bookId: string, notes: string) => {
    try {
      setError(null);
      await UserBooksService.updateBookNotes(bookId, notes);
      await loadUserBooks(); // Refresh the list
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update book notes');
    }
  }, []);

  const getUserBooksByStatus = useCallback(async (status: 'to-read' | 'completed') => {
    try {
      setLoading(true);
      setError(null);
      const serverStatus = status === 'to-read' ? 'ToRead' : 'Completed';
      const entities = await UserBooksService.getUserBooksByStatus(serverStatus as 'ToRead' | 'Completed');
      return entities.map(entity => UserBooksService.convertToUserBook(entity));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load books by status');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    userBooks,
    loading,
    error,
    addToRead,
    addCompleted,
    removeBook,
    updateBookStatus,
    updateBookRating,
    updateBookNotes,
    getUserBooksByStatus,
    getBookStatus,
    refreshBooks: loadUserBooks
  };
};