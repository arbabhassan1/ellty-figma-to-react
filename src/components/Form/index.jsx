import "./index.css";
import AllPageButton from "../AllPageSection/index";
import Button from "../Button/Button";
export default function index() {
  return (
    <div className="formContainer">
      <AllPageButton variant="variant9" />
      <hr className="sperater" />
      <AllPageButton text="Page 1" variant="variant9" />
      <AllPageButton text="Page 2" variant="variant9" />
      <AllPageButton text="Page 3" variant="variant9" />
      <AllPageButton text="Page 4" variant="variant9" />

      <hr className="sperater" />
      <div className="btnContainer">
        <Button />
      </div>
    </div>
  );
}
