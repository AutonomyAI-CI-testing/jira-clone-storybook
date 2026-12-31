import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

export default function FeiRoute() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#ffffff",
        color: "#ff0000",
        fontSize: "6rem",
        fontWeight: 700,
        lineHeight: 1,
      }}
    >
      Fei
    </div>
  );
}
