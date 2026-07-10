import "./App.css";
import { useReducer } from 'react';
import "./theme.css";
import { FaRegSun, FaMoon } from "react-icons/fa6";

const initialScore = {field: "React" , level: "mid", count: 0 , theme :"light"}

const reducer = (state, action) => {
  switch (action.type) {
    case "CHANGE_FEILD":
      return { ...state, field: action.newValue};

    default:
      return state;
  }
};
function App() {
 // const [score, dispatch] = useReducer(reducer, initialScore);
  const [Data, dispatch] = useReducer(reducer, initialScore);

  return (
    <div className={`App ${Data.theme}`}>
      <h1>My field is {Data.field}</h1>
      <button onClick={() => {
        //  dispatch({ type: "INCREASE", id: player.id });
    dispatch({ type: "CHANGE_FEILD", newValue: "Angular" });
      }
      }>change field</button>
      <br /> <br />
      <h1>My level is {Data.level}</h1>
      <button>change level</button>
      <br /> <br />
      <button>Counter {Data.counter}</button>
      <br /> <br />
  <div>
        <button
         style={{marginRight: "20px"}}>Dark</button>
        <button 
        style={{marginRight: "20px"}}>Light</button>
        <button>Pink</button>
  </div>
   <div>
          <button style={{marginTop: "30px"}}>
             <FaRegSun /> <FaMoon/>
          </button>
        </div>
    </div>
  );
}

export default App;
