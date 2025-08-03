import React from 'react';
import { Book } from '../../types';
import './BookCard.css';

interface BookCardProps {
  book: Book;
  onClick?: () => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onClick }) => {
  return (
    <div className="book-card" onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
      {book.coverUrl && (
        <div className="book-cover">
          <img 
            src={book.coverUrl} 
            alt={`Cover of ${book.title}`}
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>
      )}
      <div className="book-info">
        <h3>{book.title}</h3>
        <p className="author">by {book.author}</p>
        <p className="year">Published: {book.year}</p>
        {book.isbn && <p className="isbn">ISBN: {book.isbn}</p>}
        {book.pageCount && <p className="pages">{book.pageCount} pages</p>}
        {book.publisher && <p className="publisher">Publisher: {book.publisher}</p>}
      </div>
    </div>
  );
};

export default BookCard;
