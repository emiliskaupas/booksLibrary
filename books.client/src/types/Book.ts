export interface Book {
  id?: number; // Keep optional for compatibility with OpenLibrary API
  title: string;
  author: string;
  year: number;
  isbn?: string;
  coverUrl?: string;
  pageCount?: number;
  publisher?: string;
  subjects?: string[];
}

export interface BookSearchResult {
  books: Book[];
  totalResults: number;
  page: number;
  pageSize: number;
}

export interface UserBookList {
  id: number;
  userId: number;
  bookId: number;
  book?: Book;
  status: BookStatus;
  addedDate: string;
  completedDate?: string;
  rating?: number;
  notes?: string;
}

export enum BookStatus {
  ToRead = 'to-read',
  CurrentlyReading = 'currently-reading', 
  Completed = 'completed',
  Abandoned = 'abandoned'
}

export interface BookStatusInfo {
  isInToRead: boolean;
  isCompleted: boolean;
}

export interface UserBook {
  id: string;
  book: Book;
  status: 'to-read' | 'completed';
  dateAdded: string;
  dateCompleted?: string;
  rating?: number;
  notes?: string;
}