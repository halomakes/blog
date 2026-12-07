using Halomakes.Blog.Models;
using Halomakes.Blog.Services;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Halomakes.Blog.TagHelpers;

[HtmlTargetElement("jump-list")]
[HtmlTargetElement("nav", Attributes = "jump-list")]
public class JumplistTagHelper(HeadingService headingsService) : TagHelper
{
    public override async Task ProcessAsync(TagHelperContext context, TagHelperOutput output)
    {
        var headingTree = headingsService.CreateTree();
        if (headingTree.Children.Count == 0)
        {
            output.SuppressOutput();
            return;
        }

        output.Content.AppendHtml(BuildNode(headingTree));

        await base.ProcessAsync(context, output);
    }

    private static TagBuilder BuildNode(NavEntry entry)
    {
        var isRoot = entry.Parent is null;
        var item = new TagBuilder("li");
        var link = new TagBuilder("a");
        link.Attributes["href"] = $"#{entry.Slug}";
        link.InnerHtml.AppendHtml(entry.Title);
        item.InnerHtml.AppendHtml(link);
        if (entry.Children.Count != 0)
        {
            var childList = new TagBuilder("ul");
            foreach (var child in entry.Children)
                childList.InnerHtml.AppendHtml(BuildNode(child));
            if (isRoot)
                return childList;
            item.InnerHtml.AppendHtml(childList);
        }

        return item;
    }
}