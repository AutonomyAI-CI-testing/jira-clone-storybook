import type { MetaFunction } from "react-router";
import { formatTags } from "@utils/meta";

export const meta: MetaFunction = () => {
  const title = "Fei";

  const tags = {
    charset: "utf-8",
    viewport: "width=device-width,initial-scale=1",
    title: title,
  };

  return formatTags(tags);
};

// Standalone page: no layout, no header, nothing but the word.
// The page pins its own white background, so the red is pinned to the same
// palette value the theme's danger role uses in light mode: a theme-relative
// red would wash out to pale pink over the fixed white background in dark mode.
export default function FeiRoute() {
  return (
    <div className="flex h-full bg-white flex-center">
      <h1 className="font-primary-black text-5xl text-[var(--Red700)]">Fei</h1>
    </div>
  );
}
