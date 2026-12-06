import type { Meta, StoryObj } from "@storybook/react-vite";
import { Preference, Theme, ThemeProvider } from "@app/store/theme.store";
import { withMainContext, withRemixStub } from "@app/stories/utils";
import { SelctTheme } from "./select-theme";

const meta: Meta<typeof SelctTheme> = {
  title: "Pages/Main/Header/SelectTheme",
  component: SelctTheme,
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    // The control is a transparent circle whose only visible part is its icon, so it
    // needs a surface the theme can colour to read at all. `withMainContext` wraps the
    // story in a full-width div, so the extra flex row centres the control inside it.
    (Story) => (
      <div className="flex h-screen w-full items-center justify-center bg-elevation-surface p-4">
        {withRemixStub(
          withMainContext(() => (
            <div className="flex w-full justify-center">{Story()}</div>
          ))
        )}
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SelctTheme>;

export const Default: Story = {};

// The trigger renders the moon for every theme but `light`, so the dark variant has to
// hand the control a dark theme: the decorator's `withMainContext` pins its provider to
// light. This provider is nested inside that one, so it overrides the theme for this
// story alone, and `themes.themeOverride` is the themes addon's per-story override — it
// puts the `dark` class on <html> the way the app's own switcher does.
export const Dark: Story = {
  parameters: {
    themes: { themeOverride: Theme.DARK },
  },
  decorators: [
    (Story) => (
      <ThemeProvider
        specifiedTheme={Theme.DARK}
        specifiedPreference={Preference.SELECTED}
      >
        <Story />
      </ThemeProvider>
    ),
  ],
};
