using System.Globalization;
using Microsoft.AspNetCore.Components;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Localization;
using Bunit;
using Bunit.JSInterop;
using SufiChain.SufiBlazor.Components.Forms;
using SufiChain.SufiBlazor.Localization;
using Xunit;

namespace SufiChain.SufiBlazor.Tests.Components.Forms;

file class StubStringLocalizer : IStringLocalizer<SufiBlazorResource>
{
    public LocalizedString this[string name] => new(name, name);
    public LocalizedString this[string name, params object[] arguments] => new(name, string.Format(CultureInfo.InvariantCulture, name, arguments));
    public IEnumerable<LocalizedString> GetAllStrings(bool includeParentCultures) => Array.Empty<LocalizedString>();
}

public class SbSelectTests : BunitContext
{
    public SbSelectTests()
    {
        Services.AddSingleton<IStringLocalizer<SufiBlazorResource>>(new StubStringLocalizer());
        JSInterop.Mode = JSRuntimeMode.Loose;
    }

    private static List<SelectTestItem> CreateItems(int count)
    {
        return Enumerable.Range(1, count)
            .Select(i => new SelectTestItem { Id = i, Name = $"Item {i}" })
            .ToList();
    }

    private IRenderedComponent<SbSelect<SelectTestItem, int>> RenderSelect(
        Action<ComponentParameterCollectionBuilder<SbSelect<SelectTestItem, int>>>? configure = null)
    {
        var items = CreateItems(5);
        return Render<SbSelect<SelectTestItem, int>>(p =>
        {
            p.Add(x => x.Items, items)
                .Add(x => x.TextField, (Func<SelectTestItem, string>)(item => item.Name))
                .Add(x => x.ValueField, (Func<SelectTestItem, int>)(item => item.Id));
            configure?.Invoke(p);
        });
    }

    [Fact]
    public void RendersSelectStructure()
    {
        // Arrange & Act
        var cut = RenderSelect();

        // Assert
        var anchor = cut.Find(".sb-select-anchor");
        Assert.NotNull(anchor);
        Assert.NotNull(cut.Find(".sb-select-trigger"));
    }

    [Fact]
    public void AppliesClassParameter()
    {
        var cut = RenderSelect(p => p.Add(x => x.Class, "country-select"));

        Assert.Contains("country-select", cut.Find(".sb-select-anchor").ClassList);
    }

    [Fact]
    public void RendersLabelWhenProvided()
    {
        // Arrange & Act
        var cut = RenderSelect(p => p
            .Add(x => x.Label, "Country")
            .Add(x => x.Id, "country"));

        // Assert
        var label = cut.Find(".sb-select__label");
        Assert.NotNull(label);
        Assert.Contains("Country", label.TextContent);
    }

    [Fact]
    public void DoesNotRenderLabelWhenEmpty()
    {
        // Arrange & Act
        var cut = RenderSelect();

        // Assert
        Assert.Empty(cut.FindAll(".sb-select__label"));
    }

    [Fact]
    public void RendersRequiredAsteriskWhenRequired()
    {
        // Arrange & Act
        var cut = RenderSelect(p => p
            .Add(x => x.Label, "Option")
            .Add(x => x.Required, true));

        // Assert
        var required = cut.Find(".sb-select__required");
        Assert.NotNull(required);
        Assert.Contains("*", required.TextContent);
    }

    [Fact]
    public void RendersPlaceholderWhenNoValue()
    {
        // Arrange & Act
        var cut = RenderSelect();

        // Assert - StubStringLocalizer returns key as value
        var placeholder = cut.Find(".sb-select-trigger__placeholder");
        Assert.NotNull(placeholder);
        Assert.Equal("Select_Placeholder", placeholder.TextContent);
    }

    [Fact]
    public void RendersCustomPlaceholderWhenProvided()
    {
        // Arrange & Act
        var cut = RenderSelect(p => p.Add(x => x.Placeholder, "Choose an option..."));

        // Assert
        var placeholder = cut.Find(".sb-select-trigger__placeholder");
        Assert.NotNull(placeholder);
        Assert.Contains("Choose an option...", placeholder.TextContent);
    }

