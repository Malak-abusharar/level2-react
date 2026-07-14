import "./App.css";
import "./theme.css";
import { FaRegSun, FaMoon } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { useContext } from "react";
import Data from "./context/Data";

// const initialScore = {field: "React" , level: "mid", count: 0 , theme :"light"}

function App() {
  // const [score, dispatch] = useReducer(reducer, initialScore);
  // const [Data, dispatch] = useReducer(reducer, initialScore);
  const {
    field,
    level,
    theme,
    count,
    changeField,
    changeLevel,
    changeCount,
    changeTheme,
  } = useContext(Data);

  return (
    <div className={`App ${theme}`}>
      <h1>My field is {field}</h1>
      <button
        onClick={() => {
          changeField();
        }}
      >
        change field
      </button>
      <br /> <br />
      <h1>My level is {level}</h1>
      <button
        onClick={() => {
          changeLevel();
        }}
      >
        change level
      </button>
      <br /> <br />
      <button
        onClick={() => {
          changeCount();
        }}
      >
        Counter {count}
      </button>
      <br /> <br />
      <div>
        <button
          onClick={() => {
            changeTheme("dark");
          }}
          style={{ marginRight: "20px" }}
        >
          Dark
        </button>
        <button
          onClick={() => {
            changeTheme("light");
          }}
          style={{ marginRight: "20px" }}
        >
          Light
        </button>
        <button
          onClick={() => {
            changeTheme("pink");
          }}
        >
          Pink
        </button>
      </div>
      <div>
        <button
          onClick={() => {
            changeTheme(theme === "light" ? "dark" : "light");
          }}
          style={{ marginTop: "30px" }}
        >
          {theme === "light" ? <FaMoon /> : <FaRegSun />}
        </button>
      </div>
      <br /> <br />
      <button>
        <Link to="/Home">Go to Home</Link>
      </button>
    </div>
  );
}

export default App;
