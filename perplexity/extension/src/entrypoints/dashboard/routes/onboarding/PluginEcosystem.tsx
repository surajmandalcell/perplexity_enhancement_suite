import { H1 } from "@/components/ui/typography";

export default function PluginEcosystem() {
  return (
    <div className="x:mx-auto x:flex x:max-w-2xl x:flex-col x:items-center x:gap-4 x:px-2 x:md:gap-8 x:md:px-4">
      <H1 className="x:text-center x:text-balance">Plugin Ecosystem</H1>

      <div className="x:w-full x:text-center x:text-balance">
        The extension ships a set of tweaks and features called{" "}
        <span className="x:font-semibold x:text-primary">PLUGINS</span>. Most
        plugins are isolated and can be enabled/disabled independently. Each
        plugin can have further configuration options.
      </div>
    </div>
  );
}
