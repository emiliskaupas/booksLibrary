// src/components/BookTabs/BookTabs.tsx
import React from 'react';
import './BookTabs.css';

export type TabType = 'popular' | 'to-read' | 'completed';

interface BookTabsProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  toReadCount: number;
  completedCount: number;
  showPopular?: boolean;
}

export const BookTabs: React.FC<BookTabsProps> = ({
  activeTab,
  onTabChange,
  toReadCount,
  completedCount,
  showPopular = false
}) => {
  return (
    <div className="book-tabs">
      {showPopular && (
        <button
          className={`tab-button ${activeTab === 'popular' ? 'active' : ''}`}
          onClick={() => onTabChange('popular')}
        >
          Popular
        </button>
      )}
      <button
        className={`tab-button ${activeTab === 'to-read' ? 'active' : ''}`}
        onClick={() => onTabChange('to-read')}
      >
        To Read ({toReadCount})
      </button>
      <button
        className={`tab-button ${activeTab === 'completed' ? 'active' : ''}`}
        onClick={() => onTabChange('completed')}
      >
        Completed ({completedCount})
      </button>
    </div>
  );
};