import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page: it renders outside the __main layout, so there is no
// header, sidebar or toast chrome around it. The white canvas and the red
// type are fixed rather than semantic theme tokens, so the wordmark keeps the
// same colour and contrast in every theme.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red700)]">Fei</h1>
    </div>
  );
}
