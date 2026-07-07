import "./App.css";
import { useState } from "react";
import "./theme.css";
function App() {
  const [feild, setField] = useState("react");
  const [level, setLevel] = useState("senoir");
  const [counter, setCounter] = useState(0);
    const [theme, setTheme] = useState("dark");
  return (
    <div className={`App ${theme}`}>
      <h1>My field is {feild}</h1>
      <button onClick={() => setField("Vue")}>change field</button>
      <br /> <br />
      <h1>My level is {level}</h1>
      <button
        onClick={() => {
          setLevel("mind");
        }}
      >
        change level
      </button>
      <br /> <br />
      <button
        onClick={() => {
          setCounter(counter + 10);
        }}
      >
        Counter {counter}
      </button>
      <br /> <br />
      <button style={{marginRight: "20px"}}
      onClick={() => {
        setTheme("dark")
      }
      }>Dark</button>
      <button style={{marginRight: "20px"}}
      onClick={() => {
        setTheme("light")
      }
      }>Light</button>

      <button  onClick={() => {
        setTheme("pink")
      }
      }>Pink</button>
    </div>
  );
}

export default App;
