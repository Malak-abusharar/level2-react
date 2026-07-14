import "./App.css";
import { useReducer } from 'react';
import "./theme.css";
import { FaRegSun, FaMoon } from "react-icons/fa6";
import { Link } from "react-router-dom";
import {useContext } from "react";
import Data from "./context/Data";


// const initialScore = {field: "React" , level: "mid", count: 0 , theme :"light"}

// const reducer = (state, action) => {
//   switch (action.type) {
//     case "CHANGE_FEILD":
//       return { ...state, field: action.newValue};
// case "CHANGE_LEVEL":
//       return { ...state, level: action.newValue };
//     case "CHANGE_COUNTER":
//       return { ...state, count: action.newValue };
//     case "CHANGE_Theme":
//       return { ...state, theme: action.newValue };
//     default:
//       return state;
//   }
// };

function App() {
 // const [score, dispatch] = useReducer(reducer, initialScore);
  // const [Data, dispatch] = useReducer(reducer, initialScore);
const {field, level ,theme, count, changeField} = useContext(Data);

  return (
    <div className={`App ${theme}`}>
      <h1>My field is {field}</h1>
      {/* <button onClick={() => {
        //  dispatch({ type: "INCREASE", id: player.id });
    dispatch({ type: "CHANGE_FEILD", newValue: "Angular" });
      }
      }>change field</button> */}
      <br /> <br />
      <h1>My level is {level}</h1>
      {/* <button onClick={() => {
          dispatch({ type: "CHANGE_LEVEL", newValue: "Senior" });
        }}>change level</button> */}
      <br /> <br />
      <button>Counter {count}</button>
      <br /> <br />
  <div>
        {/* <button onClick={() => {
            dispatch({ type: "CHANGE_Theme", newValue: "dark" });
          }}
         style={{marginRight: "20px"}}>Dark</button>
        <button onClick={() => {
            dispatch({ type: "CHANGE_Theme", newValue: "light" });
          }}
        style={{marginRight: "20px"}}>Light</button>
        <button onClick={() => {
            dispatch({ type: "CHANGE_Theme", newValue: "pink" });
          }}>Pink</button> */}
  </div>
   <div>
          {/* <button style={{marginTop: "30px"}}
           onClick={() => {
            dispatch({ type: "CHANGE_Theme", newValue: Data.theme === "light" ? "dark" : "light"});
          }}>
             {Data.theme === "light" ? <FaMoon /> : <FaRegSun />}
          </button> */}
        </div>
        <br /> <br />
        <button>
          <Link to="/Home">Go to Home</Link>
        </button>
    </div>
  );
}

export default App;
