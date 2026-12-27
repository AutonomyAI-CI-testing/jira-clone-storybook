import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

export default function FeiRoute() {
  return (
    <div className="flex min-h-screen w-full bg-white flex-center">
      <h1 className="font-primary-black text-5xl text-black">Fei</h1>
    </div>
  );
}
