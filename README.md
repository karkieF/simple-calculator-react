# Ex04 Simple Calculator - React Project
## Date:14-03-2026
## Name : Karkie F
## Reg No :212225040172

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM
main.jsx
```

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

```
App.jsx
```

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

```
App.css
```

.calculator {
  width: 600px;
  background-color: #222;
  padding: 40px;
  border-radius: 20px;
  text-align: center;
}

.calculator h1 {
  color: white;
  font-size: 40px;
  margin-bottom: 40px;
}

.display {
  width: 100%;
  height: 110px;
  box-sizing: border-box;
  margin-bottom: 30px;
  font-size: 40px;
  text-align: right;
  padding: 15px;
  border: none;
  border-radius: 5px;
  background-color: white;
  color: black;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.buttons button {
  height: 110px;
  border: none;
  border-radius: 12px;
  font-size: 35px;
  cursor: pointer;
  background-color: #eee;
  color: black;
  transition: 0.2s;
}

.buttons button:hover {
  background-color: #ccc;
}

.buttons button:active {
  transform: scale(0.95);
}

.buttons .clear {
  background-color: orange;
}

.buttons .clear:hover {
  background-color: darkorange;
}

.buttons .equal {
  background-color: lightgreen;
}

.buttons .equal:hover {
  background-color: #70db70;
}

/* Responsive design */
@media (max-width: 650px) {
  .calculator {
    width: 85%;
    padding: 20px;
  }

  .calculator h1 {
    font-size: 28px;
  }

  .buttons {
    gap: 10px;
  }

  .buttons button {
    height: 70px;
    font-size: 25px;
  }

  .display {
    height: 80px;
    font-size: 30px;
  }
}

```



## OUTPUT
![alt text](image-1.png)
![alt text](image.png)

## RESULT
The program for developing a simple calculator in React.js is executed successfully.