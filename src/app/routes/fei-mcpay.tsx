import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei MCPay" }];

// Intentionally bare page: a top-level route, so it renders outside the __main layout
// and has no header or nav. It shows the marker text and nothing else.
export default function FeiMcPayRoute() {
  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden bg-elevation-surface">
      <h1 className="translate-y-[0.05em] px-4 text-center font-primary-black text-[min(8rem,25vw)] leading-none text-font">
        Fei MCPay
      </h1>
    </div>
  );
}
