using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace books.Server.Models;

public class UserBookEntity
{
    [Key]
    public int Id { get; set; }
    
    // Foreign key to User
    public int UserId { get; set; }
    
    public string BookId { get; set; } = string.Empty; // Composite key from title-author
    public string Title { get; set; } = string.Empty;
    public string Author { get; set; } = string.Empty;
    public int Year { get; set; }
    public string? Isbn { get; set; }
    public string? CoverUrl { get; set; }
    public int? PageCount { get; set; }
    public string? Publisher { get; set; }
    public string? Subjects { get; set; } // Stored as JSON string
    
    // User book specific properties
    public BookStatus Status { get; set; }
    public DateTime DateAdded { get; set; }
    public DateTime? DateCompleted { get; set; }
    public int? Rating { get; set; }
    public string? Notes { get; set; }
    
    // Navigation property
    [ForeignKey("UserId")]
    public virtual User User { get; set; } = null!;
}

public enum BookStatus
{
    ToRead,
    Completed
}
