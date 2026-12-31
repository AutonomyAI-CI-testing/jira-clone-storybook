import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

export default function FeiRoute() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white text-black">
      <h1 className="text-9xl">Fei</h1>
    </div>
  );
}
