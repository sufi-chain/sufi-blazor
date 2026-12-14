using System.ComponentModel.DataAnnotations;

namespace SufiChain.SufiBlazor.Components.Forms;

/// <summary>
/// Turns a data-annotation failure into the text shown on the form.
/// The host supplies one so fa, en, ar, and es use the same validation phrases.
/// </summary>
public interface ISbValidationText
{
    string Message(ValidationAttribute attribute, string? displayName);
}
