import type { Meta, StoryObj } from "@storybook/react-vite";
import { usersMock } from "@domain/user/user.mock";
import { PriorityId } from "@domain/priority/priority";
import { prioritiesMock } from "@domain/priority/priority.mock";
import { withRemixStub } from "@app/stories/utils";
import { IssueCardContent } from "./issue-card";

/** One card per priority: no comments, a couple, and a busy issue. */
const commentCountPerPriority: Record<PriorityId, number> = {
  low: 0,
  medium: 2,
  high: 7,
};

const meta: Meta<typeof IssueCardContent> = {
  title: "Pages/Project/IssueCard",
  component: IssueCardContent,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    link: {
      defaultValue: "https://google.com",
      control: {
        type: "text",
      },
    },
    name: {
      defaultValue: "Issue name",
      control: {
        type: "text",
      },
    },
    priorityId: {
      defaultValue: "high",
      control: {
        type: "text",
      },
    },
    priorityName: {
      defaultValue: "High",
      control: {
        type: "text",
      },
    },
    asignee: {
      control: false,
    },
    commentCount: {
      defaultValue: 0,
      control: {
        type: "number",
      },
    },
    idPrefix: {
      defaultValue: "1234",
      control: {
        type: "text",
      },
    },
    isSubmitting: {
      defaultValue: false,
      control: {
        type: "boolean",
      },
    },
  },
  decorators: [
    (Story) =>
      withRemixStub(
        <div style={{ width: 230 }}>
          <Story />
        </div>
      ),
  ],
};

export default meta;
type Story = StoryObj<typeof IssueCardContent>;

export const Default: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {prioritiesMock.map((priority, index) => (
        <IssueCardContent
          key={priority.id}
          link="https://google.com"
          name={`Priority: ${priority.name}`}
          priorityId={priority.id}
          priorityName={priority.name}
          asignee={usersMock[index]}
          commentCount={commentCountPerPriority[priority.id]}
          idPrefix="1234"
          isSubmitting={false}
        />
      ))}
      {[Standard, LongName, Submitting].map(({ args }, index) => (
        <IssueCardContent
          key={index}
          link={args?.link || "https://google.com"}
          name={args?.name || "Issue name"}
          priorityId={args?.priorityId || "low"}
          priorityName={args?.priorityName || "Low"}
          asignee={args?.asignee || usersMock[0]}
          commentCount={args?.commentCount || 0}
          idPrefix={args?.idPrefix || "1234"}
          isSubmitting={args?.isSubmitting || false}
        />
      ))}
    </div>
  ),
};

export const Standard: Story = {
  args: {
    link: "https://google.com",
    name: "Issue 1",
    priorityId: "high",
    priorityName: "High",
    asignee: usersMock[1],
    commentCount: 3,
    idPrefix: "1234",
    isSubmitting: false,
  },
};

export const LongName: Story = {
  args: {
    link: "https://google.com",
    name: "This is a very long issue name that should be truncated",
    priorityId: "high",
    priorityName: "High",
    asignee: usersMock[2],
    commentCount: 1,
    idPrefix: "1234",
    isSubmitting: false,
  },
};

export const Submitting: Story = {
  args: {
    link: "https://google.com",
    name: "Submitting issue",
    priorityId: "low",
    priorityName: "Low",
    asignee: usersMock[0],
    commentCount: 0,
    idPrefix: "1234",
    isSubmitting: true,
  },
};
