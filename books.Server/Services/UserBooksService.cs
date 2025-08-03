using Microsoft.EntityFrameworkCore;
using books.Server.Data;
using books.Server.Models;

namespace books.Server.Services;

public class UserBooksService
{
    private readonly BooksDbContext _context;

    public UserBooksService(BooksDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<UserBookEntity>> GetAllUserBooksAsync(int userId)
    {
        return await _context.UserBooks
            .Where(ub => ub.UserId == userId)
            .OrderByDescending(ub => ub.DateAdded)
            .ToListAsync();
    }

    public async Task<IEnumerable<UserBookEntity>> GetUserBooksByStatusAsync(int userId, BookStatus status)
    {
        return await _context.UserBooks
            .Where(ub => ub.UserId == userId && ub.Status == status)
            .OrderByDescending(ub => ub.DateAdded)
            .ToListAsync();
    }

    public async Task<UserBookEntity?> GetUserBookAsync(int userId, string bookId)
    {
        return await _context.UserBooks
            .FirstOrDefaultAsync(ub => ub.UserId == userId && ub.BookId == bookId);
    }

    public async Task<UserBookEntity> AddBookAsync(int userId, Book book, BookStatus status)
    {
        var bookId = $"{book.Title}-{book.Author}";
        
        // Check if book already exists for this user
        var existingBook = await GetUserBookAsync(userId, bookId);
        if (existingBook != null)
        {
            // Update status if different
            if (existingBook.Status != status)
            {
                existingBook.Status = status;
                existingBook.DateCompleted = status == BookStatus.Completed ? DateTime.UtcNow : null;
                await _context.SaveChangesAsync();
            }
            return existingBook;
        }

        // Create new user book
        var userBook = new UserBookEntity
        {
            UserId = userId,
            BookId = bookId,
            Title = book.Title,
            Author = book.Author,
            Year = book.Year,
            Isbn = book.Isbn,
            CoverUrl = book.CoverUrl,
            PageCount = book.PageCount,
            Publisher = book.Publisher,
            Subjects = book.Subjects != null && book.Subjects.Any() 
                       ? System.Text.Json.JsonSerializer.Serialize(book.Subjects) 
                       : null,
            Status = status,
            DateAdded = DateTime.UtcNow,
            DateCompleted = status == BookStatus.Completed ? DateTime.UtcNow : null
        };

        _context.UserBooks.Add(userBook);
        await _context.SaveChangesAsync();
        return userBook;
    }

    public async Task<bool> UpdateBookStatusAsync(int userId, string bookId, BookStatus newStatus)
    {
        var userBook = await GetUserBookAsync(userId, bookId);
        if (userBook == null) return false;

        userBook.Status = newStatus;
        userBook.DateCompleted = newStatus == BookStatus.Completed ? DateTime.UtcNow : null;
        
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<bool> RemoveBookAsync(int userId, string bookId)
    {
        var userBook = await GetUserBookAsync(userId, bookId);
        if (userBook == null) return false;

        _context.UserBooks.Remove(userBook);
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<bool> UpdateBookRatingAsync(int userId, string bookId, int rating)
    {
        var userBook = await GetUserBookAsync(userId, bookId);
        if (userBook == null) return false;

        userBook.Rating = rating;
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<bool> UpdateBookNotesAsync(int userId, string bookId, string notes)
    {
        var userBook = await GetUserBookAsync(userId, bookId);
        if (userBook == null) return false;

        userBook.Notes = notes;
        await _context.SaveChangesAsync();
        return true;
    }
}
