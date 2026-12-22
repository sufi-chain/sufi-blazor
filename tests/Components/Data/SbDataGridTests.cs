using System.Globalization;
using Microsoft.AspNetCore.Components;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Localization;
using Bunit;
using Bunit.JSInterop;
using SufiChain.SufiBlazor.Components.Data;
using SufiChain.SufiBlazor.Contracts.Data;
using SufiChain.SufiBlazor.Localization;
using Xunit;

namespace SufiChain.SufiBlazor.Tests.Components.Data;

/// <summary>
/// Stub localizer that returns the key as the value (for testing).
/// </summary>
file class StubStringLocalizer : IStringLocalizer<SufiBlazorResource>
{
    private static readonly Dictionary<string, string> Values = new(StringComparer.Ordinal)
    {
        ["NoDataAvailable"] = "No data available",
        ["Loading"] = "Loading…",
        ["DataLoadFailed"] = "The list couldn't be loaded.",
        ["Retry"] = "Try again",
        ["SelectRow"] = "Select row {0}",
        ["SelectAllRows"] = "Select all rows"
    };

    public LocalizedString this[string name]
    {
        get
        {
            if (Values.TryGetValue(name, out var value))
            {
                return new LocalizedString(name, value, resourceNotFound: false);
            }

            return new LocalizedString(name, name, resourceNotFound: true);
        }
    }

    public LocalizedString this[string name, params object[] arguments] =>
        new(name, string.Format(CultureInfo.InvariantCulture, this[name].Value, arguments));
    public IEnumerable<LocalizedString> GetAllStrings(bool includeParentCultures) => Array.Empty<LocalizedString>();
}

public class SbDataGridTests : BunitContext
{
    public SbDataGridTests()
    {
        JSInterop.Mode = JSRuntimeMode.Loose;
        JSInterop.SetupVoid("SufiBlazor.clickAway.unregister", _ => true);
        JSInterop.SetupVoid("SufiBlazor.clickAway.register", _ => true);
        JSInterop.Setup<bool>("SufiBlazor.viewport.watchCompact", _ => true).SetResult(false);
        JSInterop.SetupVoid("SufiBlazor.viewport.unwatchCompact", _ => true);
        JSInterop.Setup<bool>("SufiBlazor.select.shouldFlipUp", _ => true).SetResult(false);
        Services.AddSingleton<IStringLocalizer<SufiBlazorResource>>(new StubStringLocalizer());
    }

    private static List<TestItem> CreateTestItems(int count)
    {
        return Enumerable.Range(1, count)
            .Select(i => new TestItem { Id = i, Name = $"Item {i}", Value = i * 10 })
            .ToList();
    }

    private static RenderFragment ColumnsTemplate => builder =>
    {
        builder.OpenComponent<SbColumn<TestItem>>(0);
        builder.AddAttribute(1, "Field", "Name");
        builder.AddAttribute(2, "Title", "Name");
        builder.CloseComponent();
        builder.OpenComponent<SbColumn<TestItem>>(3);
        builder.AddAttribute(4, "Field", "Value");
        builder.AddAttribute(5, "Title", "Value");
        builder.AddAttribute(6, "FieldType", typeof(int));
        builder.CloseComponent();
    };

    private static RenderFragment SortableColumnsTemplate => builder =>
    {
        builder.OpenComponent<SbColumn<TestItem>>(0);
        builder.AddAttribute(1, "Field", "Name");
        builder.AddAttribute(2, "Title", "Name");
        builder.AddAttribute(3, "Sortable", true);
        builder.CloseComponent();
        builder.OpenComponent<SbColumn<TestItem>>(4);
        builder.AddAttribute(5, "Field", "Value");
        builder.AddAttribute(6, "Title", "Value");
        builder.AddAttribute(7, "FieldType", typeof(int));
        builder.AddAttribute(8, "Sortable", true);
        builder.CloseComponent();
    };

    private IRenderedComponent<SbDataGrid<TestItem>> RenderDataGrid(
        List<TestItem>? items = null,
        Action<ComponentParameterCollectionBuilder<SbDataGrid<TestItem>>>? configure = null)
    {
        items ??= CreateTestItems(3);
        return Render<SbDataGrid<TestItem>>(p =>
        {
            p.Add(x => x.Items, items)
                .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
                .Add(x => x.ShowPagination, false)
                .Add(x => x.ShowColumnFilters, false)
                .AddChildContent(ColumnsTemplate);
            configure?.Invoke(p);
        });
    }

    [Fact]
    public void RendersGridWithTableStructure()
    {
        // Arrange & Act
        var cut = RenderDataGrid();

        // Assert
        var grid = cut.Find(".sb-datagrid");
        Assert.NotNull(grid);
        Assert.NotNull(cut.Find("table.sb-datagrid__table"));
        Assert.NotNull(cut.Find("thead.sb-datagrid__header"));
        Assert.NotNull(cut.Find("tbody.sb-datagrid__body"));
    }

    [Fact]
    public void RendersColumnHeaders()
    {
        // Arrange & Act
        var cut = RenderDataGrid();

        // Assert
        Assert.Contains("Name", cut.Markup);
        Assert.Contains("Value", cut.Markup);
    }

    [Fact]
    public void RendersDataRows()
    {
        // Arrange
        var items = CreateTestItems(2);

        // Act
        var cut = RenderDataGrid(items);

        // Assert
        Assert.Contains("Item 1", cut.Markup);
        Assert.Contains("Item 2", cut.Markup);
        Assert.Contains("10", cut.Markup);
        Assert.Contains("20", cut.Markup);
    }

    [Fact]
    public void RendersEmptyStateWhenNoItems()
    {
        // Arrange & Act
        var cut = RenderDataGrid(new List<TestItem>());

        // Assert
        Assert.Contains("No data available", cut.Markup);
    }

