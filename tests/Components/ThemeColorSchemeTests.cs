using Xunit;

namespace SufiChain.SufiBlazor.Tests.Components;

public class ThemeColorSchemeTests
{
    [Fact]
    public void ExplicitLightDocument_UsesLightColorScheme()
    {
        var css = File.ReadAllText(Find("src/SufiChain.SufiBlazor/wwwroot/sufiblazor.css"));
        var start = css.IndexOf("html.sufi-theme-light,", StringComparison.Ordinal);
        Assert.True(start > 0);
        var block = css[start..css.IndexOf('}', start)];
        Assert.Contains("color-scheme: light !important", block);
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

        throw new FileNotFoundException(relative);
    }
}
