// Standalone page: a white surface with the word "Fei" centered on it.
// The surface is a fixed white, so the red is fixed too: text-font-danger
// goes pale in the dark themes and would not read on a white page.
export default function FeiRoute() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red800)]">Fei</h1>
    </div>
  );
}
