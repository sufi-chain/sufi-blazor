using Xunit;

namespace SufiChain.SufiBlazor.Tests.Components.Data;

public class SbPaginationAriaTests
{
    [Fact]
    public void SbPagination_AriaLabel_IsLocalized()
    {
        var source = File.ReadAllText(Find("src/SufiChain.SufiBlazor/Components/Data/SbPagination.razor"));
        Assert.Contains("L[\"Pagination\"]", source);
        Assert.DoesNotContain("aria-label=\"Pagination\"", source);
        var resx = File.ReadAllText(Find("src/SufiChain.SufiBlazor/Localization/SufiBlazorResource.fa.resx"));
        Assert.Contains("name=\"Pagination\"", resx);
        Assert.Contains("صفحه‌بندی", resx);
    }

    private static string Find(string relative)
    {
        var dir = new DirectoryInfo(AppContext.BaseDirectory);
        while (dir != null)
        {
            var candidate = Path.Combine(dir.FullName, relative);
            if (File.Exists(candidate))
            {
                return candidate;
            }

            dir = dir.Parent;
        }

        throw new DirectoryNotFoundException(relative);
    }
}
