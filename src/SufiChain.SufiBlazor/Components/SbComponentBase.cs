using Microsoft.AspNetCore.Components;

namespace SufiChain.SufiBlazor.Components;

/// <summary>
/// Component base that handles events on the renderer dispatcher after
/// <c>ConfigureAwait(false)</c> continuations resume off the Blazor circuit thread.
/// <see cref="ComponentBase.StateHasChanged"/> is not virtual, so marshaling happens
/// in <see cref="IHandleEvent.HandleEventAsync"/>.
/// </summary>
public abstract class SbComponentBase : ComponentBase, IHandleEvent
{
    async Task IHandleEvent.HandleEventAsync(EventCallbackWorkItem callback, object? arg)
    {
        await InvokeAsync(async () =>
        {
            var task = callback.InvokeAsync(arg);
            var shouldAwaitTask = !task.IsCompletedSuccessfully && !task.IsCanceled;
            StateHasChanged();

            if (!shouldAwaitTask)
            {
                return;
            }

            await task;
            await InvokeAsync(StateHasChanged);
        });
    }
}
