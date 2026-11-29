import type { Meta, StoryObj } from "@storybook/react-vite";
import { withMainContext, withRemixStub } from "@app/stories/utils";
import { AnalyticsView } from "./analytics.view";
import {
  ActivityReadout,
  RECENT_WEEKS,
  WeeklyActivity,
  getWeekStarts,
  summarizeWeeks,
} from "@domain/activity/activity";
import { getActivityEventsMock } from "@domain/activity/activity.mock";

const toWeeklyActivity = (weekStart: number): WeeklyActivity => ({
  weekStart,
  activeUsers: 0,
  signedInUsers: 0,
  workedUsers: 0,
});

const buildReadout = (): ActivityReadout => {
  const events = getActivityEventsMock();
  const weeks = summarizeWeeks(events, getWeekStarts(RECENT_WEEKS, new Date()));

  return {
    currentWeek: weeks[weeks.length - 1],
    weeks,
    recordingSince: events[0]?.createdAt ?? null,
  };
};

const buildEmptyReadout = (): ActivityReadout => {
  const weeks = getWeekStarts(RECENT_WEEKS, new Date()).map((weekStart) =>
    toWeeklyActivity(weekStart.getTime())
  );

  return {
    currentWeek: weeks[weeks.length - 1],
    weeks,
    recordingSince: null,
  };
};

const meta: Meta<typeof AnalyticsView> = {
  title: "Pages/Main/Project/AnalyticsView",
  component: AnalyticsView,
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    (Story) => <div className="h-screen">{withRemixStub(withMainContext(Story))}</div>,
  ],
};

export default meta;
type Story = StoryObj<typeof AnalyticsView>;

export const Default: Story = {
  args: {
    activity: buildReadout(),
  },
};

export const NothingRecorded: Story = {
  args: {
    activity: buildEmptyReadout(),
  },
};
