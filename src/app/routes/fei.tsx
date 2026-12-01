import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Deliberately outside the main layout: the page shows nothing but the
// wordmark, on a white ground, whatever theme the session is set to.
export default function FeiRoute() {
  return (
    <div className="flex min-h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-black">Fei</h1>
    </div>
  );
}
