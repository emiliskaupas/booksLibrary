using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using books.Server.Models;
using books.Server.Services;

namespace books.Server.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class UserBooksController : ControllerBase
{
    private readonly UserBooksService _userBooksService;

    public UserBooksController(UserBooksService userBooksService)
    {
        _userBooksService = userBooksService;
    }

    private int GetCurrentUserId()
    {
        var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier);
        if (userIdClaim == null || !int.TryParse(userIdClaim.Value, out var userId))
        {
            throw new UnauthorizedAccessException("User not authenticated");
        }
        return userId;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<UserBookEntity>>> GetAllUserBooks()
    {
        try
        {
            var userId = GetCurrentUserId();
            var books = await _userBooksService.GetAllUserBooksAsync(userId);
            return Ok(books);
        }
        catch (UnauthorizedAccessException)
        {
            return Unauthorized();
        }
    }

    [HttpGet("by-status/{status}")]
    public async Task<ActionResult<IEnumerable<UserBookEntity>>> GetUserBooksByStatus(BookStatus status)
    {
        try
        {
            var userId = GetCurrentUserId();
            var books = await _userBooksService.GetUserBooksByStatusAsync(userId, status);
            return Ok(books);
        }
        catch (UnauthorizedAccessException)
        {
            return Unauthorized();
        }
    }

    [HttpGet("{bookId}")]
    public async Task<ActionResult<UserBookEntity>> GetUserBook(string bookId)
    {
        try
        {
            var userId = GetCurrentUserId();
            var book = await _userBooksService.GetUserBookAsync(userId, bookId);
            if (book == null)
            {
                return NotFound();
            }
            return Ok(book);
        }
        catch (UnauthorizedAccessException)
        {
            return Unauthorized();
        }
    }

    [HttpPost]
    public async Task<ActionResult<UserBookEntity>> AddBook([FromBody] AddBookRequest request)
    {
        try
        {
            var userId = GetCurrentUserId();
            var userBook = await _userBooksService.AddBookAsync(userId, request.Book, request.Status);
            return CreatedAtAction(nameof(GetUserBook), new { bookId = userBook.BookId }, userBook);
        }
        catch (UnauthorizedAccessException)
        {
            return Unauthorized();
        }
        catch (Exception ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    [HttpPut("{bookId}/status")]
    public async Task<ActionResult> UpdateBookStatus(string bookId, [FromBody] UpdateStatusRequest request)
    {
        try
        {
            var userId = GetCurrentUserId();
            var success = await _userBooksService.UpdateBookStatusAsync(userId, bookId, request.Status);
            if (!success)
            {
                return NotFound();
            }
            return NoContent();
        }
        catch (UnauthorizedAccessException)
        {
            return Unauthorized();
        }
    }

    [HttpPut("{bookId}/rating")]
    public async Task<ActionResult> UpdateBookRating(string bookId, [FromBody] UpdateRatingRequest request)
    {
        try
        {
            var userId = GetCurrentUserId();
            var success = await _userBooksService.UpdateBookRatingAsync(userId, bookId, request.Rating);
            if (!success)
            {
                return NotFound();
            }
            return NoContent();
        }
        catch (UnauthorizedAccessException)
        {
            return Unauthorized();
        }
    }

    [HttpPut("{bookId}/notes")]
    public async Task<ActionResult> UpdateBookNotes(string bookId, [FromBody] UpdateNotesRequest request)
    {
        try
        {
            var userId = GetCurrentUserId();
            var success = await _userBooksService.UpdateBookNotesAsync(userId, bookId, request.Notes);
            if (!success)
            {
                return NotFound();
            }
            return NoContent();
        }
        catch (UnauthorizedAccessException)
        {
            return Unauthorized();
        }
    }

    [HttpDelete("{bookId}")]
    public async Task<ActionResult> RemoveBook(string bookId)
    {
        try
        {
            var userId = GetCurrentUserId();
            var success = await _userBooksService.RemoveBookAsync(userId, bookId);
            if (!success)
            {
                return NotFound();
            }
            return NoContent();
        }
        catch (UnauthorizedAccessException)
        {
            return Unauthorized();
        }
    }
}

// Request DTOs
public class AddBookRequest
{
    public Book Book { get; set; } = new();
    public BookStatus Status { get; set; }
}

public class UpdateStatusRequest
{
    public BookStatus Status { get; set; }
}

public class UpdateRatingRequest
{
    public int Rating { get; set; }
}

public class UpdateNotesRequest
{
    public string Notes { get; set; } = string.Empty;
}
