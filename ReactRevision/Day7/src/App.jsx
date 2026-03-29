import { useState } from "react"
import Sum from "./Sum";

function App(){
  let [count,setCount]=useState(0)
  console.log('App')
  return(
    <>
    <h1>Counter:{count}</h1>
    <button onClick={()=>setCount(count+1)}>Increment</button>
    <Sum></Sum>
    </>
  )
}

export default App;