import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="text-center font-primary-black text-5xl text-[#ca3521]">
        Fei
      </h1>
    </div>
  );
}
