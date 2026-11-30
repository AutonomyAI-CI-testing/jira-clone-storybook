import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Plan fei" }];
};

export default function PlanFeiMascotRoute() {
  return (
    <main className="fixed inset-0 overflow-hidden bg-elevation-surface text-font">
      <h1 className="translate-y-[0.05em] px-4 pt-[7vh] text-center font-primary-black text-[min(8rem,16vw,20vh)] leading-none">
        Plna fei
      </h1>
      <img
        src="/images/plan-fei-mascot/mascot.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[min(72vh,117vw)] w-auto max-w-full translate-y-[6.4%] object-contain object-bottom"
      />
    </main>
  );
}
