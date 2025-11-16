import React from "react";
import AllPage from "../components/AllPageSection/index";
export default function AllPageSection() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "8px",

        padding: 10,
      }}
    >
      <AllPage variant={"variant9"} />
      <AllPage variant={"variant8"} checked />
      <AllPage variant={"variant3"} checked />

      <AllPage variant="variant4" checked />
      <AllPage variant="variant5" checked />
      <AllPage variant="variant4" checked />
      <AllPage variant="variant7" checked />
      <AllPage variant="variant8" checked />
    </div>
  );
}
