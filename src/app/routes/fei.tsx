import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      {/* This page keeps a fixed white surface in every theme, so the red is
          taken from the base palette rather than the themed font-danger role,
          which turns pale in the dark themes and would lose contrast here. */}
      <h1 className="font-primary-black text-5xl text-[var(--Red700)]">Fei</h1>
    </div>
  );
}
