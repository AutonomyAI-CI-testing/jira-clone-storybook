import type { MetaFunction } from "react-router";
import { FeiView } from "@app/ui/fei";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Deliberately outside the __main layout: this page renders on its own,
// with no header and no project context.
export default function FeiRoute() {
  return <FeiView />;
}
