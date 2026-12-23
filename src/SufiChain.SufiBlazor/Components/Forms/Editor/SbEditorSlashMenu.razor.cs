using Microsoft.AspNetCore.Components;
using Microsoft.Extensions.Localization;
using SufiChain.SufiBlazor.Components;
using SufiChain.SufiBlazor.Contracts.Editors;
using SufiChain.SufiBlazor.Localization;

namespace SufiChain.SufiBlazor.Components.Forms.Editor;

public partial class SbEditorSlashMenu : SbComponentBase
{
    [Parameter] public bool Open { get; set; }
    [Parameter] public IReadOnlyList<EditorToolbarItem> Items { get; set; } = Array.Empty<EditorToolbarItem>();
    [Parameter] public EventCallback<EditorToolbarItem> OnItemClick { get; set; }
    [Parameter] public string? AriaLabel { get; set; }
    [Parameter] public IStringLocalizer<SufiBlazorResource>? Localizer { get; set; }

    [Inject] private IStringLocalizer<SufiBlazorResource> InjectedLocalizer { get; set; } = default!;

    private IStringLocalizer<SufiBlazorResource> EffectiveLocalizer => Localizer ?? InjectedLocalizer;

    private string EffectiveAriaLabel => AriaLabel ?? EffectiveLocalizer["EditorInsertBlock"];

    private string ResolveLabel(EditorToolbarItem item)
    {
        if (!string.IsNullOrWhiteSpace(item.LabelKey))
        {
            return EffectiveLocalizer[item.LabelKey];
        }

        return item.Label ?? item.Tooltip ?? item.Id;
    }
}
