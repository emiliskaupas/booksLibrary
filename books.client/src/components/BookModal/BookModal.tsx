import React, { useState } from 'react';
import { Book, BookStatusInfo, UserBook } from '../../types';
import './BookModal.css';

interface BookModalProps {
  book: Book;
  isOpen: boolean;
  onClose: () => void;
  bookStatus: BookStatusInfo;
  userBook?: UserBook; // Optional: if the book is in user's library
  onAddToRead: () => void;
  onAddCompleted: () => void;
  onRemove: () => void;
  onUpdateRating?: (bookId: string, rating: number) => void;
  onUpdateNotes?: (bookId: string, notes: string) => void;
  onUpdateStatus?: (book: Book, status: 'to-read' | 'completed') => void;
}

const BookModal: React.FC<BookModalProps> = ({
  book,
  isOpen,
  onClose,
  bookStatus,
  userBook,
  onAddToRead,
  onAddCompleted,
  onRemove,
  onUpdateRating,
  onUpdateNotes,
  onUpdateStatus
}) => {
  const [rating, setRating] = useState(userBook?.rating || 0);
  const [notes, setNotes] = useState(userBook?.notes || '');
  const [isEditingNotes, setIsEditingNotes] = useState(false);

  if (!isOpen) return null;

  const handleRatingChange = (newRating: number) => {
    setRating(newRating);
    if (onUpdateRating && userBook) {
      onUpdateRating(userBook.id, newRating);
    }
  };

  const handleNotesSubmit = () => {
    if (onUpdateNotes && userBook) {
      onUpdateNotes(userBook.id, notes);
    }
    setIsEditingNotes(false);
  };

  const renderStarRating = () => {
    if (!userBook || !bookStatus.isCompleted) return null;

    return (
      <div className="rating-section">
        <h4>Rating:</h4>
        <div className="star-rating">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              className={`star ${star <= rating ? 'filled' : ''}`}
              onClick={() => handleRatingChange(star)}
            >
              ⭐
            </button>
          ))}
          <span className="rating-text">({rating}/5)</span>
        </div>
      </div>
    );
  };

  const renderNotesSection = () => {
    if (!userBook) return null;

    return (
      <div className="notes-section">
        <h4>Notes:</h4>
        {isEditingNotes ? (
          <div className="notes-edit">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add your notes about this book..."
              rows={4}
              className="notes-textarea"
            />
            <div className="notes-actions">
              <button onClick={handleNotesSubmit} className="btn-primary">Save</button>
              <button onClick={() => setIsEditingNotes(false)} className="btn-secondary">Cancel</button>
            </div>
          </div>
        ) : (
          <div className="notes-display">
            <p className="notes-text">{notes || 'No notes added yet.'}</p>
            <button onClick={() => setIsEditingNotes(true)} className="btn-edit-notes">
              {notes ? 'Edit Notes' : 'Add Notes'}
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-body">
          <div className="modal-cover">
            {book.coverUrl && (
              <img src={book.coverUrl} alt={`Cover of ${book.title}`} />
            )}
          </div>
          
          <div className="modal-info">
            <h2>{book.title}</h2>
            <p className="modal-author">by {book.author}</p>
            <p className="modal-year">Published: {book.year}</p>
            {book.pageCount && <p className="modal-pages">{book.pageCount} pages</p>}
            {book.publisher && <p className="modal-publisher">Publisher: {book.publisher}</p>}
            {book.isbn && <p className="modal-isbn">ISBN: {book.isbn}</p>}
            
            {book.subjects && book.subjects.length > 0 && (
              <div className="modal-subjects">
                <h4>Subjects:</h4>
                <div className="subjects-list">
                  {book.subjects.slice(0, 5).map((subject, index) => (
                    <span key={index} className="subject-tag">{subject}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Read Online Section */}
            <div className="read-online-section">
              <h4>Find & Read This Book:</h4>
              <div className="read-links">
                <a 
                  href={book.isbn 
                    ? `https://www.worldcat.org/isbn/${book.isbn}`
                    : `https://www.worldcat.org/search?q=${encodeURIComponent(book.title + ' ' + book.author)}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="read-link worldcat"
                >
                  🏛️ Find in Local Libraries - WorldCat
                </a>
                <a 
                  href={book.isbn 
                    ? `https://openlibrary.org/isbn/${book.isbn}`
                    : `https://openlibrary.org/search?title=${encodeURIComponent(book.title)}&author=${encodeURIComponent(book.author)}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="read-link open-library"
                >
                  � Read Online - Open Library
                </a>
              </div>
            </div>

            {renderStarRating()}
            {renderNotesSection()}
          </div>
        </div>
        
        <div className="modal-actions">
          {userBook ? (
            // Book is in user's library - show status change options
            <div className="user-book-actions">
              <div className="status-section">
                <label htmlFor="status-select">Status:</label>
                <select 
                  id="status-select"
                  value={userBook.status}
                  onChange={(e) => onUpdateStatus && onUpdateStatus(book, e.target.value as 'to-read' | 'completed')}
                  className="status-select"
                >
                  <option value="to-read">📚 To Read</option>
                  <option value="completed">✅ Completed</option>
                </select>
              </div>
              <div className="book-actions">
                <button className="btn-secondary" onClick={onRemove}>Remove from Library</button>
              </div>
            </div>
          ) : (
            // Book is not in user's library - show add options
            <div className="action-buttons">
              <button className="btn-primary" onClick={onAddToRead}>
                📚 Add to To-Read
              </button>
              <button className="btn-success" onClick={onAddCompleted}>
                ✅ Mark as Completed
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookModal;