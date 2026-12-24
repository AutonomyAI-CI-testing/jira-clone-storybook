import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

export default function FeiRoute() {
  return (
    <div className="flex min-h-full items-center justify-center bg-white">
      <p className="font-primary-black text-7xl text-[var(--Red600)]">Fei</p>
    </div>
  );
}
