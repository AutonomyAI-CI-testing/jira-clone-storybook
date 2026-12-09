import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

export default function FeiRoute() {
  return (
    <div className="flex h-screen w-full flex-center bg-white">
      <h1 className="font-primary-black text-9xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
}
