import React from 'react';
import { UserBookList as IUserBookList, BookStatus } from '../../types';
import UserBookCard from '../UserBookCard/UserBookCard';
import './UserBookList.css';

interface UserBookListProps {
  userBooks: IUserBookList[];
  status: BookStatus;
  onStatusChange: (bookId: string, status: BookStatus) => void;
  onRemove: (bookId: string) => void;
}

const UserBookList: React.FC<UserBookListProps> = ({ 
  userBooks, 
  status, 
  onStatusChange, 
  onRemove 
}) => {
  const filteredBooks = userBooks.filter(book => book.status === status);

  const getStatusInfo = (status: BookStatus) => {
    switch (status) {
      case BookStatus.ToRead:
        return { title: '📚 To Read', color: '#ff9800', emptyMessage: 'No books in your to-read list yet!' };
      case BookStatus.CurrentlyReading:
        return { title: '📖 Currently Reading', color: '#2196f3', emptyMessage: 'Not currently reading any books.' };
      case BookStatus.Completed:
        return { title: '✅ Completed', color: '#4caf50', emptyMessage: 'No completed books yet!' };
      case BookStatus.Abandoned:
        return { title: '❌ Abandoned', color: '#f44336', emptyMessage: 'No abandoned books.' };
      default:
        return { title: '📝 Books', color: '#9e9e9e', emptyMessage: 'No books found.' };
    }
  };

  const statusInfo = getStatusInfo(status);

  return (
    <div className="user-book-list">
      <div className="list-header" style={{ borderBottomColor: statusInfo.color }}>
        <h2 style={{ color: statusInfo.color }}>
          {statusInfo.title} ({filteredBooks.length})
        </h2>
      </div>

      {filteredBooks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon" style={{ color: statusInfo.color }}>📚</div>
          <p>{statusInfo.emptyMessage}</p>
          <p className="empty-subtitle">
            {status === BookStatus.ToRead && "Search for books and add them to get started!"}
            {status === BookStatus.CurrentlyReading && "Move books from 'To Read' when you start reading."}
            {status === BookStatus.Completed && "Mark books as completed when you finish them!"}
            {status === BookStatus.Abandoned && "Sometimes it's okay to put a book down."}
          </p>
        </div>
      ) : (
        <div className="books-grid">
          {filteredBooks.map((userBook) => (
            <UserBookCard
              key={userBook.id}
              userBook={userBook}
              onStatusChange={onStatusChange}
              onRemove={onRemove}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default UserBookList;