import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

export default function FeiRoute() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-white">
      <h1 className="text-center font-primary-black text-5xl text-[var(--Red700)]">
        Fei
      </h1>
    </div>
  );
}
