import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Standalone page: a plain white canvas with the wordmark centred.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-7xl text-[color:var(--Red600)]">
        Fei
      </h1>
    </div>
  );
}
