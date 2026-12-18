import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <p className="font-primary-black text-8xl leading-none text-font-danger">
        Fei
      </p>
    </div>
  );
}
