-- Database queries for BooksDb
-- Connect to: (localdb)\mssqllocaldb, Database: BooksDb

-- View all tables in the database
SELECT TABLE_NAME 
FROM INFORMATION_SCHEMA.TABLES 
WHERE TABLE_TYPE = 'BASE TABLE';

-- View all user books
SELECT * FROM UserBooks;

-- View user books with details
SELECT 
    Id,
    Title,
    Author,
    Status,
    Rating,
    Notes,
    DateAdded,
    DateCompleted
FROM UserBooks
ORDER BY DateAdded DESC;

-- Count books by status
SELECT 
    Status,
    COUNT(*) as Count
FROM UserBooks
GROUP BY Status;

-- View recent additions
SELECT TOP 10 *
FROM UserBooks
ORDER BY DateAdded DESC;
