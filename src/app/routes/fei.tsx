import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

/**
 * Standalone page: white background, "Fei" centered in large red type.
 * Styles are inline so the page looks the same in light and dark theme.
 */
export default function FeiRoute() {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        backgroundColor: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <span
        style={{
          color: "#e34935",
          fontSize: "clamp(4rem, 16vw, 12rem)",
          fontWeight: 700,
          lineHeight: 1,
        }}
      >
        Fei
      </span>
    </div>
  );
}
