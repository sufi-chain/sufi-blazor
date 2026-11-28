using Xunit;

namespace SufiChain.SufiBlazor.Tests.Components;

public class ReducedMotionTests
{
    [Fact]
    public void ReducedMotion_GlobalRule_ResetsDurationTokens()
    {
        var css = File.ReadAllText(Find("src/SufiChain.SufiBlazor/wwwroot/sufiblazor.css"));
        var start = css.LastIndexOf("@media (prefers-reduced-motion: reduce)", StringComparison.Ordinal);
        Assert.True(start > 0);
        var block = css[start..];
        Assert.Contains("--sb-duration-fast: 0ms", block);
        Assert.Contains("--sb-duration-normal: 0ms", block);
        Assert.Contains("--sb-duration-slow: 0ms", block);
        Assert.Contains("transition-duration: 0.01ms !important", block);
    }

    [Fact]
    public void ReducedMotion_SpinnerOptOut_KeepsAnimation()
    {
        var css = File.ReadAllText(Find("src/SufiChain.SufiBlazor/wwwroot/sufiblazor.css"));
        var start = css.LastIndexOf(".sb-motion-essential", StringComparison.Ordinal);
        Assert.True(start > 0);
        var block = css[start..];
        Assert.Contains("animation-iteration-count: infinite !important", block);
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