    [Fact]
    public void DisplaysValueWhenValueSet()
    {
        // Arrange
        var items = CreateItems(3);

        // Act
        var cut = Render<SbSelect<SelectTestItem, int>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.Value, 2)
            .Add(x => x.TextField, (Func<SelectTestItem, string>)(item => item.Name))
            .Add(x => x.ValueField, (Func<SelectTestItem, int>)(item => item.Id)));

        // Assert
        var valueSpan = cut.Find(".sb-select-trigger__value");
        Assert.NotNull(valueSpan);
        Assert.Contains("Item 2", valueSpan.TextContent);
    }

    [Fact]
    public void ButtonIsDisabledWhenDisabledTrue()
    {
        // Arrange & Act
        var cut = RenderSelect(p => p.Add(x => x.Disabled, true));

        // Assert
        var trigger = cut.Find(".sb-select-trigger__main");
        Assert.NotNull(trigger.GetAttribute("disabled"));
    }

    [Fact]
    public async Task OpensDropdownWhenTriggerClicked()
    {
        // Arrange
        var cut = RenderSelect();

        // Act
        var trigger = cut.Find(".sb-select-trigger__main");
        await cut.InvokeAsync(() => trigger!.Click());

        // Assert
        Assert.NotNull(cut.Find(".sb-select-dropdown"));
        var options = cut.Find(".sb-select-options");
        Assert.Equal("listbox", options.GetAttribute("role"));
    }

    [Fact]
    public async Task ShowsOptionsWhenOpen()
    {
        // Arrange
        var cut = RenderSelect();

        // Act
        await cut.InvokeAsync(() => cut.Find(".sb-select-trigger__main")!.Click());

        // Assert
        var options = cut.FindAll(".sb-select-option");
        Assert.Equal(5, options.Count);
        Assert.Contains(options, o => o.TextContent.Contains("Item 1"));
    }

    [Fact]
    public async Task InvokesValueChangedWhenOptionClicked()
    {
        // Arrange - use string to avoid nullable value type EventCallback overload issues
        string? received = null;
        var items = new List<SelectTestItem> { new() { Id = 1, Name = "A" }, new() { Id = 2, Name = "B" } };
        var cut = Render<SbSelect<SelectTestItem, string>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.TextField, (Func<SelectTestItem, string>)(i => i.Name))
            .Add(x => x.ValueField, (Func<SelectTestItem, string>)(i => i.Name))
            .Add(x => x.ValueChanged, EventCallback.Factory.Create<string?>(this, v => received = v)));

        // Act
        await cut.InvokeAsync(() => cut.Find(".sb-select-trigger__main")!.Click());
        var option = cut.FindAll(".sb-select-option").First(o => o.TextContent.Contains("B"));
        await cut.InvokeAsync(() => option!.Click());

        // Assert
        Assert.Equal("B", received);
    }

    [Fact]
    public async Task RendersSearchInputWhenSearchable()
    {
        // Arrange & Act
        var cut = RenderSelect(p => p.Add(x => x.Searchable, true));
        await cut.InvokeAsync(() => cut.Find(".sb-select-trigger__main")!.Click());

        // Assert
        var searchInput = cut.Find(".sb-select-search__input");
        Assert.NotNull(searchInput);
        Assert.Equal("Search_Placeholder", searchInput.GetAttribute("placeholder"));
    }

    [Fact]
    public async Task FiltersOptionsWhenSearching()
    {
        // Arrange
        var cut = RenderSelect(p => p.Add(x => x.Searchable, true));
        await cut.InvokeAsync(() => cut.Find(".sb-select-trigger__main")!.Click());

        // Act
        var searchInput = cut.Find(".sb-select-search__input");
        await cut.InvokeAsync(() => searchInput!.Input("Item 2"));

        // Assert
        var options = cut.FindAll(".sb-select-option");
        Assert.Single(options);
        Assert.Contains("Item 2", options[0].TextContent);
    }

    [Fact]
    public async Task RapidSearchInputPreservesCompleteBrowserValue()
    {
        var cut = RenderSelect(p => p.Add(x => x.Searchable, true));
        await cut.InvokeAsync(() => cut.Find(".sb-select-trigger__main").Click());

        var searchInput = cut.Find(".sb-select-search__input");
        searchInput.Input("I");
        searchInput.Input("It");
        searchInput.Input("Item");
        searchInput.Input("Item 2");

        Assert.Equal("Item 2", cut.Find(".sb-select-search__input").GetAttribute("value"));
        Assert.Single(cut.FindAll(".sb-select-option"));
    }

    [Fact]
    public async Task ShowsNoResultsWhenSearchHasNoMatch()
    {
        // Arrange
        var cut = RenderSelect(p => p.Add(x => x.Searchable, true));
        await cut.InvokeAsync(() => cut.Find(".sb-select-trigger__main")!.Click());

        // Act
        var searchInput = cut.Find(".sb-select-search__input");
        await cut.InvokeAsync(() => searchInput!.Input("xyznonexistent"));

        // Assert
        var empty = cut.Find(".sb-select-empty");
        Assert.NotNull(empty);
        Assert.Contains("NoResultsFound", empty.TextContent);
    }

    [Fact]
    public async Task SelectedOptionHasSelectedClass()
    {
        // Arrange
        var cut = RenderSelect(p => p.Add(x => x.Value, 2));

        // Act
        await cut.InvokeAsync(() => cut.Find(".sb-select-trigger__main")!.Click());

        // Assert
        var options = cut.FindAll(".sb-select-option");
        var selectedOption = options.FirstOrDefault(o => o.ClassList.Contains("sb-select-option--selected"));
        Assert.NotNull(selectedOption);
        Assert.Contains("Item 2", selectedOption.TextContent);
    }

    [Fact]
    public void DisplaysItemTemplateInTriggerWhenSet()
    {
        // Arrange
        var items = CreateItems(3);

        // Act
        var cut = Render<SbSelect<SelectTestItem, int>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.Value, 2)
            .Add(x => x.TextField, (Func<SelectTestItem, string>)(item => item.Name))
            .Add(x => x.ValueField, (Func<SelectTestItem, int>)(item => item.Id))
            .Add(x => x.ItemTemplate, (RenderFragment<SelectTestItem>)(item => builder =>
                builder.AddContent(0, $"Localized {item.Name}"))));

        // Assert
        var valueSpan = cut.Find(".sb-select-trigger__value");
        Assert.NotNull(valueSpan);
        Assert.Contains("Localized Item 2", valueSpan.TextContent);
    }

    [Fact]
    public async Task MenuFooterRendersInsideTheOpenMenu()
    {
        var cut = Render<SbSelect<SelectTestItem, int>>(p => p
            .Add(x => x.Items, CreateItems(1))
            .Add(x => x.TextField, (Func<SelectTestItem, string>)(item => item.Name))
            .Add(x => x.ValueField, (Func<SelectTestItem, int>)(item => item.Id))
            .Add(x => x.MenuFooter, (RenderFragment)(builder => builder.AddContent(0, "Refresh models"))));

        await cut.InvokeAsync(() => cut.Find(".sb-select-trigger__main").Click());

        Assert.Contains("Refresh models", cut.Find(".sb-select-menu-footer").TextContent);
    }

    [Fact]
    public async Task DisabledItemCannotBeSelected()
    {
        var cut = RenderSelect(p => p
            .Add(x => x.Value, 1)
            .Add(x => x.ItemDisabled, (Func<SelectTestItem, bool>)(item => item.Id == 2)));

        await cut.InvokeAsync(() => cut.Find(".sb-select-trigger__main").Click());
        var disabled = cut.FindAll(".sb-select-option--disabled").Single();

        Assert.NotNull(disabled.GetAttribute("disabled"));
        Assert.Contains("Item 1", cut.Find(".sb-select-trigger__value").TextContent);
    }

    [Fact]
    public void TriggerHasAriaAttributes()
    {
        // Arrange & Act
        var cut = RenderSelect(p => p.Add(x => x.Id, "select-id"));

        // Assert
        var trigger = cut.Find(".sb-select-trigger__main");
        Assert.Equal("listbox", trigger.GetAttribute("aria-haspopup"));
        Assert.Equal("select-id", trigger.Id);
        Assert.Equal("select-id-value", trigger.GetAttribute("aria-labelledby"));
        Assert.NotNull(cut.Find("#select-id-value"));
    }

    private IRenderedComponent<SbSelect<SelectTestItem, int>> RenderLargeSelect(
        int count,
        Action<ComponentParameterCollectionBuilder<SbSelect<SelectTestItem, int>>> configure)
    {
        var items = CreateItems(count);
        return Render<SbSelect<SelectTestItem, int>>(p =>
        {
            p.Add(x => x.Items, items)
                .Add(x => x.TextField, (Func<SelectTestItem, string>)(item => item.Name))
                .Add(x => x.ValueField, (Func<SelectTestItem, int>)(item => item.Id))
                .Add(x => x.Searchable, true);
            configure(p);
        });
    }

    [Fact]
    public async Task VirtualizedSelectDoesNotRenderEveryOption()
    {
        var cut = RenderLargeSelect(600, p => p.Add(x => x.Virtualize, true));
        await cut.InvokeAsync(() => cut.Find(".sb-select-trigger__main").Click());

        Assert.NotNull(cut.Find(".sb-select-options"));
        Assert.True(cut.FindAll(".sb-select-option").Count < 600);
    }

    [Fact]
    public async Task NonVirtualizedSelectRendersEveryOption()
    {
        var cut = RenderLargeSelect(60, _ => { });
        await cut.InvokeAsync(() => cut.Find(".sb-select-trigger__main").Click());

        Assert.Equal(60, cut.FindAll(".sb-select-option").Count);
    }

    [Fact]
    public async Task ClientFilterDebounceAppliesFilterAfterDelay()
    {
        var cut = RenderLargeSelect(30, p => p.Add(x => x.ClientFilterDebounceMs, 150));
        await cut.InvokeAsync(() => cut.Find(".sb-select-trigger__main").Click());

        cut.Find(".sb-select-search__input").Input("Item 17");

        // The typed text shows at once; the list filters after the debounce.
        Assert.Equal("Item 17", cut.Find(".sb-select-search__input").GetAttribute("value"));
        cut.WaitForAssertion(() =>
        {
            var options = cut.FindAll(".sb-select-option");
            Assert.Single(options);
            Assert.Contains("Item 17", options[0].TextContent);
        }, TimeSpan.FromSeconds(3));
    }

    [Fact]
    public async Task ClientFilterMatchesTrimmedTerm()
    {
        var cut = RenderLargeSelect(30, _ => { });
        await cut.InvokeAsync(() => cut.Find(".sb-select-trigger__main").Click());

        cut.Find(".sb-select-search__input").Input("  Item 23 ");

        Assert.Single(cut.FindAll(".sb-select-option"));
    }

    private class SelectTestItem
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
    }
}
