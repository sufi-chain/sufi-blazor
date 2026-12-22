using System.Globalization;
using Bunit;
using Bunit.JSInterop;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Localization;
using SufiChain.SufiBlazor.Components.Builder;
using SufiChain.SufiBlazor.Localization;
using Xunit;

namespace SufiChain.SufiBlazor.Tests.Components.Builder;

file class BuilderStubStringLocalizer : IStringLocalizer<SufiBlazorResource>
{
    public LocalizedString this[string name] => new(name, name);
    public LocalizedString this[string name, params object[] arguments] =>
        new(name, string.Format(CultureInfo.InvariantCulture, name, arguments));
    public IEnumerable<LocalizedString> GetAllStrings(bool includeParentCultures) => Array.Empty<LocalizedString>();
}

public class SbBuilderChromeTests : BunitContext
{
    public SbBuilderChromeTests()
    {
        Services.AddSingleton<IStringLocalizer<SufiBlazorResource>>(new BuilderStubStringLocalizer());
        JSInterop.Mode = JSRuntimeMode.Loose;
    }

    [Fact]
    public void AddButton_UsesLocalizedAriaLabelByDefault()
    {
        var cut = Render<SbAddButton>();

        Assert.Equal("AddItem", cut.Find(".sb-add-button").GetAttribute("aria-label"));
    }

    [Fact]
    public void DropZone_UsesLocalizedPlaceholderByDefault()
    {
        var cut = Render<SbDropZone>();

        Assert.Contains("DragItemsHere", cut.Markup);
    }

    [Fact]
    public void DragHandle_UsesLocalizedAriaLabelByDefault()
    {
        var cut = Render<SbDragHandle>();

        Assert.Equal("DragToReorder", cut.Find(".sb-drag-handle").GetAttribute("aria-label"));
    }

    [Fact]
    public void InspectorPanel_UsesLocalizedTitleAndToggleLabel()
    {
        var cut = Render<SbInspectorPanel>();

        Assert.Contains("Properties", cut.Find(".sb-inspector-panel__title").TextContent);
        Assert.Equal("Collapse", cut.Find(".sb-inspector-panel__toggle").GetAttribute("aria-label"));
    }

    [Fact]
    public void SplitPane_WritesInvariantPercentages()
    {
        var previous = CultureInfo.CurrentCulture;
        try
        {
            CultureInfo.CurrentCulture = CultureInfo.GetCultureInfo("fa-IR");
            var cut = Render<SbSplitPane>(p => p.Add(x => x.SplitPosition, 33.5));

            Assert.Contains("33.5%", cut.Find(".sb-split-pane__panel--first").GetAttribute("style"));
        }
        finally
        {
            CultureInfo.CurrentCulture = previous;
        }
    }
}
