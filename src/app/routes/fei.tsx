import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Standalone page: outside the app shell, with no navigation and no decoration,
// and fixed light colours so it looks the same whichever theme is active.
// The palette variable is used instead of `text-font-danger` because that token
// is a pale red in the dark themes and would not read against the white page.
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="text-center font-primary-black text-5xl text-[var(--Red700)]">
        Fei
      </h1>
    </main>
  );
}
