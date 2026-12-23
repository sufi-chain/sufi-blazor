using Microsoft.AspNetCore.Components;
using Microsoft.Extensions.Localization;
using SufiChain.SufiBlazor.Components;
using SufiChain.SufiBlazor.Localization;

namespace SufiChain.SufiBlazor.Components.Forms.Editor;

public partial class SbEditorFooter : SbComponentBase
{
    [Parameter] public int WordCount { get; set; }
    [Parameter] public int CharacterCount { get; set; }
    [Parameter] public bool ShowWordCount { get; set; }
    [Parameter] public bool ShowCharacterCount { get; set; }
    [Parameter] public string? WordCountFormat { get; set; }
    [Parameter] public string? CharacterCountFormat { get; set; }

    private string EffectiveWordCountFormat => WordCountFormat ?? L["EditorWordCount"];
    private string EffectiveCharacterCountFormat => CharacterCountFormat ?? L["EditorCharacterCount"];
}
