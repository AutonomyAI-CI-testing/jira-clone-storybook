import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  const title = "Fei";

  return [{ title }];
};

export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl leading-none text-black">
        Fei
      </h1>
    </main>
  );
}