    [Fact]
    public async Task ServerRefreshPaintsTheFilteredRowsWithoutAnotherParentRender()
    {
        var rows = new List<TestItem> { new() { Id = 1, Name = "Alpha", Value = 1 } };
        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.ItemsProvider, _ => Task.FromResult(new SbDataResponse<TestItem>(rows.ToList(), rows.Count)))
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .AddChildContent(ColumnsTemplate));

        cut.WaitForState(() => cut.Markup.Contains("Alpha"));
        rows.Clear();
        rows.Add(new() { Id = 2, Name = "Filtered", Value = 2 });

        await cut.InvokeAsync(() => cut.Instance.RefreshFromFirstPageAsync());

        Assert.Contains("Filtered", cut.Markup);
        Assert.DoesNotContain("Alpha", cut.Markup);
    }

    [Fact]
    public async Task A_new_server_load_clears_the_previous_rows_and_cancels_the_older_request()
    {
        var phase = 0;
        var slowStarted = false;
        var slow = new TaskCompletionSource<SbDataResponse<TestItem>>(TaskCreationOptions.RunContinuationsAsynchronously);
        CancellationToken slowToken = default;
        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.ItemsProvider, (Func<SbDataRequest, Task<SbDataResponse<TestItem>>>)(request =>
            {
                if (phase == 0)
                {
                    return Task.FromResult(new SbDataResponse<TestItem>(
                        new List<TestItem> { new() { Id = 1, Name = "Stale", Value = 1 } },
                        1));
                }

                if (phase == 1)
                {
                    slowToken = request.CancellationToken;
                    slowStarted = true;
                    return slow.Task;
                }

                return Task.FromResult(new SbDataResponse<TestItem>(
                    new List<TestItem> { new() { Id = 2, Name = "Fresh", Value = 2 } },
                    1));
            }))
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .AddChildContent(ColumnsTemplate));

        cut.WaitForState(() => cut.Markup.Contains("Stale"));
        phase = 1;
        var pending = cut.InvokeAsync(() => cut.Instance.RefreshDataAsync());
        cut.WaitForState(() => slowStarted && !cut.Markup.Contains("Stale"));

        phase = 2;
        await cut.InvokeAsync(() => cut.Instance.RefreshDataAsync());
        Assert.True(slowToken.IsCancellationRequested);
        slow.TrySetResult(new SbDataResponse<TestItem>(
            new List<TestItem> { new() { Id = 3, Name = "Late", Value = 3 } },
            1));
        await pending;
        Assert.Contains("Fresh", cut.Markup);
        Assert.DoesNotContain("Stale", cut.Markup);
        Assert.DoesNotContain("Late", cut.Markup);
    }

    [Fact]
    public void ServerProviderExceptionStaysOnTheGridInsteadOfFailingRender()
    {
        // A thrown ItemsProvider used to escape OnAfterRenderAsync and drop the circuit.
        // The grid must stay rendered and must not report an empty data set.
        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.ItemsProvider, _ => Task.FromException<SbDataResponse<TestItem>>(
                new InvalidOperationException("store unavailable")))
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .AddChildContent(ColumnsTemplate));

        cut.WaitForState(() => cut.Markup.Contains("couldn't be loaded"));
        Assert.Contains("sb-datagrid__row--load-failed", cut.Markup);
        Assert.DoesNotContain("No data available", cut.Markup);
        Assert.DoesNotContain("store unavailable", cut.Markup);
    }

    [Fact]
    public void ServerProviderObjectDisposedClearsBusyStateInsteadOfEndlessSkeletons()
    {
        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.ItemsProvider, _ => Task.FromException<SbDataResponse<TestItem>>(
                new ObjectDisposedException("scope")))
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .AddChildContent(ColumnsTemplate));

        cut.WaitForState(
            () => !cut.Markup.Contains("sb-datagrid__row--skeleton"),
            TimeSpan.FromSeconds(2));
        Assert.DoesNotContain("sb-datagrid__row--skeleton", cut.Markup);
    }

    [Fact]
    public void RendersRowsWhenItemsArriveAfterEmptyFirstRender()
    {
        // Reproduces the Hooshvares/MCP-tools race: first render binds empty Items while
        // the page is still loading; later Items swap must paint without a topbar click.
        var empty = new List<TestItem>();
        var loaded = CreateTestItems(2);

        var cut = RenderDataGrid(empty);
        Assert.Contains("No data available", cut.Markup);

        cut.Render(p => p
            .Add(x => x.Items, loaded)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnFilters, false)
            .AddChildContent(ColumnsTemplate));

        Assert.Contains("Item 1", cut.Markup);
        Assert.Contains("Item 2", cut.Markup);
        Assert.DoesNotContain("No data available", cut.Markup);
    }

    [Fact]
    public void RendersRowsWhenItemsSwapDuringLoadingFlagToggle()
    {
        // MCP tools pattern: Loading true with empty list, then Loading false with a new list.
        var empty = new List<TestItem>();
        var loaded = CreateTestItems(3);

        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, empty)
            .Add(x => x.Loading, true)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnFilters, false)
            .AddChildContent(ColumnsTemplate));

        cut.Render(p => p
            .Add(x => x.Items, loaded)
            .Add(x => x.Loading, false)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnFilters, false)
            .AddChildContent(ColumnsTemplate));

        Assert.Contains("Item 1", cut.Markup);
        Assert.Contains("Item 3", cut.Markup);
        Assert.DoesNotContain("No data available", cut.Markup);
    }

    [Fact]
    public void RendersEmptyStateWhenItemsIsNull()
    {
        // Arrange & Act
        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, (IEnumerable<TestItem>?)null)
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnFilters, false)
            .AddChildContent(ColumnsTemplate));

        // Assert
        Assert.Contains("No data available", cut.Markup);
    }

    [Fact]
    public void RendersCustomEmptyTemplate()
    {
        // Arrange & Act
        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, new List<TestItem>())
            .Add(x => x.ShowPagination, false)
            .Add(x => x.EmptyTemplate, ec => ec.AddMarkupContent(0, "<span class=\"custom-empty\">No items found</span>"))
            .AddChildContent(ColumnsTemplate));

        // Assert
        var empty = cut.Find(".custom-empty");
        Assert.NotNull(empty);
        Assert.Contains("No items found", empty.TextContent);
    }

    [Fact]
    public void ShowsLoadingState()
    {
        // Arrange & Act
        var cut = RenderDataGrid(configure: p => p.Add(x => x.Loading, true));

        // Assert
        cut.WaitForState(() => cut.FindAll(".sb-datagrid__loading").Count == 1, TimeSpan.FromSeconds(2));
        Assert.Contains("Loading…", cut.Markup);
        Assert.DoesNotContain("Loading...", cut.Markup);
        Assert.Null(cut.Find(".sb-datagrid").GetAttribute("aria-busy"));
        Assert.Equal("true", cut.Find("table.sb-datagrid__table").GetAttribute("aria-busy"));
        BusyAncestorAssertions.AssertNoBusyAncestor(cut.Find("[role='status']"));
    }

    [Fact]
    public void LoadingHidesEmptyStateUntilTheLoadFinishes()
    {
        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, new List<TestItem>())
            .Add(x => x.Loading, true)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnFilters, false)
            .AddChildContent(ColumnsTemplate));

        cut.WaitForState(() => cut.Markup.Contains("sb-datagrid__row--skeleton"), TimeSpan.FromSeconds(2));
        // Busy chrome (and the Loading… status text) is delayed; wait for it before asserting.
        cut.WaitForState(() => cut.Markup.Contains("Loading…"), TimeSpan.FromSeconds(2));
        Assert.DoesNotContain("No data available", cut.Markup);
        Assert.DoesNotContain("Loading...", cut.Markup);
        Assert.Equal("true", cut.Find("table.sb-datagrid__table").GetAttribute("aria-busy"));
        Assert.Null(cut.Find("table.sb-datagrid__table").GetAttribute("aria-rowcount"));

        cut.Render(p => p
            .Add(x => x.Items, new List<TestItem>())
            .Add(x => x.Loading, false)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnFilters, false)
            .AddChildContent(ColumnsTemplate));

        cut.WaitForState(() => cut.Markup.Contains("No data available"), TimeSpan.FromSeconds(2));
        Assert.DoesNotContain("Loading…", cut.Markup);
        Assert.Equal("false", cut.Find("table.sb-datagrid__table").GetAttribute("aria-busy"));
    }

    [Fact]
    public void CardLayoutLoadingHidesEmptyState()
    {
        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, new List<TestItem>())
            .Add(x => x.Loading, true)
            .Add(x => x.CardLayout, SbDataGridCardLayout.Always)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .AddChildContent(ColumnsTemplate));

        cut.WaitForState(() => cut.Markup.Contains("sb-loading-skeleton__cards"), TimeSpan.FromSeconds(2));
        Assert.DoesNotContain("No data available", cut.Markup);
        Assert.Equal("true", cut.Find(".sb-datagrid__cards").GetAttribute("aria-busy"));

        cut.Render(p => p
            .Add(x => x.Items, new List<TestItem>())
            .Add(x => x.Loading, false)
            .Add(x => x.CardLayout, SbDataGridCardLayout.Always)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .AddChildContent(ColumnsTemplate));

        cut.WaitForState(() => cut.Markup.Contains("No data available"), TimeSpan.FromSeconds(2));
        Assert.Equal("false", cut.Find(".sb-datagrid__cards").GetAttribute("aria-busy"));
    }

    [Fact]
    public void ClientLoadFailureShowsDataLoadFailedInsteadOfEmpty()
    {
        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, new List<TestItem>())
            .Add(x => x.LoadFailed, true)
            .Add(x => x.Loading, false)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .AddChildContent(ColumnsTemplate));

        Assert.Contains("couldn't be loaded", cut.Markup);
        Assert.Contains("Try again", cut.Markup);
        Assert.Contains("sb-datagrid__row--load-failed", cut.Markup);
        Assert.DoesNotContain("No data available", cut.Markup);
        Assert.Equal("false", cut.Find("table.sb-datagrid__table").GetAttribute("aria-busy"));
    }

    [Fact]
    public void SbDataGrid_FirstLoadCancelled_ShowsEmptyNotSkeleton()
    {
        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.ItemsProvider, _ => Task.FromCanceled<SbDataResponse<TestItem>>(new CancellationToken(true)))
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .AddChildContent(ColumnsTemplate));

        cut.WaitForState(() => cut.Markup.Contains("No data available"), TimeSpan.FromSeconds(2));
        Assert.Contains("No data available", cut.Markup);
        Assert.DoesNotContain("sb-datagrid__row--skeleton", cut.Markup);
        Assert.DoesNotContain("couldn't be loaded", cut.Markup);
        Assert.Equal("false", cut.Find("table.sb-datagrid__table").GetAttribute("aria-busy"));
    }

    [Fact]
    public void CancelledFirstServerLoadEndsEmptyInsteadOfStayingBusy()
    {
        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.ItemsProvider, _ => Task.FromCanceled<SbDataResponse<TestItem>>(new CancellationToken(true)))
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .AddChildContent(ColumnsTemplate));

        cut.WaitForState(() => cut.Markup.Contains("No data available"), TimeSpan.FromSeconds(2));
        Assert.Null(cut.Find(".sb-datagrid").GetAttribute("aria-busy"));
        Assert.Equal("false", cut.Find("table.sb-datagrid__table").GetAttribute("aria-busy"));
        Assert.Contains("No data available", cut.Markup);
        Assert.DoesNotContain("couldn't be loaded", cut.Markup);
        Assert.DoesNotContain("sb-datagrid__row--skeleton", cut.Markup);
    }

    [Fact]
    public void AppliesCustomClass()
    {
        // Arrange & Act
        var cut = RenderDataGrid(configure: p => p.Add(x => x.Class, "my-grid"));

        // Assert
        var grid = cut.Find(".sb-datagrid");
        Assert.Contains("my-grid", grid.ClassList);
    }

    [Fact]
    public void AppliesStripedClass()
    {
        // Arrange & Act
        var cut = RenderDataGrid(configure: p => p.Add(x => x.Striped, true));

        // Assert
        var grid = cut.Find(".sb-datagrid");
        Assert.Contains("sb-datagrid--striped", grid.ClassList);
    }

    [Fact]
    public void AppliesBorderedClass()
    {
        // Arrange & Act
        var cut = RenderDataGrid();

        // Assert
        var grid = cut.Find(".sb-datagrid");
        Assert.Contains("sb-datagrid--bordered", grid.ClassList);
    }

    [Fact]
    public void AppliesBorderlessWhenBorderedFalse()
    {
        // Arrange & Act
        var cut = RenderDataGrid(configure: p => p.Add(x => x.Bordered, false));

        // Assert
        var grid = cut.Find(".sb-datagrid");
        Assert.Contains("sb-datagrid--borderless", grid.ClassList);
    }

    [Fact]
    public void AppliesDensityCompact()
    {
        // Arrange & Act
        var cut = RenderDataGrid(configure: p => p.Add(x => x.Density, SbDataGridDensity.Compact));

        // Assert
        var grid = cut.Find(".sb-datagrid");
        Assert.Contains("sb-datagrid--density-compact", grid.ClassList);
    }

    [Fact]
    public void AppliesDensityComfortable()
    {
        // Arrange & Act
        var cut = RenderDataGrid(configure: p => p.Add(x => x.Density, SbDataGridDensity.Comfortable));

        // Assert
        var grid = cut.Find(".sb-datagrid");
        Assert.Contains("sb-datagrid--density-comfortable", grid.ClassList);
    }

    [Fact]
    public void SelectionCheckboxesUseAriaLabel()
    {
        var cut = RenderDataGrid(configure: p => p.Add(x => x.SelectionMode, SbSelectionMode.MultipleRows));

        var inputs = cut.FindAll(".sb-datagrid__cell--selection input[type='checkbox']");
        Assert.Equal(4, inputs.Count);
        Assert.All(inputs, input =>
        {
            Assert.False(string.IsNullOrWhiteSpace(input.GetAttribute("aria-label")));
            Assert.Null(input.GetAttribute("arialabel"));
        });
        Assert.Equal("Select all rows", inputs[0].GetAttribute("aria-label"));
        Assert.Equal("Select row 1", inputs[1].GetAttribute("aria-label"));
    }

    [Fact]
    public void RendersSelectionColumnWhenSelectionModeMultiple()
    {
        // Arrange & Act
        var cut = RenderDataGrid(configure: p => p.Add(x => x.SelectionMode, SbSelectionMode.MultipleRows));

        // Assert
        var header = cut.Find(".sb-datagrid__cell--selection");
        Assert.NotNull(header);
        Assert.NotNull(cut.Find("input[type=\"checkbox\"]"));
    }

    [Fact]
    public void RendersSelectionColumnWhenSelectionModeSingle()
    {
        // Arrange & Act
        var cut = RenderDataGrid(configure: p => p.Add(x => x.SelectionMode, SbSelectionMode.SingleRow));

        // Assert
        Assert.NotNull(cut.Find(".sb-datagrid__cell--selection"));
    }

    [Fact]
    public void DoesNotRenderSelectionColumnWhenSelectionModeNone()
    {
        // Arrange & Act
        var cut = RenderDataGrid();

        // Assert
        Assert.Empty(cut.FindAll(".sb-datagrid__cell--selection"));
    }

    [Fact]
    public void RendersPaginationWhenEnabledAndHasData()
    {
        // Arrange & Act - use separate render to avoid duplicate ShowPagination (base sets false)
        var items = CreateTestItems(5);
        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, true)
            .Add(x => x.TotalCount, 10)
            .Add(x => x.ShowColumnFilters, false)
            .AddChildContent(ColumnsTemplate));

        // Assert
        Assert.NotNull(cut.Find(".sb-datagrid__pagination"));
    }

    [Fact]
    public void HasAriaLabelWhenSet()
    {
        // Arrange & Act
        var cut = RenderDataGrid(configure: p => p.Add(x => x.AriaLabel, "Products grid"));

        // Assert
        var grid = cut.Find(".sb-datagrid");
        Assert.Equal("Products grid", grid.GetAttribute("aria-label"));
    }

    [Fact]
    public void UsesLocalizedAriaLabelByDefault()
    {
        var cut = RenderDataGrid();

        Assert.Equal("DataGrid", cut.Find(".sb-datagrid").GetAttribute("aria-label"));
    }

    [Fact]
    public void HasRoleApplication()
    {
        // Arrange & Act
        var cut = RenderDataGrid();

        // Assert
        var grid = cut.Find(".sb-datagrid");
        Assert.Equal("application", grid.GetAttribute("role"));
    }

    #region Sorting

    [Fact]
    public void RendersSortableHeaderWhenColumnSortable()
    {
        // Arrange & Act
        var cut = RenderDataGrid(configure: p => p.AddChildContent(SortableColumnsTemplate));

        // Assert
        var sortableHeader = cut.Find(".sb-datagrid__cell--sortable");
        Assert.NotNull(sortableHeader);
    }

    [Fact]
    public async Task InvokesOnSortChangedWhenSortableHeaderClicked()
    {
        // Arrange
        SbSort? capturedSort = null;
        var items = CreateTestItems(3);

        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnFilters, false)
            .Add(x => x.OnSortChanged, EventCallback.Factory.Create<SbSort?>(this, s => capturedSort = s))
            .AddChildContent(SortableColumnsTemplate));

        // Act - click Name column header (first sortable column)
        var nameHeader = cut.Find(".sb-datagrid__cell--sortable");
        await cut.InvokeAsync(() => nameHeader.Click());

        // Assert
        Assert.NotNull(capturedSort);
        Assert.Equal("Name", capturedSort!.Field);
        Assert.Equal(SbSortDirection.Ascending, capturedSort.Direction);
    }

    [Fact]
    public async Task SortsDataAscendingWhenHeaderClicked()
    {
        // Arrange - use items that have different sort orders: Zeta, Alpha, Beta
        var items = new List<TestItem>
        {
            new() { Id = 1, Name = "Zeta", Value = 10 },
            new() { Id = 2, Name = "Alpha", Value = 20 },
            new() { Id = 3, Name = "Beta", Value = 30 }
        };

        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnFilters, false)
            .AddChildContent(SortableColumnsTemplate));

        // Wait for initial render
        cut.WaitForState(() => cut.Markup.Contains("Zeta"));

        // Act - click Name header to sort ascending
        var nameHeader = cut.Find(".sb-datagrid__cell--sortable");
        await cut.InvokeAsync(() => nameHeader.Click());

        cut.WaitForState(() =>
        {
            var rows = cut.FindAll(".sb-datagrid__row:not(.sb-datagrid__row--empty) .sb-datagrid__cell");
            return rows.Count >= 2;
        });

        // Assert - first data row should be Alpha (ascending: Alpha, Beta, Zeta)
        var firstDataRow = cut.FindAll("tbody .sb-datagrid__row").FirstOrDefault();
        Assert.NotNull(firstDataRow);
        Assert.Contains("Alpha", firstDataRow.TextContent);
    }

    [Fact]
    public async Task SortsDataDescendingWhenHeaderClickedTwice()
    {
        // Arrange
        var items = new List<TestItem>
        {
            new() { Id = 1, Name = "Alpha", Value = 10 },
            new() { Id = 2, Name = "Beta", Value = 20 },
            new() { Id = 3, Name = "Zeta", Value = 30 }
        };

        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnFilters, false)
            .AddChildContent(SortableColumnsTemplate));

        cut.WaitForState(() => cut.Markup.Contains("Alpha"));

        var nameHeader = cut.Find(".sb-datagrid__cell--sortable");

        // Act - click once (ascending), then twice (descending)
        await cut.InvokeAsync(() => nameHeader.Click());
        await cut.InvokeAsync(() => nameHeader.Click());

        cut.WaitForState(() =>
        {
            var rows = cut.FindAll(".sb-datagrid__row:not(.sb-datagrid__row--empty)");
            return rows.Any(r => r.TextContent.Contains("Zeta"));
        });

        // Assert - first data row should be Zeta (descending: Zeta, Beta, Alpha)
        var firstDataRow = cut.FindAll("tbody .sb-datagrid__row").FirstOrDefault();
        Assert.NotNull(firstDataRow);
        Assert.Contains("Zeta", firstDataRow.TextContent);
    }

    #endregion

    #region Filtering

    [Fact]
    public async Task FiltersDataWhenSetFilterAsyncCalled()
    {
        // Arrange
        var items = CreateTestItems(5);

        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnFilters, false)
            .Add(x => x.ShowFilterBar, true)
            .AddChildContent(ColumnsTemplate));

        cut.WaitForState(() => cut.Markup.Contains("Item 1"));

        // Act - filter by Name equals "Item 2"
        await cut.InvokeAsync(async () =>
        {
            await cut.Instance.SetFilterAsync("Name", SbFilterOperator.Equals, "Item 2");
        });

        cut.WaitForState(() => cut.Markup.Contains("Item 2") && !cut.Markup.Contains("Item 1"));

        // Assert
        Assert.Contains("Item 2", cut.Markup);
        Assert.DoesNotContain("Item 1", cut.Markup);
        Assert.DoesNotContain("Item 3", cut.Markup);
    }

    [Fact]
    public async Task ShowsFilterBarWhenFilterActive()
    {
        // Arrange
        var items = CreateTestItems(3);

        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnFilters, false)
            .Add(x => x.ShowFilterBar, true)
            .AddChildContent(ColumnsTemplate));

        cut.WaitForState(() => cut.Markup.Contains("Item 1"));

        // Act
        await cut.InvokeAsync(async () =>
        {
            await cut.Instance.SetFilterAsync("Name", SbFilterOperator.Contains, "Item");
        });

        cut.WaitForState(() => cut.FindAll(".sb-datagrid__filter-bar").Count > 0);

        // Assert
        Assert.NotNull(cut.Find(".sb-datagrid__filter-bar"));
        Assert.Contains("Filters:", cut.Markup);
    }

    [Fact]
    public async Task ClearsFiltersWhenClearAllFiltersAsyncCalled()
    {
        // Arrange
        var items = CreateTestItems(3);

        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnFilters, false)
            .Add(x => x.ShowFilterBar, true)
            .AddChildContent(ColumnsTemplate));

        cut.WaitForState(() => cut.Markup.Contains("Item 1"));

        await cut.InvokeAsync(async () =>
        {
            await cut.Instance.SetFilterAsync("Name", SbFilterOperator.Equals, "Item 2");
        });

        cut.WaitForState(() => !cut.Markup.Contains("Item 1"));

        // Act
        await cut.InvokeAsync(async () =>
        {
            await cut.Instance.ClearAllFiltersAsync();
        });

        cut.WaitForState(() => cut.Markup.Contains("Item 1"));

        // Assert
        Assert.Contains("Item 1", cut.Markup);
        Assert.Contains("Item 2", cut.Markup);
        Assert.Contains("Item 3", cut.Markup);
    }

    [Fact]
    public async Task InvokesOnFiltersChangedWhenFilterSet()
    {
        // Arrange
        IReadOnlyList<SbFilter>? capturedFilters = null;
        var items = CreateTestItems(3);

        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnFilters, false)
            .Add(x => x.OnFiltersChanged, EventCallback.Factory.Create<IReadOnlyList<SbFilter>>(this, f => capturedFilters = f))
            .AddChildContent(ColumnsTemplate));

        cut.WaitForState(() => cut.Markup.Contains("Item 1"));

        // Act
        await cut.InvokeAsync(async () =>
        {
            await cut.Instance.SetFilterAsync("Name", SbFilterOperator.Equals, "Item 2");
        });

        cut.WaitForState(() => capturedFilters != null);

        // Assert
        Assert.NotNull(capturedFilters);
        Assert.Single(capturedFilters);
        Assert.Equal("Name", capturedFilters![0].Field);
        Assert.Equal(SbFilterOperator.Equals, capturedFilters[0].Operator);
        Assert.Equal("Item 2", capturedFilters[0].Value);
    }

    [Fact]
    public async Task RemovesFilterWhenRemoveFilterAsyncCalled()
    {
        // Arrange
        var items = CreateTestItems(3);

        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnFilters, false)
            .AddChildContent(ColumnsTemplate));

        cut.WaitForState(() => cut.Markup.Contains("Item 1"));

        await cut.InvokeAsync(async () =>
        {
            await cut.Instance.SetFilterAsync("Name", SbFilterOperator.Equals, "Item 2");
        });

        cut.WaitForState(() => !cut.Markup.Contains("Item 1"));

        // Act
        await cut.InvokeAsync(async () =>
        {
            await cut.Instance.RemoveFilterAsync("Name");
        });

        cut.WaitForState(() => cut.Markup.Contains("Item 1"));

        // Assert - all items visible again
        Assert.Contains("Item 1", cut.Markup);
        Assert.Contains("Item 2", cut.Markup);
        Assert.Contains("Item 3", cut.Markup);
    }

    [Fact]
    public async Task FiltersWithSetOnlyFilterAsyncReplacesAllFilters()
    {
        // Arrange - set one filter, then use SetOnlyFilterAsync to replace with another
        var items = CreateTestItems(5);

        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnFilters, false)
            .AddChildContent(ColumnsTemplate));

        cut.WaitForState(() => cut.Markup.Contains("Item 1"));

        await cut.InvokeAsync(async () =>
        {
            await cut.Instance.SetFilterAsync("Name", SbFilterOperator.Equals, "Item 1");
        });

        cut.WaitForState(() => cut.Markup.Contains("Item 1") && !cut.Markup.Contains("Item 2"));

        // Act - SetOnlyFilterAsync should clear Item 1 filter and set Value filter
        await cut.InvokeAsync(async () =>
        {
            await cut.Instance.SetOnlyFilterAsync("Value", SbFilterOperator.Equals, 30);
        });

        cut.WaitForState(() => cut.Markup.Contains("Item 3") && !cut.Markup.Contains("Item 1"));

        // Assert - only Item 3 has Value=30
        Assert.Contains("Item 3", cut.Markup);
        Assert.Contains("30", cut.Markup);
        Assert.DoesNotContain("Item 1", cut.Markup);
        Assert.DoesNotContain("Item 2", cut.Markup);
    }

    #endregion

    #region Selection

    [Fact]
    public void AppliesSelectedRowClassWhenRowSelected()
    {
        // Arrange
        var items = CreateTestItems(2);
        var selectedKeys = new HashSet<string> { "2" };

        var cut = RenderDataGrid(items, p => p
            .Add(x => x.SelectionMode, SbSelectionMode.SingleRow)
            .Add(x => x.SelectedKeys, selectedKeys));

        // Assert - row 2 should have selected class
        cut.WaitForState(() => cut.FindAll(".sb-datagrid__row--selected").Count > 0);
        var selectedRow = cut.Find(".sb-datagrid__row--selected");
        Assert.NotNull(selectedRow);
        Assert.Contains("Item 2", selectedRow.TextContent);
    }

    [Fact]
    public async Task InvokesSelectedKeysChangedWhenRowClickedInSingleMode()
    {
        // Arrange
        IReadOnlySet<string>? capturedKeys = null;
        var items = CreateTestItems(3);

        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnFilters, false)
            .Add(x => x.SelectionMode, SbSelectionMode.SingleRow)
            .Add(x => x.SelectedKeysChanged, EventCallback.Factory.Create<IReadOnlySet<string>>(this, k => capturedKeys = k))
            .AddChildContent(ColumnsTemplate));

        cut.WaitForState(() => cut.Markup.Contains("Item 2"));

        // Act - click row 2 (second data row)
        var rows = cut.FindAll("tbody .sb-datagrid__row");
        var row2 = rows.FirstOrDefault(r => r.TextContent.Contains("Item 2"));
        Assert.NotNull(row2);
        await cut.InvokeAsync(() => row2!.Click());

        cut.WaitForState(() => capturedKeys != null);

        // Assert
        Assert.NotNull(capturedKeys);
        Assert.Single(capturedKeys);
        Assert.Contains("2", capturedKeys!);
    }

    [Fact]
    public async Task InvokesSelectedKeysChangedWhenCheckboxClickedInMultipleMode()
    {
        // Arrange
        IReadOnlySet<string>? capturedKeys = null;
        var items = CreateTestItems(2);

        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnFilters, false)
            .Add(x => x.SelectionMode, SbSelectionMode.MultipleRows)
            .Add(x => x.SelectedKeysChanged, EventCallback.Factory.Create<IReadOnlySet<string>>(this, k => capturedKeys = k))
            .AddChildContent(ColumnsTemplate));

        cut.WaitForState(() => cut.FindAll("input[type=\"checkbox\"]").Count > 0);

        // Act - change first row checkbox (SbCheckbox uses @onchange, not @onclick)
        var checkboxes = cut.FindAll("tbody input[type=\"checkbox\"]");
        var firstRowCheckbox = checkboxes.FirstOrDefault();
        Assert.NotNull(firstRowCheckbox);
        await cut.InvokeAsync(() => firstRowCheckbox!.Change(true));

        cut.WaitForState(() => capturedKeys != null && capturedKeys.Count > 0);

        // Assert
        Assert.NotNull(capturedKeys);
        Assert.Single(capturedKeys);
    }

    [Fact]
    public async Task SelectsAllRowsWhenHeaderCheckboxClickedInMultipleMode()
    {
        // Arrange
        IReadOnlySet<string>? capturedKeys = null;
        var items = CreateTestItems(3);

        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnFilters, false)
            .Add(x => x.SelectionMode, SbSelectionMode.MultipleRows)
            .Add(x => x.SelectedKeysChanged, EventCallback.Factory.Create<IReadOnlySet<string>>(this, k => capturedKeys = k))
            .AddChildContent(ColumnsTemplate));

        cut.WaitForState(() => cut.Find("thead input[type=\"checkbox\"]") != null);

        // Act - change header "select all" checkbox (SbCheckbox uses @onchange, not @onclick)
        var selectAllCheckbox = cut.Find("thead input[type=\"checkbox\"]");
        await cut.InvokeAsync(() => selectAllCheckbox!.Change(true));

        cut.WaitForState(() => capturedKeys != null && capturedKeys.Count == 3);

        // Assert
        Assert.NotNull(capturedKeys);
        Assert.Equal(3, capturedKeys!.Count);
        Assert.Contains("1", capturedKeys);
        Assert.Contains("2", capturedKeys);
        Assert.Contains("3", capturedKeys);
    }

    [Fact]
    public async Task InvokesOnRowClickedWhenRowClicked()
    {
        // Arrange
        TestItem? capturedItem = null;
        var items = CreateTestItems(3);

        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnFilters, false)
            .Add(x => x.OnRowClicked, EventCallback.Factory.Create<TestItem>(this, item => capturedItem = item))
            .AddChildContent(ColumnsTemplate));

        cut.WaitForState(() => cut.Markup.Contains("Item 2"));

        // Act
        var rows = cut.FindAll("tbody .sb-datagrid__row");
        var row2 = rows.FirstOrDefault(r => r.TextContent.Contains("Item 2"));
        await cut.InvokeAsync(() => row2!.Click());

        cut.WaitForState(() => capturedItem != null);

        // Assert
        Assert.NotNull(capturedItem);
        Assert.Equal(2, capturedItem!.Id);
        Assert.Equal("Item 2", capturedItem.Name);
    }

    [Fact]
    public async Task DeselectsRowWhenCheckboxUncheckedInMultipleMode()
    {
        // Arrange - start with row 1 selected
        IReadOnlySet<string>? capturedKeys = null;
        var items = CreateTestItems(2);
        var selectedKeys = new HashSet<string> { "1" };

        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnFilters, false)
            .Add(x => x.SelectionMode, SbSelectionMode.MultipleRows)
            .Add(x => x.SelectedKeys, selectedKeys)
            .Add(x => x.SelectedKeysChanged, EventCallback.Factory.Create<IReadOnlySet<string>>(this, k => capturedKeys = k))
            .AddChildContent(ColumnsTemplate));

        cut.WaitForState(() => cut.FindAll("tbody input[type=\"checkbox\"]").Count > 0);

        // Act - uncheck first row (Item 1) by triggering change to false
        var checkboxes = cut.FindAll("tbody input[type=\"checkbox\"]");
        var firstRowCheckbox = checkboxes.FirstOrDefault();
        Assert.NotNull(firstRowCheckbox);
        await cut.InvokeAsync(() => firstRowCheckbox!.Change(false));

        cut.WaitForState(() => capturedKeys != null && capturedKeys.Count == 0);

        // Assert
        Assert.NotNull(capturedKeys);
        Assert.Empty(capturedKeys!);
    }

    [Fact]
    public async Task ActiveFiltersReflectsSetFilterAsync()
    {
        // Arrange
        var items = CreateTestItems(3);

        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnFilters, false)
            .AddChildContent(ColumnsTemplate));

        // Act
        await cut.InvokeAsync(async () =>
        {
            await cut.Instance.SetFilterAsync("Name", SbFilterOperator.Contains, "Item");
        });

        cut.WaitForState(() => cut.Instance.ActiveFilters.Count == 1);

        // Assert
        var filters = cut.Instance.ActiveFilters;
        Assert.Single(filters);
        Assert.Equal("Name", filters[0].Field);
        Assert.Equal(SbFilterOperator.Contains, filters[0].Operator);
        Assert.Equal("Item", filters[0].Value);
    }

    #endregion

    #region Filter row, chooser, cards

    private static RenderFragment FilterRowColumnsTemplate => builder =>
    {
        builder.OpenComponent<SbColumn<TestItem>>(0);
        builder.AddAttribute(1, "Field", "Name");
        builder.AddAttribute(2, "Title", "Name");
        builder.AddAttribute(3, "Sortable", true);
        builder.AddAttribute(4, "Filterable", true);
        builder.CloseComponent();
        builder.OpenComponent<SbColumn<TestItem>>(5);
        builder.AddAttribute(6, "Field", "Status");
        builder.AddAttribute(7, "Title", "Status");
        builder.AddAttribute(8, "Filterable", true);
        builder.AddAttribute(9, "FilterKind", SbColumnFilterKind.Select);
        builder.AddAttribute(10, "FilterItems", (IReadOnlyList<SbFilterOption>)new[]
        {
            new SbFilterOption("Open", "Open"),
            new SbFilterOption("Closed", "Closed")
        });
        builder.CloseComponent();
        builder.OpenComponent<SbColumn<TestItem>>(11);
        builder.AddAttribute(12, "Title", "Actions");
        builder.CloseComponent();
    };

    [Fact]
    public void RendersFilterRowWhenShowFilterRowAndColumnFilterable()
    {
        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, CreateTestItems(2))
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnFilters, false)
            .Add(x => x.ShowFilterRow, true)
            .Add(x => x.CardLayout, SbDataGridCardLayout.Never)
            .AddChildContent(FilterRowColumnsTemplate));

        Assert.NotNull(cut.Find(".sb-datagrid__filter-row"));
        Assert.NotEmpty(cut.FindAll(".sb-datagrid__filter-input"));
        Assert.Empty(cut.FindAll(".sb-filter-menu"));
    }

    [Fact]
    public async Task FilterRowTextInputFiltersClientItems()
    {
        var items = new List<TestItem>
        {
            new() { Id = 1, Name = "Alpha", Status = "Open" },
            new() { Id = 2, Name = "Beta", Status = "Closed" }
        };

        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowFilterRow, true)
            .Add(x => x.CardLayout, SbDataGridCardLayout.Never)
            .AddChildContent(FilterRowColumnsTemplate));

        var nameInput = cut.Find("input.sb-datagrid__filter-input");
        await cut.InvokeAsync(() => nameInput.Input("Alp"));

        cut.WaitForState(
            () => cut.FindAll("tbody .sb-datagrid__row:not(.sb-datagrid__row--empty)").Count == 1,
            timeout: TimeSpan.FromSeconds(2));

        Assert.Contains("Alpha", cut.Markup);
        Assert.DoesNotContain("Beta", cut.Markup);
    }

    // sufi-chain#533: a slow circuit re-renders the filter input with an older value and drops
    // keystrokes. The rendered value attribute must stay on the last external text.
    [Fact]
    public async Task FilterRowKeepsTypedTextWhenTheCircuitEchoesAnOlderValue()
    {
        var items = new List<TestItem>
        {
            new() { Id = 1, Name = "Alpha", Status = "Open" },
            new() { Id = 2, Name = "Beta", Status = "Closed" }
        };

        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowFilterRow, true)
            .Add(x => x.CardLayout, SbDataGridCardLayout.Never)
            .AddChildContent(FilterRowColumnsTemplate));

        var input = cut.Find("input.sb-datagrid__filter-input");
        Assert.True(string.IsNullOrEmpty(input.GetAttribute("value")));

        // "A" matches both names. The debounce (300ms) then the status-clear (100ms) each
        // re-render the input and replace its oninput id. The next Input has to wait until both
        // have landed, or bunit dispatches to an id that render already dropped.
        await cut.InvokeAsync(() => input.Input("A"));
        cut.WaitForState(
            () => cut.Markup.Contains("FilterApplied"),
            timeout: TimeSpan.FromSeconds(2));
        cut.WaitForState(
            () => !cut.Markup.Contains("FilterApplied"),
            timeout: TimeSpan.FromSeconds(2));
        Assert.True(string.IsNullOrEmpty(cut.Find("input.sb-datagrid__filter-input").GetAttribute("value")));

        await cut.InvokeAsync(() => cut.Find("input.sb-datagrid__filter-input").Input("Al"));
        cut.WaitForState(
            () => cut.FindAll("tbody .sb-datagrid__row:not(.sb-datagrid__row--empty)").Count == 1,
            timeout: TimeSpan.FromSeconds(2));

        Assert.True(string.IsNullOrEmpty(cut.Find("input.sb-datagrid__filter-input").GetAttribute("value")));
        Assert.Contains("Alpha", cut.Markup);
        Assert.DoesNotContain("Beta", cut.Markup);
    }

    [Fact]
    public async Task FilterRowSelectFiltersClientItems()
    {
        var items = new List<TestItem>
        {
            new() { Id = 1, Name = "Alpha", Status = "Open" },
            new() { Id = 2, Name = "Beta", Status = "Closed" }
        };

        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowFilterRow, true)
            .Add(x => x.CardLayout, SbDataGridCardLayout.Never)
            .AddChildContent(FilterRowColumnsTemplate));

        var select = cut.Find("select.sb-datagrid__filter-input");
        await cut.InvokeAsync(() => select.Change("Closed"));

        cut.WaitForState(() => cut.Markup.Contains("Beta") && !cut.Markup.Contains("Alpha"));
        Assert.Contains("Beta", cut.Markup);
        Assert.DoesNotContain("Alpha", cut.Markup);
    }

    [Fact]
    public async Task ColumnChooserHidesDataColumnAndKeepsActions()
    {
        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, CreateTestItems(1))
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowColumnChooser, true)
            .Add(x => x.CardLayout, SbDataGridCardLayout.Never)
            .AddChildContent(FilterRowColumnsTemplate));

        Assert.Contains("Name", cut.Find(".sb-datagrid__table").TextContent);

        var columnsButton = cut.FindAll("button").First(b => b.TextContent.Contains("Columns"));
        await cut.InvokeAsync(() => columnsButton.Click());

        var chooserBoxes = cut.FindAll(".sb-datagrid__chooser input[type=checkbox]");
        Assert.True(chooserBoxes.Count >= 3);
        await cut.InvokeAsync(() => chooserBoxes[0].Change(false));

        cut.WaitForState(() => !cut.Find(".sb-datagrid__header").TextContent.Contains("Name"));
        Assert.Contains("Actions", cut.Find(".sb-datagrid__header").TextContent);
    }

    [Fact]
    public void CardLayoutAlwaysRendersCardsInsteadOfTable()
    {
        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, CreateTestItems(2))
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.CardLayout, SbDataGridCardLayout.Always)
            .AddChildContent(FilterRowColumnsTemplate));

        Assert.NotEmpty(cut.FindAll(".sb-datagrid__card"));
        Assert.Empty(cut.FindAll(".sb-datagrid__table"));
        Assert.Contains("sb-datagrid--cards", cut.Find(".sb-datagrid").ClassList);
    }

    [Fact]
    public void CardTemplateOverridesAutoCardBody()
    {
        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, CreateTestItems(1))
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.CardLayout, SbDataGridCardLayout.Always)
            .Add(x => x.CardTemplate, (RenderFragment<TestItem>)(item => builder =>
            {
                builder.AddContent(0, "Custom card for " + item.Name);
            }))
            .AddChildContent(FilterRowColumnsTemplate));

        Assert.Contains("Custom card for Item 1", cut.Markup);
        Assert.DoesNotContain("sb-datagrid__card-fields", cut.Markup);
    }

    [Fact]
    public void ClientListShrinkDoesNotKeepThePreviousTotal()
    {
        var first = CreateTestItems(11);
        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, first)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.PageSize, 10)
            .Add(x => x.ShowColumnFilters, false)
            .Add(x => x.CardLayout, SbDataGridCardLayout.Never)
            .AddChildContent(ColumnsTemplate));

        Assert.Equal("11", cut.Find(".sb-datagrid__table").GetAttribute("aria-rowcount"));

        var remaining = CreateTestItems(10);
        cut.Render(p => p
            .Add(x => x.Items, remaining)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.PageSize, 10)
            .Add(x => x.ShowColumnFilters, false)
            .Add(x => x.CardLayout, SbDataGridCardLayout.Never)
            .AddChildContent(ColumnsTemplate));

        Assert.Equal("10", cut.Find(".sb-datagrid__table").GetAttribute("aria-rowcount"));
    }

    [Fact]
    public async Task DataGridFilterRow_TypeAmarSlowly_WithDebouncedApply_InputStaysAmar()
    {
        var items = new List<TestItem>
        {
            new() { Id = 1, Name = "amar-mcp", Status = "Open" },
            new() { Id = 2, Name = "other", Status = "Closed" }
        };

        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, items)
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowFilterRow, true)
            .Add(x => x.CardLayout, SbDataGridCardLayout.Never)
            .AddChildContent(FilterRowColumnsTemplate));

        foreach (var step in new[] { "a", "am", "ama", "amar" })
        {
            // Find and dispatch together. The input element stays put; each debounce apply
            // and the announcement clear 100ms later still re-render it and replace the
            // oninput handler. Holding the element across either render makes bunit throw
            // UnknownEventHandlerIdException.
            await cut.InvokeAsync(() => cut.Find("#sb-dg-filter-Name").Input(step));
            cut.WaitForState(
                () => cut.Markup.Contains("FilterApplied"),
                timeout: TimeSpan.FromSeconds(2));
            cut.WaitForState(
                () => !cut.Markup.Contains("FilterApplied"),
                timeout: TimeSpan.FromSeconds(2));
            var shown = cut.Find("#sb-dg-filter-Name").GetAttribute("value") ?? string.Empty;
            Assert.DoesNotContain("amaram", shown);
            Assert.DoesNotContain(step + step, shown);
        }

        cut.WaitForState(
            () => cut.FindAll("tbody .sb-datagrid__row:not(.sb-datagrid__row--empty)").Count == 1,
            timeout: TimeSpan.FromSeconds(2));
        Assert.Contains("amar-mcp", cut.Markup);
    }

    [Fact]
    public void DataGridFilterRow_DesktopAndCompactEditors_DoNotShareSyncState()
    {
        var cut = Render<SbDataGrid<TestItem>>(p => p
            .Add(x => x.Items, CreateTestItems(1))
            .Add(x => x.KeySelector, (Func<TestItem, string>)(item => item.Id.ToString()))
            .Add(x => x.ShowPagination, false)
            .Add(x => x.ShowFilterRow, true)
            .Add(x => x.CardLayout, SbDataGridCardLayout.Never)
            .AddChildContent(FilterRowColumnsTemplate));

        Assert.NotNull(cut.Find("#sb-dg-filter-Name"));
        Assert.NotNull(cut.Find("#sb-dg-filter-Name-compact"));
    }

    [Fact]
    public void Enum_filter_options_use_the_fa_labels()
    {
        var previous = CultureInfo.CurrentUICulture;
        CultureInfo.CurrentUICulture = CultureInfo.GetCultureInfo("fa-IR");
        try
        {
            var cut = Render<SbDataGrid<KindItem>>(p => p
                .Add(x => x.Items, new List<KindItem> { new() { Id = 1, Kind = SampleKind.Direct } })
                .Add(x => x.KeySelector, (Func<KindItem, string>)(item => item.Id.ToString()))
                .Add(x => x.ShowPagination, false)
                .Add(x => x.ShowColumnFilters, false)
                .Add(x => x.ShowFilterRow, true)
                .Add(x => x.CardLayout, SbDataGridCardLayout.Never)
                .Add(x => x.OptionLocalizer, new FaEnumLocalizer())
                .AddChildContent(KindColumns));

            var options = cut.Find("#sb-dg-filter-Kind").QuerySelectorAll("option");
            Assert.Contains(options, option => option.GetAttribute("value") == nameof(SampleKind.Direct) && option.TextContent == "مستقیم");
            Assert.Contains(options, option => option.GetAttribute("value") == nameof(SampleKind.Group) && option.TextContent == "گروهی");
            Assert.Contains(options, option => option.GetAttribute("value") == nameof(SampleKind.Support) && option.TextContent == "پشتیبانی");
            Assert.Contains(options, option => option.GetAttribute("value") == nameof(SampleKind.Email) && option.TextContent == "ایمیل");
            Assert.Contains(options, option => option.GetAttribute("value") == nameof(SampleKind.Assistant) && option.TextContent == "هوشواره");
            Assert.DoesNotContain(options, option => option.TextContent == "Direct");
        }
        finally
        {
            CultureInfo.CurrentUICulture = previous;
        }
    }

    private static RenderFragment KindColumns => builder =>
    {
        builder.OpenComponent<SbColumn<KindItem>>(0);
        builder.AddAttribute(1, "Field", "Kind");
        builder.AddAttribute(2, "Title", "نوع گفت‌وگو");
        builder.AddAttribute(3, "Filterable", true);
        builder.CloseComponent();
    };

    private enum SampleKind
    {
        Direct,
        Group,
        Support,
        Email,
        Assistant
    }

    private sealed class KindItem
    {
        public int Id { get; set; }
        public SampleKind Kind { get; set; }
    }

    private sealed class FaEnumLocalizer : IStringLocalizer
    {
        private static readonly Dictionary<string, string> Values = new(StringComparer.Ordinal)
        {
            ["SampleKind:Direct"] = "مستقیم",
            ["SampleKind:Group"] = "گروهی",
            ["SampleKind:Support"] = "پشتیبانی",
            ["SampleKind:Email"] = "ایمیل",
            ["SampleKind:Assistant"] = "هوشواره"
        };

        public LocalizedString this[string name] =>
            Values.TryGetValue(name, out var value)
                ? new LocalizedString(name, value, resourceNotFound: false)
                : new LocalizedString(name, name, resourceNotFound: true);

        public LocalizedString this[string name, params object[] arguments] => this[name];

        public IEnumerable<LocalizedString> GetAllStrings(bool includeParentCultures) =>
            Values.Select(pair => new LocalizedString(pair.Key, pair.Value, resourceNotFound: false));
    }

    #endregion

    private class TestItem
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public int Value { get; set; }
        public string Status { get; set; } = string.Empty;
    }
}

file static class BusyAncestorAssertions
{
    public static void AssertNoBusyAncestor(AngleSharp.Dom.IElement element)
    {
        for (var parent = element.ParentElement; parent is not null; parent = parent.ParentElement)
        {
            Assert.NotEqual("true", parent.GetAttribute("aria-busy"));
        }
    }
}
