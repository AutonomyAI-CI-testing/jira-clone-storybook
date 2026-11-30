import type { MetaFunction } from "react-router";

const mascot = "/images/build-fei-mascot/mascot.png";

export const meta: MetaFunction = () => {
  return [{ title: "Build Fei" }];
};

export default function BuildFeiMascotRoute() {
  return (
    <main className="fixed inset-0 overflow-hidden bg-elevation-surface">
      <h1 className="relative z-10 px-6 pt-[7vh] text-center font-primary-black text-[clamp(3.5rem,min(10vw,18vh),10rem)] leading-none text-font">
        Build fei
      </h1>
      <img
        src={mascot}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[min(70vh,117vw)] w-auto max-w-full translate-y-[6.4%] object-contain object-bottom"
      />
    </main>
  );
}
