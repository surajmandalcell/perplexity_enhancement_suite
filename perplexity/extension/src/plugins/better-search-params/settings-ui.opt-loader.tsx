import { Switch } from "@/components/ui/switch";
import { registerSettingsUi } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/plugin-settings-uis/registry";
import { useSettings } from "@/plugins/better-search-params/settings";

const TEMPLATE =
  "https://www.perplexity.ai/#?q=%s&model={model}&focus={focus}&space={spaceId}&incognito";

const FOCUS_VALUES = [
  { value: "web", note: "Default web search" },
  { value: "writing", note: "No search, writing only" },
  { value: "social", note: "Reddit, forums" },
  { value: "scholar", note: "Academic papers" },
  { value: "edgar", note: "Finance, SEC filings" },
];

function BetterSearchParamsPluginSettingsUi() {
  const { settings, update } = useSettings();

  return (
    <div className="x:flex x:max-w-xl x:flex-col x:gap-5">
      <Switch
        textLabel="Enable"
        checked={settings.enabled}
        onCheckedChange={({ checked }) => {
          void update({
            updateFn: (draft) => {
              draft.enabled = checked;
            },
          });
        }}
      />

      <Field
        label="Search engine URL"
        hint="Add this as a custom search engine in Chrome, then every query from the address bar arrives with the settings you picked."
      >
        <code className="x:block x:overflow-x-auto x:rounded-md x:bg-[var(--dw-bg-subtle)] x:px-2.5 x:py-2 x:font-mono x:text-[11.5px] x:leading-relaxed x:whitespace-pre x:shadow-[0_0_0_1px_var(--dw-border-subtle)]">
          {TEMPLATE}
        </code>
      </Field>

      <Field
        label="focus"
        hint="One or more, separated by commas. Leave the parameter out to use whatever Perplexity defaults to."
      >
        <dl className="x:flex x:flex-col x:gap-1">
          {FOCUS_VALUES.map(({ value, note }) => (
            <div key={value} className="x:flex x:items-baseline x:gap-2">
              <dt className="x:w-20 x:shrink-0 x:font-mono x:text-[11.5px]">
                {value}
              </dt>
              <dd className="x:text-[12px] x:text-muted-foreground">{note}</dd>
            </div>
          ))}
        </dl>
      </Field>

      <Field
        label="model"
        hint="Model codes change as Perplexity ships them, so this reads the live list rather than shipping a stale copy."
      >
        <a
          href="https://www.perplexity.ai/rest/models/config"
          target="_blank"
          rel="noopener noreferrer"
          className="x:font-mono x:text-[11.5px] x:text-primary x:underline x:underline-offset-2"
        >
          perplexity.ai/rest/models/config
        </a>
      </Field>

      <Field
        label="spaceId"
        hint="Open the Command Menu plugin and search for the space. The ID is on the entry."
      />
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="x:flex x:flex-col x:gap-1.5">
      <div className="x:text-[12px] x:font-medium">{label}</div>
      <p className="x:text-[12px] x:leading-snug x:text-muted-foreground">
        {hint}
      </p>
      {children}
    </div>
  );
}

export default function Wrapper() {
  "use no memo";

  registerSettingsUi({
    pluginId: "betterSearchParams",
    ui: <BetterSearchParamsPluginSettingsUi />,
  });
}
