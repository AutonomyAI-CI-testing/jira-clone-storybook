export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      {/* Colour is pinned rather than themed: the page's background is always white,
          where the theme's danger token turns pale in dark, lava and lime. */}
      <h1 className="font-primary-black text-5xl leading-none text-[#ca3521]">
        Fei
      </h1>
    </main>
  );
}
