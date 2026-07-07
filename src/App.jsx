import './App.css'
import { useState } from "react";
function App() {
const [feild, setField] = useState("react");
const [level, setLevel] = useState("senoir");
const [counter, setCounter] = useState(0);
  return (
    <>
  
          <h1>My field is {feild}</h1>
          <button onClick={() => setField("Vue")}>change field</button>
          <br/>  <br/>
          <h1>My level is {level}</h1>
          <button onClick={() => {setLevel("mind")  }}>change level</button>
          <br/>  <br/>
          <button onClick={() => {
            setCounter(counter+10)
          }
          }>Counter {counter}</button>
    </>
  )
}

export default App
