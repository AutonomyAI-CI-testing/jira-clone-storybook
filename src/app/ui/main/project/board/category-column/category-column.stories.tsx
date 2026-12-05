import type { Meta, StoryObj } from "@storybook/react-vite";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { withMainContext, withRemixStub } from "@app/stories/utils";
import { projectMock1 } from "@domain/project/project.mock";
import { ProjectContextProvider } from "@app/ui/main/project/project.store";
import { CategoryColumn } from "./category-column";

const meta: Meta<typeof CategoryColumn> = {
  title: "Pages/Main/Project/Board/CategoryColumn",
  component: CategoryColumn,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      // A column sizes itself h-full, so the story needs a definite height for
      // it to resolve: without one the column collapses to its header strip and
      // the issue cards are clipped. `display: grid` is what carries the height
      // down through the providers and the helper's auto-height wrapper.
      <div
        style={{ display: "grid", width: COLUMN_WIDTH, height: COLUMN_HEIGHT }}
      >
        <DndProvider backend={HTML5Backend}>
          <ProjectContextProvider project={projectMock1}>
            {withRemixStub(withMainContext(Story))}
          </ProjectContextProvider>
        </DndProvider>
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CategoryColumn>;

const COLUMN_WIDTH = 260;
const COLUMN_HEIGHT = 560;

const category = projectMock1.categories[0];

export const Default: Story = {
  args: {
    category: category,
    isDragging: false,
    submittingIssues: [],

    setSubmittingIssues: () => {},

    handleDragging: () => {},
  },
};

export const WithIssues: Story = {
  args: {
    category: category,
    isDragging: false,
    submittingIssues: [],

    setSubmittingIssues: () => {},

    handleDragging: () => {},
  },
};

export const Dragging: Story = {
  args: {
    category: category,
    isDragging: true,
    submittingIssues: [],

    setSubmittingIssues: () => {},

    handleDragging: () => {},
  },
};
