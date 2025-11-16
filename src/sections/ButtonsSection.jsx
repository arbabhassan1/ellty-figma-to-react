import React from "react";
import Button from "../components/Button/Button";
export default function ButtonsSection() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <Button />
      <Button bg={"#FFD84D"} />
      <Button />
    </div>
  );
}
