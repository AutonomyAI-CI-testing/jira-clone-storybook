import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page: white canvas, a single word centered. No app shell.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-7xl text-[color:var(--Red600)]">
        Fei
      </h1>
    </div>
  );
}
