export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      {/* Literal colours, not theme tokens: this page keeps a white background in
          every theme, and --color-font-danger lightens to Red300 on dark themes. */}
      <h1 className="text-5xl text-[#ae2a19]">Fei</h1>
    </div>
  );
}
