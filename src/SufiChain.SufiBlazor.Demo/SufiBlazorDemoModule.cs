using Microsoft.Extensions.DependencyInjection;
using SufiChain.SufiBlazor.Demo.Menus;
using SufiChain.SufiPlatform.UI.Navigation;
using SufiChain.SufiPlatform.UI.Routing;
using Volo.Abp.Modularity;

namespace SufiChain.SufiBlazor.Demo;

[DependsOn(typeof(SufiBlazorDemoLocalizationModule))]
public class SufiBlazorDemoModule : AbpModule
{
    public override void ConfigureServices(ServiceConfigurationContext context)
    {
        Configure<SufiRouterOptions>(options =>
        {
            options.AdditionalAssemblies.Add(typeof(SufiBlazorDemoModule).Assembly);
        });

        Configure<SufiNavigationOptions>(options =>
        {
            options.MenuContributors.Add(new SufiBlazorDemoMenuContributor());
        });
    }
}
