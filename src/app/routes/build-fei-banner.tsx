import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  const title = "Build Fei";
  const description = "Build Fei";

  return [{ title }, { name: "description", content: description }];
};

export default function BuildFeiBannerRoute() {
  return (
    <main className="fixed inset-0 overflow-hidden bg-elevation-surface">
      <h1 className="px-6 pt-[7vh] text-center font-primary-black text-[clamp(3.5rem,min(10vw,18vh),10rem)] leading-none text-font">
        Build Fei
      </h1>
      <img
        src="/images/build-fei-banner.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[min(70vh,117vw)] w-auto max-w-full translate-y-[6.4%] object-contain object-bottom"
      />
    </main>
  );
}
