import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldSet,
} from "@/components/form/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  MONO_FONTS,
  UI_FONTS,
} from "@/entrypoints/core-plugins/custom-themes/themes/fonts";
import { ColorInput } from "@/entrypoints/dashboard/routes/dashboard/pages/themes/components/ColorInput";
import { FontSelect } from "@/entrypoints/dashboard/routes/dashboard/pages/themes/components/FontSelect";
import { HiddenElementsField } from "@/entrypoints/dashboard/routes/dashboard/pages/themes/components/HiddenElementsField";
import { SkinPicker } from "@/entrypoints/dashboard/routes/dashboard/pages/themes/components/SkinPicker";
import { useThemeFormContext } from "@/entrypoints/dashboard/routes/dashboard/pages/themes/context/ThemeFormContext";

export function ThemeFormControls() {
  const { form, isPending } = useThemeFormContext();

  return (
    <>
      <form.Field name="title">
        {(field) => (
          <Field
            data-invalid={
              field.state.meta.isTouched && !field.state.meta.isValid
            }
          >
            <FieldLabel htmlFor={field.name}>Title</FieldLabel>
            <Input
              id={field.name}
              placeholder="Enter theme title"
              value={field.state.value}
              disabled={isPending}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
            />
          </Field>
        )}
      </form.Field>

      <form.Field name="skinId">
        {(field) => (
          <FieldSet>
            <FieldLabel htmlFor={field.name}>Look</FieldLabel>
            <SkinPicker
              value={field.state.value ?? "none"}
              disabled={isPending}
              onChange={field.handleChange}
            />
            <FieldDescription>
              Restyles Perplexity itself: colours, type, the width of the
              conversation, and the shape of the composer.
            </FieldDescription>
          </FieldSet>
        )}
      </form.Field>

      <form.Field name="accentColor">
        {(field) => (
          <Field
            data-invalid={
              field.state.meta.isTouched && !field.state.meta.isValid
            }
          >
            <FieldLabel htmlFor={field.name}>Accent Color</FieldLabel>
            <ColorInput />
          </Field>
        )}
      </form.Field>

      <FieldSet>
        <div className="x:grid x:grid-cols-2 x:gap-3">
          <form.Field name="fonts.ui">
            {(field) => (
              <Field
                data-invalid={
                  field.state.meta.isTouched && !field.state.meta.isValid
                }
              >
                <FieldLabel htmlFor={field.name}>Interface font</FieldLabel>
                <FontSelect
                  id={field.name}
                  options={UI_FONTS}
                  value={field.state.value}
                  disabled={isPending}
                  onChange={field.handleChange}
                />
              </Field>
            )}
          </form.Field>

          <form.Field name="fonts.mono">
            {(field) => (
              <Field
                data-invalid={
                  field.state.meta.isTouched && !field.state.meta.isValid
                }
              >
                <FieldLabel htmlFor={field.name}>Code font</FieldLabel>
                <FontSelect
                  id={field.name}
                  options={MONO_FONTS}
                  value={field.state.value}
                  disabled={isPending}
                  onChange={field.handleChange}
                />
              </Field>
            )}
          </form.Field>
        </div>
        <FieldDescription>
          Only faces already on this machine are listed, so nothing has to be
          downloaded.
        </FieldDescription>
      </FieldSet>

      <form.Field name="hiddenElements">
        {(field) => (
          <FieldSet>
            <FieldLabel htmlFor={field.name}>Hide page elements</FieldLabel>
            <HiddenElementsField
              value={field.state.value ?? []}
              disabled={isPending}
              onChange={field.handleChange}
            />
            <FieldDescription>
              Applies wherever this theme is active.
            </FieldDescription>
          </FieldSet>
        )}
      </form.Field>

      <form.Field name="enhanceThreadTypography">
        {(field) => {
          const invalid =
            field.state.meta.isTouched && !field.state.meta.isValid;

          return (
            <Field
              orientation="horizontal"
              data-invalid={invalid}
              className="x:gap-24"
            >
              <FieldContent>
                <FieldLabel>Enhance Typography (in Threads)</FieldLabel>
                <FieldDescription>
                  Emphasizes headings, bold text, make inline code more
                  readable, and remove font ligatures.{" "}
                  <span className="x:font-bold">
                    Require at least one plugin in the &quot;Thread&quot;
                    category to be active.
                  </span>
                </FieldDescription>
                {invalid && <FieldError errors={field.state.meta.errors} />}
              </FieldContent>
              <Switch
                disabled={isPending}
                checked={field.state.value}
                onCheckedChange={({ checked }) => field.handleChange(checked)}
              />
            </Field>
          );
        }}
      </form.Field>

      <form.Field name="customCss">
        {(field) => {
          const invalid =
            field.state.meta.isTouched && !field.state.meta.isValid;

          return (
            <Field data-invalid={invalid}>
              <FieldLabel htmlFor={field.name}>Advanced: CSS</FieldLabel>
              <Textarea
                id={field.name}
                placeholder="Enter custom CSS rules"
                className="x:min-h-[300px] x:font-mono"
                aria-invalid={invalid}
                disabled={isPending}
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                onBlur={field.handleBlur}
              />
              <FieldDescription>
                Use with caution, badly written CSS can severely affect the
                performance of the page.
              </FieldDescription>
              {invalid && <FieldError errors={field.state.meta.errors} />}
            </Field>
          );
        }}
      </form.Field>
    </>
  );
}
