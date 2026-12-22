using System.Globalization;
using Bunit;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Localization;
using SufiChain.SufiBlazor.Components.Feedback;
using SufiChain.SufiBlazor.Localization;
using Xunit;

namespace SufiChain.SufiBlazor.Tests.Components.Feedback;

file class StatusPillStubStringLocalizer : IStringLocalizer<SufiBlazorResource>
{
    public LocalizedString this[string name] => new(name, name);
    public LocalizedString this[string name, params object[] arguments] =>
        new(name, string.Format(CultureInfo.InvariantCulture, name, arguments));
    public IEnumerable<LocalizedString> GetAllStrings(bool includeParentCultures) => Array.Empty<LocalizedString>();
}

public class SbStatusPillTests : BunitContext
{
    public SbStatusPillTests()
    {
        Services.AddSingleton<IStringLocalizer<SufiBlazorResource>>(new StatusPillStubStringLocalizer());
    }

    [Theory]
    [InlineData(SbStatusType.Success, "StatusActive")]
    [InlineData(SbStatusType.Warning, "StatusPending")]
    [InlineData(SbStatusType.Error, "StatusError")]
    [InlineData(SbStatusType.Info, "StatusInfo")]
    [InlineData(SbStatusType.Default, "StatusUnknown")]
    public void UsesLocalizedDefaultLabel(SbStatusType status, string expected)
    {
        var cut = Render<SbStatusPill>(p => p.Add(x => x.Status, status));

        Assert.Contains(expected, cut.Find(".sb-status-pill__label").TextContent);
    }

    [Fact]
    public void PrefersExplicitLabel()
    {
        var cut = Render<SbStatusPill>(p => p
            .Add(x => x.Status, SbStatusType.Success)
            .Add(x => x.Label, "Online"));

        Assert.Contains("Online", cut.Find(".sb-status-pill__label").TextContent);
    }
}
