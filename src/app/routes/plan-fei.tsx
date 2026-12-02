import type { MetaFunction } from "react-router";
import { PlanFeiView } from "@app/ui/plan-fei";
import { formatTags, formatProperties } from "@utils/meta";

export const meta: MetaFunction = () => {
  const title = "Jira clone - Plan Fei";
  const description = "Plan Fei.";
  const url = "https://jira-clone.fly.dev/plan-fei";

  const tags = {
    charset: "utf-8",
    viewport: "width=device-width,initial-scale=1",
    title: title,
    description: description,
  };

  const properties = {
    "og:url": url,
    "og:type": "website",
    "og:site_name": title,
    "og:title": title,
    "og:description": description,
  };

  return [...formatTags(tags), ...formatProperties(properties)];
};

export default function PlanFeiRoute() {
  return <PlanFeiView />;
}
