using Microsoft.AspNetCore.Components;
using Microsoft.Extensions.Localization;
using SufiChain.SufiBlazor.Components;
using SufiChain.SufiBlazor.Localization;

namespace SufiChain.SufiBlazor.Components.Forms.Editor;

public partial class SbEditorAiReviewBar : SbComponentBase
{
    [Parameter] public bool Visible { get; set; }
    [Parameter] public bool ShowBatchActions { get; set; }
    [Parameter] public string? Style { get; set; }
    [Parameter] public string? AriaLabel { get; set; }
    [Parameter] public string? AcceptText { get; set; }
    [Parameter] public string? RejectText { get; set; }
    [Parameter] public string? DismissText { get; set; }
    [Parameter] public string? AcceptAllText { get; set; }
    [Parameter] public string? RejectAllText { get; set; }
    [Parameter] public EventCallback OnAccept { get; set; }
    [Parameter] public EventCallback OnReject { get; set; }
    [Parameter] public EventCallback OnDismiss { get; set; }
    [Parameter] public EventCallback OnAcceptAll { get; set; }
    [Parameter] public EventCallback OnRejectAll { get; set; }

    private string EffectiveAriaLabel => AriaLabel ?? L["Editor:SuggestionReview"];
    private string EffectiveAcceptText => AcceptText ?? L["Editor:Accept"];
    private string EffectiveRejectText => RejectText ?? L["Editor:Reject"];
    private string EffectiveDismissText => DismissText ?? L["Editor:Dismiss"];
    private string EffectiveAcceptAllText => AcceptAllText ?? L["Editor:AcceptAll"];
    private string EffectiveRejectAllText => RejectAllText ?? L["Editor:RejectAll"];
}
