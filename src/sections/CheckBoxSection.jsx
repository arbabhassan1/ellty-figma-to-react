import React from "react";
import Checkboxes from "../components/Checkboxes";
export default function CheckBoxSection() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        backgroundColor: "#DEDEDE",
        padding: 10,
      }}
    >
      <Checkboxes variant="variant1" />
      <Checkboxes variant="variant2" defaultChecked />
      <Checkboxes variant="variant3" defaultChecked />
      <Checkboxes variant="variant4" defaultChecked />
      <Checkboxes variant="variant5" defaultChecked />
      <Checkboxes variant="variant6" defaultChecked />
      <Checkboxes variant="variant7" defaultChecked />
      <Checkboxes variant="variant8" defaultChecked />
      <Checkboxes variant="variant9" />
    </div>
  );
}
