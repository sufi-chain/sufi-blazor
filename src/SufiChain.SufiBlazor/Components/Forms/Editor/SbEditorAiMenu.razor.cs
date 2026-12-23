using Microsoft.AspNetCore.Components;
using Microsoft.Extensions.Localization;
using SufiChain.SufiBlazor.Components;
using SufiChain.SufiBlazor.Localization;

namespace SufiChain.SufiBlazor.Components.Forms.Editor;

public partial class SbEditorAiMenu : SbComponentBase
{
    [Parameter] public bool Open { get; set; }
    [Parameter] public EventCallback<bool> OpenChanged { get; set; }
    [Parameter] public string Prompt { get; set; } = "";
    [Parameter] public EventCallback<string> PromptChanged { get; set; }
    [Parameter] public string? StatusText { get; set; }
    [Parameter] public bool Busy { get; set; }
    [Parameter] public string? Title { get; set; }
    [Parameter] public string? Placeholder { get; set; }
    [Parameter] public string? SubmitText { get; set; }
    [Parameter] public string? CancelText { get; set; }
    [Parameter] public EventCallback OnSubmit { get; set; }
    [Parameter] public EventCallback OnCancel { get; set; }

    private string EffectiveTitle => Title ?? L["Editor:AskAi"];
    private string EffectivePlaceholder => Placeholder ?? L["EditorAiPromptPlaceholder"];
    private string EffectiveSubmitText => SubmitText ?? L["EditorAiRun"];
    private string EffectiveCancelText => CancelText ?? L["Cancel"];

    private Task OnPromptChangedAsync(string? value) => PromptChanged.InvokeAsync(value ?? "");
}
