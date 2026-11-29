import type { MetaFunction } from "react-router";

const mascot = "/images/build-fei-backdrop/mascot.png";

export const meta: MetaFunction = () => {
  return [{ title: "Build Fei" }];
};

export default function BuildFeiBackdropRoute() {
  return (
    <main className="fixed inset-0 overflow-hidden bg-elevation-surface">
      <h1 className="relative z-10 px-6 pt-[7vh] text-center font-primary-black text-[clamp(3rem,min(7vw,12vh),6rem)] leading-none text-font">
        <span className="text-font-danger">Build</span> Fei
      </h1>
      <img
        src={mascot}
        alt="Fei, a robot wizard wearing a starry hat and holding a wand"
        className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[min(78vh,117vw)] w-auto translate-y-[6.4%] object-contain object-bottom"
      />
    </main>
  );
}
