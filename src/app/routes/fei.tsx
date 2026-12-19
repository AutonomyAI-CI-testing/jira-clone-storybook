import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

export default function FeiRoute() {
  return (
    <div className="grid h-full place-items-center bg-white">
      <p
        className="font-primary-black text-5xl"
        style={{ color: "var(--Red600)" }}
      >
        Fei
      </p>
    </div>
  );
}
