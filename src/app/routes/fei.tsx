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

// Plain white page with a single centred word. The white background is written
// as a literal on purpose: the request is for that exact value, so the page
// stays white in every one of the app's themes. The word takes the theme's red
// accent token, which stays a legible red on white in all five skins.
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-icon-accent-red">Fei</h1>
    </main>
  );
}
