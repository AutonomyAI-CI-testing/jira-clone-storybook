import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "PLan Fei" }];
};

export default function PlanFeiBackgroundRoute() {
  return (
    <div className="fixed inset-0 overflow-hidden bg-elevation-surface">
      <h1 className="relative z-10 mt-[7vh] text-center font-primary-black text-5xl text-font-danger">
        PLan Fei
      </h1>
      <img
        src="/images/plan-fei-background/mascot.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[min(85vh,117vw)] w-auto max-w-full translate-y-[6.4%] object-contain object-bottom"
      />
    </div>
  );
}
