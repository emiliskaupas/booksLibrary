import { Book, BookSearchResult } from '../types';
import { API_BASE_URL } from '../config/config';

export class BookService {
  static async getAllBooks(page: number = 1, pageSize: number = 20): Promise<BookSearchResult> {
    try {
      const response = await fetch(`${API_BASE_URL}/books?page=${page}&pageSize=${pageSize}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch books: ${response.status} ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching books:', error);
      throw error;
    }
  }

  static async searchBooks(query: string, page: number = 1, pageSize: number = 20): Promise<BookSearchResult> {
    try {
      const response = await fetch(`${API_BASE_URL}/books/search?query=${encodeURIComponent(query)}&page=${page}&pageSize=${pageSize}`);
      if (!response.ok) {
        throw new Error(`Failed to search books: ${response.status} ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error searching books:', error);
      throw error;
    }
  }

  static async getBookById(id: number): Promise<Book> {
    try {
      const response = await fetch(`${API_BASE_URL}/books/${id}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch book: ${response.status} ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Error fetching book with id ${id}:`, error);
      throw error;
    }
  }
}
