import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Plain, theme-independent page: white background with a single centered word.
// Colors are fixed rather than themed on purpose: the page stays white whatever
// theme is active, so the text needs a red that reads on white in every theme.
// The themed danger red (--color-font-danger) turns into a pale salmon in the
// dark themes, which would be unreadable here, so the base Red700 is used.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red700)]">Fei</h1>
    </div>
  );
}
