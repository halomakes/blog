namespace Halomakes.Blog.Models;

public record NavEntry(int Level, string Title, string Slug, NavEntry? Parent = null)
{
    public List<NavEntry> Children { get; } = [];
}