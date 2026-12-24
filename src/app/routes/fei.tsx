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
export default function FeiRoute() {
  return (
    <div className="flex h-full bg-white flex-center">
      <h1 className="font-primary-black text-5xl text-black">Fei</h1>
    </div>
  );
}
