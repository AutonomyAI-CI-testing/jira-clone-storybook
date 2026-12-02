import type { MetaFunction } from "react-router";
import { BuildFeiView } from "@app/ui/build-fei";
import { formatTags } from "@utils/meta";

export const meta: MetaFunction = () => {
  const title = "Jira clone - Build Fei";
  const description =
    "A standalone page: the Build Fei title above a wizard robot mascot.";

  const tags = {
    charset: "utf-8",
    viewport: "width=device-width,initial-scale=1",
    title: title,
    description: description,
  };

  return [{ title }, ...formatTags(tags)];
};

export default function BuildFeiRoute() {
  return <BuildFeiView />;
}
