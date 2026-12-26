import type { Meta, StoryObj } from "@storybook/react-vite";

import { TestCard } from "./TestCard";

const meta: Meta<typeof TestCard> = {
  title: "Components/TestCard",
  component: TestCard,
  parameters: {
    layout: "centered",
  },
};

export default meta;
type Story = StoryObj<typeof TestCard>;

export const Default: Story = {
  // The frame is a dark panel, so the card is rendered against the dark tokens.
  render: () => (
    <div className="dark">
      <TestCard />
    </div>
  ),
};
