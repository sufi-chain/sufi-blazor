using Xunit;

namespace SufiChain.SufiBlazor.Tests.Components;

public class TouchTargetTests
{
    [Fact]
    public void NarrowViewport_RaisesButtonsTabsAndSelects_AndWrapsGridCells()
    {
        var css = File.ReadAllText(Find("src/SufiChain.SufiBlazor/wwwroot/sufiblazor.css"));
        var start = css.LastIndexOf("@media (max-width: 500px)", StringComparison.Ordinal);
        Assert.True(start > 0);
        var block = css[start..];
        Assert.Contains(".sb-button--sm", block);
        Assert.Contains(".sb-button--md", block);
        Assert.Contains(".sb-tabs__tab", block);
        Assert.Contains(".sb-select-trigger", block);
        Assert.Contains("min-height: var(--sb-touch-target, 44px)", block);
        Assert.Contains(".sb-datagrid__cell", block);
        Assert.Contains(".sb-badge", block);
        Assert.Contains("overflow-wrap: anywhere", block);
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
