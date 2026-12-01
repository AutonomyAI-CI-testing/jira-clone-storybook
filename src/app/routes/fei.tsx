// Standalone page: deliberately outside the __main layout, so nothing but the
// word itself is rendered — no header, no sidebar, no theming.
//
// The background is a fixed white, so the text colour is fixed too: the
// theme-aware --color-font-danger turns pale in the dark themes and would be
// unreadable here, so the palette's red (--Red600) is written literally.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-[#e34935]">Fei</h1>
    </div>
  );
}
