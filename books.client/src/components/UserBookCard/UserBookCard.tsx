import React from 'react';
import { UserBookList, BookStatus } from '../../types';
import './UserBookCard.css';

interface UserBookCardProps {
  userBook: UserBookList;
  onStatusChange: (bookId: string, status: BookStatus) => void;
  onRemove: (bookId: string) => void;
}

const UserBookCard: React.FC<UserBookCardProps> = ({ userBook, onStatusChange, onRemove }) => {
  const book = userBook.book;
  if (!book) return null;

  const bookId = book.isbn || `${book.title}-${book.author}`;

  const getStatusColor = (status: BookStatus) => {
    switch (status) {
      case BookStatus.ToRead: return '#ff9800';
      case BookStatus.CurrentlyReading: return '#2196f3';
      case BookStatus.Completed: return '#4caf50';
      case BookStatus.Abandoned: return '#f44336';
      default: return '#9e9e9e';
    }
  };

  const getStatusEmoji = (status: BookStatus) => {
    switch (status) {
      case BookStatus.ToRead: return '📚';
      case BookStatus.CurrentlyReading: return '📖';
      case BookStatus.Completed: return '✅';
      case BookStatus.Abandoned: return '❌';
      default: return '📝';
    }
  };

  return (
    <div className="user-book-card">
      {book.coverUrl && (
        <img src={book.coverUrl} alt={book.title} className="book-cover" />
      )}
      <div className="book-info">
        <h3>{book.title}</h3>
        <p className="author">by {book.author}</p>
        <p className="year">{book.year}</p>
        {book.pageCount && <p className="pages">{book.pageCount} pages</p>}
        
        <div className="book-meta">
          <p className="added-date">Added: {new Date(userBook.addedDate).toLocaleDateString()}</p>
          {userBook.completedDate && (
            <p className="completed-date">Completed: {new Date(userBook.completedDate).toLocaleDateString()}</p>
          )}
        </div>

        <div className="status-section">
          <div 
            className="current-status" 
            style={{ backgroundColor: getStatusColor(userBook.status) }}
          >
            {getStatusEmoji(userBook.status)} {userBook.status.replace(/([A-Z])/g, ' $1').trim()}
          </div>
          
          <div className="status-actions">
            <select 
              value={userBook.status}
              onChange={(e) => onStatusChange(bookId, e.target.value as BookStatus)}
              className="status-select"
            >
              <option value={BookStatus.ToRead}>📚 To Read</option>
              <option value={BookStatus.CurrentlyReading}>📖 Currently Reading</option>
              <option value={BookStatus.Completed}>✅ Completed</option>
              <option value={BookStatus.Abandoned}>❌ Abandoned</option>
            </select>
            
            <button 
              onClick={() => onRemove(bookId)}
              className="remove-button"
              title="Remove from list"
            >
              🗑️
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserBookCard;