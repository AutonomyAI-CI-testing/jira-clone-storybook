import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Deliberately outside the main layout: the page shows nothing but the
// wordmark, on a white ground, whatever theme the session is set to. The
// red is a fixed palette value rather than `text-font-danger`, which
// resolves to a pale #ff9c8f under the dark theme and would not read here.
export default function FeiRoute() {
  return (
    <div className="flex min-h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red700)]">
        Fei
      </h1>
    </div>
  );
}
