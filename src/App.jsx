
import { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("150");

  const buttons = [
    "C", "/", "*", "-",
    "7", "8", "9", "+",
    "4", "5", "6", "1",
    "2", "3", "0", "="
  ];

  const handleClick = (value) => {
    if (value === "C") {
      setDisplay("");
      return;
    }

    if (value === "=") {
      try {
        if (!/^[0-9+\-*/. ]+$/.test(display)) {
          setDisplay("Error");
          return;
        }

        const result = Function(
          `"use strict"; return (${display})`
        )();

        setDisplay(
          Number.isFinite(result) ? String(result) : "Error"
        );
      } catch {
        setDisplay("Error");
      }

      return;
    }

    if (display === "Error") {
      setDisplay(value);
      return;
    }

    setDisplay((prev) => prev + value);
  };

  return (
    <div className="calculator">
      <h1>Simple Calculator</h1>

      <input
        type="text"
        className="display"
        value={display}
        readOnly
      />

      <div className="buttons">
        {buttons.map((button, index) => (
          <button
            key={index}
            className={
              button === "C"
                ? "clear"
                : button === "="
                ? "equal"
                : ""
            }
            onClick={() => handleClick(button)}
          >
            {button}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
