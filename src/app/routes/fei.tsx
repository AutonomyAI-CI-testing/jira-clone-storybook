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

export default function FeiRoute() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white">
      <span className="font-primary-black text-5xl text-[color:var(--Red800)]">
        Fei
      </span>
    </div>
  );
}
