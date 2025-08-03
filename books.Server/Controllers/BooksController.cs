using Microsoft.AspNetCore.Mvc;
using books.Server.Models;
using books.Server.Services;

namespace books.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BooksController : ControllerBase
    {
        private readonly OpenLibraryService _openLibraryService;

        public BooksController(OpenLibraryService openLibraryService)
        {
            _openLibraryService = openLibraryService;
        }

        [HttpGet]
        public async Task<ActionResult<BookSearchResult>> GetBooks(
            [FromQuery] int page = 1, 
            [FromQuery] int pageSize = 20)
        {
            // Input validation
            if (page < 1 || page > 1000)
            {
                return BadRequest("Page must be between 1 and 1000");
            }
            
            if (pageSize < 1 || pageSize > 100)
            {
                return BadRequest("Page size must be between 1 and 100");
            }

            try
            {
                // Search for popular books with a query that works well
                var result = await _openLibraryService.SearchBooksAsync("popular", page, pageSize);
                return Ok(result);
            }
            catch (Exception)
            {
                // Log the error but don't expose details
                return StatusCode(500, "An error occurred while fetching books");
            }
        }

        [HttpGet("search")]
        public async Task<ActionResult<BookSearchResult>> SearchBooks(
            [FromQuery] string query = "bestseller", 
            [FromQuery] int page = 1, 
            [FromQuery] int pageSize = 20)
        {
            // Input validation
            if (string.IsNullOrWhiteSpace(query) || query.Length > 200)
            {
                return BadRequest("Query must be between 1 and 200 characters");
            }
            
            if (page < 1 || page > 1000)
            {
                return BadRequest("Page must be between 1 and 1000");
            }
            
            if (pageSize < 1 || pageSize > 100)
            {
                return BadRequest("Page size must be between 1 and 100");
            }

            try
            {
                var result = await _openLibraryService.SearchBooksAsync(query, page, pageSize);
                return Ok(result);
            }
            catch (Exception)
            {
                // Log the error but don't expose details
                // logger.LogError(ex, "Error searching books with query: {Query}", query);
                return StatusCode(500, "An error occurred while searching books");
            }
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Book>> GetBook(int id)
        {
            try
            {
                var result = await _openLibraryService.SearchBooksAsync("bestseller", 1, 20);
                if (id < 1 || id > result.Books.Count)
                {
                    return NotFound();
                }

                var book = result.Books[id - 1];
                return Ok(book);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error fetching book: {ex.Message}");
            }
        }
    }
}
