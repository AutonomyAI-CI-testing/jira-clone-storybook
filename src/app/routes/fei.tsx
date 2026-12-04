import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

export default function FeiRoute() {
  // This page is deliberately theme-independent (always a white page with a red
  // title), so it pins the light token set: in the dark skins --color-font-danger
  // resolves to a pale coral that would not read against the white background.
  return (
    <div className="light flex h-full w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
    </div>
  );
}
