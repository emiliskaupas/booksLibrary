import { Book, UserBook } from '../types';
import { authService } from './AuthService';
import { API_BASE_URL } from '../config/config';

export interface UserBookEntity {
  id: number;
  bookId: string;
  title: string;
  author: string;
  year: number;
  isbn?: string;
  coverUrl?: string;
  pageCount?: number;
  publisher?: string;
  subjects?: string; // JSON string
  status: number; // 0 = ToRead, 1 = Completed
  dateAdded: string;
  dateCompleted?: string;
  rating?: number;
  notes?: string;
}

export interface AddBookRequest {
  book: Book;
  status: number; // 0 = ToRead, 1 = Completed
}

export interface UpdateStatusRequest {
  status: number; // 0 = ToRead, 1 = Completed
}

class UserBooksApiService {
  private baseUrl = `${API_BASE_URL}/userbooks`;

  async getAllUserBooks(): Promise<UserBookEntity[]> {
    try {
      const response = await fetch(this.baseUrl, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...authService.getAuthHeaders(),
        },
      });
      
      if (!response.ok) {
        throw new Error(`Failed to fetch user books: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      throw error;
    }
  }

  async getUserBooksByStatus(status: 'ToRead' | 'Completed'): Promise<UserBookEntity[]> {
    const numericStatus = status === 'ToRead' ? 0 : 1;
    const response = await fetch(`${this.baseUrl}/by-status/${numericStatus}`, {
      headers: {
        'Content-Type': 'application/json',
        ...authService.getAuthHeaders(),
      },
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch ${status} books`);
    }
    return response.json();
  }

  async getUserBook(bookId: string): Promise<UserBookEntity | null> {
    const response = await fetch(`${this.baseUrl}/${encodeURIComponent(bookId)}`, {
      headers: {
        'Content-Type': 'application/json',
        ...authService.getAuthHeaders(),
      },
    });
    if (response.status === 404) {
      return null;
    }
    if (!response.ok) {
      throw new Error('Failed to fetch user book');
    }
    return response.json();
  }

  async addBook(book: Book, status: 'to-read' | 'completed'): Promise<UserBookEntity> {
    const numericStatus = status === 'to-read' ? 0 : 1; // 0 = ToRead, 1 = Completed
    const request: AddBookRequest = { book, status: numericStatus };
    
    const response = await fetch(this.baseUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...authService.getAuthHeaders(),
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error('Failed to add book');
    }
    return response.json();
  }

  async updateBookStatus(bookId: string, status: 'to-read' | 'completed'): Promise<void> {
    const numericStatus = status === 'to-read' ? 0 : 1; // 0 = ToRead, 1 = Completed
    const request: UpdateStatusRequest = { status: numericStatus };
    
    const response = await fetch(`${this.baseUrl}/${encodeURIComponent(bookId)}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...authService.getAuthHeaders(),
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error('Failed to update book status');
    }
  }

  async removeBook(bookId: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/${encodeURIComponent(bookId)}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...authService.getAuthHeaders(),
      },
    });

    if (!response.ok) {
      throw new Error('Failed to remove book');
    }
  }

  async updateBookRating(bookId: string, rating: number): Promise<void> {
    const response = await fetch(`${this.baseUrl}/${encodeURIComponent(bookId)}/rating`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...authService.getAuthHeaders(),
      },
      body: JSON.stringify({ rating }),
    });

    if (!response.ok) {
      throw new Error('Failed to update book rating');
    }
  }

  async updateBookNotes(bookId: string, notes: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/${encodeURIComponent(bookId)}/notes`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...authService.getAuthHeaders(),
      },
      body: JSON.stringify({ notes }),
    });

    if (!response.ok) {
      throw new Error('Failed to update book notes');
    }
  }

  // Helper method to convert UserBookEntity to UserBook for compatibility
  convertToUserBook(entity: UserBookEntity): UserBook {
    const book: Book = {
      id: entity.id,
      title: entity.title,
      author: entity.author,
      year: entity.year,
      isbn: entity.isbn,
      coverUrl: entity.coverUrl,
      pageCount: entity.pageCount,
      publisher: entity.publisher,
      subjects: entity.subjects ? JSON.parse(entity.subjects) : undefined,
    };

    return {
      id: entity.bookId,
      book,
      status: entity.status === 0 ? 'to-read' : 'completed', // 0 = ToRead, 1 = Completed
      dateAdded: entity.dateAdded,
      dateCompleted: entity.dateCompleted,
      rating: entity.rating,
      notes: entity.notes,
    };
  }
}

export const UserBooksService = new UserBooksApiService();
