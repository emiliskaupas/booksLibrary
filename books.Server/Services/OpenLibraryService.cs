using System.Text.Json;
using books.Server.Models;

namespace books.Server.Services;

public class OpenLibraryService
{
    private readonly HttpClient _httpClient;
    private const string BaseUrl = "https://openlibrary.org";

    public OpenLibraryService(HttpClient httpClient)
    {
        _httpClient = httpClient;
    }

    public async Task<BookSearchResult> SearchBooksAsync(string query, int page = 1, int pageSize = 20)
    {
        var url = $"{BaseUrl}/search.json?q={Uri.EscapeDataString(query)}&page={page}&limit={pageSize}&fields=title,author_name,first_publish_year,isbn,number_of_pages_median,publisher,subject,cover_i";
        
        var response = await _httpClient.GetAsync(url);
        response.EnsureSuccessStatusCode();
        
        var json = await response.Content.ReadAsStringAsync();
        var searchResponse = JsonSerializer.Deserialize<OpenLibrarySearchResponse>(json);
        
        // Convert to your Book models
        var books = searchResponse?.Docs?.Select(ConvertToBook).ToList() ?? new List<Book>();
        
        return new BookSearchResult
        {
            Books = books,
            TotalResults = searchResponse?.NumFound ?? 0,
            Page = page,
            PageSize = pageSize
        };
    }

    private Book ConvertToBook(OpenLibraryDoc doc)
    {
        return new Book
        {
            Title = doc.Title ?? "Unknown Title",
            Author = doc.Author_Name?.FirstOrDefault() ?? "Unknown",
            Year = doc.First_Publish_Year,
            Isbn = doc.Isbn?.FirstOrDefault(),
            PageCount = doc.Number_Of_Pages_Median > 0 ? doc.Number_Of_Pages_Median : null,
            Publisher = doc.Publisher?.FirstOrDefault(),
            Subjects = doc.Subject,
            CoverUrl = doc.Cover_I > 0 ? $"https://covers.openlibrary.org/b/id/{doc.Cover_I}-M.jpg" : null
        };
    }
}