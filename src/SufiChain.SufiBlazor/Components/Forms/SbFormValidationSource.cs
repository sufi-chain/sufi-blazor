using Microsoft.Extensions.DependencyInjection;

namespace SufiChain.SufiBlazor.Components.Forms;

/// <summary>
/// Picks the validation text for a form. A cascading value wins. Otherwise the DI registration is used,
/// so a form outside the route cascade still localizes "Field:Email" instead of printing the key.
/// </summary>
public static class SbFormValidationSource
{
    public static ISbValidationText? Resolve(ISbValidationText? cascading, IServiceProvider? services) =>
        cascading ?? services?.GetService<ISbValidationText>();
}
