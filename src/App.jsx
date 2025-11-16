import React from "react";
import Button from "./components/Button/Button";
import Checkboxes from "./components/Checkboxes/index";
import Home from "./components/AllPageSection/index";
import Form from "./components/Form/index";
import ButtonsSection from "./sections/ButtonsSection";
import CheckBoxSection from "./sections/CheckBoxSection";
import AllPageSection from "./sections/AllPageSection";
export default function App() {
  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 20,
        alignItems: "center",
        backgroundColor: "#DEDEDE",
        paddingTop: 15,
        paddingBottom: 15,
      }}
    >
      <ButtonsSection />

      <CheckBoxSection />

      <AllPageSection />

      <Form />
      {/* Footer */}
      <div className="footer">
        Developed by Your{" "}
        <a
          href={"mailto:work.arbabhassan@gmail.com"}
          style={{ color: "#000", textDecoration: "none", fontWeight: 600 }}
        >
          Arbab Hassan
        </a>
      </div>
    </div>
  );
}
