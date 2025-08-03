// src/pages/HomePage.tsx
import React, { useState, useCallback, useMemo } from 'react';
import { Header, BookList, BookModal, LoadingSpinner, ErrorMessage, Pagination } from '../components';
import { useBooks } from '../hooks/useBooks';
import { useUserBooks } from '../hooks/useUserBooks';
import { Book } from '../types';
import './HomePage.css';

const HomePage: React.FC = () => {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  
  const { 
    books, 
    loading, 
    error, 
    search, 
    searchQuery, 
    currentPage, 
    totalPages, 
    totalResults, 
    goToPage 
  } = useBooks();
  
  const { 
    userBooks, 
    addToRead, 
    addCompleted, 
    removeBook,
    updateBookStatus, 
    updateBookRating, 
    updateBookNotes, 
    getBookStatus 
  } = useUserBooks();

  // Memoized handlers to prevent unnecessary re-renders
  const handleSearch = useCallback((term: string) => {
    search(term);
  }, [search]);

  const handleBookClick = useCallback((book: Book) => {
    setSelectedBook(book);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedBook(null);
  }, []);

  const handleAddToList = useCallback((book: Book, status: 'to-read' | 'completed') => {
    if (status === 'to-read') {
      addToRead(book);
    } else {
      addCompleted(book);
    }
    setSelectedBook(null);
  }, [addToRead, addCompleted]);

  const handleStatusChange = useCallback((book: Book, newStatus: 'to-read' | 'completed') => {
    const bookId = `${book.title}-${book.author}`;
    updateBookStatus(bookId, newStatus);
  }, [updateBookStatus]);

  const handleRemoveBook = useCallback((book: Book) => {
    const bookId = `${book.title}-${book.author}`;
    removeBook(bookId);
    setSelectedBook(null); // Close modal after removing
  }, [removeBook]);

  // Memoized selected book's status and user book data
  const selectedBookStatus = useMemo(() => {
    return selectedBook ? getBookStatus(selectedBook) : null;
  }, [selectedBook, getBookStatus]);

  const selectedUserBook = useMemo(() => {
    return selectedBook 
      ? userBooks.find(ub => ub.book.title === selectedBook.title && ub.book.author === selectedBook.author)
      : undefined;
  }, [selectedBook, userBooks]);

  // Early returns for loading and error states
  if (loading && currentPage === 1) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="home-page">
      <Header 
        title="Book Discovery"
        subtitle="Discover and manage your reading list"
        onSearch={handleSearch}
        isSearching={loading}
      />
      
      <main className={`main-content ${loading ? 'loading' : ''}`}>
        {searchQuery && (
          <div className="search-info">
            <p>Search results for: "{searchQuery}"</p>
          </div>
        )}
        
        <div className="book-list-container">
          <BookList 
            books={books} 
            onBookClick={handleBookClick} 
          />
          {loading && currentPage > 1 && (
            <div className="book-list-loading-overlay">
              <LoadingSpinner />
            </div>
          )}
        </div>
        
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={goToPage}
          loading={loading}
          showInfo={true}
          totalResults={totalResults}
        />
      </main>

      {selectedBook && (
        <BookModal
          book={selectedBook}
          isOpen={true}
          onClose={handleCloseModal}
          bookStatus={selectedBookStatus || { isInToRead: false, isCompleted: false }}
          userBook={selectedUserBook}
          onAddToRead={() => handleAddToList(selectedBook, 'to-read')}
          onAddCompleted={() => handleAddToList(selectedBook, 'completed')}
          onUpdateRating={updateBookRating}
          onUpdateNotes={updateBookNotes}
          onUpdateStatus={handleStatusChange}
          onRemove={() => handleRemoveBook(selectedBook)}
        />
      )}
    </div>
  );
};

export default HomePage;
