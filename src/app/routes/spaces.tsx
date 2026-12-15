import type { LoaderFunction, MetaFunction } from "react-router";
import { data as json, useLoaderData } from "react-router";
import { SpaceListing } from "@domain/space/space";
import { spaceListingsMock } from "@domain/space/space.mock";
import { SpacesView } from "@app/ui/spaces";
import { formatTags, formatProperties } from "@utils/meta";

export const meta: MetaFunction = () => {
  const title = "Jira clone - Spaces";
  const description = "Discover residential and commercial properties tailored to your needs.";
  const url = "https://jira-clone.fly.dev/spaces";

  const tags = {
    charset: "utf-8",
    viewport: "width=device-width,initial-scale=1",
    title: title,
    description: description,
    "twitter:card": "summary_large_image",
    "twitter:site": url,
    "twitter:domain": "jira-clone.fly.dev",
    "twitter:title": title,
    "twitter:description": description,
  };

  const properties = {
    "og:url": url,
    "og:type": "website",
    "og:site_name": title,
    "og:title": title,
    "og:description": description,
  };

  return [{ title }, ...formatTags(tags), ...formatProperties(properties)];
};

type LoaderData = {
  listings: SpaceListing[];
};

export const loader: LoaderFunction = async () =>
  json<LoaderData>({ listings: spaceListingsMock });

export default function SpacesRoute() {
  const { listings } = useLoaderData<LoaderData>();
  return <SpacesView listings={listings} />;
}
