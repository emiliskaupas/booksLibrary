import React from 'react';
import { Book } from '../../types';
import { BookCard } from '../';
import './BookList.css';

interface BookListProps {
  books: Book[];
  onBookClick?: (book: Book) => void;
}

const BookList: React.FC<BookListProps> = ({ books, onBookClick }) => {
  return (
    <div className="book-list">
      {books.map((book, index) => (
        <BookCard 
          key={index} 
          book={book}
          onClick={onBookClick ? () => onBookClick(book) : undefined}
        />
      ))}
    </div>
  );
};

export default BookList;