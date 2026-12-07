using System.Text.Encodings.Web;
using Halomakes.Blog.Models;
using Jering.Web.SyntaxHighlighters.HighlightJS;
using Microsoft.AspNetCore.Html;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.TagHelpers;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Halomakes.Blog.TagHelpers;

/**
 * Formats a code bock for use with highlight.js
 */
[HtmlTargetElement("code-snippet")]
[HtmlTargetElement("pre", Attributes = "code")]
[HtmlTargetElement("code", Attributes = "file")]
public class CodeSnippetTagHelper(IWebHostEnvironment environment, IHighlightJSService highlighter) : TagHelper
{
    [HtmlAttributeName("file")]
    public string? Filename { get; set; }

    public string? Title { get; set; }

    [HtmlAttributeName("lang")]
    public CodeLanguage? Language { get; set; }

    public override async Task ProcessAsync(TagHelperContext context, TagHelperOutput output)
    {
        string? code = null;
        var title = Title ?? Filename ?? null;
        string? path = null;

        if (string.IsNullOrWhiteSpace(Filename))
        {
            code = (await output.GetChildContentAsync())?.GetContent().Trim();
        }
        else
        {
            var filePath = $"snippets/{Filename}";
            var file = environment.WebRootFileProvider.GetFileInfo(filePath);
            if (file.Exists)
            {
                await using var stream = file.CreateReadStream();
                using var reader = new StreamReader(stream);
                code = await reader.ReadToEndAsync();

                path = file.PhysicalPath;
            }
        }

        if (code is null)
        {
            output.Content.SetContent("Couldn't load this code snippet, sorry.");
            return;
        }

        await WriteContent(context, output, code, title, path);
    }

    private async Task WriteContent(TagHelperContext context, TagHelperOutput output, string content, string? title,
        string? path)
    {
        output.TagName = "div";
        output.AddClass("code-snippet", HtmlEncoder.Default);

        var toolbarDiv = new TagBuilder("div");

        var labelDiv = new TagBuilder("label");
        if (!string.IsNullOrEmpty(title))
            labelDiv.InnerHtml.SetContent(title);
        toolbarDiv.InnerHtml.AppendHtml(labelDiv);

        if (!string.IsNullOrWhiteSpace(path))
        {
            var downloadButton = new TagBuilder("a");
            downloadButton.MergeAttribute("href", $"/{path}");
            downloadButton.MergeAttribute("target", "_blank");
            downloadButton.Attributes.Add("title", "Download");
            downloadButton.InnerHtml.SetHtmlContent(this.GetIcon("download", environment, context));
            toolbarDiv.InnerHtml.AppendHtml(downloadButton);
        }

        var copyButton = new TagBuilder("a");
        copyButton.MergeAttribute("href", "#");
        copyButton.MergeAttribute("data-action", "copy");
        copyButton.MergeAttribute("title", "Copy to Clipboard");
        copyButton.InnerHtml.SetHtmlContent(this.GetIcon("clipboard-copy", environment, context));
        toolbarDiv.InnerHtml.AppendHtml(copyButton);

        var contentDiv = new TagBuilder("code");
        var language = GetLanguage(path);


        var highlighted = await highlighter.HighlightAsync(content, language.ToString().ToLowerInvariant());

        var display = highlighted?.Replace(Environment.NewLine, "<br/>") ?? content;
        contentDiv.InnerHtml.SetHtmlContent(display);

        output.Content.AppendHtml(toolbarDiv);
        output.Content.AppendHtml(contentDiv);
    }

    private CodeLanguage GetLanguage(string? fileName)
    {
        if (Language.HasValue)
            return Language.Value;

        var extension = fileName?[(fileName.LastIndexOf('.') + 1)..];
        if (Enum.TryParse<CodeLanguage>(extension, ignoreCase: true, out var lang))
            return lang;
        return extension?.ToLowerInvariant() switch
        {
            "ps1" => CodeLanguage.PowerShell,
            "js" => CodeLanguage.JavaScript,
            "cs" => CodeLanguage.Csharp,
            "sh" => CodeLanguage.Shell,
            "md" => CodeLanguage.Markdown,
            "ts" => CodeLanguage.TypeScript,
            "make" => CodeLanguage.MakeFile,
            "kt" => CodeLanguage.Kotlin,
            "kts" => CodeLanguage.Kotlin,
            _ => CodeLanguage.PlainText
        };
    }
}