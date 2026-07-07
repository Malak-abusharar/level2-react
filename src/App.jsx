import './App.css'

function App() {
let feild = "React";
const changeFeild = () => {
  console.log("heeloo")
  feild = "Vue"
}

  return (
    <>
  
          <h1>My field is {feild}</h1>
          <button onClick={changeFeild}>change field</button>
        
    </>
  )
}

export default App
