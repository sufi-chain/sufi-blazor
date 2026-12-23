using System.ComponentModel.DataAnnotations;
using System.Reflection;
using Microsoft.AspNetCore.Components;
using Microsoft.AspNetCore.Components.Forms;
using SufiChain.SufiBlazor.Components;

namespace SufiChain.SufiBlazor.Components.Forms;

/// <summary>
/// Same job as <see cref="DataAnnotationsValidator"/>, with messages from <see cref="ISbValidationText"/>.
/// </summary>
public sealed class SbLocalizedValidator : SbComponentBase, IDisposable
{
    private ValidationMessageStore? _messages;
    private EditContext? _editContext;

    [CascadingParameter]
    private EditContext? CurrentEditContext { get; set; }

    [Parameter, EditorRequired]
    public ISbValidationText Text { get; set; } = default!;

    protected override void OnInitialized()
    {
        if (CurrentEditContext is null)
        {
            throw new InvalidOperationException($"{nameof(SbLocalizedValidator)} requires an {nameof(EditForm)}.");
        }

        _editContext = CurrentEditContext;
        _messages = new ValidationMessageStore(_editContext);
        _editContext.OnValidationRequested += OnValidationRequested;
        _editContext.OnFieldChanged += OnFieldChanged;
    }

    private void OnValidationRequested(object? sender, ValidationRequestedEventArgs e)
    {
        if (_editContext is null || _messages is null)
        {
            return;
        }

        _messages.Clear();
        foreach (var property in _editContext.Model.GetType().GetProperties(BindingFlags.Instance | BindingFlags.Public))
        {
            AddPropertyMessages(property, _editContext.Model);
        }

        _editContext.NotifyValidationStateChanged();
    }

    private void OnFieldChanged(object? sender, FieldChangedEventArgs e)
    {
        if (_editContext is null || _messages is null)
        {
            return;
        }

        _messages.Clear(e.FieldIdentifier);
        var property = e.FieldIdentifier.Model.GetType().GetProperty(e.FieldIdentifier.FieldName);
        if (property != null)
        {
            AddPropertyMessages(property, e.FieldIdentifier.Model);
        }

        _editContext.NotifyValidationStateChanged();
    }

    private void AddPropertyMessages(PropertyInfo property, object model)
    {
        if (_messages is null)
        {
            return;
        }

        var display = property.GetCustomAttribute<DisplayAttribute>()?.GetName() ?? property.Name;
        var context = new ValidationContext(model) { MemberName = property.Name, DisplayName = display };
        var value = property.GetValue(model);
        var field = new FieldIdentifier(model, property.Name);
        foreach (var attribute in property.GetCustomAttributes<ValidationAttribute>(inherit: true))
        {
            if (attribute.GetValidationResult(value, context) == ValidationResult.Success)
            {
                continue;
            }

            _messages.Add(field, Text.Message(attribute, display));
        }
    }

    public void Dispose()
    {
        if (_editContext is null)
        {
            return;
        }

        _editContext.OnValidationRequested -= OnValidationRequested;
        _editContext.OnFieldChanged -= OnFieldChanged;
    }
}
