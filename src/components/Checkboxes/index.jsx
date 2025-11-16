import React, { useState } from "react";
import "./index.css";
import { Check } from "lucide-react";
export default function Checkbox({
  variant = "v1",
  defaultChecked = false,
  width = "28px",
}) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <div
      className={`checkbox ${variant} ${checked ? "checked" : ""}`}
      style={{ width: width, height: width }}
      onClick={() => setChecked(!checked)}
    >
      {checked && <Check className="checkmark" />}
    </div>
  );
}
