import cx from "classix";
import {
  ACTIVE_USER_DEFINITION,
  ActivityReadout,
} from "@domain/activity/activity";

const weekFormatter = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

const dayFormatter = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const DAYS_PER_WEEK = 7;

const formatWeekRange = (weekStart: number): string => {
  const start = weekFormatter.format(new Date(weekStart));
  const end = weekFormatter.format(
    new Date(weekStart + (DAYS_PER_WEEK - 1) * MS_PER_DAY)
  );

  return `${start} to ${end}`;
};

const formatDay = (timestamp: number): string =>
  dayFormatter.format(new Date(timestamp));

const getCurrentWeekLabel = (activeUsers: number): string => {
  if (activeUsers === 0) return "No activity recorded this week yet";
  if (activeUsers === 1) return "weekly active user this week";

  return "weekly active users this week";
};

export const AnalyticsView = ({ activity }: Props) => {
  const { currentWeek, weeks, recordingSince } = activity;
  const lastWeekIndex = weeks.length - 1;

  const recordingNote = recordingSince
    ? `Recording began on ${formatDay(recordingSince)}. Weeks before that are empty because the app did not measure them, not because nobody used it.`
    : "The app has recorded nothing yet. Weeks before recording began are empty because the app did not measure them, not because nobody used it.";

  return (
    <div className="scrollbar-hide h-full w-full overflow-y-auto">
      <section className="max-w-[640px]">
        <p className="text-2xs uppercase text-font-subtlest">
          This week: {formatWeekRange(currentWeek.weekStart)}
        </p>
        <p className="mt-1 font-primary-black text-5xl leading-none text-font">
          {currentWeek.activeUsers}
        </p>
        <p className="mt-2 text-sm text-font-subtle">
          {getCurrentWeekLabel(currentWeek.activeUsers)}
        </p>
        <p className="mt-6 text-sm leading-6 text-font-subtle">
          {ACTIVE_USER_DEFINITION}
        </p>

        <h2 className="mb-3 mt-8 font-primary-black text-lg">Recent weeks</h2>
        <ul className="grid grid-cols-3 gap-3">
          {weeks.map((week, index) => (
            <li
              key={week.weekStart}
              className={cx(
                "rounded p-3 outline outline-2",
                index === lastWeekIndex
                  ? "bg-elevation-surface-raised outline-border-brand"
                  : "bg-elevation-surface-sunken outline-transparent"
              )}
            >
              <p className="font-primary-black text-lg leading-none text-font">
                {week.activeUsers}
              </p>
              <p className="mt-2 text-2xs text-font-subtle">
                {formatWeekRange(week.weekStart)}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-2xs text-font-subtlest">{recordingNote}</p>
      </section>
    </div>
  );
};

interface Props {
  activity: ActivityReadout;
}
