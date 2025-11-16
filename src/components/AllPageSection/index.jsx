import "./index.css";
import Checkbox from "../Checkboxes";
export default function index({
  variant,
  checked = false,
  text = "All Pages",
}) {
  return (
    <div className="homeButton">
      <div className="buttonText">{text}</div>{" "}
      <Checkbox variant={variant} width="23px" defaultChecked={checked} />
    </div>
  );
}
