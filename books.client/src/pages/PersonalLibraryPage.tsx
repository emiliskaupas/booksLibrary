// src/pages/PersonalLibraryPage.tsx
import React, { useState } from 'react';
import { BookTabs, TabType } from '../components/BookTabs/BookTabs';
import { BookList, BookModal } from '../components';
import { useUserBooks } from '../hooks/useUserBooks';
import { Book } from '../types';

const PersonalLibraryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('to-read');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  
  const { userBooks, addToRead, addCompleted, removeBook, updateBookStatus, updateBookRating, updateBookNotes, getBookStatus } = useUserBooks();

  // Filter books based on status and extract Book data
  const toReadBooks = userBooks
    .filter(userBook => userBook.status === 'to-read')
    .map(userBook => userBook.book);
    
  const completedBooks = userBooks
    .filter(userBook => userBook.status === 'completed')
    .map(userBook => userBook.book);

  const handleBookClick = (book: Book) => {
    setSelectedBook(book);
  };

  const handleRemoveBook = (book: Book) => {
    const bookId = `${book.title}-${book.author}`;
    removeBook(bookId);
  };

  const handleStatusChange = (book: Book, newStatus: 'to-read' | 'completed') => {
    const bookId = `${book.title}-${book.author}`;
    updateBookStatus(bookId, newStatus);
  };

  const renderBookContent = () => {
    switch (activeTab) {
      case 'to-read':
        return toReadBooks.length > 0 ? (
          <div>
            <BookList 
              books={toReadBooks}
              onBookClick={handleBookClick}
            />
          </div>
        ) : (
          <div className="empty-state">
            <h3>📚 No books in your to-read list</h3>
            <p>Go to the Home page to discover books and add them to your reading list!</p>
          </div>
        );
      
      case 'completed':
        return completedBooks.length > 0 ? (
          <div>
            <BookList 
              books={completedBooks}
              onBookClick={handleBookClick}
            />
          </div>
        ) : (
          <div className="empty-state">
            <h3>✅ No completed books yet</h3>
            <p>Mark books as completed as you finish reading them!</p>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="personal-library-page">
      <div className="page-header">
        <h1>My Personal Library</h1>
        <p>Manage your reading progress and book collection</p>
      </div>
      
      <main className="main-content">
        <BookTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
          toReadCount={toReadBooks.length}
          completedCount={completedBooks.length}
        />
        
        {renderBookContent()}
      </main>

      {selectedBook && (
        <BookModal
          book={selectedBook}
          isOpen={true}
          onClose={() => setSelectedBook(null)}
          bookStatus={getBookStatus(selectedBook)}
          userBook={userBooks.find(ub => ub.book.title === selectedBook.title && ub.book.author === selectedBook.author)}
          onAddToRead={() => addToRead(selectedBook)}
          onAddCompleted={() => addCompleted(selectedBook)}
          onRemove={() => handleRemoveBook(selectedBook)}
          onUpdateRating={updateBookRating}
          onUpdateNotes={updateBookNotes}
          onUpdateStatus={handleStatusChange}
        />
      )}
    </div>
  );
};

export default PersonalLibraryPage;