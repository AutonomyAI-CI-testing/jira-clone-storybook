import type { MetaFunction } from "react-router";
import { formatTags, formatProperties } from "@utils/meta";

export const meta: MetaFunction = () => {
  const title = "Fei";
  const description = "Fei";
  const url = "https://jira-clone.fly.dev/fei";

  const tags = {
    charset: "utf-8",
    viewport: "width=device-width,initial-scale=1",
    title: title,
    description: description,
  };

  const properties = {
    "og:url": url,
    "og:type": "website",
    "og:title": title,
    "og:description": description,
  };

  return [...formatTags(tags), ...formatProperties(properties)];
};

// Plain white page with a single centred word. White and black are written as
// literals on purpose: the request is for those exact values, so the page stays
// white in every one of the app's themes.
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-black">Fei</h1>
    </main>
  );
}
