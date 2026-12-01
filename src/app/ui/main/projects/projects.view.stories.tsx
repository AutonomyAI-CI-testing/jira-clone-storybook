import type { Meta, StoryObj } from "@storybook/react-vite";
import { createRoutesStub } from "react-router";
import { withMainContext } from "@app/stories/utils";
import { ProjectsView } from "./projects.view";

const meta: Meta<typeof ProjectsView> = {
  title: "Pages/Main/ProjectsView",
  component: ProjectsView,
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    (Story) => {
      // ProjectsView only renders its splash on /projects.
      const RemixStub = createRoutesStub([
        {
          path: "/projects",
          Component: () => withMainContext(Story),
        },
      ]);

      return <RemixStub initialEntries={["/projects"]} />;
    },
  ],
};

export default meta;
type Story = StoryObj<typeof ProjectsView>;

export const Default: Story = {};
