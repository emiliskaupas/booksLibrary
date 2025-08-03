using System.Text.Json.Serialization;

namespace books.Server.Models;

public class OpenLibrarySearchResponse
{
    [JsonPropertyName("numFound")]
    public int NumFound { get; set; }
    [JsonPropertyName("start")]
    public int Start { get; set; }
    [JsonPropertyName("numFoundExact")]
    public bool NumFoundExact { get; set; }
    [JsonPropertyName("docs")]
    public List<OpenLibraryDoc>? Docs { get; set; }
}

public class OpenLibraryDoc
{
    [JsonPropertyName("title")]
    public string? Title { get; set; }
    [JsonPropertyName("author_name")]
    public List<string>? Author_Name { get; set; }
    [JsonPropertyName("first_publish_year")]
    public int First_Publish_Year { get; set; }
    [JsonPropertyName("isbn")]
    public List<string>? Isbn { get; set; }
    [JsonPropertyName("number_of_pages_median")]
    public int Number_Of_Pages_Median { get; set; }
    [JsonPropertyName("publisher")]
    public List<string>? Publisher { get; set; }
    [JsonPropertyName("subject")]
    public List<string>? Subject { get; set; }
    [JsonPropertyName("cover_i")]
    public int Cover_I { get; set; }// Cover ID for generating cover URLs
}

public class Book
{
    public int? Id { get; set; } // Optional for compatibility with OpenLibrary API
    public string Title { get; set; } = string.Empty;
    public string Author { get; set; } = string.Empty;
    public int Year { get; set; }
    public string? Isbn { get; set; }
    public int? PageCount { get; set; }
    public string? Publisher { get; set; }
    public List<string>? Subjects { get; set; }
    public string? CoverUrl { get; set; } // URL for the book cover image
}

public class BookSearchResult
{
    public List<Book> Books { get; set; } = new List<Book>();
    public int TotalResults { get; set; }
    public int Page { get; set; }
    public int PageSize { get; set; }
}