import type { MetaFunction } from "react-router";

const mascot = "/images/plan-fei-backdrop/mascot.png";

export const meta: MetaFunction = () => {
  return [{ title: "Plan Fei" }];
};

export default function PlanFeiBackdropRoute() {
  return (
    <main className="fixed inset-0 overflow-hidden bg-elevation-surface text-font">
      <h1 className="translate-y-[0.05em] px-4 pt-[7vh] text-center font-primary-black text-5xl leading-none text-icon-danger">
        Plan Fei
      </h1>
      <img
        src={mascot}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[min(78vh,117vw)] w-auto max-w-full translate-y-[6.4%] object-contain object-bottom"
      />
    </main>
  );
}
