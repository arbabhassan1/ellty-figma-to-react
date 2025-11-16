import "./index.css";
export default function Button({ bg }) {
  const bgColor = bg ? bg : "#ffce22";
  return (
    <>
      <button className="doneButton" style={{ backgroundColor: bgColor }}>
        Done
      </button>
    </>
  );
}
