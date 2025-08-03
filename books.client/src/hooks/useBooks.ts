import { useState, useEffect, useCallback, useRef } from 'react';
import { Book, BookSearchResult } from '../types';
import { BookService } from '../services';

interface UseBooksReturn {
  books: Book[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
  search: (query: string) => void;
  searchQuery: string;
  isSearching: boolean;
  currentPage: number;
  totalPages: number;
  totalResults: number;
  hasMore: boolean;
  loadMore: () => void;
  goToPage: (page: number) => void;
}

export const useBooks = (): UseBooksReturn => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalResults, setTotalResults] = useState(0);
  const [pageSize] = useState(20);
  
  // Abort controller for cancelling requests
  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchBooks = async (query?: string, page: number = 1, signal?: AbortSignal) => {
    try {
      const isSearch = !!query && query.trim() !== '';
      setIsSearching(isSearch);
      setLoading(true);
      setError(null);
      
      let result: BookSearchResult;
      if (isSearch) {
        result = await BookService.searchBooks(query, page, pageSize);
      } else {
        result = await BookService.getAllBooks(page, pageSize);
      }
      
      if (signal?.aborted) return; // Don't update state if request was aborted
      
      setBooks(result.books || []);
      setCurrentPage(page);
      setTotalResults(result.totalResults);
      setTotalPages(Math.ceil(result.totalResults / pageSize));
      setSearchQuery(query || '');
    } catch (err) {
      if (signal?.aborted) return; // Don't update state if request was aborted
      
      setError(err instanceof Error ? err.message : 'An error occurred');
      setBooks([]);
      setCurrentPage(1);
      setTotalPages(0);
      setTotalResults(0);
    } finally {
      if (!signal?.aborted) {
        setLoading(false);    
        setIsSearching(false);
      }
    }
  };

  const search = useCallback((query: string) => {
    // Abort any ongoing request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    
    // Create new abort controller
    abortControllerRef.current = new AbortController();
    
    // Search immediately - reset to page 1 for new searches
    fetchBooks(query, 1, abortControllerRef.current?.signal);
  }, [pageSize]);

  const goToPage = useCallback((page: number) => {
    if (page >= 1 && page <= totalPages) {
      fetchBooks(searchQuery || undefined, page);
    }
  }, [searchQuery, totalPages, pageSize]);

  const loadMore = useCallback(() => {
    if (currentPage < totalPages && !loading) {
      fetchBooks(searchQuery || undefined, currentPage + 1);
    }
  }, [currentPage, totalPages, loading, searchQuery, pageSize]);

  const refetch = useCallback(() => {
    fetchBooks(searchQuery || undefined, currentPage);
  }, [searchQuery, currentPage, pageSize]);

  const hasMore = currentPage < totalPages;

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  useEffect(() => {
    fetchBooks(); // Initial load with no search query
  }, []);

  return {
    books,
    loading,
    error,
    refetch,
    search,
    searchQuery,
    isSearching,
    currentPage,
    totalPages,
    totalResults,
    hasMore,
    loadMore,
    goToPage,
  };
};
