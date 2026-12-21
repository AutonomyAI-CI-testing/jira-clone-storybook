import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [
  { title: "Fei" },
  { charset: "utf-8" },
  { name: "viewport", content: "width=device-width,initial-scale=1" },
];

export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">
        Fei
      </h1>
    </div>
  );
}
