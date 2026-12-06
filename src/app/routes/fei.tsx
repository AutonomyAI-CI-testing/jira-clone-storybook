import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

export default function FeiRoute() {
  // This page is deliberately always white, so it pins the light theme's token
  // values rather than following the visitor's theme: --color-font-danger is a
  // deep red here, but a pale salmon on the dark themes, unreadable on white.
  return (
    <div className="light flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
    </div>
  );
}
