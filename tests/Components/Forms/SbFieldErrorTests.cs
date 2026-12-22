using System.Linq.Expressions;
using Microsoft.AspNetCore.Components.Forms;
using Bunit;
using SufiChain.SufiBlazor.Components.Forms;
using Xunit;

namespace SufiChain.SufiBlazor.Tests.Components.Forms;

public class SbFieldErrorTests : BunitContext
{
    private sealed class TestModel
    {
        public string? Email { get; set; }
        public string? Name { get; set; }
    }

    [Fact]
    public void RendersFieldMessagesFromEditContext()
    {
        var model = new TestModel();
        var editContext = new EditContext(model);
        var store = new ValidationMessageStore(editContext);
        store.Add(new FieldIdentifier(model, nameof(TestModel.Email)), "Email is required");
        Expression<Func<object>> forEmail = () => model.Email!;

        var cut = Render<SbFieldError>(p => p
            .AddCascadingValue(editContext)
            .Add(x => x.For, forEmail)
            .Add(x => x.Id, "email-error")
            .Add(x => x.Class, "email-errors"));

        var wrapper = cut.Find("#email-error");
        Assert.Contains("email-errors", wrapper.ClassList);
        Assert.Contains("Email is required", cut.Markup);
        Assert.DoesNotContain("Name is required", cut.Markup);
    }

    [Fact]
    public void IgnoresMessagesForOtherFields()
    {
        var model = new TestModel();
        var editContext = new EditContext(model);
        var store = new ValidationMessageStore(editContext);
        store.Add(new FieldIdentifier(model, nameof(TestModel.Name)), "Name is required");
        Expression<Func<object>> forEmail = () => model.Email!;

        var cut = Render<SbFieldError>(p => p
            .AddCascadingValue(editContext)
            .Add(x => x.For, forEmail));

        Assert.Empty(cut.FindAll(".sb-field-error"));
    }
}
