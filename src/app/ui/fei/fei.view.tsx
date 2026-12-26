// A deliberately plain page: white background, the word "Fei" centered in
// red, nothing else. White background and red text are fixed literals on
// purpose — the page must look identical in every theme. The red is the
// design system's --Red600 (the icon accent red), pinned rather than taken
// from --color-font-danger, which turns pale in the dark themes and would
// lose contrast on this always-white page.
export const FeiView = (): JSX.Element => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
};
