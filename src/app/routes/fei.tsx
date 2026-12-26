import type { MetaFunction } from "react-router";
import { FeiView } from "@app/ui/fei/fei.view";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone route: it sits outside the main layout so the page has no header,
// no navigation and no other content.
export default function FeiRoute() {
  return <FeiView />;
}
