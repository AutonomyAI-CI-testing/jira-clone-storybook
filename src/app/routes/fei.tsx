import type { MetaFunction } from "react-router";

// A route's meta replaces the root's, so the document tags the page needs are
// declared here as well. `charSet` is a meta descriptor of its own, which is
// why it is not routed through `formatTags`.
export const meta: MetaFunction = () => {
  return [
    { charSet: "utf-8" },
    { name: "viewport", content: "width=device-width,initial-scale=1" },
    { title: "Fei" },
  ];
};

export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-elevation-surface">
      <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
    </div>
  );
}
