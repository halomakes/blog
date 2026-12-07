using System.Text.RegularExpressions;
using Halomakes.Blog.Models;

namespace Halomakes.Blog.Services;

public partial class HeadingService
{
    private readonly List<HeadingInfo> _headings = new();

    public void Add(HeadingInfo entry)
    {
        _headings.Add(entry);
    }

    public NavEntry CreateTree()
    {
        NavEntry root = new NavEntry(0, string.Empty, string.Empty);
        var lastAddedNode = root;

        foreach (var heading in _headings)
        {
            NavEntry parent;
            if (heading.Level > lastAddedNode.Level)
            {
                // navigating down under last node
                parent = lastAddedNode;
            }
            else if (heading.Level == lastAddedNode.Level)
            {
                // going adjacent to last node, use its parent
                parent = lastAddedNode.Parent!;
            }
            else
            {
                // navigate up
                var traversalParent = lastAddedNode!;
                while (traversalParent?.Parent != null && traversalParent.Level > heading.Level - 1)
                    traversalParent = traversalParent.Parent;
                parent = traversalParent!;
            }

            lastAddedNode = new NavEntry(heading.Level, heading.Title, heading.Slug, parent);
            parent.Children.Add(lastAddedNode);
        }

        return root;
    }

    public readonly partial record struct HeadingInfo(string Type, string Title, string Slug)
    {
        [GeneratedRegex(@"^h(\d)$")]
        public partial Regex HeadingRgx();

        public int Level
        {
            get
            {
                var match = HeadingRgx().Match(Type);
                return match is { Success: true, Groups.Count: 2 }
                       && int.TryParse(match.Groups[1].Value, out var parsed)
                    ? parsed
                    : 0;
            }
        }
    }
}