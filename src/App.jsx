import './App.css'
import { useState } from "react";
function App() {
const [feild, setField] = useState("react");
const [level, setLevel] = useState("senoir");
  return (
    <>
  
          <h1>My field is {feild}</h1>
          <button onClick={() => setField("Vue")}>change field</button>
          <br/>  <br/>
          <h1>My level is {level}</h1>
          <button onClick={() => {setLevel("mind")  }}>change level</button>
    </>
  )
}

export default App
