import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      {/* Fixed red (the repo's Red700), matching this page's fixed white/black:
          the page deliberately does not follow the active theme. */}
      <h1 className="font-primary-black text-5xl text-[#ca3521]">Fei</h1>
    </main>
  );
}
