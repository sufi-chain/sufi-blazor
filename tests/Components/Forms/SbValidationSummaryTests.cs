using Microsoft.AspNetCore.Components.Forms;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Localization;
using Bunit;
using SufiChain.SufiBlazor.Components.Forms;
using SufiChain.SufiBlazor.Localization;
using Xunit;

namespace SufiChain.SufiBlazor.Tests.Components.Forms;

file class ValidationSummaryStubStringLocalizer : IStringLocalizer<SufiBlazorResource>
{
    public LocalizedString this[string name] => new(name, name);
    public LocalizedString this[string name, params object[] arguments] => new(name, name);
    public IEnumerable<LocalizedString> GetAllStrings(bool includeParentCultures) => Array.Empty<LocalizedString>();
}

public class SbValidationSummaryTests : BunitContext
{
    public SbValidationSummaryTests()
    {
        Services.AddSingleton<IStringLocalizer<SufiBlazorResource>>(new ValidationSummaryStubStringLocalizer());
    }

    private sealed class TestModel
    {
        public string? Email { get; set; }
    }

    [Fact]
    public void RendersAllMessagesAndLocalizedTitleByDefault()
    {
        var model = new TestModel();
        var editContext = new EditContext(model);
        var store = new ValidationMessageStore(editContext);
        store.Add(new FieldIdentifier(model, nameof(TestModel.Email)), "Email is required");
        store.Add(new FieldIdentifier(model, string.Empty), "Form is invalid");

        var cut = Render<SbValidationSummary>(p => p
            .AddCascadingValue(editContext)
            .Add(x => x.Class, "form-errors"));

        var summary = cut.Find(".sb-validation-summary");
        Assert.Contains("form-errors", summary.ClassList);
        Assert.Contains("ValidationSummaryTitle", cut.Markup);
        Assert.Contains("Email is required", cut.Markup);
        Assert.Contains("Form is invalid", cut.Markup);
    }

    [Fact]
    public void ShowModelErrorsOnlyHidesFieldMessages()
    {
        var model = new TestModel();
        var editContext = new EditContext(model);
        var store = new ValidationMessageStore(editContext);
        store.Add(new FieldIdentifier(model, nameof(TestModel.Email)), "Email is required");
        store.Add(new FieldIdentifier(model, string.Empty), "Form is invalid");

        var cut = Render<SbValidationSummary>(p => p
            .AddCascadingValue(editContext)
            .Add(x => x.ShowModelErrorsOnly, true)
            .Add(x => x.Title, string.Empty));

        Assert.DoesNotContain("Email is required", cut.Markup);
        Assert.Contains("Form is invalid", cut.Markup);
        Assert.Empty(cut.FindAll(".sb-validation-summary__title"));
    }
}
